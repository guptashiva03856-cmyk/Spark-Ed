"use client";

import Image from 'next/image';
import { Post } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Heart, MessageCircle, UserCheck } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useAuth } from '@/hooks/useAuth';
import { useState } from 'react';
import { doc, updateDoc } from '@/lib/mock-db';
import { db } from '@/lib/mock-db';
import AttendanceTracker from './AttendanceTracker';

interface PostCardProps {
  post: Post;
  onDelete?: (postId: string) => void;
  showDelete?: boolean;
}

const getInitials = (name: string) => {
  const names = name.split(' ');
  if (names.length > 1) {
    return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
};

export default function PostCard({ post, onDelete, showDelete = false }: PostCardProps) {
  const timeAgo = post.timestamp ? formatDistanceToNow(post.timestamp.toDate(), { addSuffix: true }) : 'just now';
  const { user } = useAuth();
  
  const [attendance, setAttendance] = useState(post.attendance || []);
  const hasAttended = user ? attendance.includes(user.uid) : false;

  const handleAttendance = async () => {
    if (!user) return;
    const postRef = doc(db, 'posts', post.id);
    let newAttendance;
    if (hasAttended) {
        newAttendance = attendance.filter(uid => uid !== user.uid);
    } else {
        newAttendance = [...attendance, user.uid];
    }
    setAttendance(newAttendance); // Optimistic update
    await updateDoc(postRef, { attendance: newAttendance });
  };

  return (
    <Card className="w-full overflow-hidden">
      <CardHeader className="flex flex-row items-center gap-3 p-4">
        <Avatar>
          <AvatarImage src={post.authorProfilePic} alt={post.authorName} />
          <AvatarFallback>{getInitials(post.authorName)}</AvatarFallback>
        </Avatar>
        <div className="grid gap-0.5 text-sm">
          <div className="font-semibold">{post.authorName}</div>
          <div className="text-xs text-muted-foreground">{timeAgo}</div>
        </div>
        {post.type === 'notice' && (
            <div className="ml-auto text-xs font-bold uppercase text-primary bg-primary/10 px-2 py-1 rounded-md">Notice</div>
        )}
      </CardHeader>
      <CardContent className="p-0">
        <p className="px-4 pb-4 text-sm">{post.caption}</p>
        {post.videoUrl ? (
          <div className="relative aspect-video w-full bg-black">
            <video
              src={post.videoUrl}
              controls
              className="w-full h-full object-contain"
              data-ai-hint="post video"
            />
          </div>
        ) : post.imageUrl && (
            <div className="relative aspect-video w-full">
                <Image 
                    src={post.imageUrl} 
                    alt="Post image" 
                    fill
                    className="object-cover"
                    data-ai-hint="post image"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
            </div>
        )}
      </CardContent>
      <CardFooter className="p-2 flex justify-between">
        <div className="flex gap-1 items-center">
            <Button variant="ghost" size="sm">
                <Heart className="mr-2 h-4 w-4" />
                Like
            </Button>
            <Button variant="ghost" size="sm">
                <MessageCircle className="mr-2 h-4 w-4" />
                Comment
            </Button>
             <Button variant={hasAttended ? "secondary" : "ghost"} size="sm" onClick={handleAttendance}>
                <UserCheck className="mr-2 h-4 w-4" />
                {hasAttended ? 'Attended' : 'Attendance'}
            </Button>
            <AttendanceTracker attendeeIds={attendance} />
        </div>
        {showDelete && onDelete && (
          <Button variant="destructive" size="sm" onClick={() => onDelete(post.id)}>
            Delete
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
