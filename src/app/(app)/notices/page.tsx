"use client";

import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, where } from '@/lib/mock-db';
import { db } from '@/lib/mock-db';
import { Post } from '@/lib/types';
import PostCard from '@/components/posts/PostCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Bell } from 'lucide-react';

export default function NoticeBoardPage() {
    const [notices, setNotices] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const q = query(
            collection(db, 'posts'),
            where('type', '==', 'notice'),
            orderBy('timestamp', 'desc')
        );
        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const noticesData: Post[] = [];
            querySnapshot.docs.forEach((doc: any) => {
                noticesData.push({ id: doc.id, ...doc.data() } as Post);
            });
            setNotices(noticesData);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const PageSkeleton = () => (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-96 w-full" />)}
        </div>
    );

    return (
        <div>
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Notice Board</h1>
                <p className="text-muted-foreground">Official announcements and updates.</p>
            </div>

            {loading ? (
                <PageSkeleton />
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {notices.length > 0 ? (
                        notices.map(notice => <PostCard key={notice.id} post={notice} />)
                    ) : (
                        <div className="md:col-span-2 lg:col-span-3 text-center py-16 bg-background rounded-lg">
                             <Bell className="mx-auto h-12 w-12 text-muted-foreground" />
                            <h3 className="mt-4 text-xl font-semibold">No notices right now</h3>
                            <p className="text-muted-foreground mt-2">Check back later for updates.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
