'use client'

import { useQuery } from '@tanstack/react-query'
import { fetchSLA } from '../services/sla.service'

export function useSLA() {
  return useQuery({
    queryKey: ['sla'],
    queryFn: fetchSLA,
    refetchInterval: 5 * 60 * 1000, // refresh every 5 min
  })
}
