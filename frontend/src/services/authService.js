import client from '../api/client'

// ---------------------------------------------------------------------------
// The backend auth endpoints are not live yet, so everything below runs
// against mock data stored in the browser (localStorage).
//
// When Nikhitha says the endpoints are ready, change USE_MOCK to false.
// The real calls (POST /api/auth/register and /api/auth/login) are already
// written below, so no other file needs to change.
// ---------------------------------------------------------------------------
const USE_MOCK = true

const MOCK_USERS_KEY = 'mock_users'
const MOCK_DELAY_MS = 600

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function readMockUsers() {
  try {
    return JSON.parse(localStorage.getItem(MOCK_USERS_KEY)) || []
  } catch {
    return []
  }
}

function makeError(message, status) {
  const error = new Error(message)
  error.status = status
  return error
}

// Pull a readable message out of an axios error (or fall back to a default).
function toError(err, fallback) {
  const message = err?.response?.data?.message || err?.response?.data?.error
  return makeError(message || fallback, err?.response?.status)
}

async function mockRegister({ name, email, password }) {
  await wait(MOCK_DELAY_MS)
  const users = readMockUsers()
  const exists = users.some((u) => u.email === email.toLowerCase())
  if (exists) {
    throw makeError('An account with this email already exists.', 409)
  }
  // Mock only: the real backend must hash passwords, never store plain text.
  users.push({ name, email: email.toLowerCase(), password })
  localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users))
  return { message: 'Account created successfully.' }
}

async function mockLogin({ email, password }) {
  await wait(MOCK_DELAY_MS)
  const user = readMockUsers().find(
    (u) => u.email === email.toLowerCase() && u.password === password,
  )
  if (!user) {
    throw makeError('Invalid email or password.', 401)
  }
  return {
    token: `mock-token-${Date.now()}`,
    user: { name: user.name, email: user.email },
  }
}

// POST /api/auth/register  { name, email, password }
export async function register(payload) {
  if (USE_MOCK) return mockRegister(payload)
  try {
    const { data } = await client.post('/api/auth/register', payload)
    return data
  } catch (err) {
    throw toError(err, 'Could not create your account. Please try again.')
  }
}

// POST /api/auth/login  { email, password }  ->  { token, user }
export async function login(payload) {
  if (USE_MOCK) return mockLogin(payload)
  try {
    const { data } = await client.post('/api/auth/login', payload)
    return data
  } catch (err) {
    throw toError(err, 'Could not sign you in. Please try again.')
  }
}
