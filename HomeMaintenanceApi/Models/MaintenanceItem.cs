public class MaintenanceItem
{
    public int Id { get; set; }
    public string Title { get; set; }
    public string Description { get; set; }
    public int FrequencyDays { get; set; }
    public DateTime? LastCompleted { get; set; }
    public DateTime? NextDue { get; set; }
    
    //Foreign Keys
    public int UserId { get; set; }
    public User User { get; set; } = null!;

    public int CategoryId { get; set; }
    public Category Category { get; set; } = null!;
}