"use client";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import AuthForm from "@/components/auth/AuthForm";
import { Logo } from "@/components/Logo";
import { Skeleton } from "@/components/ui/skeleton";

export default function AuthPage() {
  const { user, userData, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user && userData) {
      if (userData.role === 'admin') {
        router.replace('/admin');
      } else {
        router.replace('/dashboard');
      }
    }
  }, [user, userData, loading, router]);

  if (loading || user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-secondary">
        <div className="flex justify-center mb-8">
            <Logo />
        </div>
        <Skeleton className="h-96 w-full max-w-md bg-background" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-secondary p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
            <div className="mx-auto mb-4 flex justify-center">
                <Logo />
            </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground font-headline">
            Welcome to Spark_Ed
          </h1>
          <p className="mt-2 text-muted-foreground">
            Your classroom's social and learning network.
          </p>
        </div>
        <AuthForm />
      </div>
    </div>
  );
}
