"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Loader2, Upload } from "lucide-react";
import { UserProfile } from "@/lib/types";
import { doc, updateDoc } from "@/lib/mock-db";
import { db } from "@/lib/mock-db";

const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
};

export default function ProfileDetails({ userData }: { userData: UserProfile }) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isUploading, setIsUploading] = useState(false);
  const [newAvatar, setNewAvatar] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setNewAvatar(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleAvatarUpload = async () => {
    if (!newAvatar || !user || !db || !preview) return;
    setIsUploading(true);
    try {
      // In mock mode, we just update the user profile with the preview URL
      const userDocRef = doc(db, 'users', user.uid);
      await updateDoc(userDocRef, { profilePic: preview });

      toast({ title: 'Success', description: 'Profile picture updated!' });
      setNewAvatar(null);
      setPreview(null);
    } catch (error) {
      toast({ variant: 'destructive', title: 'Upload failed', description: 'Could not update profile picture.' });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Profile</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center space-y-4">
          <Avatar className="h-24 w-24">
            <AvatarImage src={preview || userData.profilePic} alt={userData.name} />
            <AvatarFallback className="text-3xl">{getInitials(userData.name)}</AvatarFallback>
          </Avatar>
          <div className="text-center">
            <h2 className="text-2xl font-bold">{userData.name}</h2>
            <p className="text-muted-foreground">{userData.email}</p>
            <Badge className="mt-2 capitalize">{userData.role}</Badge>
          </div>
        </div>

        <div className="space-y-2">
            <Label htmlFor="picture">Change Profile Picture</Label>
            <div className="flex gap-2">
                <Input id="picture" type="file" onChange={handleFileChange} accept="image/*" />
                <Button onClick={handleAvatarUpload} disabled={isUploading || !newAvatar}>
                    {isUploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                </Button>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
