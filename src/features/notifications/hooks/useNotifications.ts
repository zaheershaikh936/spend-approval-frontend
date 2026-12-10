'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchNotifications, markRead, markAllRead } from '../services/notifications.service'

export function useNotifications() {
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ['notifications'],
    queryFn: fetchNotifications,
    refetchInterval: 30_000,
    refetchIntervalInBackground: false,
    refetchOnMount: 'always',   // always fetch fresh when component mounts (e.g. after login)
    refetchOnWindowFocus: true, // re-fetch when user switches back to the tab
  })

  const markReadMutation = useMutation({
    mutationFn: markRead,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  })

  const markAllMutation = useMutation({
    mutationFn: markAllRead,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  })

  const notifications = query.data ?? []
  const unreadCount = notifications.filter((n) => !n.read).length

  return {
    notifications,
    unreadCount,
    markRead: markReadMutation.mutate,
    markAllRead: markAllMutation.mutate,
  }
}
