import Link from "next/link";

import { ArrowLeftIcon } from "lucide-react";

import { Links } from "@/lib/links";

import { Button } from "@/components/ui/button";

const UnauthorizedPage = () => {
    return (
        <>
            <div className="flex h-screen flex-col items-center justify-center gap-4 text-center">
                <p className="text-4xl font-semibold">Unauthorized</p>
                <p className="text-muted-foreground max-w-lg">
                    You do not have permission to view this page. Sign in with an admin account to continue.
                </p>
                <div className="flex items-center justify-center gap-1">
                    <Button
                        className="gap-2"
                        size="lg"
                        variant="ghost"
                        nativeButton={false}
                        render={
                            <Link href={Links.home}>
                                <ArrowLeftIcon />
                                Back to Home
                            </Link>
                        }></Button>
                    <Button
                        className="px-5"
                        size="lg"
                        nativeButton={false}
                        render={<Link href={Links.auth.signIn}>Log In</Link>}></Button>
                </div>
            </div>
        </>
    );
};

export default UnauthorizedPage;
