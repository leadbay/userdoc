# Export

Export leads from any tab to use them outside Leadbay — in your CRM, email tool, or spreadsheet.

<figure><img src="../.gitbook/assets/screenshot-export.png" alt=""><figcaption><p>Exporting leads</p></figcaption></figure>

---

## How to Export

1. Select leads using the checkboxes in any tab (Discover, My leads, or Campaign)
2. Click **Export** in the toolbar
3. Choose **Leads** or **Contacts**

### CSV Export

Each choice downloads one CSV file:

- **Leads** (`leads_<timestamp>.csv`): Leadbay ID, CRM ID, company name, sector, size, website, location, description, status, score, AI score boost, SIREN, social media links (LinkedIn, Twitter, Facebook, Instagram, TikTok, Crunchbase), one answer column and one score column per qualification question, and one column per custom field
- **Contacts** (`contacts_<timestamp>.csv`): lead ID and name, first name, last name, email, phone, LinkedIn profile, job title, address, and one column per custom field

The contacts file includes every contact your organization holds for the selected leads, enriched or not.

When you export from an enrichment run (the **Enrichment #id** view), an **Export settings** dialog first offers to mark the selected leads as "Wanted".

### Map Export

The selection toolbar no longer has a **Map** button: on the web, it offers only **Qualify**, **Enrich**, **Campaign** and **Export**.

---

## What Happens After Export

- Leads exported from **Discover** move to **My leads**. This is expected — they've entered your pipeline.
- Leads already in **My leads** stay where they are after export.
- The **Export** menu only downloads files; it does not push leads to your CRM through [Zapier](data-sources.md).

{% hint style="info" %}
If leads seem to "disappear" from Discover after export, check My leads — that's where they went.
{% endhint %}
