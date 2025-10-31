import type { Timestamp } from 'firebase/firestore';

export type UserRole = 'student' | 'teacher' | 'admin';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  profilePic: string;
}

export type PostType = 'post' | 'notice';

export interface Post {
  id: string;
  authorId: string;
  authorName:string;
  caption: string;
  imageUrl?: string;
  videoUrl?: string;
  type: PostType;
  timestamp: Timestamp;
  authorProfilePic?: string;
  attendance?: string[]; // Array of user UIDs
}

export interface Comment {
    id: string;
    postId: string;
    userId: string;
    userName: string;
    userProfilePic: string;
    text: string;
    timestamp: Timestamp;
}

export interface Lecture {
  id: string;
  title: string;
  description: string;
  teacherName: string;
  dayOfWeek: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  startTime: string;
  endTime: string;
  room: string;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  dueDate: Timestamp;
  subject: string;
  teacherName: string;
}

export interface Grade {
    id: string;
    studentId: string;
    studentName: string;
    assignmentId: string;
    assignmentTitle: string;
    subject: string;
    marks: number;
    totalMarks: number;
    grade: string;
    teacherName: string;
    timestamp: Timestamp;
}
