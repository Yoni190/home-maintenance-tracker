namespace MyApp.Services;
using Microsoft.EntityFrameworkCore;

public class CategoriesService : ICategoriesService
{
    private readonly AppDbContext _db;

    public CategoriesService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<IEnumerable<Category>> GetAllAsync(int userId)
    {
        return await _db.Categories
                    .Where(c => c.UserId == userId)
                    .ToListAsync();
    }

    public async Task<Category?> GetByIdAsync(int id, int userId)
    {
        return await _db.Categories
            .AsNoTracking()
            .FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId);
    }

    public async Task CreateAsync(CreateCategoryDto dto, int userId)
    {
        var categoryExists = await _db.Categories.AnyAsync(c => 
            c.UserId == userId &&
            c.Name == dto.Name);

        if(categoryExists)
            throw new Exception("Category already exists");

        var hasActiveSubscription = await _db.Subscriptions.AnyAsync(s =>
            s.UserId == userId &&
            s.IsActive &&
            s.ExpiresAt > DateTime.UtcNow);

        if(!hasActiveSubscription)
        {
            var categoryCount = await _db.Categories.CountAsync(c =>
                c.UserId == userId);

            if (categoryCount >= 3)
                throw new Exception("Free accounts can only create up to 3 categories. Upgrade to premium");
        }

        var category = new Category
        {
            Name = dto.Name,
            UserId = userId
        };

        _db.Categories.Add(category);
        await _db.SaveChangesAsync();
    }

    public async Task UpdateAsync(int id, UpdateCategoryDto dto, int userId)
    {
        var category = await _db.Categories
            .FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId);

        if (category == null)
            throw new Exception("Category not found.");

        if(dto.Name is not null)
            category.Name = dto.Name;

        await _db.SaveChangesAsync();
    }

    public async Task DeleteAsync(int id, int userId)
    {
        var category = await _db.Categories.FirstOrDefaultAsync(c =>
            c.UserId == userId &&
            c.Id == id);

        if(category == null)
            throw new Exception("Category not found");

        _db.Categories.Remove(category);
        await _db.SaveChangesAsync();
    }
}