const accessTokenKey = 'accessToken'

export function getAccessToken() {
  return localStorage.getItem(accessTokenKey) ?? undefined
}

export function setAccessToken(token: string) {
  localStorage.setItem(accessTokenKey, token)
}
