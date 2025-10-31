"use client";

import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from '@/lib/mock-db';
import { db } from '@/lib/mock-db';
import { Lecture } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Calendar } from 'lucide-react';

const dayOrder = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export default function SchedulePage() {
    const [lectures, setLectures] = useState<Lecture[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const q = query(collection(db, 'lectures'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const lecturesData = snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() } as Lecture));
            setLectures(lecturesData);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const groupedLectures = lectures.reduce((acc, lecture) => {
        (acc[lecture.dayOfWeek] = acc[lecture.dayOfWeek] || []).push(lecture);
        // Sort lectures within each day by start time
        acc[lecture.dayOfWeek].sort((a, b) => a.startTime.localeCompare(b.startTime));
        return acc;
    }, {} as Record<string, Lecture[]>);
    
    const PageSkeleton = () => (
      <div className="space-y-6">
        {[...Array(3)].map((_, i) => (
           <Card key={i}>
                <CardHeader>
                    <Skeleton className="h-7 w-1/4" />
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        {[...Array(2)].map((_, j) => <Skeleton key={j} className="h-12 w-full" />)}
                    </div>
                </CardContent>
           </Card>
        ))}
      </div>
    );

    return (
        <div>
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Lecture Schedule</h1>
                <p className="text-muted-foreground">Your weekly academic calendar.</p>
            </div>

            {loading ? (
                <PageSkeleton />
            ) : (
                 <div className="space-y-8">
                    {dayOrder.map(day => (
                        groupedLectures[day] ? (
                            <Card key={day}>
                                <CardHeader>
                                    <CardTitle>{day}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead className="w-[120px]">Time</TableHead>
                                                <TableHead>Lecture</TableHead>
                                                <TableHead>Teacher</TableHead>
                                                <TableHead className="text-right">Room</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {groupedLectures[day].map(lecture => (
                                                <TableRow key={lecture.id}>
                                                    <TableCell className="font-medium">{lecture.startTime} - {lecture.endTime}</TableCell>
                                                    <TableCell>
                                                        <div className="font-semibold">{lecture.title}</div>
                                                        <div className="text-sm text-muted-foreground hidden md:block">{lecture.description}</div>
                                                    </TableCell>
                                                    <TableCell>{lecture.teacherName}</TableCell>
                                                    <TableCell className="text-right">
                                                        <Badge variant="secondary">{lecture.room}</Badge>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </CardContent>
                            </Card>
                        ) : null
                    ))}
                    
                    {lectures.length === 0 && (
                         <div className="text-center py-16 bg-background rounded-lg">
                            <Calendar className="mx-auto h-12 w-12 text-muted-foreground" />
                            <h3 className="mt-4 text-xl font-semibold">No lectures scheduled</h3>
                            <p className="text-muted-foreground mt-2">The schedule is currently empty. Please check back later.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
