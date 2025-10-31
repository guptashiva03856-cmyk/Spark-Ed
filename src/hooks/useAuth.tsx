"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import type { UserProfile } from '@/lib/types';
import { usePathname, useRouter } from 'next/navigation';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface AuthContextType {
  user: User | null;
  userData: UserProfile | null;
  loading: boolean;
  switchUserRole?: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  userData: null,
  loading: true,
});

const defaultAvatar = PlaceHolderImages.find(p => p.id === 'default-avatar')?.imageUrl || '';

const mockUsers: { user: User, userData: UserProfile }[] = [
    {
        user: { uid: 'mock-admin-id', email: 'admin@example.com' } as User,
        userData: { uid: 'mock-admin-id', name: 'Admin User', email: 'admin@example.com', role: 'admin', profilePic: defaultAvatar }
    },
    {
        user: { uid: 'mock-teacher-id', email: 'teacher@example.com' } as User,
        userData: { uid: 'mock-teacher-id', name: 'Teacher User', email: 'teacher@example.com', role: 'teacher', profilePic: defaultAvatar }
    },
    {
        user: { uid: 'mock-student-id', email: 'student@example.com' } as User,
        userData: { uid: 'mock-student-id', name: 'Student User', email: 'student@example.com', role: 'student', profilePic: defaultAvatar }
    }
];


export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentUserIndex, setCurrentUserIndex] = useState(0);

  const switchUserRole = () => {
    setCurrentUserIndex((prevIndex) => (prevIndex + 1) % mockUsers.length);
  };
  
  const { user, userData } = mockUsers[currentUserIndex];
  
  const value = { user, userData, loading: false, switchUserRole };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export const useRequireAuth = () => {
    const auth = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (!auth.loading && !auth.user) {
            router.push(`/?redirect=${pathname}`);
        }
    }, [auth, router, pathname]);

    return auth;
}
