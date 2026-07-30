using System.ComponentModel.DataAnnotations.Schema;

[Table("subscription")]
public class Subscription
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public User User { get; set; }
    public DateTime StartedAt { get; set; }
    public DateTime ExpiresAt { get; set; }
    public bool IsActive { get; set; }
    public string PaymentId { get; set; }
    public decimal Amount { get; set; }
}