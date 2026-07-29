using Microsoft.EntityFrameworkCore;

namespace MyApp.Services;

public class MaintenanceItemService : IMaintenanceItemService
{
    private readonly AppDbContext _db;

    public MaintenanceItemService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<IEnumerable<MaintenanceItem>> GetAllAsync(int userId)
    {
        return await _db.MaintenanceItems
                    .Where(m => m.UserId == userId)
                    .ToListAsync();
    }
}