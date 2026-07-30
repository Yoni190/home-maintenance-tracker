public class DashboardItemDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public DateTime NextDue { get; set; }
    public int DaysRemaining { get; set; }
}