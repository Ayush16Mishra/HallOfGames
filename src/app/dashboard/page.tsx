"use client";
import { useState } from "react";
import DashboardLayout from "@/components/dashboard/layout";
import DataViewSales from "@/components/dashboard/dataviewsales";
import DataViewUsers from "@/components/dashboard/dataviewusers";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("sales");

  return (
    <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === "All" && <DataViewSales />}
      {activeTab === "Wishlist" && <DataViewUsers />}
      {activeTab === "Active" && <DataViewUsers />}
      {activeTab === "Paused" && <DataViewUsers />}
      {activeTab === "Settings" && <DataViewUsers />}
      {/* You can add more tab content here */}
    </DashboardLayout>
  );
}
