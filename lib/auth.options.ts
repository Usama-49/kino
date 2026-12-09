import { NextAuthOptions } from "next-auth";
import Google from "next-auth/providers/google";
import { connectToDB } from "./db";
import userModel from "@/models/user.model";

export const authOptions: NextAuthOptions = {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code",
        },
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 3600,
  },
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google" && user.email) {
        try {
          await connectToDB();
          const existingUser = await userModel.findOne({ email: user.email });

          if (!existingUser) {
            await userModel.create({
              email: user.email,
              provider: "google",
            });
          }
        } catch (error) {
          console.error("Error saving Google user to DB:", error);
        }
      }
      return true;
    },

    async jwt({ token, user, account }) {
      if (user) {
        if (account?.provider === "google" && user.email) {
          try {
            await connectToDB();
            const dbUser = await userModel.findOne({ email: user.email });
            token.id = dbUser ? dbUser._id.toString() : user.id;
          } catch (err) {
            console.error("Error fetching Google user in JWT callback:", err);
            token.id = user.id;
          }
        } else {
          token.id = user.id;
        }
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
  pages: {
    signIn: "/signin",
    error: "/signin",
  },
  secret: process.env.NEXTAUTH_SECRET || "fallback-secret-for-dev",
};