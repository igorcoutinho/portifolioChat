# portifolioChat

API em Node.js para o chat do portfólio. O recrutador conversa com um agente de IA que conhece o perfil do candidato e pode avaliar adequação à vaga.

## Setup

```bash
npm install
cp .env.example .env
# Edite .env e adicione OPENAI_API_KEY=
npm run dev
```

## Endpoints

- `POST /chat` — envia mensagem do recrutador e opcionalmente a descrição da vaga. Corpo: `{ "message": "...", "jobDescription": "..." }`. Retorna a resposta do assistente.

## Deploy

Compatível com Railway, Render, Fly.io. Configure a variável `OPENAI_API_KEY` no painel do provedor.
