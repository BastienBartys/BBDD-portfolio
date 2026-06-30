const S_EVE_PASSWORD = 'seve2026'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { password } = body

  if (password !== S_EVE_PASSWORD) {
    return { success: false }
  }

  setCookie(event, 'seve_auth', '1', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24,
  })

  return { success: true }
})
