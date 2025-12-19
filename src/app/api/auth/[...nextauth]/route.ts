import { loginUser } from "@/app/services/user.service";
import { decodeToken } from "@/app/utils/jwt.util";
import NextAuth from "next-auth";
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

const authOptions: NextAuthOptions = {
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        let user: any = {};
        try {
          if (!req.body) return null;

          let res: any = await loginUser(credentials);

          if (res.data.token) {
            const tokenDecoded: any = decodeToken(res.data.token);
            user = {
              id: tokenDecoded.userId,
              accessToken: res.data.token,
              decoded_token: tokenDecoded,
            };

            if (Object.values(user).every((usr) => usr !== "")) {
              return user;
            } else {
              return null;
            }
          }

        } catch (error:any) {
          errorMessage(error);
        }
        return null;
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  // secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, user, account, ...props }) {
      // console.log("CB ACCOUNT ", account);
      // console.log("CB User ", user);
      // console.log("CB token ", token);
      // console.log("CB other props ", props);
      if (account) {
        // console.log("HAVE ACCOUNT");
        token.access_token = (user as any)?.accessToken;
        token.decoded_token = (user as any)?.decoded_token;
        token.name = (user as any)?.decoded_token?.user?.name;

        // token.email = (user as any)?.decoded_token?.user?.email;
      }
      // console.log("TOKEN = ", token);
      return token;
    },
    async session({ session, token, ...props }) {
      // console.log("SESSIONS PROPS", session, token, props);
      return { ...session, token };
    },
  },
};

const handler = NextAuth(authOptions);

const errorMessage = (err: any) => {
  if (err?.response?.data?.message) {
    throw new Error(err?.response?.data?.message);
  } else if (err.message) throw new Error(err.message);
  else if (typeof err == "string") throw new Error(err);
  else throw new Error("Error");
};

export { handler as GET, handler as POST };