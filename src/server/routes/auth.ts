import { db } from "@/lib/db";
import { router, publicProcedure } from "@/server/trpc";
import { TRPCError } from "@trpc/server";
import z from "zod";
import argon2 from "argon2";

export const authRouter = router({
  register: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        password: z.string().min(6),
        firstname: z.string().min(2),
        lastname: z.string().min(2),
      })
    )
    .mutation(
      async ({ input: { firstname, lastname, email, password }, ctx }) => {
        // Check if the account already exists
        const exisitingAccount = await db.account.findUnique({
          where: { email: email },
        });

        if (exisitingAccount) {
          throw new TRPCError({
            code: "CONFLICT",
            message: "An account with this email already exists.",
          });
        }

        const hashedPassword = await argon2.hash(password);

        // Create an account first
        const account = await db.account.create({
          data: {
            email,
            password: hashedPassword,
          },
        });

        const user = await db.user.create({
          data: {
            firstname,
            lastname,
            accountId: account.id,
          },
        });

        // Return the user data
        return {
          id: user.id,
          firstname: user.firstname,
          lastname: user.lastname,
          email: account.email,
        };
      }
    ),
});
