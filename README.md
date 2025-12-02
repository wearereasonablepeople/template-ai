# template-ai

A default architecture approach to create consistent large language model interfaces.

## Getting Started

Use `git clone` to have a local setup of this repository, or get it as `.zip` and unpack it.

### Installation

> [!IMPORTANT]
> The application requires Node 24 or higher. It'll not start unless that is the case. You can use `nvm` for this:
> ```sh
> nvm install 24
> nvm use 24
> ```

Using `npm`

```sh
npm install
```

Or using `yarn`

```sh
yarn install
```

> [!NOTE]
> Copy `.env.example` to `.env` and populate `PIPELINE_OPENAI_API_KEY`, `PIPELINE_OPENAI_API_MODEL`, and `PIPELINE_OPENAI_API_EMBEDDING`.

Start the application:

```sh
docker compose up --build
```

## Usage

### Endpoint

`POST /api/pipeline/request`

- `content` – required string prompt sent to the agent.
- `sessionId` – optional string identifier; when omitted the server generates an id before isolating the request instead.

### Response

- `statusCode` – status e.g. 200, 201 echoed back to the client
- `data` – raw string produced by the agent.
