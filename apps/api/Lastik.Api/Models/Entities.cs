namespace Lastik.Api.Models;

public class TireProductEntity
{
    public string Id { get; set; } = string.Empty;
    public string Brand { get; set; } = string.Empty;
    public string PatternName { get; set; } = string.Empty;
    public string Category { get; set; } = "passenger"; // passenger, suv, light_truck
    public string Season { get; set; } = "winter"; // summer, winter, all_season
    public int Width { get; set; }
    public int Ratio { get; set; }
    public int RimDiameter { get; set; }
    public string LoadIndex { get; set; } = string.Empty;
    public string SpeedRating { get; set; } = string.Empty;
    public bool IsEVReady { get; set; }
    public bool IsRunFlat { get; set; }
    public bool IsXL { get; set; }
    public bool Has3PMSF { get; set; }
    public bool IsDomestic { get; set; }
    public string FuelEfficiency { get; set; } = "C";
    public string WetGrip { get; set; } = "B";
    public int NoiseDb { get; set; } = 71;
    public int NoiseClass { get; set; } = 2;
    public string EprelCode { get; set; } = string.Empty;
    public int WarrantyYears { get; set; } = 2;
    public string StockCode { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;

    public List<ProductVariantEntity> Variants { get; set; } = new();
}

public class ProductVariantEntity
{
    public string Id { get; set; } = string.Empty;
    public string TireProductId { get; set; } = string.Empty;
    public int DotYear { get; set; }
    public decimal Price { get; set; }
    public decimal? OldPrice { get; set; }
    public int Stock { get; set; }
    public string Sku { get; set; } = string.Empty;
}

public class TireHotelEntity
{
    public string Id { get; set; } = string.Empty;
    public string PlateNumber { get; set; } = string.Empty;
    public string CustomerName { get; set; } = string.Empty;
    public string CustomerPhone { get; set; } = string.Empty;
    public string VehicleBrandModel { get; set; } = string.Empty;
    public string StorageLocation { get; set; } = string.Empty;
    public string SeasonType { get; set; } = "winter";
    public string TireBrandModel { get; set; } = string.Empty;
    public string TireSize { get; set; } = string.Empty;
    public int DotYear { get; set; }
    public bool HasRims { get; set; }
    public decimal FrontLeftMm { get; set; }
    public decimal FrontRightMm { get; set; }
    public decimal RearLeftMm { get; set; }
    public decimal RearRightMm { get; set; }
    public string IntakeDate { get; set; } = string.Empty;
    public string EstimatedReturnDate { get; set; } = string.Empty;
    public string Status { get; set; } = "stored"; // stored, ready_for_pickup, delivered
    public string ConditionNotes { get; set; } = string.Empty;
    public string QrCode { get; set; } = string.Empty;
}

public class AppointmentEntity
{
    public string Id { get; set; } = string.Empty;
    public string PlateNumber { get; set; } = string.Empty;
    public string CustomerName { get; set; } = string.Empty;
    public string CustomerPhone { get; set; } = string.Empty;
    public string ServiceType { get; set; } = string.Empty;
    public string AppointmentDate { get; set; } = string.Empty;
    public string TimeSlot { get; set; } = string.Empty;
    public string BayLift { get; set; } = "Lift 1 (Hızlı Montaj)";
    public string TechnicianName { get; set; } = "Mehmet Usta";
    public string Status { get; set; } = "pending"; // pending, in_progress, completed, cancelled
    public string Notes { get; set; } = string.Empty;
    public decimal TotalAmount { get; set; }
    public bool IsHotelCustomer { get; set; }
}

public class ServiceLogEntity
{
    public string Id { get; set; } = string.Empty;
    public string Date { get; set; } = string.Empty;
    public string PlateNumber { get; set; } = string.Empty;
    public string OperationsPerformedJson { get; set; } = "[]";
    public string? TiresMounted { get; set; }
    public int? DotYear { get; set; }
    public int Mileage { get; set; }
    public string Technician { get; set; } = "Mehmet Usta";
    public decimal TotalAmount { get; set; }
    public string Notes { get; set; } = string.Empty;
}

public class OrderEntity
{
    public string OrderNumber { get; set; } = string.Empty;
    public string CreatedAt { get; set; } = string.Empty;
    public string CustomerName { get; set; } = string.Empty;
    public string CustomerPhone { get; set; } = string.Empty;
    public string PlateNumber { get; set; } = string.Empty;
    public string CarModel { get; set; } = string.Empty;
    public string DeliveryType { get; set; } = "workshop"; // workshop, shipping
    public string? AppointmentDate { get; set; }
    public string? TimeSlot { get; set; }
    public string? BayLift { get; set; }
    public string PaymentMethod { get; set; } = "cc"; // cc, eft, workshop_pay
    public string PaymentStatus { get; set; } = "paid"; // paid, pending_at_workshop, eft_pending
    public decimal TotalAmount { get; set; }
    public int Installment { get; set; } = 1;
    public string OrderStatus { get; set; } = "received"; // received, preparing, ready_for_service, completed, cancelled
    public string? Notes { get; set; }
    public string? RevisedAt { get; set; }

    public List<OrderItemEntity> Items { get; set; } = new();
}

public class OrderItemEntity
{
    public string Id { get; set; } = string.Empty;
    public string OrderNumber { get; set; } = string.Empty;
    public string ProductId { get; set; } = string.Empty;
    public string Brand { get; set; } = string.Empty;
    public string PatternName { get; set; } = string.Empty;
    public int DotYear { get; set; }
    public string Size { get; set; } = string.Empty;
    public int Quantity { get; set; }
    public decimal UnitPrice { get; set; }
    public bool WithAssembly { get; set; }
    public decimal AssemblyPricePerTire { get; set; }
}

public class CustomerEntity
{
    public string Id { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string RegisteredAt { get; set; } = string.Empty;
    public string VehiclesJson { get; set; } = "[]"; // JSON array of vehicle info
}

public class InquiryEntity
{
    public string Id { get; set; } = string.Empty;
    public string Type { get; set; } = "photo_consult"; // photo_consult, stock_alert, general_inquiry
    public string CustomerPhone { get; set; } = string.Empty;
    public string? PlateNumber { get; set; }
    public string? PhotoType { get; set; }
    public string? RequestedSize { get; set; }
    public string? RequestedPattern { get; set; }
    public int? RequestedDot { get; set; }
    public string? Notes { get; set; }
    public string Status { get; set; } = "pending_review"; // pending_review, active, resolved
    public string CreatedAt { get; set; } = string.Empty;
}
