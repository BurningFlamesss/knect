import { betterAuth } from 'better-auth'
import { tanstackStartCookies } from 'better-auth/tanstack-start'

import { prismaAdapter } from 'better-auth/adapters/prisma'
import { prisma } from '../db'

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: 'postgresql' }),

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    sendResetPassword(data, request) {
        
    },
    resetPasswordTokenExpiresIn: 15 * 60 * 1000,
  },
  emailVerification: {
    sendOnSignUp: true,
    expiresIn: 15 * 60 * 1000,
    sendVerificationEmail(data, request) {
        
    },
    autoSignInAfterVerification: true
  },
  plugins: [tanstackStartCookies()],
})
