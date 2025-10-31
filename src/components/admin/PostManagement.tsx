"use client";

import { useState, useEffect } from "react";
import { collection, onSnapshot, query, orderBy, doc, deleteDoc } from "@/lib/mock-db";
import { db } from "@/lib/mock-db";
import { Post } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import PostCard from "@/components/posts/PostCard";
import NoticeSummarizer from "./NoticeSummarizer";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";

export default function PostManagement() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postsData = snapshot.docs.map(
        (doc: any) => ({ id: doc.id, ...doc.data() } as Post)
      );
      setPosts(postsData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleDeletePost = async (postId: string) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await deleteDoc(doc(db, "posts", postId));
        toast({ title: "Success", description: "Post deleted." });
      } catch (error) {
        toast({ variant: "destructive", title: "Error", description: "Failed to delete post." });
      }
    }
  };

  if (loading) {
     return (
        <Card>
            <CardHeader>
                <Skeleton className="h-6 w-1/4"/>
                <Skeleton className="h-4 w-1/2"/>
            </CardHeader>
            <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                    {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-96 w-full" />)}
                </div>
            </CardContent>
        </Card>
     );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Posts</CardTitle>
        <CardDescription>View and moderate all posts on the platform.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[70vh]">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <div key={post.id} className="relative group">
                <PostCard post={post} onDelete={handleDeletePost} showDelete />
                {post.type === "notice" && (
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <NoticeSummarizer noticeText={post.caption} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
