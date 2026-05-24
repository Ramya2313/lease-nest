import { createContext, useContext, useState, useCallback } from 'react'
import { getNotifications } from '../api/notifications'

const NotifyContext = createContext(null)

export function NotifyProvider({ children }) {
  const [unreadCount, setUnreadCount] = useState(0)
  const [notifications, setNotifications] = useState([])

  const refresh = useCallback(async () => {
    try {
      const data = await getNotifications()
      setNotifications(data)
      setUnreadCount(data.filter(n => !n.read).length)
    } catch {
      // silently fail — user may not be authed yet
    }
  }, [])

  const markRead = useCallback(() => {
    setUnreadCount(0)
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }, [])

  return (
    <NotifyContext.Provider value={{ unreadCount, notifications, refresh, markRead }}>
      {children}
    </NotifyContext.Provider>
  )
}

export function useNotifyContext() {
  const ctx = useContext(NotifyContext)
  if (!ctx) throw new Error('useNotifyContext must be used inside NotifyProvider')
  return ctx
}