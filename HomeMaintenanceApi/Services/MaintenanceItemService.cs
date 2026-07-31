using Microsoft.EntityFrameworkCore;

namespace MyApp.Services;

public class MaintenanceItemService : IMaintenanceItemService
{
    private readonly AppDbContext _db;

    public MaintenanceItemService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<IEnumerable<MaintenanceItemDto>> GetAllAsync(int userId)
    {
        return await _db.MaintenanceItems
                    .Where(m => m.UserId == userId)
                    .Include(m => m.Category)
                    .Select(m => new MaintenanceItemDto
                    {
                        Id = m.Id,
                        Title = m.Title,
                        Descritpion = m.Description,
                        CategoryName = m.Category.Name,
                        FrequencyDays = m.FrequencyDays,
                        LastCompleted = m.LastCompleted,
                        NextDue = m.NextDue
                    })
                    .ToListAsync();
    }

    public async Task<MaintenanceItem?> GetByIdAsync(int id, int userId)
    {
        return await _db.MaintenanceItems
            .AsNoTracking()
            .FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId);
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

        var hasActiveSubscription = await _db.Subscriptions.AnyAsync(s =>
            s.UserId == userId &&
            s.IsActive &&
            s.ExpiresAt > DateTime.UtcNow);

        if(!hasActiveSubscription)
        {
            var itemCount = await _db.MaintenanceItems.CountAsync(item =>
                item.UserId == userId);

            if(itemCount >= 3)
                throw new Exception("Free accounts can only create up to 3 maintenance items. Upgrade to premium.");
        }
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

    public async Task UpdateAsync(int id, UpdateMaintenanceItemDto dto, int userId)
    {
        var item = await _db.MaintenanceItems
            .FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId);

        if (item == null)
            throw new Exception("Maintenance item not found.");

        //TODO: DRY
        if(dto.Title is not null)
            item.Title = dto.Title;

        if(dto.Description is not null)
            item.Description = dto.Description;

        if(dto.FrequencyDays.HasValue)
            item.FrequencyDays = dto.FrequencyDays.Value;

        if(dto.CategoryId.HasValue)
            item.CategoryId = dto.CategoryId.Value;

        await _db.SaveChangesAsync();
    }

    public async Task CompleteAsync(int id, int userId)
    {
        var item = await _db.MaintenanceItems
            .FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId);

        if (item == null)
            throw new Exception("Maintenance item not found.");

        var completedAt = DateTime.UtcNow;

        item.LastCompleted = completedAt;
        item.NextDue = completedAt.AddDays(item.FrequencyDays);

        await _db.SaveChangesAsync();
    }

    public async Task DeleteAsync(int id, int userId)
    {
        var item = await _db.MaintenanceItems
            .FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId);

        if(item == null)
            throw new Exception("Maintenance item not found.");

        _db.MaintenanceItems.Remove(item);
        await _db.SaveChangesAsync();
    }
}