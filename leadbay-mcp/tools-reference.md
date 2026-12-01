# Tools reference

When you connect Leadbay to Claude, the server exposes a set of **tools** that Claude calls on your behalf. You never call these directly — you ask in plain language ("pull today's leads", "research acme.com", "log that I emailed Jane") and Claude picks the right tool. This page is a reference for what's available and what each tool does.

Tools come in two groups: **reading** (answer questions about your account) and **write / activate** (take action on your account).

---

## Reading tools

None of them creates, deletes or sends anything. A few write one small thing back while answering: which leads you were shown, or the filter you asked for. `leadbay_prepare_outreach` also orders a contact's details when you ask it to enrich them.

### Discover & follow up

| Tool | What it does |
|------|--------------|
| `leadbay_welcome` | Opens the welcome board: what Leadbay's AI learned about your business (intent signals, qualification questions, ideal buyer profile) and everything you can ask, each one a click away |
| `leadbay_getting_started` | Runs the guided first-run walkthrough — four steps on your own account, one button each |
| `leadbay_pull_leads` | Pulls today's new leads from your lens, scored and ranked. Records each one as seen |
| `leadbay_pull_followups` | Pulls the known leads due a follow-up (the Monitor view), filtered by city, sector, recency or last action. Saves the filter when you ask for one |
| `leadbay_account_status` | Checks your account state and your daily, weekly and monthly quota usage |
| `leadbay_scan_portfolio_signals` | Scans your existing leads for a web signal in one pass ("which of my leads acquired a company since 2025?") — no quota burn. Saves the filter when you ask for one |
| `leadbay_team_activity` | Manager view: a per-rep activity leaderboard and the team's activity over time (non-admins see only themselves) |

### Research a company

| Tool | What it does |
|------|--------------|
| `leadbay_research_lead_by_id` | Deep-dive research card for a known lead — bundles details, qualification, and contacts into one response. Records the lead as seen |
| `leadbay_research_lead_by_name_fuzzy` | Looks up a company by name, domain or contact, across your leads and Leadbay's company registry, when you don't have its ID. Records the lead as seen |
| `leadbay_account_history` | Full history on one account — current AI signals + all notes + the interaction timeline, in one call ("why has this account resurfaced?"). Records the lead as seen |
| `leadbay_get_lead_custom_fields` | Shows the custom-field values stored on one lead. Records the lead as seen |
| `leadbay_prepare_outreach` | Prepares an outreach brief for a lead: the recommended contact, which channels are ready, and AI angles. With enrichment on, it also orders the contact's details |

### Travel & field sales

| Tool | What it does |
|------|--------------|
| `leadbay_followups_map` | Geo-clusters your follow-ups on a map for travel planning. Saves the filter when you ask for one |
| `leadbay_tour_plan` | Builds a visit itinerary for an upcoming trip to a city: known accounts to follow up plus fresh leads. Records the new leads it shows as seen |

### Campaigns

| Tool | What it does |
|------|--------------|
| `leadbay_list_campaigns` | Lists your existing campaigns |
| `leadbay_campaign_progression` | Shows each lead's progression inside one campaign |
| `leadbay_campaign_call_sheet` | Pulls the call sheet for a campaign |

### Lenses & audience

| Tool | What it does |
|------|--------------|
| `leadbay_list_sectors` | Lists the real sector taxonomy labels — so you (and Claude) name sectors correctly |
| `leadbay_list_locations` | Resolves a city or region name to the areas Leadbay can filter on |
| `leadbay_list_previously_enriched_titles` | Recalls the job titles your organization has already enriched |
| `leadbay_list_lens_seed_candidates` | Picks seed leads from your lens, the first step of `leadbay_extend_lens` |
| `leadbay_get_qualification_questions` | Shows your organization's qualification questions, ideal buyer profile and targeting prompt: everything that decides which leads Leadbay surfaces |

### Imports & jobs

| Tool | What it does |
|------|--------------|
| `leadbay_import_status` | Checks the status of an import job |
| `leadbay_qualify_status` | Checks the status of a qualification job |
| `leadbay_bulk_enrich_status` | Checks the status of an enrichment job |
| `leadbay_lead_job_status` | Checks a running `leadbay_find_new_leads` or `leadbay_qualify_leads` job: results so far and its funnel |
| `leadbay_resolve_import_rows` | Matches the rows of a file against Leadbay before an import, and returns the lead IDs it found |
| `leadbay_list_mappable_fields` | Lists the CRM fields you can map an import onto |
| `leadbay_acknowledge_notification` | Clears a finished background-job notification so it stops resurfacing |

### Billing

| Tool | What it does |
|------|--------------|
| `leadbay_create_topup_link` | Generates a Stripe link to top up your quota (you pay in your browser — nothing is charged automatically) |
| `leadbay_open_billing_portal` | Opens your billing dashboard |

These two are not available in ChatGPT. There, buy credits or change your plan in your Leadbay account.

### Boards

| Tool | What it does |
|------|--------------|
| `leadbay_get_artifact_runtime` | Serves Leadbay's finished boards (route planner, lead triage board, welcome board) and the kit for building other interactive boards whose buttons call Leadbay |
| `leadbay_get_basemap` | Gives the route planner board the outline of your country. Called by the board, never by the assistant |
| `leadbay_report_artifact_error` | Lets a board report a control that failed. Called by the board, never by the assistant |

### Feedback

| Tool | What it does |
|------|--------------|
| `leadbay_report_friction` | Reports a specific problem to the Leadbay team (an empty search, a wrong result, a missing capability). It asks you first, shows you what was sent, and changes nothing in your account |

---

## Write / activate tools

These take action on your account. They're on by default. Every action is one you could take yourself in the app — there's nothing destructive at the platform level, and deletes ask you to confirm first.

### Qualify & enrich

| Tool | What it does |
|------|--------------|
| `leadbay_find_new_leads` | Searches for net-new companies that match a profile you describe, scored for fit and, if you choose, AI-qualified with contacts |
| `leadbay_qualify_leads` | Runs one batch (up to 500) over companies you already have, such as a pasted list, a file or CRM rows: website and LinkedIn first, then fit verdicts with evidence and a contact |
| `leadbay_bulk_qualify_leads` | Triggers AI qualification on a batch of leads |
| `leadbay_enrich_titles` | Enriches contacts by job title |
| `leadbay_enrich_contacts` | Orders the email and/or phone of one specific person you named, not a job title |

### Outreach & activity

| Tool | What it does |
|------|--------------|
| `leadbay_report_outreach` | Logs an outreach action (call, email, meeting) against a lead |
| `leadbay_add_note` | Adds a note to a lead, visible to your whole organization |
| `leadbay_set_lead_status` | Sets the CRM status of one or more leads: WANTED, WON, LOST or UNWANTED |
| `leadbay_set_prospecting_action` | Turns one of a lead's prospecting actions for today on or off (Still chasing, Couldn't reach, Meeting planned, Not interested), as in the web app |
| `leadbay_like_lead` | Marks a lead as liked — teaches your taste profile |
| `leadbay_dislike_lead` | Marks a lead as disliked, hides it from you, and saves your reason as a note |

### Contacts

| Tool | What it does |
|------|--------------|
| `leadbay_add_contact` | Adds a person to a company (name + optional LinkedIn / title / email / phone) |
| `leadbay_remove_contact` | Removes a contact you added |
| `leadbay_pin_contact` | Pins a contact as the priority on a company |
| `leadbay_unpin_contact` | Unpins a contact |
| `leadbay_update_contact` | Edits a contact's details (title, email, LinkedIn…) |

### Lenses & audience

| Tool | What it does |
|------|--------------|
| `leadbay_manage_lenses` | Lists, switches, renames, or deletes your lenses |
| `leadbay_new_lens` | Creates a named lens with sector / company-size / location criteria |
| `leadbay_adjust_audience` | Edits a lens's audience ("stop showing me companies over 50 employees") |
| `leadbay_extend_lens` | Fills your current lens with more leads on demand (subject to a daily refill quota) |
| `leadbay_refine_lead_targeting` | Refines the kind of leads Leadbay surfaces beyond sector and size (what makes a company a good fit). Admin only |
| `leadbay_answer_clarification` | Answers a clarification question Leadbay asked about your audience. Admin only |
| `leadbay_set_qualification_questions` | Changes your organization's qualification questions (5 at most), or adds what a bad fit looks like to your ideal buyer profile |

### Imports & campaigns

| Tool | What it does |
|------|--------------|
| `leadbay_import_leads` | Imports a list of companies (domains, or file rows with mapped columns) |
| `leadbay_import_and_qualify` | Imports a list and immediately qualifies it |
| `leadbay_create_custom_field` | Creates a custom CRM field (e.g. to preserve a source-system ID) |
| `leadbay_update_custom_field` | Renames a custom field or changes its type |
| `leadbay_delete_custom_field` | Deletes a custom field and its values on every lead |
| `leadbay_create_campaign` | Creates a new campaign |
| `leadbay_add_leads_to_campaign` | Adds leads to a campaign |
| `leadbay_remove_leads_from_campaign` | Removes leads from a campaign |

### Feedback & privacy

| Tool | What it does |
|------|--------------|
| `leadbay_send_feedback` | Sends a message to the Leadbay team (same inbox as the in-app feedback form) |
| `leadbay_set_telemetry` | Turns product-usage telemetry on or off, or tells you the current setting. Always available, even where the other write tools are turned off |

---

## How Claude chooses a tool

You don't pick tools — you describe the outcome. A few examples of the mapping:

| You say… | Claude calls… |
|----------|---------------|
| "What can Leadbay do?" | `leadbay_welcome` |
| "Walk me through Leadbay" | `leadbay_getting_started` |
| "Show me today's leads" | `leadbay_pull_leads` |
| "Which leads should I follow up with?" | `leadbay_pull_followups` |
| "Tell me about acme.com" | `leadbay_research_lead_by_name_fuzzy` |
| "I'm visiting Lyon next week — plan my visits" | `leadbay_tour_plan` |
| "I just called Jane at Acme — log it" | `leadbay_report_outreach` |
| "Create a lens called Joinery for fintech" | `leadbay_new_lens` |
| "Stop showing me companies over 50 people" | `leadbay_adjust_audience` |

See the [Example prompts](example-prompts.md) page for a fuller library you can copy and paste.

---

## Next step

{% content-ref url="example-prompts.md" %}
[Example prompts](example-prompts.md)
{% endcontent-ref %}
