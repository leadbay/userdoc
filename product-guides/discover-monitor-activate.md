# Discover, My leads & Campaign

Leadbay organizes your prospecting workflow into three tabs: **Discover**, **My leads** and **Campaign**. Each serves a distinct purpose in the lead lifecycle.

## The Lead Flow

```
Discover → Like → My leads → Campaign → Prospect
```

1. **Discover** surfaces new leads recommended by AI
2. You **like** the ones that match your target
3. As soon as you act on a lead (a like, a status, a note, a contact, a qualification, a prospecting action, a pause or an export), it moves to **My leads** for long-term tracking
4. You add the leads you want to work to a **Campaign** for daily prospecting
5. As you prospect (enrich contacts, send messages, plan meetings), leads move through statuses

---

## Discover

AI-recommended leads based on your ICP (Ideal Customer Profile), past wins, and like/dislike history.

<figure><img src="../.gitbook/assets/screenshot-discover-tab.png" alt=""><figcaption><p>Discover tab</p></figcaption></figure>

**What you see:**

| Column | Meaning |
|--------|---------|
| Liked | Heart to like the lead (pinned to the right) |
| New | Green dot: new lead, not yet seen |
| Company | Company name |
| Location | City / region |
| Size | Employee count range |
| Qualification | Result of the AI qualification, once the lead is qualified |
| Recommended contact | The best contact Leadbay knows about — click to enrich |
| Data | Data completeness indicator |
| Campaign | The campaigns the lead belongs to |

**Key actions:**

- **Like** (thumbs up): tells the model "show me more like this." The lead moves to My leads.
- **Dislike** (thumbs down): tells the model "not relevant." The lead is removed from Discover.
- **Click a lead** to open its profile for details before deciding.
- **Select leads** with the checkbox column, then use the floating action bar to **Qualify**, **Enrich**, add them to a **Campaign** (**New campaign** or **Add to existing campaign**), or **Export**. **Select all** and **Unselect** sit in the same bar.
- **More leads** opens **Get more leads**, to add leads to your current lens on demand (not included in the Freemium plan).
- **Refine results** (admins only) opens **Refine results with AI**, where you write a prompt that steers the recommendations.
- **Columns** lets you reorder, show or hide columns.

<figure><img src="../.gitbook/assets/screenshot-discover-detail.png" alt=""><figcaption><p>Lead detail panel (side drawer)</p></figcaption></figure>

**How it refreshes:** Leadbay continuously brings fresh leads into Discover. Leads you ignore for a while are automatically cycled out to make room for new ones. You find them in **Trash** in the left menu, where **Recover from trash** brings a lead back. Leads you act on, exported leads included, move to My leads.

{% hint style="info" %}
Like 10-20 leads per session for best results. Mass-liking dilutes the signal to the AI.
{% endhint %}

---

## My leads

Your pipeline: leads imported from a file, synced via Zapier, or that you acted on in Discover (liked, exported, given a status, and so on). Use My leads to score and track your existing accounts. The first time you give a lead a status, a message confirms it moved to your "My leads" tab.

<figure><img src="../.gitbook/assets/screenshot-monitor-tab.png" alt=""><figcaption><p>My leads tab</p></figcaption></figure>

**Columns:** Liked, Company, Status, Location, Size, Recommended contact, Last action, Qualification, Data, Campaign.

**Lead statuses:**

| Status | Meaning |
|--------|---------|
| WANTED | You want to pursue this lead |
| NO STATUS | Not yet classified |
| WON | Deal closed successfully |
| LOST | Deal lost |

### Filters

Click **Filter** in the toolbar to open the filter popover. Filters are Notion-style: stacked rows of **[field] [operator] [value]** joined with AND, plus two toggles at the top of the popover.

Next to **Filter**, the **Include org leads** switch shows leads your teammates interacted with, alongside your own, for a complete org-wide pipeline view.

| Control | What it does |
|---------|--------------|
| **Only liked leads** | Restrict My leads to leads you've liked |
| **Include subsidiaries** | Also match leads with a branch in the filtered location, not just those headquartered there |
| **Add a filter** | Add a [field] [operator] [value] row. Field picker is grouped into standard fields (Location, Sector, Size, Status, Last action, Last action date) and CRM custom fields |
| **Reset all** | Clear every filter at once |

Custom-field text values auto-complete from your data as you type.

### Other actions

- Click a lead to open its profile and update its status
- Use **Columns** to reorder, show or hide columns
- Export leads to CSV

{% hint style="info" %}
Leads exported from Discover appear here automatically. That's why they "disappear" from Discover — they graduated to your pipeline.
{% endhint %}

---

## Campaign

Your daily prospecting workspace. A campaign groups the leads you chose to work, with their contacts, so you can track outreach contact by contact.

<figure><img src="../.gitbook/assets/screenshot-activate-tab.png" alt=""><figcaption><p>Campaign tab</p></figcaption></figure>

**Create a campaign:** select leads in Discover or My leads, click **Campaign**, then **New campaign** or **Add to existing campaign**.

**Campaigns list:** the left panel lists your **Campaigns**. **New** creates one. Archived campaigns are under **Archived**, where **Recover** brings one back. Each campaign shows its number of leads, contacts, contacted, meetings and declined.

**Columns:** Name, Status, Next step, Progress, Company's phone, Data, Description, Location, Size. Each lead opens one sub-row per contact, with the contact's details, a **Prospecting** column and a **Note**.

**Prospecting** (per contact):

- **Still chasing**: you're actively pursuing
- **Meeting planned**: a meeting is scheduled
- **Could not reach**: no response yet
- **Not interested**: lead declined

To put a lead on hold, use **Pause prospection** (3 months, 6 months or a year) in its profile.

**How to use Campaign daily:**

1. Open Campaign at the start of your prospecting session
2. Work through leads top to bottom
3. Open each profile, review AI summary and qualification answers
4. Enrich contacts, prepare your outreach
5. Log your prospecting action

{% hint style="info" %}
Aim for a 1:1 ratio between liked leads and prospecting actions. Liking without acting is "squirrel mode" — it doesn't close deals.
{% endhint %}

---

## Search

Find any lead instantly in Discover and My leads.

<figure><img src="../.gitbook/assets/screenshot-search.png" alt="Search dialog with suggestions"><figcaption><p>Search for leads by name across all tabs</p></figcaption></figure>

**How to search:**

- Press **⌘K** (Mac) or **Ctrl+K** (Windows/Linux) to open the search dialog
- Type a company name — suggestions appear as you type
- Click a result to jump directly to the lead profile

Search results indicate which tab each lead belongs to (a lead in My leads is tagged **Monitor**), so you always know where you are in the pipeline. Press Enter to list every match; **Back to** returns you to your tab.
