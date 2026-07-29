public class CreateMaintenanceItemDto
{
    public string Title { get; set; } = "";
    public string Description { get; set; } = "";
    public int FrequencyDays { get; set; }
    public int CategoryId { get; set; }
}