"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getAllUsers } from '@/lib/mock-db';
import { UserProfile } from '@/lib/types';
import { Badge } from '../ui/badge';

interface AttendanceTrackerProps {
    attendeeIds: string[];
}

const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
};

export default function AttendanceTracker({ attendeeIds }: AttendanceTrackerProps) {
    const [isOpen, setIsOpen] = useState(false);

    if (!attendeeIds || attendeeIds.length === 0) {
        return <Badge variant="outline" className="ml-2">0 Attended</Badge>;
    }
    
    const allUsers = getAllUsers();
    const attendees = attendeeIds.map(id => allUsers.find(u => u.uid === id)).filter(Boolean) as UserProfile[];

    return (
        <>
            <button onClick={() => setIsOpen(true)} className="ml-2">
                 <Badge variant="secondary">{attendeeIds.length} Attended</Badge>
            </button>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Attendance</DialogTitle>
                        <DialogDescription>
                            {attendees.length} people have marked their attendance.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 max-h-80 overflow-y-auto py-4">
                        {attendees.map(attendee => (
                             <div key={attendee.uid} className="flex items-center gap-3">
                                <Avatar>
                                    <AvatarImage src={attendee.profilePic} />
                                    <AvatarFallback>{getInitials(attendee.name)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{attendee.name}</p>
                                    <p className="text-sm text-muted-foreground">{attendee.email}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                     <DialogFooter>
                        <Button onClick={() => setIsOpen(false)}>Close</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
