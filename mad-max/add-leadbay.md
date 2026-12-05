---
description: Add Leadbay to Claude, ChatGPT, Claude Code, Cursor or VS Code, then sign in with your leadbay.ai account.
---

# Add Leadbay to your AI app

Leadbay works inside the AI app you already use. Add it once, sign in with the account you use on [leadbay.ai](https://leadbay.ai) (Google or your email), then ask in a new chat.

The address, for any app that asks for one:

```
https://mcp.madmax.leadbay.app/mcp
```

## Claude

[Add Leadbay to Claude](https://claude.ai/customize/connectors?modal=add-custom-connector\&connectorName=Leadbay\&connectorUrl=https%3A%2F%2Fmcp.madmax.leadbay.app%2Fmcp), click **Add**, then **Connect**, and sign in. It works on the web, the desktop app and the phone.

If the link doesn't open: **Customize**, **Connectors**, **Add custom connector**, and paste the address.

## ChatGPT

1. Turn on developer mode: **Settings**, **Apps**, **Advanced settings**, **Developer mode**. On a Business or Enterprise plan, an admin turns it on.
2. **Settings**, **Apps**, **Create**: name it Leadbay, paste the address, keep OAuth, click **Create** and sign in.

In a new chat, pick Leadbay under **+** and ask.

## Claude Code

In a terminal:

```bash
claude mcp add --transport http --scope user leadbay https://mcp.madmax.leadbay.app/mcp
```

Then, in Claude Code, type `/mcp`, pick **leadbay**, then **Authenticate**, and sign in.

## Cursor

[Add Leadbay to Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=Leadbay\&config=eyJ1cmwiOiJodHRwczovL21jcC5tYWRtYXgubGVhZGJheS5hcHAvbWNwIn0%3D), click **Install**, then **Connect**, and sign in. Or, in Cursor's settings under MCP, add the address. Ask in Agent mode.

## VS Code

[Add Leadbay to VS Code](vscode:mcp/install?%7B%22name%22%3A%22leadbay%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.madmax.leadbay.app%2Fmcp%22%7D), click **Install**, and sign in when VS Code asks. Then ask in Copilot Chat's Agent mode.

If the link doesn't open, in a terminal:

```bash
code --add-mcp '{"name":"leadbay","type":"http","url":"https://mcp.madmax.leadbay.app/mcp"}'
```

## Any other app

Add a remote MCP server with the address above. It signs you in with OAuth: there is no key to copy.
