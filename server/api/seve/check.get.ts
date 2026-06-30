export default defineEventHandler((event) => {
    const cookie = getCookie(event, 'seve_auth')
    return { authenticated: cookie === '1' }
  })
  