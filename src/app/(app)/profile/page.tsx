"use client";

import ProfileDetails from "@/components/profile/ProfileDetails";
import UserPosts from "@/components/profile/UserPosts";
import { useAuth } from "@/hooks/useAuth";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProfilePage() {
  const { userData, loading } = useAuth();

  if (loading || !userData) {
    return (
        <div className="space-y-8">
            <Skeleton className="h-64 w-full max-w-lg mx-auto" />
            <Skeleton className="h-8 w-1/4 mt-8 mb-4" />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-96 w-full" />)}
            </div>
        </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="max-w-lg mx-auto">
        <ProfileDetails userData={userData} />
      </div>
      <UserPosts />
    </div>
  );
}
