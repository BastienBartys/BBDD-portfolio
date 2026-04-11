export default defineEventHandler((event) => {
  const cookie = getCookie(event, 'holoffice_auth')
  return { authenticated: cookie === '1' }
})
