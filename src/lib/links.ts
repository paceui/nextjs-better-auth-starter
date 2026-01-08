export const Links = {
    home: "/",
    admin: "/admin",
    unauthorized: "/unauthorized",
    auth: {
        signIn: "/sign-in",
        signOut: "/sign-out",
    },
    external: {
        website: "https://pacekit.dev/",
        buy: "https://pacekit.dev/#pricing",
        support: {
            email: "hello@pacekit.dev",
            website: "https://pacekit.dev/",
        },
        social: {
            discord: "https://pacekit.dev/discord",
            github: "https://github.com/pacekit_",
            x: "https://x.com/pacekit_",
        },
    },
} as const;
