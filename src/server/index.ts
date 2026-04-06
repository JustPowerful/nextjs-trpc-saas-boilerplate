import "server-only";
import "../env"; // Validate environment variables for server-side code
import { router } from "./trpc";

export const appRouter = router({});

export type AppRouter = typeof appRouter;
