public class MaintenanceItemDto
{
    public int Id { get; set; }
    public string Title { get; set; }
    public string Descritpion { get; set; }
    public string CategoryName { get; set; }
    public int FrequencyDays { get; set; }
    public DateTime? LastCompleted { get; set; }
    public DateTime? NextDue { get; set; }
}