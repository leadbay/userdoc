# Lenses

Lenses are saved filter configurations that define which leads you see. Each lens targets a specific market segment — by sector, location, company size, or keywords.

Lenses also power AI recommendations: the system learns from your likes and wins to suggest increasingly relevant leads.

---

## Choosing a Lens

The **Lenses** selector appears at the top of the side panel next to the Discover table. It is hidden in My leads and Campaign, and while a lead profile is open. Pick a lens from the dropdown to instantly load its filters and recommendations. A red warning icon marks a lens whose filters are too restrictive.

<figure><img src="../.gitbook/assets/screenshot-lenses.png" alt=""><figcaption><p>Lens selector</p></figcaption></figure>

Whatever filters you change remain attached to the currently selected lens. Switch lenses and the parameters change with it.

---

## Organization Lenses vs Private Lenses

There are two types of lenses:

| Type | Visibility | Who can edit |
|------|-----------|--------------|
| **Organization lenses** | Shared with all team members | Admins |
| **Private lenses** | Only visible to you | You |

The lens you are using is marked **Current**. An admin can make a private lens public, turning it into an organization lens, if the team should share it.

---

## Creating and Managing Lenses

Click the lens settings icon (gear) to open the lens management panel.

From here you can:

- **Create a new lens**: type a name and click +
- **Edit** a lens (pencil icon): rename it, and turn **Product Specific Lens** and **Headquarters only** on or off
- **Delete** a lens (trash icon); you cannot delete the lens you are using
- **Make this lens public** (arrow up icon, admins only): share a private lens with the organization
- **Make this lens private** (arrow down icon, admins only): turn an organization lens back into a private one

### Draft Lenses

If the current lens is **read-only** (e.g., the default organization lens when you're not an admin), you can click **Create draft lens** to make an editable copy. Adjust filters in your draft; an admin can then make it public.

---

## Lens Filters

Filters define which leads match a lens. Anything Leadbay knows about a company can be a filter criteria.

### Available Filter Types

| Filter | Example |
|--------|---------|
| **Location** | Paris, Lyon, Occitanie |
| **Sector** | Financial Services, Agriculture |
| **Size** | 10–200 employees |
| **Keywords** | SaaS, B2B, renewable energy |

### How Filters Combine

**Within the same filter type** (e.g., multiple sectors): Leadbay uses **OR** logic. A lead matching *any* of the selected sectors qualifies.

**Across different filter types** (e.g., sector + size): Leadbay uses **AND** logic. A lead must match *all* filter types.

**Example:** Sectors = `Financial Services, Agriculture` + Size = `50-100`
- A bank with 75 employees: **matches** (Financial Services AND 50-100)
- A farm with 200 employees: **does not match** (Agriculture but NOT 50-100)
- A tech company with 80 employees: **does not match** (NOT Financial Services or Agriculture)

---

## How Lenses Affect AI Recommendations

The system learns from:

- Leads you **liked**
- Leads marked as **won**
- Your **qualification question** answers

By default, a lens learns from your whole organization's leads. Turn on **Product Specific Lens** (pencil icon) to make a lens learn only from the past won and lost leads associated with its product.

The result is a relevance **score (0–99)** for each lead, ranked among the leads of the active lens. Switch lenses and scores change because each lens ranks a different set of leads.

{% hint style="info" %}
If you sell multiple products to different markets, create one lens per product/segment and turn on **Product Specific Lens** for each. This gives each segment its own AI model and recommendations.
{% endhint %}
