# strapi-ai-assistant

An AI assistant that lives inside the Strapi admin panel. Open a content entry, and the buttons
are already there: **polish**, **illustrate**, **translate**, **run an image workflow** — plus a
chat page and a translation queue for batch work.

The plugin doesn't talk to OpenAI directly. It calls **Dify workflows**, so the prompt logic lives
in Dify where a non-developer can edit it, and the plugin stays a thin UI over HTTP.

> The internal plugin id is `mckay-ai` — that's what appears under `src/plugins/`. The repository
> name differs; nothing breaks.

---

## What's in the box

| Button | What happens |
|---|---|
| **Polish** | Sends the current entry to a Dify workflow with an optional hint (≤150 chars), writes the result back and refetches the document |
| **Illustrate** | Generates image suggestions/prompts for the entry and attaches them |
| **Translate (single)** | Translates the current entry into a target locale |
| **Translate (collection)** | Queues every entry in the collection into a translation job |
| **InvokeAI workflow** | Fires an image-generation workflow and stores the returned assets |
| **Translation queue** | Panel listing queued jobs, their progress and failures |

Buttons inject into the Strapi 5 content-manager `editView` right-hand column, so they sit next
to the fields they act on. Only render when the content type is registered — the polish button,
for example, only appears on `api::article-generated.article-generated`.

## Architecture

```
  Strapi admin (React)
        │  useFetchClient().post('/mckay-ai/invoke-*')
        ▼
  server/src/routes/          admin routes, one per action
        │
        ▼
  server/src/controllers/     builds the Dify payload, calls out, writes back
        │
        ▼
  Dify workflow (your instance)
        │
        ▼
  Strapi content API  ──►  entry updated, admin refetches
```

Six content types hold the configuration instead of hard-coding it in the UI:

| Content type | Holds |
|---|---|
| `ai-define` | which AI actions exist, their labels and target content types |
| `workflow-config` | Dify workflow ids and endpoints per action |
| `translate-setting` | source/target locales and collection mapping |
| `translate-job` | queued translation work and status |
| `execute-log` | every invocation, its input, output and duration |
| `ai-button` | button presentation metadata |

That split is the point: adding a new AI action means adding a row, not editing React.

`execute-log` is the part that pays for itself. When a workflow starts producing bad output, you
can see exactly what was sent and what came back, per invocation, instead of guessing.

## Install

```bash
npm install        # or pnpm install
npm run build
```

Then in your Strapi project:

```js
// config/plugins.js
module.exports = {
  'mckay-ai': {
    enabled: true,
    resolve: './src/plugins/mckay-ai',
  },
};
```

Copy this folder to `src/plugins/mckay-ai` in your Strapi app.

## Configure

1. **Workflows** — in the Strapi admin, create `workflow-config` entries: the Dify API base URL,
   the workflow id, and the API key for each action you want to expose.
2. **Buttons** — create `ai-define` entries pointing at those workflows and naming the target
   content types.
3. **Locales** — `translate-setting` rows for the locale pairs you support.

Nothing is configured in code, and no keys are committed. If `workflow-config` is empty the
buttons won't appear, which is the failure mode you want.

## Requirements

- Strapi **5.x** (uses `unstable_useContentManagerContext` and the v5 injection API)
- A reachable **Dify** instance with workflows published
- Node 18+

## Status and limits

Written for one production content operation and made generic enough to publish. The parts that
are specific to that setup:

- The polish button's guard hard-codes `api::article-generated.article-generated`; change it to
  your content type.
- Translation assumes a paired-locale model (source entry → target entry), not a translation
  memory.
- No tests. That's the real gap — the server controllers are thin enough to test with a mocked
  Dify endpoint, and they aren't.

Removed before publishing: three abandoned rich-text editor experiments, an internal requirements
doc, and the IDE rule files. What's left is the part that worked.

MIT.
