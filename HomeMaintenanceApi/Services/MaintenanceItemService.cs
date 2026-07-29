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

    public async Task CreateAsync(CreateMaintenanceItemDto dto, int userId)
    {
        //Check if category belongs to the user
        var category = await _db.Categories
            .FirstOrDefaultAsync(c =>
                c.Id == dto.CategoryId &&
                c.UserId == userId);
        
        if(category == null)
            throw new System.Exception("Category not found.");

        var maintenanceItem = new MaintenanceItem
        {
            Title = dto.Title,
            Description = dto.Description,
            FrequencyDays = dto.FrequencyDays,
            CategoryId = dto.CategoryId,
            UserId = userId,
            LastCompleted = null,
            NextDue = null
        };

        _db.MaintenanceItems.Add(maintenanceItem);
        await _db.SaveChangesAsync();
    }
}