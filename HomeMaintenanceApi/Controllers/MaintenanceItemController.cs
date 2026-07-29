using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using MyApp.Services;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace MyApp.Namespace
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class MaintenanceItemController : ControllerBase
    {
        private readonly IMaintenanceItemService _maintenanceItemService;

        public MaintenanceItemController(IMaintenanceItemService maintenanceItemService)
        {
            _maintenanceItemService = maintenanceItemService;
        }

        [HttpGet]
        public async Task<IActionResult> GetMaintenanceItems()
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
            var maintenanceItems = await _maintenanceItemService.GetAllAsync(userId);

            return Ok(maintenanceItems);
        }
    }
}
