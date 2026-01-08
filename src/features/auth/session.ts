import { headers } from "next/headers";
import { RedirectType, redirect } from "next/navigation";

import { Links } from "@/lib/links";

import { auth } from "./auth";

const getSession = async () => {
    const session = await auth.api.getSession({
        headers: await headers(),
    });
    if (!session) return null;
    return { user: session.user, token: session.session.token };
};

export const getSessionUserOrRedirect = async () => {
    const session = await getSession();
    if (!session) redirect(Links.auth.signIn, RedirectType.replace);
    return session.user;
};

export const getSessionUser = async () => {
    return (await getSession())?.user;
};
