"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Home, Bell, Upload, User as UserIcon, LogOut, Menu, Shield, Calendar, BookOpen, Award } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { UserProfile } from "@/lib/types";
import UserRoleSwitcher from "../dev/UserRoleSwitcher";

const getInitials = (name: string) => {
  const names = name.split(' ');
  if (names.length > 1) {
    return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
};

const navLinks = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/notices", label: "Notices", icon: Bell },
  { href: "/schedule", label: "Schedule", icon: Calendar },
  { href: "/assignments", label: "Assignments", icon: BookOpen },
  { href: "/grades", label: "Grades", icon: Award },
  { href: "/upload", label: "Upload", icon: Upload },
  { href: "/profile", label: "Profile", icon: UserIcon },
];

const AdminNavLink = { href: "/admin", label: "Admin", icon: Shield };

export default function Header() {
  const { user, userData } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    // In mock mode, this will just redirect
    router.push("/");
  };

  const allNavLinks = userData?.role === 'admin' ? [...navLinks, AdminNavLink] : navLinks;

  const NavItems = ({ isMobile = false }: { isMobile?: boolean }) => (
    <>
      {allNavLinks.map(({ href, label, icon: Icon }) => (
        <Button
          key={href}
          variant="ghost"
          asChild
          className={cn(
            "justify-start",
            pathname === href ? "bg-accent text-accent-foreground" : "",
            isMobile ? "w-full" : ""
          )}
        >
          <Link href={href}>
            <Icon className="mr-2 h-4 w-4" />
            {label}
          </Link>
        </Button>
      ))}
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
            <Logo />
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-xs pr-0">
                <div className="flex flex-col h-full">
                    <div className="p-4 border-b">
                        <Logo />
                    </div>
                    <nav className="flex flex-col gap-2 p-4">
                        <NavItems isMobile />
                    </nav>
                </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <nav className="hidden md:flex md:gap-2">
            <NavItems />
          </nav>

          <UserRoleSwitcher />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-9 w-9">
                  <AvatarImage src={userData?.profilePic} alt={userData?.name} />
                  <AvatarFallback>{userData?.name ? getInitials(userData.name) : <UserIcon />}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{userData?.name}</p>
                  <p className="text-xs leading-none text-muted-foreground">{userData?.email}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push('/profile')}>
                <UserIcon className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
