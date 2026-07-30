using Microsoft.EntityFrameworkCore;

namespace MyApp.Services;
public class SubscriptionService
{
    private readonly AppDbContext _db;

    public SubscriptionService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<SubscriptionStatusDto> GetStatusAsync(int userId)
    {
        var subscription = await _db.Subscriptions
            .Where(s => s.UserId == userId && s.IsActive)
            .OrderByDescending(s => s.ExpiresAt)
            .FirstOrDefaultAsync();

        if (subscription == null)
        {
            return new SubscriptionStatusDto
            {
                IsSubscribed = false,
                ExpiresAt = null
            };
        }

        // Subscription expired
        if (subscription.ExpiresAt <= DateTime.UtcNow)
        {
            subscription.IsActive = false;
            await _db.SaveChangesAsync();

            return new SubscriptionStatusDto
            {
                IsSubscribed = false,
                ExpiresAt = subscription.ExpiresAt
            };
        }

        return new SubscriptionStatusDto
        {
            IsSubscribed = true,
            ExpiresAt = subscription.ExpiresAt
        };
    }
}