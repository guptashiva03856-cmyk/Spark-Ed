"use client";

import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot } from '@/lib/mock-db';
import { db } from '@/lib/mock-db';
import { Post } from '@/lib/types';
import PostCard from '@/components/posts/PostCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle } from 'lucide-react';

export default function DashboardPage() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const q = query(collection(db, 'posts'), orderBy('timestamp', 'desc'));
        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const postsData: Post[] = [];
            querySnapshot.docs.forEach((doc: any) => {
                postsData.push({ id: doc.id, ...doc.data() } as Post);
            });
            setPosts(postsData);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const PageSkeleton = () => (
        <div className="max-w-xl mx-auto space-y-6">
            <Skeleton className="h-96 w-full" />
            <Skeleton className="h-96 w-full" />
            <Skeleton className="h-96 w-full" />
        </div>
    );

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Feed</h1>
                <Button asChild>
                    <Link href="/upload">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Create Post
                    </Link>
                </Button>
            </div>

            {loading ? (
                <PageSkeleton />
            ) : (
                <div className="max-w-xl mx-auto space-y-6">
                    {posts.length > 0 ? (
                        posts.map(post => <PostCard key={post.id} post={post} />)
                    ) : (
                        <div className="text-center py-16 bg-background rounded-lg">
                            <h3 className="text-xl font-semibold">No posts yet</h3>
                            <p className="text-muted-foreground mt-2">Be the first to share something!</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
