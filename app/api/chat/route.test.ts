import { afterEach, describe, expect, it, vi } from 'vitest'
import { POST } from './route'

vi.mock('@anthropic-ai/sdk', () => ({
  default: class {
    messages = {
      stream: () => ({
        async *[Symbol.asyncIterator]() {},
        finalMessage: async () => ({ content: [] }),
      }),
    }
  },
}))

const IP = '203.0.113.7'

const ask = async () => {
  const log = vi.spyOn(console, 'log').mockImplementation(() => {})
  const response = await POST(
    new Request('http://localhost/api/chat', {
      method: 'POST',
      headers: { 'x-forwarded-for': IP },
      body: JSON.stringify({ messages: [{ role: 'user', content: 'hi' }] }),
    })
  )
  await response.text()
  return log.mock.calls.flat().join('\n')
}

describe('chat question log', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
  })

  it.each([
    ['secret', /"visitor":"[0-9a-f]{12}"/],
    ['', /"visitor":null/],
  ])('never contains the raw IP (secret: "%s")', async (secret, visitor) => {
    vi.stubEnv('ANTHROPIC_API_KEY', 'test')
    vi.stubEnv('CHAT_LOG_SECRET', secret)
    const logged = await ask()
    expect(logged).toMatch(visitor)
    expect(logged).not.toContain(IP)
  })
})
