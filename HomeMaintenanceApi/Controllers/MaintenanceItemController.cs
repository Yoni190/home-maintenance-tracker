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

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var item = await _maintenanceItemService.GetByIdAsync(id, userId);

            if(item == null)
                return NotFound();

            return Ok(item);
        }

        [HttpPost]
        public async Task<IActionResult> CreateMaintenanceItem(CreateMaintenanceItemDto dto)
        {
            try {
                var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

                await _maintenanceItemService.CreateAsync(dto, userId);

                return Ok(new
                {
                    message = "Maintenance item created successfully."
                });
            } catch (Exception ex) {
                return BadRequest(new
                {
                    message = ex.Message
                });
            }
        }

        [HttpPatch("{id}")]
        public async Task<IActionResult> UpdateMaintenanceItem(int id, UpdateMaintenanceItemDto dto)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            await _maintenanceItemService.UpdateAsync(id, dto, userId);

            return NoContent();
        }

        [HttpPost("{id}/complete")]
        public async Task<IActionResult> Complete(int id)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            await _maintenanceItemService.CompleteAsync(id, userId);

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteMaintenanceItem(int id)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            await _maintenanceItemService.DeleteAsync(id, userId);

            return NoContent();
        }
    }
}
