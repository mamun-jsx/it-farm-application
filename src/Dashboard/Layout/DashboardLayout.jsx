import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import axiosInstance from "../../AxiosApi/axiosInstance"; // Update to your actual path

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "../../components/ui/sidebar";
import DashboardSidebar from "../../components/Dashboard/DashboardSidebar";
import { Separator } from "../../components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../../components/ui/breadcrumb";

const DashboardLayout = () => {
  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    const fetchAdminDashboard = async () => {
      const token = localStorage.getItem("adminToken");
      console.log("DashboardLayout Token:", token); // 🔍 Log token here too

      try {
        const res = await axiosInstance.get("/admin/dashboard");
        setDashboardData(res.data);
        console.log("Dashboard Data:", res.data);
      } catch (error) {
        console.error("Failed to fetch admin dashboard:", error);
      }
    };

    fetchAdminDashboard();
  }, []);

  // Optional: show loading state
  if (!dashboardData) return <div className="p-4">Loading dashboard...</div>;

  return (
    <section>
      <SidebarProvider>
        <DashboardSidebar />
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger className="ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="#">
                    Building Your First Application
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>Date Fetching</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </header>

          {/* Pass dashboardData to children via context if needed */}
          <Outlet />
        </SidebarInset>
      </SidebarProvider>
    </section>
  );
};

export default DashboardLayout;
