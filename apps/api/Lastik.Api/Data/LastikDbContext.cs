using Microsoft.EntityFrameworkCore;
using Lastik.Api.Models;

namespace Lastik.Api.Data;

public class LastikDbContext : DbContext
{
    public LastikDbContext(DbContextOptions<LastikDbContext> options) : base(options)
    {
    }

    public DbSet<TireProductEntity> Tires => Set<TireProductEntity>();
    public DbSet<ProductVariantEntity> Variants => Set<ProductVariantEntity>();
    public DbSet<TireHotelEntity> HotelRecords => Set<TireHotelEntity>();
    public DbSet<AppointmentEntity> Appointments => Set<AppointmentEntity>();
    public DbSet<ServiceLogEntity> ServiceLogs => Set<ServiceLogEntity>();
    public DbSet<OrderEntity> Orders => Set<OrderEntity>();
    public DbSet<OrderItemEntity> OrderItems => Set<OrderItemEntity>();
    public DbSet<CustomerEntity> Customers => Set<CustomerEntity>();
    public DbSet<InquiryEntity> Inquiries => Set<InquiryEntity>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Tires
        modelBuilder.Entity<TireProductEntity>(b =>
        {
            b.ToTable("tires");
            b.HasKey(t => t.Id);
            b.HasMany(t => t.Variants)
             .WithOne()
             .HasForeignKey(v => v.TireProductId)
             .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<ProductVariantEntity>(b =>
        {
            b.ToTable("tire_variants");
            b.HasKey(v => v.Id);
        });

        // Hotel
        modelBuilder.Entity<TireHotelEntity>(b =>
        {
            b.ToTable("hotel_records");
            b.HasKey(h => h.Id);
            b.HasIndex(h => h.PlateNumber);
        });

        // Appointments
        modelBuilder.Entity<AppointmentEntity>(b =>
        {
            b.ToTable("appointments");
            b.HasKey(a => a.Id);
            b.HasIndex(a => a.AppointmentDate);
            b.HasIndex(a => a.PlateNumber);
        });

        // Service Logs
        modelBuilder.Entity<ServiceLogEntity>(b =>
        {
            b.ToTable("service_logs");
            b.HasKey(s => s.Id);
            b.HasIndex(s => s.PlateNumber);
        });

        // Orders & Order Items
        modelBuilder.Entity<OrderEntity>(b =>
        {
            b.ToTable("orders");
            b.HasKey(o => o.OrderNumber);
            b.HasIndex(o => o.PlateNumber);
            b.HasIndex(o => o.CustomerPhone);
            b.HasMany(o => o.Items)
             .WithOne()
             .HasForeignKey(i => i.OrderNumber)
             .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<OrderItemEntity>(b =>
        {
            b.ToTable("order_items");
            b.HasKey(i => i.Id);
        });

        // Customers
        modelBuilder.Entity<CustomerEntity>(b =>
        {
            b.ToTable("customers");
            b.HasKey(c => c.Id);
            b.HasIndex(c => c.Phone);
        });

        // Inquiries & Requests
        modelBuilder.Entity<InquiryEntity>(b =>
        {
            b.ToTable("inquiries");
            b.HasKey(q => q.Id);
            b.HasIndex(q => q.CustomerPhone);
            b.HasIndex(q => q.Status);
        });
    }
}
