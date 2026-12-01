# Installation

Pick your client below. Each takes a couple of minutes and **none of them need an API token** — you add a server URL, sign in once with your Leadbay account in the browser, and you're connected.

The server URL depends on your **assistant**, not on your region. Every URL works for US and French accounts: your sign-in tells Leadbay which instance your account is on.

| Assistant | Server URL |
|---|---|
| Claude (Claude.ai, Claude Desktop, Claude Code) and Codex | `https://mcp.leadbay.app/mcp` |
| ChatGPT | `https://mcp.leadbay.app/chatgpt/mcp` |
| Any other assistant (GitHub Copilot, Microsoft Copilot Studio, Goose, Cursor…) | `https://mcp.leadbay.app/apps/mcp` |

Connected earlier with `https://mcp.leadbay.app/fr/mcp`? It still works, exactly like `/mcp`.

Already signed in to Leadbay? The web app's **Install Leadbay MCP** page ([leadbay.app/mcp](https://leadbay.app/mcp), or **Leadbay MCP is here → Set it up now** in the sidebar) has an **Add to** button for Claude, ChatGPT and Copilot, with the right URL and steps for each.

You need a [Leadbay account](https://leadbay.ai/) (the same login as the web app) and one of the assistants below.

---

## Claude.ai (web)

Add Leadbay as a **custom connector**.

1. **[Add the Leadbay connector →](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Leadbay&connectorUrl=https%3A%2F%2Fmcp.leadbay.app%2Fmcp)** — the form opens with the name and URL prefilled. Leave the Advanced settings as they are, then click **Add**.
2. Open the **Leadbay** connector in the directory (search "Leadbay" under **Custom connectors**), click **Connect**, and sign in.

The Leadbay tools become available in your chats. You can scope them per-project in Claude Projects.

> **Not an org admin?** Members can't add a custom connector — your workspace admin adds it once (step 1), then you **Connect** (step 2). See [Admin setup](admin-setup.md). Custom connectors require a paid Claude plan (Pro, Max, Team, or Enterprise).

---

## Claude Desktop

Same **custom connector** as Claude.ai, same URL.

1. **Settings → Connectors → + → Add custom connector**
2. **Name:** `Leadbay` · **URL:** `https://mcp.leadbay.app/mcp` → click **Add**
3. Open the **Leadbay** connector, click **Connect**, sign in.

If your first message gets _"I don't see any Leadbay tools"_, the tools are still loading — send any second message and Claude picks them up. Not an org admin? The admin adds the connector first (see [Admin setup](admin-setup.md)), or use the extension fallback below.

### Fallback: install the extension

No **Add custom connector** option, or not an org admin? Skip the connector and install Leadbay as a **`.dxt` extension** — a per-user double-click install with no admin gate.

1. **[⬇ Download the Leadbay extension (.dxt)](https://github.com/leadbay/mcp/releases/latest/download/leadbay-latest.dxt)**
2. Double-click it → **Install** → toggle to **Enabled**.
3. Open a new chat, click **Connect** on the extension, sign in.

Double-click didn't open Claude? Install from inside the app: **Settings → Extensions → Advanced → Install extension**, then pick the downloaded `.dxt`. On a new release, download and install again — Claude replaces it in place and your sign-in carries over.

---

## Claude Code

One command registers Leadbay for every project:

```bash
claude mcp add --scope user --transport http leadbay https://mcp.leadbay.app/mcp
```

1. Run `/mcp` inside Claude Code.
2. Select **leadbay → Authenticate** — your browser opens for sign-in.
3. Log in and approve. The status flips to **connected** and the tools load.

Ran `add` in an open session? Restart it once so the server shows up in `/mcp`. Remove it anytime with `claude mcp remove leadbay -s user`.

### Alternative: the Claude Code plugin

The plugin installs the Leadbay server **and** 19 Leadbay skills that start on their own when you ask for something ("get my leads today", "research acme.com"):

```bash
/plugin marketplace add leadbay/mcp
```

```bash
/plugin install leadbay@leadbay-mcp
```

Claude Code then prompts for your Leadbay settings.

---

## Codex

Codex has a built-in command for remote MCP servers:

```bash
codex mcp add leadbay --url https://mcp.leadbay.app/mcp
```

Codex detects OAuth automatically and opens your browser for the **Sign in with Leadbay** flow — log in and approve. Confirm with `codex mcp list` (you should see `leadbay` with **Status: enabled**, **Auth: OAuth**). Remove it with `codex mcp remove leadbay`.

---

## ChatGPT

Add Leadbay as a custom plugin connection (MCP connector).

1. Enable developer mode: open **Settings → Security and Login**, scroll to the bottom, and turn on **Developer mode**.
2. Open **Plugins** in ChatGPT.
3. Click **+** to add a new connection.
4. **Name:** `Leadbay`
5. **Connection URL:** `https://mcp.leadbay.app/chatgpt/mcp` (the same URL for US and French accounts)
6. Click **Connect**, then sign in with your Leadbay account and approve.

In a chat, enable **Leadbay** from the composer **+** / plugin menu so ChatGPT can call its tools.

In ChatGPT, today's leads open as the **Lead Triage Board** and a trip opens the **route planner**, right in the chat. ChatGPT can't create a top-up link or open your billing page: buy credits or change your plan in your Leadbay account instead.

Already connected with `/mcp` or `/fr/mcp`? It keeps working. Switch the URL to `/chatgpt/mcp` and sign in once more to get the boards.

> Custom MCP connectors require a paid ChatGPT plan (Plus, Pro, Business, or Enterprise). On Business/Enterprise an admin may need to allow custom plugins/connectors first. If Leadbay disconnects, open **Plugins**, select **Leadbay**, and reconnect.

---

## GitHub Copilot (VS Code) and Goose

These assistants use `https://mcp.leadbay.app/apps/mcp`. Where they can display it, today's leads open as the **Lead Triage Board** and a trip opens the **route planner**, right in the chat.

- **GitHub Copilot:** install Leadbay in one click from the MCP Registry, or add an HTTP MCP server named `leadbay` with the URL above.
- **Goose:** add Leadbay as a remote MCP extension with the URL above.

The first time the assistant calls Leadbay, your browser opens the **Sign in with Leadbay** flow: log in and approve.

---

## Microsoft Copilot Studio

1. In Copilot Studio, open your agent and go to **Tools**.
2. Select **Add a tool › New tool › Model Context Protocol**.
3. Name the server `Leadbay`, paste `https://mcp.leadbay.app/apps/mcp`, and choose **OAuth 2.0** with **dynamic discovery**.
4. Create the connection, sign in to Leadbay, then add the tool to your agent.

---

## Cursor

Use the [universal installer](#universal-installer) below and pick **Cursor**. To connect the hosted server instead, add a remote MCP server named `leadbay` with the URL `https://mcp.leadbay.app/apps/mcp`, then sign in with Leadbay when Cursor asks.

---

## Universal installer

For assistants on your computer (Claude Code, Claude Desktop, Cursor, Codex), one command sets everything up. It needs [Node.js 22+](https://nodejs.org) and works on macOS, Windows and Linux:

```bash
npx -y -p @leadbay/mcp@latest installer
```

It opens in your browser: click **Sign in with Leadbay**, then pick the assistants to connect. To remove Leadbay later, run the same command with `--uninstall` and pick the assistants to disconnect. It only removes Leadbay; your other settings are left untouched.

---

## After you connect — your first leads

Whichever client you used, open a new conversation and try:

> _Show me today's leads and tell me which two are worth opening first._

A successful reply is a **ranked shortlist** — each lead with a fit score, a one-line "why it fits", and the best contact. If you see that, you're fully connected. 🎉

{% content-ref url="example-prompts.md" %}
[Example prompts](example-prompts.md)
{% endcontent-ref %}

---

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| "Not authenticated" / 401 errors | Your sign-in expired or was revoked. Trigger any Leadbay tool again and approve the **Sign in with Leadbay** prompt. |
| Connected, but "show me leads" returns an empty list | You're signed in fine — there's just nothing to show right now. Ask _"show me my lenses"_ to check which audience is active. |
| Tools don't appear after connecting | Open a new chat and wait a few seconds; send a second message and the tools finish loading. |
| Tools appear but the assistant won't call them | Open the connector settings and set the Leadbay tool groups to **Always allow** (Claude) or enable the Leadbay plugin in the composer (ChatGPT). |
| Custom connector/plugin option missing (Claude.ai / Claude Desktop / ChatGPT) | Custom connectors/plugins need a paid plan, and your workspace admin may need to enable them — see [Admin setup](admin-setup.md). On **Claude Desktop** you can skip the connector entirely with the [`.dxt` extension fallback](#fallback-install-the-extension). |
| ChatGPT can't top up your quota or open billing | Expected: those tools aren't available in ChatGPT. Buy credits or change your plan in your Leadbay account. |
| Other issue | File a bug at [github.com/leadbay/mcp/issues](https://github.com/leadbay/mcp/issues). |

---

## Where to next

{% content-ref url="what-is-leadbay-mcp.md" %}
[What is Leadbay MCP?](what-is-leadbay-mcp.md)
{% endcontent-ref %}

{% content-ref url="tools-reference.md" %}
[Tools reference](tools-reference.md)
{% endcontent-ref %}
