import { useSyncExternalStore } from 'react'
import { BREAKPOINTS, type Breakpoint } from '@/constants/breakpoints'

const subscribe = (query: string, callback: () => void) => {
    const media = window.matchMedia(query)
    media.addEventListener('change', callback)

    return () => media.removeEventListener('change', callback)
}

const getSnapshot = (query: string) => {
    return window.matchMedia(query).matches
}

export const useBreakpoint = (breakpoint: Breakpoint) => {
    const query = `(min-width: ${BREAKPOINTS[breakpoint]}px)`

    return useSyncExternalStore(
        (cb) => subscribe(query, cb),
        () => getSnapshot(query)
    )
}
