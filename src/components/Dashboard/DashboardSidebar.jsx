import { Link } from "react-router-dom";
import { EditIcon, Home, Mail } from "lucide-react";
import { MdPostAdd } from "react-icons/md";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../ui/sidebar";

export default function DashboardSidebar() {
  const items = [
    
    {
      title: "Client Email",
      url: "/dashboard/admin/client-email",
      icon: Mail,
    },
    { title: "Add Blog", url: "/dashboard/admin/blog-post", icon: MdPostAdd },
    {
      title: "Edit Blog",
      url: "blog-update",
      icon: EditIcon,
    },
    {
      title: "Contact Form",
      url: "client-request",
      icon: EditIcon,
    },
    {
      title: "Pop Up Form",
      url: "pop-up-form-data",
      icon: EditIcon,
    },
    {
      title: "Database Storage",
      url: "mongo-stats",
      icon: EditIcon,
    },
  ];
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link to={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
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
