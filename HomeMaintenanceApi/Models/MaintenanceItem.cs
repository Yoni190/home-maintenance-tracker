public class MaintenanceItem
{
    public int Id { get; set; }
    public string Title { get; set; }
    public string Description { get; set; }
    public int FrequencyDays { get; set; }
    public DateTime LastCompleted { get; set; }
    public DateTime NextDue { get; set; }
    
}