export const API_ORIGIN = import.meta.env.DEV ? '' : new URL(import.meta.env.VITE_API_URL).origin

export const API_PREFIX = '/api/v1'

export const REQUEST_TIMEOUT_MS = 15000

export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID ?? ''
