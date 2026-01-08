"use client";

import Link from "next/link";

import { HomeIcon, LogOutIcon, ShieldUserIcon, UserIcon } from "lucide-react";

import { User } from "@/features/auth/types";

import { useIsMobile } from "@/hooks/use-mobile";
import { Links } from "@/lib/links";

import { NavItem } from "@/components/layouts/SidebarNavContent";
import { Logo } from "@/components/shared/Logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { HorizontalMenu } from "./NavMenu";
import { ThemeManager } from "./ThemeManager";

const navItems: NavItem[] = [
    {
        title: "Home",
        href: "/",
        icon: HomeIcon,
    },
    {
        title: "Admin",
        href: "/admin",
        icon: ShieldUserIcon,
    },
];

export const Topbar = ({ user }: { user?: User }) => {
    const isMobile = useIsMobile();

    return (
        <div className="bg-background/85 sticky top-0 z-10 border-b border-dashed backdrop-blur-sm">
            <div className="container flex h-15 min-h-15 items-center justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                    <Link href={Links.home}>
                        <Logo />
                    </Link>
                </div>

                {!isMobile && <HorizontalMenu items={navItems} />}
                <div className="flex items-center gap-1.5">
                    <ThemeManager />
                    {user ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger
                                nativeButton={false}
                                render={
                                    <Avatar>
                                        <AvatarFallback>{user?.name?.charAt(0) ?? "D"}</AvatarFallback>
                                    </Avatar>
                                }></DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-42">
                                <div className="p-2">
                                    <p className="text-foreground text-sm/none font-medium">{user?.name ?? "Denish"}</p>
                                    <p className="text-muted-foreground mt-0.5 text-xs/none">User</p>
                                </div>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>
                                    <UserIcon className="size-4" />
                                    My Profile
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    render={
                                        <Link href={Links.auth.signOut}>
                                            <LogOutIcon className="size-4" />
                                            <p>Logout</p>
                                        </Link>
                                    }></DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : (
                        <Button nativeButton={false} render={<Link href={Links.auth.signIn}>Sign In</Link>}></Button>
                    )}
                </div>
            </div>
        </div>
    );
};
