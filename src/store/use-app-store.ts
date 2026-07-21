import { create } from "zustand"
import { AuthUser, OrderData, NotificationData } from "@/types"

interface AppState {
  // Auth
  user: AuthUser | null
  isLoading: boolean
  setUser: (user: AuthUser | null) => void
  setIsLoading: (loading: boolean) => void

  // Notifications
  notifications: NotificationData[]
  unreadCount: number
  setNotifications: (notifications: NotificationData[]) => void
  addNotification: (notification: NotificationData) => void
  markAsRead: (id: string) => void

  // Active bottom tab
  activeTab: string
  setActiveTab: (tab: string) => void

  // Orders summary
  activeOrders: number
  setActiveOrders: (count: number) => void
}

export const useAppStore = create<AppState>((set) => ({
  // Auth
  user: null,
  isLoading: true,
  setUser: (user) => set({ user }),
  setIsLoading: (loading) => set({ isLoading: loading }),

  // Notifications
  notifications: [],
  unreadCount: 0,
  setNotifications: (notifications) =>
    set({
      notifications,
      unreadCount: notifications.filter((n) => !n.isRead).length,
    }),
  addNotification: (notification) =>
    set((state) => ({
      notifications: [notification, ...state.notifications],
      unreadCount: state.unreadCount + 1,
    })),
  markAsRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, isRead: true } : n
      ),
      unreadCount: Math.max(0, state.unreadCount - 1),
    })),

  // Active bottom tab
  activeTab: "home",
  setActiveTab: (tab) => set({ activeTab: tab }),

  // Orders summary
  activeOrders: 0,
  setActiveOrders: (count) => set({ activeOrders: count }),
}))