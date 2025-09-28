import { NextAuthConfig, User } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { JWT } from "next-auth/jwt";
import { db } from "./db";
import argon2 from "argon2";
import { env } from "@/env";

declare module "next-auth" {
  interface User {
    id?: string;
    email?: string | null;
    firstname?: string;
    lastname?: string;
  }
  interface Session {
    user: User;
  }
}

export const authOptions = {
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "text", placeholder: "Email" },
        password: {
          label: "Password",
          type: "password",
          placeholder: "Password",
        },
      },
      async authorize(credentials) {
        const email = credentials?.email as string;
        const password = credentials?.password as string;
        if (!email || !password) {
          throw new Error("Email and password are required");
        }

        const account = await db.account.findUnique({
          where: {
            email,
          },
          include: {
            user: {
              select: {
                id: true,
                firstname: true,
                lastname: true,
              },
            },
          },
        });
        if (!account) {
          throw new Error("No account found with the given email");
        }
        const isValidPassword = await argon2.verify(
          account.password!,
          password
        );
        if (!isValidPassword) {
          throw new Error("Invalid password");
        }
        // Return user data
        return {
          id: account.user[0].id,
          email: account.email,
          firstname: account.user[0].firstname,
          lastname: account.user[0].lastname,
        };
      },
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string;
        session.user.email = token.email as string;
        session.user.firstname = token.firstname as string;
        session.user.lastname = token.lastname as string;
      }
      return session;
    },
    async jwt({ token, user }: { token: JWT; user?: User }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.firstname = user.firstname;
        token.lastname = user.lastname;
      }
      return token;
    },
  },
  session: { strategy: "jwt" },
  secret: env.NEXTAUTH_SECRET,
} satisfies NextAuthConfig;
