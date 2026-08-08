namespace OctoCon.Web.Models;

public class FaqItem
{
    public string Question { get; set; } = string.Empty;
    public string AnswerHtml { get; set; } = string.Empty;
}

public class FaqCategory
{
    public string Title { get; set; } = string.Empty;
    public List<FaqItem> Items { get; set; } = new();
}

public class FaqRule
{
    public string IconKey { get; set; } = string.Empty;
    public string TextHtml { get; set; } = string.Empty;
}

public class FaqPageModel
{
    public List<FaqRule> Rules { get; set; } = new();
    public List<FaqCategory> Categories { get; set; } = new();
}
