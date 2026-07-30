using Microsoft.EntityFrameworkCore;

namespace MyApp.Services;

public class DashboardService : IDashboardService
{
    private readonly AppDbContext _db;

    public DashboardService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<DashboardDto> GetDashboardAsync(int userId)
    {
        var today = DateTime.UtcNow.Date;
        var endOfWeek = today.AddDays(7);

        var items = await _db.MaintenanceItems
            .AsNoTracking()
            .Where(x => x.UserId == userId)
            .ToListAsync();

        var dashboard = new DashboardDto
        {
            Summary = new DashboardSummaryDto
            {
                TotalItems = items.Count,
                OverdueItems = items.Count(x =>
                    x.NextDue.HasValue &&
                    x.NextDue.Value.Date < today),

                DueToday = items.Count(x =>
                    x.NextDue.HasValue &&
                    x.NextDue.Value.Date == today),

                DueThisWeek = items.Count(x =>
                    x.NextDue.HasValue &&
                    x.NextDue.Value.Date >= today &&
                    x.NextDue.Value.Date <= endOfWeek)
            },

            Upcoming = items
                .Where(x => x.NextDue.HasValue && x.NextDue.Value.Date >= today)
                .OrderBy(x => x.NextDue)
                .Take(5)
                .Select(x => new DashboardItemDto
                {
                    Id = x.Id,
                    Title = x.Title,
                    NextDue = x.NextDue!.Value,
                    DaysRemaining = (x.NextDue.Value.Date - today).Days
                })
                .ToList(),

            Overdue = items
                .Where(x => x.NextDue.HasValue && x.NextDue.Value.Date < today)
                .OrderBy(x => x.NextDue)
                .Take(5)
                .Select(x => new DashboardItemDto
                {
                    Id = x.Id,
                    Title = x.Title,
                    NextDue = x.NextDue!.Value,
                    DaysRemaining = (x.NextDue.Value.Date - today).Days
                })
                .ToList(),
        };

        return dashboard;
    }
}