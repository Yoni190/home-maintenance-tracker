namespace MyApp.Services;
using Microsoft.EntityFrameworkCore;

public class CategoriesService : ICategoriesService
{
    private readonly AppDbContext _db;

    public CategoriesService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<IEnumerable<Category>> GetAllAsync()
    {
        return await _db.Categories.ToListAsync();
    }
}