using Microsoft.EntityFrameworkCore;
using Lastik.Api.Data;
using Lastik.Api.Models;

var builder = WebApplication.CreateBuilder(args);

// Add CORS for Web (5173) and Admin (5174)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowLocalFrontends", policy =>
    {
        policy.WithOrigins("http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://127.0.0.1:5173", "http://127.0.0.1:5174", "http://127.0.0.1:5175")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

// Configure Database Connection
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection") 
    ?? "Host=localhost;Port=5432;Database=lastik_dev;Username=postgres;Password=postgres";

builder.Services.AddDbContext<LastikDbContext>(options =>
{
    options.UseNpgsql(connectionString);
});

var app = builder.Build();

app.UseCors("AllowLocalFrontends");

// Health check
app.MapGet("/api/health", () => Results.Ok(new { status = "healthy", timestamp = DateTime.UtcNow, service = "Lastik.Api v1.0" }));

// 1. TIRES & CATALOG API
app.MapGet("/api/tires", async (LastikDbContext db) =>
{
    var tires = await db.Tires.Include(t => t.Variants).ToListAsync();
    return Results.Ok(tires);
});

app.MapGet("/api/tires/{id}", async (string id, LastikDbContext db) =>
{
    var tire = await db.Tires.Include(t => t.Variants).FirstOrDefaultAsync(t => t.Id == id);
    return tire != null ? Results.Ok(tire) : Results.NotFound();
});

// 2. TIRE HOTEL API
app.MapGet("/api/hotel", async (LastikDbContext db) =>
{
    var records = await db.HotelRecords.OrderByDescending(r => r.IntakeDate).ToListAsync();
    return Results.Ok(records);
});

app.MapGet("/api/hotel/plate/{plate}", async (string plate, LastikDbContext db) =>
{
    var cleanPlate = plate.Replace(" ", "").ToUpper();
    var record = await db.HotelRecords
        .FirstOrDefaultAsync(h => h.PlateNumber.Replace(" ", "").ToUpper() == cleanPlate);
    return record != null ? Results.Ok(record) : Results.NotFound();
});

app.MapPost("/api/hotel", async (TireHotelEntity newRecord, LastikDbContext db) =>
{
    if (string.IsNullOrWhiteSpace(newRecord.Id))
    {
        newRecord.Id = $"HOTEL-{Guid.NewGuid().ToString()[..6].ToUpper()}";
    }
    if (string.IsNullOrWhiteSpace(newRecord.QrCode))
    {
        newRecord.QrCode = $"LP-{newRecord.Id}-{newRecord.PlateNumber.Replace(" ", "").ToUpper()}";
    }

    db.HotelRecords.Add(newRecord);
    await db.SaveChangesAsync();
    return Results.Created($"/api/hotel/{newRecord.Id}", newRecord);
});

// 3. APPOINTMENTS API
app.MapGet("/api/appointments", async (LastikDbContext db) =>
{
    var appointments = await db.Appointments.OrderBy(a => a.AppointmentDate).ThenBy(a => a.TimeSlot).ToListAsync();
    return Results.Ok(appointments);
});

app.MapPost("/api/appointments", async (AppointmentEntity appt, LastikDbContext db) =>
{
    if (string.IsNullOrWhiteSpace(appt.Id))
    {
        appt.Id = $"APT-{Guid.NewGuid().ToString()[..6].ToUpper()}";
    }
    db.Appointments.Add(appt);
    await db.SaveChangesAsync();
    return Results.Created($"/api/appointments/{appt.Id}", appt);
});

app.MapPatch("/api/appointments/{id}/status", async (string id, string status, LastikDbContext db) =>
{
    var appt = await db.Appointments.FindAsync(id);
    if (appt == null) return Results.NotFound();

    appt.Status = status;
    await db.SaveChangesAsync();
    return Results.Ok(appt);
});

// 4. CRM & SERVICE LOGS API
app.MapGet("/api/crm/plate/{plate}", async (string plate, LastikDbContext db) =>
{
    var cleanPlate = plate.Replace(" ", "").ToUpper();
    var logs = await db.ServiceLogs
        .Where(l => l.PlateNumber.Replace(" ", "").ToUpper() == cleanPlate)
        .OrderByDescending(l => l.Date)
        .ToListAsync();
    var hotel = await db.HotelRecords
        .FirstOrDefaultAsync(h => h.PlateNumber.Replace(" ", "").ToUpper() == cleanPlate);

    return Results.Ok(new { plate = cleanPlate, logs, hotelRecord = hotel });
});

app.MapPost("/api/crm/logs", async (ServiceLogEntity log, LastikDbContext db) =>
{
    if (string.IsNullOrWhiteSpace(log.Id))
    {
        log.Id = $"LOG-{Guid.NewGuid().ToString()[..6].ToUpper()}";
    }
    db.ServiceLogs.Add(log);
    await db.SaveChangesAsync();
    return Results.Created($"/api/crm/logs/{log.Id}", log);
});

// 5. ORDERS & TRACKING API (Customer Website & Admin Integration)
app.MapGet("/api/orders", async (LastikDbContext db) =>
{
    var orders = await db.Orders.Include(o => o.Items).OrderByDescending(o => o.CreatedAt).ToListAsync();
    return Results.Ok(orders);
});

app.MapGet("/api/orders/{orderNumber}", async (string orderNumber, LastikDbContext db) =>
{
    var order = await db.Orders.Include(o => o.Items).FirstOrDefaultAsync(o => o.OrderNumber == orderNumber);
    return order != null ? Results.Ok(order) : Results.NotFound();
});

app.MapGet("/api/orders/lookup", async (string query, LastikDbContext db) =>
{
    var clean = query.Trim().ToUpper();
    var order = await db.Orders
        .Include(o => o.Items)
        .FirstOrDefaultAsync(o => o.OrderNumber.ToUpper() == clean ||
                                  o.PlateNumber.Replace(" ", "").ToUpper() == clean.Replace(" ", "") ||
                                  o.CustomerPhone.EndsWith(clean));
    return order != null ? Results.Ok(order) : Results.NotFound();
});

app.MapPost("/api/orders", async (OrderEntity order, LastikDbContext db) =>
{
    if (string.IsNullOrWhiteSpace(order.OrderNumber))
    {
        order.OrderNumber = $"LP-2026-{Random.Shared.Next(1000, 9999)}";
    }
    if (string.IsNullOrWhiteSpace(order.CreatedAt))
    {
        order.CreatedAt = DateTime.UtcNow.ToString("dd.MM.yyyy HH:mm");
    }

    foreach (var item in order.Items)
    {
        if (string.IsNullOrWhiteSpace(item.Id))
        {
            item.Id = Guid.NewGuid().ToString();
        }
        item.OrderNumber = order.OrderNumber;
    }

    db.Orders.Add(order);
    await db.SaveChangesAsync();
    return Results.Created($"/api/orders/{order.OrderNumber}", order);
});

app.MapPatch("/api/orders/{orderNumber}/revise", async (string orderNumber, OrderRevisionDto dto, LastikDbContext db) =>
{
    var order = await db.Orders.Include(o => o.Items).FirstOrDefaultAsync(o => o.OrderNumber == orderNumber);
    if (order == null) return Results.NotFound();

    if (!string.IsNullOrWhiteSpace(dto.DeliveryType)) order.DeliveryType = dto.DeliveryType;
    if (!string.IsNullOrWhiteSpace(dto.AppointmentDate)) order.AppointmentDate = dto.AppointmentDate;
    if (!string.IsNullOrWhiteSpace(dto.TimeSlot)) order.TimeSlot = dto.TimeSlot;
    if (!string.IsNullOrWhiteSpace(dto.BayLift)) order.BayLift = dto.BayLift;
    order.RevisedAt = DateTime.UtcNow.ToString("dd.MM.yyyy HH:mm");

    await db.SaveChangesAsync();
    return Results.Ok(order);
});

// 6. CUSTOMERS API
app.MapGet("/api/customers", async (LastikDbContext db) =>
{
    var customers = await db.Customers.OrderByDescending(c => c.RegisteredAt).ToListAsync();
    return Results.Ok(customers);
});

app.MapGet("/api/customers/{id}", async (string id, LastikDbContext db) =>
{
    var customer = await db.Customers.FirstOrDefaultAsync(c => c.Id == id || c.Phone == id);
    return customer != null ? Results.Ok(customer) : Results.NotFound();
});

app.MapPost("/api/customers", async (CustomerEntity customer, LastikDbContext db) =>
{
    if (string.IsNullOrWhiteSpace(customer.Id))
    {
        customer.Id = $"CUST-{Random.Shared.Next(100, 999)}";
    }
    if (string.IsNullOrWhiteSpace(customer.RegisteredAt))
    {
        customer.RegisteredAt = DateTime.UtcNow.ToString("o");
    }
    db.Customers.Add(customer);
    await db.SaveChangesAsync();
    return Results.Created($"/api/customers/{customer.Id}", customer);
});

// 7. INQUIRIES & STOCK/PHOTO ALERTS API
app.MapGet("/api/inquiries", async (LastikDbContext db) =>
{
    var inquiries = await db.Inquiries.OrderByDescending(q => q.CreatedAt).ToListAsync();
    return Results.Ok(inquiries);
});

app.MapGet("/api/inquiries/{id}", async (string id, LastikDbContext db) =>
{
    var inquiry = await db.Inquiries.FirstOrDefaultAsync(q => q.Id == id);
    return inquiry != null ? Results.Ok(inquiry) : Results.NotFound();
});

app.MapPost("/api/inquiries", async (InquiryEntity inquiry, LastikDbContext db) =>
{
    if (string.IsNullOrWhiteSpace(inquiry.Id))
    {
        inquiry.Id = $"INQ-{Random.Shared.Next(100, 999)}";
    }
    if (string.IsNullOrWhiteSpace(inquiry.CreatedAt))
    {
        inquiry.CreatedAt = DateTime.UtcNow.ToString("o");
    }
    db.Inquiries.Add(inquiry);
    await db.SaveChangesAsync();
    return Results.Created($"/api/inquiries/{inquiry.Id}", inquiry);
});

app.Run();

public record OrderRevisionDto(string? DeliveryType, string? AppointmentDate, string? TimeSlot, string? BayLift);
