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

    public async Task CreateAsync(CreateCategoryDto dto)
    {
        var categoryExists = await _db.Categories.AnyAsync(c => c.Name == dto.Name);

        if(categoryExists)
            throw new Exception("Category already exists");

        var category = new Category
        {
            Name = dto.Name
        };

        _db.Categories.Add(category);
        await _db.SaveChangesAsync();
    }
}