import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/db";
import UserModel from "@/models/UserSchema";
import Google from "next-auth/providers/google";

export const authOptions: NextAuthOptions = {
  providers: [
    // OAuth authentication providers...
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // Implement your own logic to verify the user's credentials
        try {
          const { email, password } = credentials || {};
          //validate email and password
          if (!email || !password) {
            return null;
          }
          await connectDB();
          const user = await UserModel.findOne({ email }).select("+password");
          if (!user) {
            return null;
          }
          const isPasswordValid = await bcrypt.compare(password, user.password);
          if (!isPasswordValid) {
            return null;
          }
          return {
            id: user._id.toString(),
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            phone: user.phone,
            gender: user.gender,
            role: user.role,
            isOnboarded: user.isOnboarded,
          };
        } catch (error) {
          console.error("Auth Error:", error);
          return null; // ✅ don't throw
        }
      },
    }),
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        try {
          await connectDB();
          let dbUser = await UserModel.findOne({ email: user.email });

          if (!dbUser) {
            const nameParts = user.name?.split(" ") || ["User", ""];
            dbUser = await UserModel.create({
              firstName: nameParts[0],
              lastName: nameParts.slice(1).join(" "),
              email: user.email,
              role: "USER",
              isOnboarded: false,
            });
          }

          // ⚡ YAHAN FIX HAI:
          // NextAuth ke 'user' object mein ye fields manually set karni padengi
          // taaki ye 'jwt' callback ko mil sakein.
          user.id = dbUser._id.toString();
          user.role = dbUser.role || "USER";
          user.isOnboarded = dbUser.isOnboarded;
          user.firstName = dbUser.firstName; // <--- Ye add karo
          user.lastName = dbUser.lastName; // <--- Ye add karo
        } catch (error) {
          console.error("Error creating Google user:", error);
        }
      }
      return true;
    },
    jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.firstName = user.firstName;
        token.lastName = user.lastName;
        token.email = user.email;
        token.role = user.role;
        token.isOnboarded = user.isOnboarded;
      }
      if (user?.phone) {
        token.phone = user.phone;
      }
      if (user?.gender) {
        token.gender = user.gender;
      }
      if (trigger === "update" && session?.user) {
        token.phone = session.user.phone;
        token.gender = session.user.gender;
        token.isOnboarded = session.user.isOnboarded;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.firstName = token.firstName as string;
        session.user.lastName = token.lastName as string;
        session.user.email = token.email as string;
        session.user.role = token.role as string;
        session.user.isOnboarded = token.isOnboarded as boolean;
      }
      if (token.phone) {
        session.user.phone = token.phone as string;
      }
      if (token.gender) {
        session.user.gender = token.gender as string;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 10 * 24 * 60 * 60, // 10 days
  },
  secret: process.env.NEXTAUTH_SECRET,
};
