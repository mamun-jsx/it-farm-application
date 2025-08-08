import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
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
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  //  admin logout
  const handleLogout = () => {
    console.log("Logging out...");
    localStorage.removeItem("adminToken");
    navigate("/zisport-login-credential");
  };

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/zisport-login-credential");
      return;
    }

    const fetchAdminDashboard = async () => {
      try {
        const res = await axiosInstance.get("/admin/dashboard");
        setDashboardData(res.data);
      } catch (error) {
        console.error("Failed to fetch admin dashboard:", error);
        // Optional: Redirect to login if API fails due to auth
        navigate("/zisport-login-credential");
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
                <BreadcrumbItem className="hidden md:block"></BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>
                    <button
                      className="ml-auto text-sm text-white px-2 py-1 rounded cursor-pointer bg-black hover:underline "
                      onClick={handleLogout}
                    >
                      Log out
                    </button>
                  </BreadcrumbPage>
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
