import { createContext } from 'react'

// Holds { user, isAuthenticated, signIn, signOut }. Provided by AuthProvider.
export const AuthContext = createContext(null)
