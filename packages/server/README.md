# server

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

## HF_TOKEN

This server reads the `HF_TOKEN` environment variable from `process.env.HF_TOKEN`.

- Create a `.env` file in `packages/server/` with:

```env
HF_TOKEN=your_huggingface_token_here
```

- Or start the server directly with an environment variable:

```bash
HF_TOKEN=your_huggingface_token_here bun run index.ts
```

The repository already ignores `.env` in `packages/server/.gitignore`.

This project was created using `bun init` in bun v1.3.13. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
