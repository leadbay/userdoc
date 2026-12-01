# Data Sources

Leadbay works best when it knows about your past leads. Import your CRM data via CSV files or connect tools via Zapier.

---

## Import a CSV File

{% hint style="info" %}
Imports are only available to admin users.
{% endhint %}

### During Onboarding

When you sign up, you can attach a CSV or Excel file with your past leads; it is optional. See [Onboarding](onboarding.md) for the step-by-step.

### Adding More Data Later

From the left menu, open **Data** (admins only). The page has three sections: **Connectors**, **Data sources** and **Custom fields**. In **Data sources**, click **Add new data sources**. Unlike sign-up, this import lets you check the mapping:

1. **Upload your CSV** — any file with company data (name, location, status, etc.)
2. **Map fields** — Leadbay auto-detects columns. Verify or correct the mapping.
3. **Map statuses** — Tell Leadbay which of your status values mean won, lost, wanted, etc.

**Tips:**

- The **Status** field is the most important: it tells the AI which leads performed well
- More data = better recommendations, but even a small file helps
- You can import multiple files over time

### Importing Only Contacts

If you want to add personal contact data (phones, emails) for existing leads without changing their status: during import, skip the status column mapping and leave the default status empty. Your contact data will be added to Lead Profiles without affecting statuses.

### Custom Fields

You can define custom fields for additional data specific to your business (e.g., product line, contract type). In the **Custom fields** section of **Data**, click **Add a field**, give it a **Field name** and pick its **Field type**: Text, Number, Amount, Date, Date and time, or External ID. Then map it during your next import.

---

## Zapier Connection

Zapier automates data flow between Leadbay and thousands of other apps — including your CRM.

### Enable the Connection

1. Open the Leadbay-Zapier invitation: [Leadbay Zapier Invitation](https://zapier.com/developer/public-invite/186700/31de3445b74ad2736aa150f9f07f4bd3/)
2. Click **Accept Invite and Build a Zap**

### Import Data to Leadbay (CRM → Leadbay)

1. Go to [Zapier](https://zapier.com/app/zaps) → **Create** → **New Zap**
2. **Trigger**: select your CRM (e.g., HubSpot, Salesforce) and pick an event (new company, status change)
3. **Action**: search for **Leadbay**, sign in when prompted
4. Map your CRM fields to Leadbay fields (name, location, status, etc.)
5. Click **Publish**

### Export Data from Leadbay (Leadbay → CRM)

1. Go to [Zapier](https://zapier.com/app/zaps) → **Create** → **New Zap**
2. **Trigger**: search for **Leadbay**, pick the export event
3. **Action**: select your CRM and choose "Create Company" (or equivalent)
4. Map Leadbay fields to your CRM columns
5. Click **Publish**

{% hint style="warning" %}
The Leadbay trigger fires when leads are exported to the Zapier connector. The **Export** menu of the web app only downloads CSV files, so it does not fire this trigger.
{% endhint %}

{% hint style="info" %}
You only need to authorize the Leadbay-Zapier connection once. After that, all your Zaps can use it.
{% endhint %}

---

## Connectors

The **Connectors** section of **Data** lists your connected Zapier and SFTP apps. For each one, **Edit connector** lets you change its name, its **Status mapping** and its **Owners mapping**, and the delete icon (**Remove this connector**) asks you to confirm with **Disconnect**. **Add new integration** adds a connector.

---

## SFTP Connection

For automated, recurring imports, Leadbay can connect directly to an SFTP server and sync a CSV file. The connector detects file changes and only re-imports when the content is updated.

{% content-ref url="sftp-connector.md" %}
[sftp-connector.md](sftp-connector.md)
{% endcontent-ref %}
