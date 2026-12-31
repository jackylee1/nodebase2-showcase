// Example extracted and simplified from the Nodebase2 learning project.
// The project follows Code With Antonio’s Nodebase tutorial.
// Authentication, payment controls, assets, and app-specific secrets are omitted.
// Relies on Next.js, lucide-react and the project’s sidebar UI primitives.

"use client";

import { FolderOpenIcon, HistoryIcon, KeyIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";

const menuItems=[
    {
     title: "homes",
     items:[
        {
      title: "Workflows",
        icon: FolderOpenIcon,
        url: "/workflows"
        },


        {
        title: "Credentials",
        icon: KeyIcon,
        url: "/credentials"
    },
    {
        title: "Executions",
        icon: HistoryIcon,
        url: "/executions"
    }
     ],
        
    }
];

export const AppSidebar = () => {
    const pathname=usePathname();
    return(
        <Sidebar collapsible="icon">
            <SidebarContent>
                {menuItems.map((group)=>(
                    <SidebarGroup key={group.title}>
                        <SidebarGroupContent>
                            <SidebarMenu>
                            {group.items.map((item)=>(
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                    asChild
                                        tooltip={item.title}
                                        isActive={
                                            item.url==="/"
                                            ?pathname==="/"
                                            :pathname.startsWith(item.url)
                                        }
                                        className="gap-x-4 h-10 px-4"
                                    >
                                        
                                        <Link href={item.url} prefetch>
                                            <item.icon className="text-muted-foreground group-hover:text-foreground group-data-[active=true]:text-primary" />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                          </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                )
                )}
            </SidebarContent>
        </Sidebar>
    );
};
