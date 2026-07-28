using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using MyApp.Services;

namespace MyApp.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;

        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterDto dto)
        {
            try {
                await _authService.RegisterAsync(dto);

                return Ok(new
                {
                    message = "User Registered successfully."
                });
            } catch (Exception ex){
                return BadRequest(new
                {
                    message = ex.Message
                });
            }
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto dto)
        {
            try {
                var token = await _authService.LoginAsync(dto);

                return Ok(new
                {
                    token = token
                });
            } catch (Exception ex) {
                return Unauthorized(new
                {
                    message = ex.Message
                });
            }
        }
    }
}
