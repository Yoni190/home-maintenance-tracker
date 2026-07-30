public class DashboardDto
{
    public DashboardSummaryDto Summary { get; set; } = null!;
    public List<DashboardItemDto> Upcoming { get; set; } = new();
    public List<DashboardItemDto> Overdue { get; set; } = new();
}