public interface IDashboardService
{
    Task<DashboardDto> GetDashboardAsync(int userId);
}