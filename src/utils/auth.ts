import { getSession } from 'next-auth/react';

export const checkAuth = async () => {
    const session : any = await getSession();
    console.log("session", session);
    return !!session;
}