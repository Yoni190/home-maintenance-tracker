namespace MyApp.Services;

public interface ICategoriesService
{
    Task<IEnumerable<Category>> GetAllAsync(int userId);
    Task<Category?> GetByIdAsync(int id, int userId);
    Task CreateAsync(CreateCategoryDto dto, int userId);
    Task UpdateAsync(int id, UpdateCategoryDto dto, int userId);
    Task DeleteAsync(int id, int userId);
}