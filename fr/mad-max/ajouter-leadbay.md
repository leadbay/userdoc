---
description: Ajoutez Leadbay à Claude, ChatGPT, Claude Code, Cursor ou VS Code, puis connectez-vous avec votre compte leadbay.ai.
---

# Ajouter Leadbay à votre app d'IA

Leadbay fonctionne dans l'app d'IA que vous utilisez déjà. Ajoutez-le une fois, connectez-vous avec le compte que vous utilisez sur [leadbay.ai](https://leadbay.ai/fr) (Google ou votre e-mail), puis demandez dans une nouvelle conversation.

L'adresse, pour toute app qui la demande :

```
https://mcp.madmax.leadbay.app/mcp
```

## Claude

[Ajoutez Leadbay à Claude](https://claude.ai/customize/connectors?modal=add-custom-connector\&connectorName=Leadbay\&connectorUrl=https%3A%2F%2Fmcp.madmax.leadbay.app%2Fmcp), cliquez sur **Add**, puis **Connect**, et connectez-vous. Ça marche sur le web, sur l'application de bureau et sur mobile.

Si le lien ne s'ouvre pas : **Customize**, **Connectors**, **Add custom connector**, et collez l'adresse.

## ChatGPT

1. Activez le mode développeur : **Settings**, **Apps**, **Advanced settings**, **Developer mode**. Sur une offre Business ou Enterprise, c'est un administrateur qui l'active.
2. **Settings**, **Apps**, **Create** : nommez-la Leadbay, collez l'adresse, gardez OAuth, cliquez sur **Create** et connectez-vous.

Dans une nouvelle conversation, choisissez Leadbay sous **+** et demandez.

## Claude Code

Dans un terminal :

```bash
claude mcp add --transport http --scope user leadbay https://mcp.madmax.leadbay.app/mcp
```

Puis, dans Claude Code, tapez `/mcp`, choisissez **leadbay**, puis **Authenticate**, et connectez-vous.

## Cursor

[Ajoutez Leadbay à Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=Leadbay\&config=eyJ1cmwiOiJodHRwczovL21jcC5tYWRtYXgubGVhZGJheS5hcHAvbWNwIn0%3D), cliquez sur **Install**, puis **Connect**, et connectez-vous. Ou, dans les réglages de Cursor sous MCP, ajoutez l'adresse. Demandez en mode Agent.

## VS Code

[Ajoutez Leadbay à VS Code](vscode:mcp/install?%7B%22name%22%3A%22leadbay%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.madmax.leadbay.app%2Fmcp%22%7D), cliquez sur **Install**, et connectez-vous quand VS Code le demande. Puis demandez dans le mode Agent de Copilot Chat.

Si le lien ne s'ouvre pas, dans un terminal :

```bash
code --add-mcp '{"name":"leadbay","type":"http","url":"https://mcp.madmax.leadbay.app/mcp"}'
```

## Toute autre app

Ajoutez un serveur MCP distant avec l'adresse ci-dessus. La connexion se fait par OAuth : aucune clé à copier.
