import { getAccessToken } from './accessToken'

export function useCurrentUserId(): string | undefined {
  const parts = getAccessToken()?.split('.')
  if (parts?.length !== 3 || !parts[0] || !parts[1] || !parts[2]) {
    return undefined
  }

  try {
    const encoded = parts[1].replace(/-/g, '+').replace(/_/g, '/')
    const bytes = Uint8Array.from(atob(encoded), char => char.charCodeAt(0))
    const payload = JSON.parse(new TextDecoder().decode(bytes))

    if (payload?.exp !== undefined && (
      !Number.isFinite(payload.exp) || payload.exp <= Date.now() / 1000
    )) {
      return undefined
    }

    return typeof payload?.sub === 'string' && payload.sub
      ? payload.sub
      : undefined
  }
  catch {
    return undefined
  }
}
