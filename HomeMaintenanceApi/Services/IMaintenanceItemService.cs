namespace MyApp.Services;

public interface IMaintenanceItemService
{
    Task <IEnumerable<MaintenanceItemDto>> GetAllAsync(int userID);
    Task<MaintenanceItem?> GetByIdAsync(int id, int userId);
    Task CreateAsync(CreateMaintenanceItemDto dto, int userId);
    Task UpdateAsync(int id, UpdateMaintenanceItemDto dto, int userId);
    Task CompleteAsync(int id, int userId);
    Task DeleteAsync(int id, int userId);
}