"use client";

import { usePathname } from "next/navigation";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { navigationGroups } from "@/lib/navigation";

export function AppHeader() {
    const pathname = usePathname();

    const currentPage = navigationGroups
        .flatMap((group) => group.items)
        .find((item) => item.url === pathname);

    return (
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b bg-background px-4 md:px-6">
            <div className="flex items-center gap-3">
                <SidebarTrigger />

                <Separator
                    orientation="vertical"
                    className="h-5"
                />

                <h1 className="text-sm font-semibold">
                    {currentPage?.title ?? "ReviewInsight AI"}
                </h1>
            </div>

            <Badge variant="outline">
                Demo Version
            </Badge>
        </header>
    );
}