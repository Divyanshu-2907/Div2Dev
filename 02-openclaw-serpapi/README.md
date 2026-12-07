# 02 – OpenClaw + SerpApi (Hindi video)

Setup notes and commands from the Div2Dev video **"OpenClaw + SerpApi Tutorial in Hindi | AI Agent ko Live Google Search Do"**.

Video: https://youtu.be/6ZGuRYKRtTo

We connect [OpenClaw](https://openclaw.ai) (an open-source AI agent that runs on your machine) to [SerpApi's official OpenClaw plugin](https://serpapi.com/blog/introducing-serpapis-openclaw-agent-plugin/), so the agent can search live Google data: flights, jobs, weather and more.

Tested on Windows 11 + WSL (Ubuntu 24.04), OpenClaw 2026.12.4, December 2026.

## What you need

- Windows with WSL (Ubuntu). Every command below runs inside Ubuntu.
- Node.js 22 or newer
- An AI model. The video uses a free OpenRouter model: `nvidia/nemotron-3-ultra-550b-a55b:free`
- A SerpApi API key. The free plan includes 250 searches a month.

## 1. Install OpenClaw

```bash
node -v                                       # should be 22+
curl -fsSL https://openclaw.ai/install.sh | bash
source ~/.bashrc                              # only if you get "openclaw: command not found"
openclaw --version
```

## 2. Connect the AI model

```bash
openclaw configure
```

Choose **Local** → **Model** → **OpenRouter** → paste your OpenRouter key → **Enter model manually**:

```
openrouter/nvidia/nemotron-3-ultra-550b-a55b:free
```

Check that the main model was saved:

```bash
grep -n -A3 '"primary"' ~/.openclaw/openclaw.json
```

If it still shows an old model, replace it (change `OLD_MODEL` to what you see):

```bash
sed -i 's#OLD_MODEL#openrouter/nvidia/nemotron-3-ultra-550b-a55b:free#g' ~/.openclaw/openclaw.json
```

## 3. Start the gateway and open the dashboard

```bash
openclaw gateway install      # first time only
openclaw gateway restart
openclaw gateway auth-token --show   # copy the token, then run `clear`
```

Open http://127.0.0.1:18789, paste the token into **Gateway secret** and click **Connect**.

## 4. Install the SerpApi plugin

```bash
openclaw plugins install clawhub:@serpapi/openclaw-plugin
```

Save the key. Run the first line, press Enter, then paste your key. Nothing shows on screen, which is expected.

```bash
read -s SERPAPI_KEY
openclaw config set plugins.entries.serpapi.config.webSearch.apiKey "$SERPAPI_KEY"
```

Make SerpApi the agent's search tool:

```bash
openclaw config set tools.web.search.provider serpapi
openclaw config set tools.web.search.enabled true --strict-json
openclaw config set tools.alsoAllow '["serpapi"]'
openclaw gateway restart
openclaw plugins list | grep -i serpapi   # should say "enabled"
```

Why not `export SERPAPI_API_KEY=...`? The gateway runs as a background service, and a service doesn't see variables exported in your terminal. Saving the key in the config works for both.

## 5. Prompts used in the video

Flights:

```
Use SerpApi to find the cheapest one-way flights from Patna (PAT) to Delhi (DEL) on Friday, 11 December 2026. Show airline, departure time, duration and price in INR.
```

Jobs:

```
Use SerpApi Google Jobs to find remote Node.js or Ruby on Rails developer jobs in India. Show company, role, location and how long ago it was posted.
```

Weather:

```
Use SerpApi to check today's weather in Patna.
```

Click **Used tools** under each answer to see which SerpApi tool the agent called.

## Common problems

| Problem | Fix |
| --- | --- |
| `openclaw: command not found` | `source ~/.bashrc`, or open a new terminal. Don't run `sudo snap install openclaw`. |
| "Another onboarding/config operation is running" | You pressed Ctrl+Z, which only pauses the wizard. Run `kill %1`. Use Ctrl+C to cancel next time. |
| "This request needs 18,358 tokens. Your limit is 8,000" | Groq's free tier allows 8,000 tokens per minute, and OpenClaw's prompt is bigger than that. Use a model with a higher limit. |
| Gemini key: `CONSUMER_SUSPENDED` | That Google Cloud project is suspended. Create a key in a new project, or use another provider. |
| Tool error: `must have required property 'query'` | The model sent `q` instead of `query`. The agent usually retries correctly on its own. |
| Dashboard asks for a token | `openclaw gateway auth-token --show` |

## Free limits

- OpenRouter free models: a daily request limit. One question can use several requests.
- SerpApi free plan: 250 searches a month. One question can use more than one search. Check usage on your SerpApi dashboard.

## Security

- Never commit API keys or the gateway token. Replace them with `YOUR_SERPAPI_KEY` / `YOUR_OPENROUTER_KEY` in anything you share.
- The dashboard link can contain your gateway token. Don't share it.
- OpenClaw runs an agent with real access to your machine. Read the [security guide](https://docs.openclaw.ai/gateway/security).

## Links

- SerpApi OpenClaw plugin (official blog): https://serpapi.com/blog/introducing-serpapis-openclaw-agent-plugin/
- OpenClaw: https://openclaw.ai
- OpenRouter model: https://openrouter.ai/nvidia/nemotron-3-ultra-550b-a55b:free
- Previous video (SerpApi with Ruby and JavaScript): https://youtu.be/atPrF4A5EOc
