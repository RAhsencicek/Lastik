using Microsoft.EntityFrameworkCore;
using Lastik.Api.Data;
using Lastik.Api.Models;

var builder = WebApplication.CreateBuilder(args);

// Add CORS for Web (5173) and Admin (5174)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowLocalFrontends", policy =>
    {
        policy.WithOrigins("http://localhost:5173", "http://localhost:5174", "http://127.0.0.1:5173", "http://127.0.0.1:5174")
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

app.Run();
