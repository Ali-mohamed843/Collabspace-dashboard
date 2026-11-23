const TOKEN_KEY = 'collabspace.token'

let memoryToken = null
let cachedUser = null

const browserStores = () => {
  try {
    return [window.localStorage, window.sessionStorage]
  } catch {
    return []
  }
}

const readStoredToken = () => {
  for (const store of browserStores()) {
    try {
      const token = store.getItem(TOKEN_KEY)
      if (token) return token
    } catch {
      continue
    }
  }
  return null
}

export const getToken = () => memoryToken ?? readStoredToken()

export const clearSession = () => {
  memoryToken = null
  cachedUser = null
  for (const store of browserStores()) {
    try {
      store.removeItem(TOKEN_KEY)
    } catch {
      continue
    }
  }
}

export const saveToken = (token, remember) => {
  clearSession()
  memoryToken = token
  const [persistent, perTab] = browserStores()
  try {
    ;(remember ? persistent : perTab)?.setItem(TOKEN_KEY, token)
  } catch {
    return
  }
}

const holdsPerTabToken = () => {
  try {
    return memoryToken !== null && window.sessionStorage.getItem(TOKEN_KEY) === memoryToken
  } catch {
    return false
  }
}

const forgetOnOtherTabChange = (event) => {
  if (event.storageArea !== window.localStorage) return
  if (event.key !== TOKEN_KEY && event.key !== null) return
  if (event.newValue === memoryToken || holdsPerTabToken()) return
  memoryToken = null
  cachedUser = null
}

window.addEventListener('storage', forgetOnOtherTabChange)

export const getCachedUser = () => cachedUser

export const cacheUser = (user) => {
  cachedUser = user
}
