# Taste profile

**Taste profile** defines what a good lead is for your organization. The AI uses it to qualify leads by answering custom questions about each company. It helps you focus on leads that truly match your ICP without manual research.

---

## How It Works

1. An admin defines your company context, ideal buyer profile, qualification questions and tags
2. When you qualify a lead, the AI analyzes it using public data, web insights, and your ICP description
3. Answers appear directly in lead profiles: Yes, Likely, No information, Unlikely or No
4. Answers factor into the lead score, pushing better-qualified leads higher

---

## Configuration

Open **Taste profile** from the left menu. Only admins see it.

<figure><img src="../.gitbook/assets/screenshot-ai-assistant.png" alt=""><figcaption><p>Taste profile configuration</p></figcaption></figure>

### Company Context

Fill in these fields to calibrate the AI:

| Field | What to enter |
|-------|---------------|
| **Company name** | Your company name |
| **Website** | Your company website URL |
| **Value proposition** | What you sell and to whom — be specific |
| **Prompt** | The kind of companies you are looking for (the same prompt as **Refine results**, below) |

The clearer your value proposition, the better the AI understands what makes a lead relevant.

### Ideal Buyer Profile

How the AI understands what makes a good and a bad lead: a **Summary**, a list of **Key characteristics** and a list of **Anti-patterns**.

### Tags to Match in Lead Profiles

Tags the AI looks for in each lead, each with a **Score**. Matching tags show in the lead profile and add to its score.

### Qualification Questions

Add up to **5 questions** that matter for your qualification process.

**Examples:**

- "Does this company use a CRM?"
- "Are they hiring salespeople?"
- "Do they operate in the construction sector?"
- "Is their revenue growing?"
- "Do they have an international presence?"

The AI answers each question when a lead is qualified, with **Qualify** in the lead profile or in bulk from the selection bar. Each qualification counts against your "Qualified leads" quota. Answers show as:

- **Yes** or **Likely**: positive signal
- **No information**: unknown / unclear
- **Unlikely** or **No**: negative signal

### AI Summary

There is no toggle to turn on: when Leadbay has an AI summary for a lead, its profile shows it, with **Quick summary**, **Worth pursuing?**, **Approach angle** and **Next step**, to suggest how to engage.

### Refine Results

In addition to qualification questions, admins can describe your ideal lead in free text using the **Refine results** button on Discover (or the **Prompt** field above). This works like a search instruction — tell the AI what kind of companies you are looking for, and it will adjust its recommendations accordingly.

The text prompt complements your filters and questions: filters set hard boundaries, questions qualify individual leads, and the text prompt guides the overall direction of recommendations.

<figure><img src="../.gitbook/assets/screenshot-taste-profile.png" alt="Refine results"><figcaption><p>Enter a text description to guide AI recommendations</p></figcaption></figure>

---

## Impact on Scoring

Qualification answers influence the lead score. Leads that answer positively to more of your questions rank higher. Combined with like/dislike signals and won deal history, this creates a multi-layered scoring system.

{% hint style="info" %}
Start with 2-3 questions and refine over time. Too many vague questions dilute the signal.
{% endhint %}
