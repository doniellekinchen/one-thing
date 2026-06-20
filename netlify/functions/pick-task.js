const GEMINI_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent'

function buildPrompt(mode, body) {
  if (mode === 'initial') {
    return `You are helping someone with ADHD who is overwhelmed by everything they need to do. They've written it all out in no particular order. Your job is to:
1. Identify the ONE task that most needs attention right now
2. Break that task into ONE ridiculously small, concrete, physical first step

How to pick the task — scan for these signals in order:
- Explicit deadlines or dates ("due Friday", "by tomorrow", "March 15th")
- Urgency words: "overdue", "ASAP", "urgent", "late", "missed"
- High-stakes context: mentions of a boss, client, doctor, legal matter, or money
- If nothing stands out, pick something reasonable — don't overthink it

Rules for the first step:
- Completable in under 5 minutes
- Physically concrete: open a file, send one email, write one sentence, make one call, pick up one item
- NOT vague like "work on it", "get started", or "make progress"
- Should feel almost impossible NOT to do

Their task dump:
---
${body.dump}
---

Respond only with valid JSON: {"task": string, "step": string}
"task" = the task you chose, phrased naturally as if telling them what to focus on
"step" = the one tiny first step`
  }

  if (mode === 'smaller') {
    return `Someone with ADHD is working on this task:
"${body.currentTask}"

Their current first step is:
"${body.currentStep}"

This step is still too big or feels too hard to start. Make it even smaller — something that takes 30 seconds to 2 minutes maximum. It should feel almost laughably easy, like something you couldn't possibly fail at.

Examples of making it smaller:
- "Clean the kitchen" → "put one dish in the sink" → "carry one thing to the kitchen"
- "Email the client" → "open a new email draft" → "type just their email address in the To field"

Respond only with valid JSON: {"task": string, "step": string}
Keep the same task. Only shrink the step further.`
  }

  // mode === 'different'
  return `You are helping someone with ADHD. Here is everything they have on their plate:
---
${body.originalDump}
---

You previously suggested this task, but they don't want to do it right now:
"${body.currentTask}"

Choose a DIFFERENT task from their list. Use the same logic: look for urgency signals first, otherwise pick something reasonable. Give ONE tiny concrete first step (under 5 minutes, physically concrete).

Respond only with valid JSON: {"task": string, "step": string}`
}

export default async (req) => {
  try {
    const body = await req.json()
    const { mode } = body

    if (!mode) {
      return new Response(JSON.stringify({ error: 'mode is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const geminiKey = process.env.GEMINI_API_KEY
    if (!geminiKey) {
      return new Response(JSON.stringify({ error: 'GEMINI_API_KEY is not configured' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const prompt = buildPrompt(mode, body)

    const geminiRes = await fetch(`${GEMINI_URL}?key=${geminiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: 'object',
            properties: {
              task: { type: 'string' },
              step: { type: 'string' },
            },
            required: ['task', 'step'],
          },
        },
      }),
    })

    if (!geminiRes.ok) {
      const errText = await geminiRes.text()
      throw new Error(`Gemini error ${geminiRes.status}: ${errText}`)
    }

    const geminiData = await geminiRes.json()
    const raw = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text

    if (!raw) throw new Error('Empty response from Gemini')

    const result = JSON.parse(raw)

    return new Response(JSON.stringify(result), {
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}

export const config = { path: '/api/pick-task' }
