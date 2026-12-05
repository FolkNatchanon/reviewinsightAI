"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrainCircuit } from "lucide-react";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
} from "@/components/ui/sidebar";

import { navigationGroups } from "@/lib/navigation";

export function AppSidebar() {
    const pathname = usePathname();

    return (
        <Sidebar collapsible="icon">
            <SidebarHeader className="border-b p-3">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            render={<Link href="/" />}
                        >
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                                <BrainCircuit className="size-5" />
                            </div>

                            <div className="grid flex-1 text-left">
                                <span className="truncate text-sm font-bold">
                                    ReviewInsight AI
                                </span>

                                <span className="truncate text-xs text-muted-foreground">
                                    Customer Feedback Analytics
                                </span>
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                {navigationGroups.map((group) => (
                    <SidebarGroup key={group.title}>
                        <SidebarGroupLabel>
                            {group.title}
                        </SidebarGroupLabel>

                        <SidebarGroupContent>
                            <SidebarMenu>
                                {group.items.map((item) => (
                                    <SidebarMenuItem key={item.url}>
                                        <SidebarMenuButton
                                            render={<Link href={item.url} />}
                                            isActive={pathname === item.url}
                                            tooltip={item.title}
                                        >
                                            <item.icon />
                                            <span>{item.title}</span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                ))}
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                ))}
            </SidebarContent>

            <SidebarFooter className="border-t p-4 group-data-[collapsible=icon]:hidden">
                <div className="space-y-1">
                    <p className="text-xs font-medium">
                        ReviewInsight AI v2.0
                    </p>

                    <p className="text-xs text-muted-foreground">
                        Powered by Target-aware DistilBERT
                    </p>
                </div>
            </SidebarFooter>

            <SidebarRail />
        </Sidebar>
    );
}