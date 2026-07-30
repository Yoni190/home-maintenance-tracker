public class UpdateMaintenanceItemDto
{
    public string? Title { get; set; } = string.Empty;
    public string? Description { get; set; } = string.Empty;
    public int? FrequencyDays { get; set; }
    public int? CategoryId { get; set; }
}