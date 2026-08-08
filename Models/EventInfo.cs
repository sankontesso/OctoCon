namespace OctoCon.Web.Models;

public class EventInfo
{
    public string Name { get; set; } = "Octo'Con";
    public string Claim { get; set; } = "The Space For Everyone";
    public DateOnly Date { get; set; }
    public string Location { get; set; } = string.Empty;
    public string TimeRange { get; set; } = string.Empty;
    public string ContactEmail { get; set; } = string.Empty;
    public string PostalAddress { get; set; } = string.Empty;
    public string InstagramHandle { get; set; } = string.Empty;
    public string InstagramUrl { get; set; } = string.Empty;
    public IReadOnlyList<TopicItem> Topics { get; set; } = Array.Empty<TopicItem>();

    public string DateDisplay => Date.ToString("dd.MM.yyyy");
}

public class TopicItem
{
    public string Name { get; set; } = string.Empty;
    public string CloudColor { get; set; } = "lila";
}
