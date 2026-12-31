import { betterAuth } from "better-auth";
import { tanstackStartCookies } from "better-auth/tanstack-start";

import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "../db";

export const auth = betterAuth({
	database: prismaAdapter(prisma, { provider: "postgresql" }),

	emailAndPassword: {
		enabled: true,
		requireEmailVerification: true,
		revokeSessionsOnPasswordReset: true,
		async sendResetPassword(data, request) {
			console.table(data);
		},
		resetPasswordTokenExpiresIn: 15 * 60 * 1000,
	},
	emailVerification: {
		sendOnSignUp: true,
		autoSignInAfterVerification: true,
		async sendVerificationEmail(data, request) {
			console.table(data);
		},
		expiresIn: 15 * 60 * 1000,
	},
	plugins: [tanstackStartCookies()],
});
