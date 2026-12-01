# Team & Organization

Manage your organization settings and team members from the left menu.

---

## Organization Info

In the left menu, go to **My organization**. Only admins see it.

<figure><img src="../.gitbook/assets/screenshot-team-organization.png" alt=""><figcaption><p>Organization settings</p></figcaption></figure>

Here you can:

- View and update your **organization name**
- Delete the organization from **Danger zone** → **Remove organization**

---

## Team Members

The Members section shows all members and a seats counter (e.g. *"12 more seats available"* or *"Unlimited seats"*). When no seats are left, it says so and the **Add new member** button becomes **Manage my subscription**. Each row contains:

| Column | Description |
|--------|-------------|
| **Name** | Display name |
| **Email** | Login email |
| **Verified** | Whether the user confirmed their email |
| **Role** | Admin, Member or Manager |
| **Manager** | The user's manager (set from the row's action menu) |

### Adding Members

Click **+ Add new member** to invite someone by email. The dialog asks for:

1. **Email**
2. A **Role** — `Admin` or `Member` (with a one-line description of what each can do)

To assign a manager, wait until the person has joined, then use **Update the user's manager** in their row's action menu.

The invitee receives an email invitation to join your organization.

### Roles

| Role | Capabilities |
|------|-------------|
| **Admin** | Full access: manage team, organization settings, Taste profile, Data, billing, lenses |
| **Member** | Use Leadbay: discover, like, enrich, export, run campaigns. Cannot manage org settings or billing |
| **Manager** | A Member who is the manager of one or more other members. Doesn't change app permissions — only changes who shows up under whom. In the [Manager Dashboard](manager-dashboard.md), a manager who is not an admin sees only their own data; an admin who is also a manager can show only the users they manage |

Use the action menu (three dots) on each row to change a member's role (**Upgrade to admin role** / **Downgrade to user role**), set/change their manager (**Update the user's manager**), or remove them (**Delete user**). For a pending invitation, the menu offers **Cancel member invitation**. The **Owners mapping** button next to **Add new member** matches each member with the owner names found in your connector data.

{% hint style="info" %}
Only admins can import data, manage billing, and change organization settings.
{% endhint %}
