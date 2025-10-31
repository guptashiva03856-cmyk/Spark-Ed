"use client";

import { useState, useEffect } from 'react';
import { collection, query, onSnapshot, orderBy } from '@/lib/mock-db';
import { db } from '@/lib/mock-db';
import { Assignment } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { BookOpen, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const AssignmentCard = ({ assignment }: { assignment: Assignment }) => {
    return (
        <Card>
            <CardHeader>
                <div className='flex justify-between items-start'>
                    <div>
                        <CardTitle>{assignment.title}</CardTitle>
                        <CardDescription>by {assignment.teacherName}</CardDescription>
                    </div>
                     <Badge variant="secondary">{assignment.subject}</Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-muted-foreground">{assignment.description}</p>
                <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="mr-2 h-4 w-4" />
                    Due by {format(assignment.dueDate.toDate(), 'PPP')}
                </div>
                 <Button>Submit Assignment</Button>
            </CardContent>
        </Card>
    )
}


export default function AssignmentsPage() {
    const [assignments, setAssignments] = useState<Assignment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const q = query(collection(db, 'assignments'), orderBy('dueDate', 'asc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const assignmentsData = snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() } as Assignment));
            setAssignments(assignmentsData);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const PageSkeleton = () => (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-64 w-full" />)}
      </div>
    );

    return (
        <div>
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Assignments</h1>
                <p className="text-muted-foreground">Upcoming and due assignments.</p>
            </div>

            {loading ? (
                <PageSkeleton />
            ) : (
                 <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {assignments.length > 0 ? (
                        assignments.map(assignment => <AssignmentCard key={assignment.id} assignment={assignment} />)
                    ) : (
                        <div className="md:col-span-2 lg:col-span-3 text-center py-16 bg-background rounded-lg">
                            <BookOpen className="mx-auto h-12 w-12 text-muted-foreground" />
                            <h3 className="mt-4 text-xl font-semibold">No assignments right now</h3>
                            <p className="text-muted-foreground mt-2">Enjoy the break, or check back later for new assignments.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
