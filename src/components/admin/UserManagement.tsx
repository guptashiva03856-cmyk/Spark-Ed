"use client";

import { useState, useEffect } from "react";
import { collection, onSnapshot, doc, updateDoc } from "@/lib/mock-db";
import { db } from "@/lib/mock-db";
import { UserProfile, UserRole } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "../ui/button";
import AddUserForm from "./AddUserForm";

const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
};

export default function UserManagement() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "users"), (snapshot) => {
      const usersData = snapshot.docs.map(
        (doc: any) => ({ uid: doc.id, ...doc.data() } as UserProfile)
      );
      setUsers(usersData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleRoleChange = async (uid: string, role: UserRole) => {
    try {
      const userRef = doc(db, "users", uid);
      await updateDoc(userRef, { role });
      toast({ title: "Success", description: "User role updated." });
    } catch (error: any) {
      toast({ variant: "destructive", title: "Error", description: "Failed to update role." });
    }
  };
  
  const roleVariant = (role: UserRole) => {
    switch(role) {
        case 'admin': return 'destructive';
        case 'teacher': return 'default';
        case 'student': return 'secondary';
    }
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
            <Skeleton className="h-6 w-1/4"/>
            <Skeleton className="h-4 w-1/2"/>
        </CardHeader>
        <CardContent>
            <div className="space-y-2">
                {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
            </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>All Users</CardTitle>
            <CardDescription>View and manage all registered users on the platform.</CardDescription>
          </div>
          <AddUserForm />
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead className="text-right">Manage Role</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.uid}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={user.profilePic} />
                      <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{user.name}</span>
                  </div>
                </TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                    <Badge variant={roleVariant(user.role)}>{user.role}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Select
                    defaultValue={user.role}
                    onValueChange={(value: UserRole) => handleRoleChange(user.uid, value)}
                  >
                    <SelectTrigger className="w-[120px]">
                      <SelectValue placeholder="Change role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">Student</SelectItem>
                      <SelectItem value="teacher">Teacher</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
