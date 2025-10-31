"use client";

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { collection, query, onSnapshot, orderBy, where, addDoc, serverTimestamp } from '@/lib/mock-db';
import { db, getAllAssignments } from '@/lib/mock-db';
import { useAuth } from '@/hooks/useAuth';
import { Grade, UserProfile, Assignment } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { Loader2, Award, FileText } from 'lucide-react';
import { format } from 'date-fns';

const gradeSchema = z.object({
  studentId: z.string().min(1, "Please select a student."),
  assignmentId: z.string().min(1, "Please select an assignment."),
  marks: z.coerce.number().min(0, "Marks cannot be negative."),
  totalMarks: z.coerce.number().min(1, "Total marks must be at least 1."),
}).refine(data => data.marks <= data.totalMarks, {
    message: "Marks cannot exceed total marks.",
    path: ['marks'],
});

type GradeValues = z.infer<typeof gradeSchema>;

const getGradeLetter = (marks: number, totalMarks: number): string => {
    const percentage = (marks / totalMarks) * 100;
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B+';
    if (percentage >= 60) return 'B';
    if (percentage >= 50) return 'C';
    if (percentage >= 40) return 'D';
    return 'F';
};

const TeacherView = () => {
    const { userData } = useAuth();
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [students, setStudents] = useState<UserProfile[]>([]);
    const [assignments, setAssignments] = useState<Assignment[]>([]);
    const [grades, setGrades] = useState<Grade[]>([]);
    const [loadingData, setLoadingData] = useState(true);

    const form = useForm<GradeValues>({
        resolver: zodResolver(gradeSchema),
        defaultValues: { totalMarks: 100 }
    });

    useEffect(() => {
        setAssignments(getAllAssignments());

        const studentsQuery = query(collection(db, 'users'), where('role', '==', 'student'));
        const studentsUnsubscribe = onSnapshot(studentsQuery, (snapshot) => {
            const studentsData = snapshot.docs.map(doc => doc.data() as UserProfile);
            setStudents(studentsData);
        });

        const gradesQuery = query(collection(db, 'grades'), orderBy('timestamp', 'desc'));
        const gradesUnsubscribe = onSnapshot(gradesQuery, (snapshot) => {
            const gradesData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Grade));
            setGrades(gradesData);
            setLoadingData(false);
        });

        return () => {
            studentsUnsubscribe();
            gradesUnsubscribe();
        };
    }, []);

    const onSubmit = async (data: GradeValues) => {
        if (!userData) return;
        setIsLoading(true);

        const student = students.find(s => s.uid === data.studentId);
        const assignment = assignments.find(a => a.id === data.assignmentId);

        if (!student || !assignment) {
            toast({ variant: 'destructive', title: 'Invalid student or assignment.' });
            setIsLoading(false);
            return;
        }

        try {
            await addDoc(collection(db, 'grades'), {
                studentId: data.studentId,
                studentName: student.name,
                assignmentId: data.assignmentId,
                assignmentTitle: assignment.title,
                subject: assignment.subject,
                marks: data.marks,
                totalMarks: data.totalMarks,
                grade: getGradeLetter(data.marks, data.totalMarks),
                teacherName: userData.name,
                timestamp: serverTimestamp(),
            });
            toast({ title: 'Grade added successfully!' });
            form.reset({ totalMarks: 100 });
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Failed to add grade', description: error.message });
        } finally {
            setIsLoading(false);
        }
    };

    return (
         <div className="grid gap-8 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>Add Grade</CardTitle>
                    <CardDescription>Enter marks for a student's assignment.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <div className="space-y-2">
                            <Label>Student</Label>
                            <Select onValueChange={(value) => form.setValue('studentId', value)} value={form.watch('studentId')}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a student" />
                                </SelectTrigger>
                                <SelectContent>
                                    {students.map(s => <SelectItem key={s.uid} value={s.uid}>{s.name}</SelectItem>)}
                                </SelectContent>
                            </Select>
                            {form.formState.errors.studentId && <p className="text-sm text-destructive">{form.formState.errors.studentId.message}</p>}
                        </div>
                         <div className="space-y-2">
                            <Label>Assignment</Label>
                            <Select onValueChange={(value) => form.setValue('assignmentId', value)} value={form.watch('assignmentId')}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select an assignment" />
                                </SelectTrigger>
                                <SelectContent>
                                    {assignments.map(a => <SelectItem key={a.id} value={a.id}>{a.title}</SelectItem>)}
                                </SelectContent>
                            </Select>
                            {form.formState.errors.assignmentId && <p className="text-sm text-destructive">{form.formState.errors.assignmentId.message}</p>}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-2">
                                <Label htmlFor="marks">Marks</Label>
                                <Input id="marks" type="number" {...form.register('marks')} />
                                {form.formState.errors.marks && <p className="text-sm text-destructive">{form.formState.errors.marks.message}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="totalMarks">Total Marks</Label>
                                <Input id="totalMarks" type="number" {...form.register('totalMarks')} />
                                {form.formState.errors.totalMarks && <p className="text-sm text-destructive">{form.formState.errors.totalMarks.message}</p>}
                            </div>
                        </div>
                        <Button type="submit" className="w-full" disabled={isLoading}>
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Submit Grade
                        </Button>
                    </form>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Grades</CardTitle>
                    <CardDescription>All grades submitted by teachers.</CardDescription>
                </CardHeader>
                <CardContent>
                    {loadingData ? <Skeleton className="h-64 w-full" /> : (
                         <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Student</TableHead>
                                    <TableHead>Assignment</TableHead>
                                    <TableHead className="text-right">Score</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {grades.map(g => (
                                    <TableRow key={g.id}>
                                        <TableCell>{g.studentName}</TableCell>
                                        <TableCell>{g.assignmentTitle}</TableCell>
                                        <TableCell className="text-right font-medium">{g.marks}/{g.totalMarks} ({g.grade})</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

const StudentView = () => {
    const { user } = useAuth();
    const [grades, setGrades] = useState<Grade[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;
        const q = query(collection(db, 'grades'), where('studentId', '==', user.uid), orderBy('timestamp', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const gradesData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Grade));
            setGrades(gradesData);
            setLoading(false);
        });
        return () => unsubscribe();
    }, [user]);

    if (loading) {
        return (
             <div className="space-y-4">
                <Skeleton className="h-40 w-full" />
                <Skeleton className="h-40 w-full" />
                <Skeleton className="h-40 w-full" />
            </div>
        )
    }

    return (
         <div className="space-y-6">
            {grades.length > 0 ? (
                grades.map(grade => (
                    <Card key={grade.id}>
                         <CardHeader>
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle>{grade.assignmentTitle}</CardTitle>
                                    <CardDescription>{grade.subject}</CardDescription>
                                </div>
                                <div className="text-right">
                                    <p className="text-2xl font-bold">{grade.grade}</p>
                                    <p className="text-sm text-muted-foreground">{grade.marks}/{grade.totalMarks}</p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                             <p className="text-sm text-muted-foreground">
                                Graded by {grade.teacherName} on {format(grade.timestamp.toDate(), 'PPP')}
                            </p>
                        </CardContent>
                    </Card>
                ))
            ) : (
                <div className="text-center py-16 bg-background rounded-lg">
                    <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-4 text-xl font-semibold">No grades yet</h3>
                    <p className="text-muted-foreground mt-2">Your grades will appear here once they are published.</p>
                </div>
            )}
        </div>
    );
};

export default function GradesPage() {
    const { userData, loading } = useAuth();
    
    return (
        <div>
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Grades</h1>
                <p className="text-muted-foreground">
                    {userData?.role === 'student' ? 'View your academic performance.' : 'Manage student grades.'}
                </p>
            </div>
            
            {loading ? <Skeleton className="h-[60vh] w-full" /> : (
                <>
                    {userData?.role === 'student' ? <StudentView /> : <TeacherView />}
                </>
            )}
        </div>
    );
}
