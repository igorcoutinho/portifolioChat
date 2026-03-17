import express from 'express'
import cors from 'cors'
import OpenAI from 'openai'
import { PROFILE_CONTEXT } from './data/profileContext.js'

const app = express()
app.use(cors())
app.use(express.json())

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null

const SYSTEM_PROMPT = `${PROFILE_CONTEXT}

Quando o recrutador enviar uma descrição de vaga ou perguntar se o candidato se adequa, analise o perfil acima e responda de forma clara: pontos de fit, eventuais gaps e sugestão de por que vale a pena considerar o candidato. Responda em no máximo 2–3 parágrafos, em português, a menos que peçam em outro idioma.`

app.get('/health', (req, res) => {
  res.json({ ok: true })
})

app.post('/chat', async (req, res) => {
  const { message, jobDescription } = req.body || {}

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Campo "message" é obrigatório.' })
  }

  if (!openai) {
    return res.status(503).json({
      error: 'Serviço de chat indisponível. Configure OPENAI_API_KEY.',
    })
  }

  const userContent = jobDescription
    ? `Descrição da vaga:\n${jobDescription}\n\nPergunta do recrutador: ${message}`
    : message

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userContent },
      ],
      max_tokens: 600,
    })

    const reply = completion.choices[0]?.message?.content ?? 'Sem resposta.'
    res.json({ reply })
  } catch (err) {
    console.error(err)
    res.status(500).json({
      error: err.message || 'Erro ao gerar resposta.',
    })
  }
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`portifolioChat rodando em http://localhost:${PORT}`)
})
