"use client";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Header from "@/components/layout/Header";
import { Skeleton } from "@/components/ui/skeleton";
import { Logo } from "@/components/Logo";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
        <div className="flex flex-col min-h-screen">
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-16 items-center">
                    <div className="mr-4 hidden md:flex">
                        <Logo />
                    </div>
                    <div className="flex flex-1 items-center justify-end space-x-4">
                        <Skeleton className="h-8 w-20 hidden md:block" />
                        <Skeleton className="h-8 w-20 hidden md:block" />
                        <Skeleton className="h-8 w-20 hidden md:block" />
                        <Skeleton className="h-10 w-10 rounded-full" />
                    </div>
                </div>
            </header>
            <main className="flex-1 container py-8">
                <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                    <div className="md:col-span-2 space-y-8">
                        <Skeleton className="h-96 w-full" />
                        <Skeleton className="h-96 w-full" />
                    </div>
                    <div className="hidden md:block space-y-4">
                        <Skeleton className="h-32 w-full" />
                         <Skeleton className="h-64 w-full" />
                    </div>
                </div>
            </main>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary">
      <Header />
      <main className="container py-8">{children}</main>
    </div>
  );
}
