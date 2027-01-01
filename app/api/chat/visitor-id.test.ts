import { createHash } from 'node:crypto'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { getVisitorId } from './visitor-id'

const IP = '1.2.3.4'

describe('getVisitorId', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('is stable per IP and differs between IPs', () => {
    vi.stubEnv('CHAT_LOG_SECRET', 'secret')
    expect(getVisitorId(IP)).toMatch(/^[0-9a-f]{12}$/)
    expect(getVisitorId(IP)).toBe(getVisitorId(IP))
    expect(getVisitorId(IP)).not.toBe(getVisitorId('1.2.3.5'))
  })

  it('depends on the secret', () => {
    vi.stubEnv('CHAT_LOG_SECRET', 'secret')
    const id = getVisitorId(IP)
    vi.stubEnv('CHAT_LOG_SECRET', 'other')
    expect(getVisitorId(IP)).not.toBe(id)
    expect(id).not.toBe(
      createHash('sha256').update(IP).digest('hex').slice(0, 12)
    )
  })

  it('returns null without a secret', () => {
    vi.stubEnv('CHAT_LOG_SECRET', '')
    expect(getVisitorId(IP)).toBeNull()
  })
})
