namespace MyApp.Services;

public interface IMaintenanceItemService
{
    Task <IEnumerable<MaintenanceItem>> GetAllAsync(int userID);
    Task CreateAsync(CreateMaintenanceItemDto dto, int userId);
}