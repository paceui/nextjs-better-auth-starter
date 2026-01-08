"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { authClient } from "@/features/auth/client";

import { Links } from "@/lib/links";

const SignOutPage = () => {
    const router = useRouter();

    useEffect(() => {
        const performSignOut = async () => {
            await authClient.signOut();
            router.replace(Links.auth.signIn);
        };
        performSignOut();
    }, [router]);

    return <p>Ending your session...</p>;
};

export default SignOutPage;
