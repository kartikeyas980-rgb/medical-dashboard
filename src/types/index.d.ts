declare module 'next-auth' {
  interface User {
    id: string;
    role: 'USER' | 'DOCTOR' | 'ADMIN';
  }

  interface Session {
    user?: User & {
      email: string;
      name: string;
    };
  }
}
