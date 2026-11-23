import { request } from '@/api/client'

const post = (path, body, authenticated = false) =>
  request(path, { method: 'POST', body, authenticated })

export const register = ({ name, email, password }) =>
  post('/auth/register', { name, email, password, password_confirmation: password })

export const login = ({ email, password, remember }) =>
  post('/auth/login', { email, password, remember })

export const logout = () => request('/auth/logout', { method: 'POST' })

export const getMe = () => request('/auth/me')

export const forgotPassword = ({ email }) => post('/auth/forgot-password', { email })

export const verifyResetOtp = ({ email, otp }) => post('/auth/verify-reset-otp', { email, otp })

export const resetPassword = ({ email, otp, password }) =>
  post('/auth/reset-password', { email, otp, password, password_confirmation: password })

export const getGoogleRedirect = () =>
  request('/auth/social/google/redirect', { authenticated: false })

export const exchangeGoogleToken = (accessToken) =>
  post('/auth/social/google/callback', { token: accessToken })

export const exchangeGoogleCode = (code) => post('/auth/social/google/callback', { code })
