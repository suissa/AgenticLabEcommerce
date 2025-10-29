import { useState } from "react";
import { useLocation } from "react-router-dom";
import {
  Mic,
  MessageSquare,
  Headphones,
  Heart,
  BarChart3,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/Atoms/sidebar";

const menuItems = [
  {
    title: "Vozes",
    url: "/voice-cloning",
    icon: Mic,
  },
  {
    title: "Interações",
    url: "/responses",
    icon: MessageSquare,
  },
  {
    title: "Atendentes",
    url: "/attendants",
    icon: Headphones,
  },
  {
    title: "Sentimentos",
    url: "/sentiments",
    icon: Heart,
  },
  {
    title: "Insights",
    url: "/predictions",
    icon: BarChart3,
  }
];

export function PharmaSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  const collapsed = state === "collapsed";
  const navigate = useNavigate();
  const isActive = (path: string) => currentPath === path || currentPath.startsWith(path);

  return (
    <Sidebar
      className={`transition-all duration-300 w-14`}
      collapsible="icon"
    >
      <SidebarContent className="bg-[#192433]">
        {/* Brand Section */}
        <div className="p-4 flex justify-center items-center w-full">
          
          <div className="relative w-full max-w-[200px] h-auto group/logo cursor-pointer" onClick={() => navigate("/")}>

            {/* SÍMBOLO DE TRÁS */}
            <img
              src="/simbolo-tras-branco.png"
              className="absolute inset-0 w-full h-full object-contain transition-all duration-200 group-hover/logo:rotate-90 group-hover/logo:brightness-125 z-0"
              alt="Símbolo de fundo"
            />

            {/* SÍMBOLO DA FRENTE (fixo) */}
            <img
              src="/simbolo-frente-branco.png"
              className="relative w-full h-full object-contain z-10 group-hover/logo:scale-150 transition-all duration-500 group-hover/logo:filter group-hover/logo:bg-[#dc174a]"
              alt="Símbolo principal"
            />
          </div>
        </div>
          {collapsed && (
            <div className="text-center">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-black text-sm">
                P
              </div>
            </div>
          )}
        


        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2 mt-8">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className={`text-white py-6 group/menu-item ${
                      isActive(item.url) ? "active" : ""
                    } ${collapsed ? "justify-center" : ""}`}
                  >
                    <a href={item.url}>
                      <item.icon className="w-[60px] h-auto text-white group-hover/menu-item:text-primary" />
                      {!collapsed && (
                        <>
                          <span className="font-medium text-white text-xl hover:text-primary py-2">{item.title}</span>
                          <ChevronRight className="h-4 w-4 ml-auto transition-transform duration-200" />
                        </>
                      )}
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}