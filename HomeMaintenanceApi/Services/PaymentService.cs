using Microsoft.Extensions.Options;
using MyApp.Configuration;
using System.Net.Http.Headers;
using System.Text;
using Microsoft.EntityFrameworkCore;

public class PaymentService
{
    private readonly IHttpClientFactory _httpClientFactory;
    private readonly MoyasarSettings _settings;
    private readonly AppDbContext _db;

    public PaymentService(
        IHttpClientFactory httpClientFactory,
        IOptions<MoyasarSettings> settings,
        AppDbContext db)
    {
        _httpClientFactory = httpClientFactory;
        _settings = settings.Value;
        _db = db;
    }
    public async Task<PaymentResult> VerifyPaymentAsync(int userId, string paymentId)
    {
        var client = _httpClientFactory.CreateClient();

        var auth = Convert.ToBase64String(
            Encoding.ASCII.GetBytes($"{_settings.SecretKey}:"));

        client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Basic", auth);

        var response = await client.GetAsync(
            $"https://api.moyasar.com/v1/payments/{paymentId}");

        if (!response.IsSuccessStatusCode)
        {
            return new PaymentResult
            {
                Success = false,
                Message = "Unable to verify payment."
            };
        }

        var payment =
            await response.Content.ReadFromJsonAsync<MoyasarPaymentResponse>();


        if (payment == null)
        {
            return new PaymentResult
            {
                Success = false,
                Message = "Payment not found."
            };
        }

        var existingSubscription = await _db.Subscriptions
            .FirstOrDefaultAsync(s => s.PaymentId == payment.Id);

        if (existingSubscription != null)
        {
            return new PaymentResult
            {
                Success = true,
                Message = "Payment has already been verified."
            };
        }

        if (payment.Status != "paid")
        {
            return new PaymentResult
            {
                Success = false,
                Message = "Payment has not been completed."
            };
        }

        if (payment.Amount != 2900)
        {
            return new PaymentResult
            {
                Success = false,
                Message = "Incorrect payment amount."
            };
        }

        if (payment.Currency != "SAR")
        {
            return new PaymentResult
            {
                Success = false,
                Message = "Invalid currency."
            };
        }

        var subscription = new Subscription
        {
            UserId = userId,
            StartedAt = DateTime.UtcNow,
            ExpiresAt = DateTime.UtcNow.AddMonths(1),
            Amount = payment.Amount / 100m,
            PaymentId = payment.Id,
            IsActive = true
        };

        _db.Subscriptions.Add(subscription);

        await _db.SaveChangesAsync();

        return new PaymentResult
        {
            Success = true,
            Message = "Subscription activated."
        };
    }
}