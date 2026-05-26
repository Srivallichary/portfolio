import type { Metadata } from "next";
import AdminDashboard from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Portfolio admin panel",
  robots: { index: false, follow: false },
};

/**
 * Admin dashboard page — protected in production via middleware
 */
export default function AdminPage() {
  return <AdminDashboard />;
}
