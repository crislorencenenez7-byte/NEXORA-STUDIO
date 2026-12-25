// NEXORA Releases account and publishing. The key below is public by design.
const URL_BASE = 'https://mxcbrzdrnuornsezxljp.supabase.co'
const KEY = 'sb_publishable_rr8vAhdLz4KW7GeWFvz-xQ_YgRNND6A'

export type Account = { token: string; userId: string; username: string }
export type MyGame = { id: string; title: string; description: string; category_id: string; status: string }

async function call<T>(path: string, init: { method?: string; body?: unknown; token?: string } = {}): Promise<T> {
  let response: Response
  try {
    response = await fetch(URL_BASE + path, {
      method: init.method ?? 'GET',
      headers: { apikey: KEY, Authorization: `Bearer ${init.token ?? KEY}`, 'Content-Type': 'application/json' },
      body: init.body === undefined ? undefined : JSON.stringify(init.body)
    })
  } catch {
    throw new Error('Cannot reach the server. Check your internet.')
  }
  const data = await response.json().catch(() => null)
  if (response.status === 401) throw new Error('Please sign in again.')
  if (!response.ok) throw new Error(data?.error_code === 'invalid_credentials' ? 'Wrong username or password.'
    : data?.error ?? data?.msg ?? data?.message ?? 'Something went wrong.')
  return data as T
}

export async function signIn(username: string, password: string, create: boolean): Promise<Account> {
  const name = username.trim().toLowerCase()
  if (create) await call('/functions/v1/register', { method: 'POST', body: { username: name, password } })
  const session = await call<{ access_token: string; user: { id: string } }>('/auth/v1/token?grant_type=password', {
    method: 'POST', body: { email: `${name}@players.nexora.invalid`, password }
  })
  return { token: session.access_token, userId: session.user.id, username: name }
}

export const myGames = (account: Account) => call<MyGame[]>(
  `/rest/v1/games?developer_id=eq.${account.userId}&select=id,title,description,category_id,status&order=updated_at.desc`,
  { token: account.token })

export const categories = () => call<{ id: string; name: string }[]>('/rest/v1/categories?select=id,name&order=name')

export const publishGame = (account: Account, body: {
  gameId?: string; title: string; description: string; category: string; package: string
}) => call<{ gameId: string; number: number }>('/functions/v1/publish', { method: 'POST', token: account.token, body: { action: 'publish', ...body } })

export const unpublishGame = (account: Account, gameId: string) =>
  call('/functions/v1/publish', { method: 'POST', token: account.token, body: { action: 'unpublish', gameId } })
