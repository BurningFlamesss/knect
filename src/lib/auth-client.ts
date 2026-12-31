import { env } from "#/env/client.ts";
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
	baseURL: env.CLIENT_URL,
});
