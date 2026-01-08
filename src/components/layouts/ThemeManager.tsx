"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

export const ThemeManager = () => {
    const { setTheme, resolvedTheme } = useTheme();
    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(resolvedTheme == "dark" ? "light" : "dark")}
            suppressHydrationWarning>
            {resolvedTheme == "light" ? (
                <MoonIcon className="size-4.5" suppressHydrationWarning />
            ) : (
                <SunIcon className="size-4.5" suppressHydrationWarning />
            )}
        </Button>
    );
};
