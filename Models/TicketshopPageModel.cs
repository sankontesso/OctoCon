namespace OctoCon.Web.Models;

public class TicketshopPageModel
{
    public bool TicketsAvailable { get; set; }
    public string StatusMessage { get; set; } = string.Empty;
    public string? TicketProviderUrl { get; set; }
    public string TicketProviderName { get; set; } = "Ticket Tailor";
}
