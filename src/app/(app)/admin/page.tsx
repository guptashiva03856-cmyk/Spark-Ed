"use client";

import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import AdminDashboard from "@/components/admin/AdminDashboard";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminPage() {
  const { userData, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && userData?.role !== 'admin') {
      router.replace('/dashboard');
    }
  }, [userData, loading, router]);

  if (loading || !userData || userData.role !== 'admin') {
     return (
        <div className="space-y-6">
            <div>
                <Skeleton className="h-8 w-1/4"/>
                <Skeleton className="h-4 w-1/2 mt-2"/>
            </div>
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-[60vh] w-full" />
        </div>
     );
  }

  return (
    <div>
      <AdminDashboard />
    </div>
  );
}
