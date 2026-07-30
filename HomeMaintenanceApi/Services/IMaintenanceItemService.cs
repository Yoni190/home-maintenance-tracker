namespace MyApp.Services;

public interface IMaintenanceItemService
{
    Task <IEnumerable<MaintenanceItem>> GetAllAsync(int userID);
    Task CreateAsync(CreateMaintenanceItemDto dto, int userId);
    Task UpdateAsync(int id, UpdateMaintenanceItemDto dto, int userId);
    Task DeleteAsync(int id, int userId);
}