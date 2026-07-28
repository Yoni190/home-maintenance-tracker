namespace MyApp.Services;

public interface IAuthService
{
    Task RegisterAsync (RegisterDto dto);
    Task<bool> LoginAsync(LoginDto dto);
}