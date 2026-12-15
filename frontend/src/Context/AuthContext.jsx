import { useState } from 'react'
import { authTokenStorageKey, authUserNameStorageKey } from '../api.js'
import { AuthContext } from './authContext.js'

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(
    () => Boolean(globalThis.localStorage?.getItem(authTokenStorageKey)),
  )
  const [userName, setUserName] = useState(
    () => globalThis.localStorage?.getItem(authUserNameStorageKey) || '',
  )

  function storeToken(nextToken, nextUserName) {
    if (typeof nextToken !== 'string' || !nextToken || typeof nextUserName !== 'string' || !nextUserName) {
      throw new Error('A valid authentication token and user name are required')
    }

    globalThis.localStorage.setItem(authTokenStorageKey, nextToken)
    globalThis.localStorage.setItem(authUserNameStorageKey, nextUserName)
    setAuth(true)
    setUserName(nextUserName)
  }

  function logout() {
    globalThis.localStorage.removeItem(authTokenStorageKey)
    globalThis.localStorage.removeItem(authUserNameStorageKey)
    setAuth(false)
    setUserName('')
  }

  return (
    <AuthContext.Provider value={{ auth, setAuth, userName, storeToken, logout }}>
      {children}
    </AuthContext.Provider>
  )
}