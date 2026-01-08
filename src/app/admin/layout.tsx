import { ReactNode } from "react";

import { getSessionUserOrRedirect } from "@/features/auth/session";

import { AdminFooter } from "@/components/layouts/admin/Footer";
import { AdminSidebar } from "@/components/layouts/admin/Sidebar";
import { AdminTopbar } from "@/components/layouts/admin/Topbar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

const ProtectedLayout = async ({ children }: { children: ReactNode }) => {
    const user = await getSessionUserOrRedirect();

    return (
        <SidebarProvider>
            <AdminSidebar />
            <SidebarInset>
                <main className="flex min-w-0 grow flex-col">
                    <AdminTopbar user={user} />
                    <div className="h-full grow p-6">{children}</div>
                    <AdminFooter />
                </main>
            </SidebarInset>
        </SidebarProvider>
    );
};

export default ProtectedLayout;
