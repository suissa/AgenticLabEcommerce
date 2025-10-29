import { SidebarProvider, SidebarTrigger } from "@/components/Atoms/sidebar";
import { PharmaSidebar } from "@/components/Organisms/PharmaSidebar";

interface PharmaLayoutProps {
  children: React.ReactNode;
}

export function PharmaLayout({ children }: PharmaLayoutProps) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-[#192433]">
        {/* <PharmaSidebar /> */}
        
        <div className="flex-1 flex flex-col">
          
          <main className="flex-1 p-6 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}