import "server-only";
import "../env"; // Validate environment variables for server-side code
import { authRouter } from "./routes/auth";
import { router } from "./trpc";

export const appRouter = router({
  auth: authRouter,
});

export type AppRouter = typeof appRouter;
