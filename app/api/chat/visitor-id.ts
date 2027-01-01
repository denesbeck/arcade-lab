import { createHmac } from 'node:crypto'

/**
 * Groups a visitor's questions in the logs without storing their IP. Keyed
 * because a plain hash of an IPv4 address can be reversed by brute force.
 * Returns null without a secret: never fall back to an unkeyed hash.
 */
export function getVisitorId(ip: string): string | null {
  const secret = process.env.CHAT_LOG_SECRET
  if (!secret) return null
  return createHmac('sha256', secret).update(ip).digest('hex').slice(0, 12)
}
