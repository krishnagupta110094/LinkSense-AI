declare module "next-auth" {
  interface User {
    id: string;
    firstName: string;
    lastName: string;
    phone: string;
    gender: string;
    email: string;
    role: string;
    isOnboarded: boolean;
  }
  interface Session {
    user: User;
  }
}
export {};
