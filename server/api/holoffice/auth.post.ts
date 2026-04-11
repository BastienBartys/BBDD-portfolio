const HOL_OFFICE_PASSWORD = 'holoffice2026'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { password } = body

  if (password !== HOL_OFFICE_PASSWORD) {
    return { success: false }
  }

  setCookie(event, 'holoffice_auth', '1', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24,
  })

  return { success: true }
})
