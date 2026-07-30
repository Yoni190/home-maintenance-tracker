public class User
{
    public int Id { get; set; }
    public string FirstName { get; set; }
    public string LastName { get; set; }
    public string Email { get; set; }
    public string PasswordHashed { get; set; }
    public ICollection<Category> Categories { get; set; } = new List<Category>();

    public ICollection<MaintenanceItem> MaintenanceItems { get; set; } = new List<MaintenanceItem>();
    public ICollection<Subscription> Subscriptions { get; set; } = new List<Subscription>();
}