import { useAuthContext } from '../context/AuthContext'

/**
 * Convenience hook that re-exports AuthContext values
 * plus derived helper booleans for role checks.
 */
export default function useAuth() {
  const { user, token, loading, login, register, logout } = useAuthContext()

  return {
    user,
    token,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!token,
    isAdmin:  user?.role === 'admin',
    isOwner:  user?.role === 'owner',
    isTenant: user?.role === 'tenant',
    role: user?.role || null,
  }
}