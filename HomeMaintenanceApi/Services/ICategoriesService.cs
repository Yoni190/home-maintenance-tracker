namespace MyApp.Services;

public interface ICategoriesService
{
    Task<IEnumerable<Category>> GetAllAsync();
    Task CreateAsync(CreateCategoryDto dto);
}