import { Post, UserProfile, UserRole, Lecture, Assignment, Grade } from './types';
import { PlaceHolderImages } from './placeholder-images';

const defaultAvatar = PlaceHolderImages.find(p => p.id === 'default-avatar')?.imageUrl;

let users: UserProfile[] = [
    { uid: 'mock-admin-id', name: 'Admin User', email: 'admin@example.com', role: 'admin', profilePic: defaultAvatar || '' },
    { uid: 'mock-teacher-id', name: 'Teacher User', email: 'teacher@example.com', role: 'teacher', profilePic: defaultAvatar || '' },
    { uid: 'mock-student-id', name: 'Student User', email: 'student@example.com', role: 'student', profilePic: defaultAvatar || '' },
    { uid: 'mock-student-id-2', name: 'Jane Smith', email: 'jane@example.com', role: 'student', profilePic: defaultAvatar || '' },
];

let posts: Post[] = [
    { id: '1', authorId: 'mock-teacher-id', authorName: 'Teacher User', authorProfilePic: defaultAvatar, caption: 'This is an important notice for all students.', imageUrl: PlaceHolderImages.find(p => p.id === 'post-placeholder-1')?.imageUrl || '', type: 'notice', timestamp: { toDate: () => new Date() } as any, attendance: ['mock-student-id'] },
    { id: '2', authorId: 'mock-student-id', authorName: 'Student User', authorProfilePic: defaultAvatar, caption: 'Had a great time in class today!', imageUrl: PlaceHolderImages.find(p => p.id === 'post-placeholder-2')?.imageUrl || '', type: 'post', timestamp: { toDate: () => new Date(Date.now() - 1000 * 60 * 5) } as any, attendance: [] },
    { id: '3', authorId: 'mock-admin-id', authorName: 'Admin User', authorProfilePic: defaultAvatar, caption: 'Welcome to the new school year!', imageUrl: PlaceHolderImages.find(p => p.id === 'post-placeholder-3')?.imageUrl || '', type: 'post', timestamp: { toDate: () => new Date(Date.now() - 1000 * 60 * 10) } as any, attendance: ['mock-student-id', 'mock-teacher-id'] },
];

let lectures: Lecture[] = [
    { id: 'lec1', title: 'Introduction to React', description: 'Covering the basics of React, components, state, and props.', teacherName: 'Dr. Evelyn Reed', dayOfWeek: 'Monday', startTime: '10:00', endTime: '11:00', room: 'A-101' },
    { id: 'lec2', title: 'Advanced CSS', description: 'Deep dive into Flexbox, Grid, and responsive design.', teacherName: 'Prof. Marcus Kane', dayOfWeek: 'Monday', startTime: '11:00', endTime: '12:00', room: 'B-203' },
    { id: 'lec3', title: 'Data Structures', description: 'Understanding arrays, linked lists, and trees.', teacherName: 'Dr. Alan Grant', dayOfWeek: 'Tuesday', startTime: '09:00', endTime: '10:30', room: 'C-305' },
    { id: 'lec4', title: 'State Management with Redux', description: 'Learning global state management patterns.', teacherName: 'Dr. Evelyn Reed', dayOfWeek: 'Wednesday', startTime: '10:00', endTime: '11:30', room: 'A-101' },
    { id: 'lec5', title: 'Firebase for Web', description: 'Integrating Firebase services into web applications.', teacherName: 'Prof. Marcus Kane', dayOfWeek: 'Thursday', startTime: '13:00', endTime: '14:30', room: 'D-110' },
    { id: 'lec6', title: 'Project Workshop', description: 'Group work and project guidance session.', teacherName: 'Dr. Alan Grant', dayOfWeek: 'Friday', startTime: '14:00', endTime: '16:00', room: 'E-201' },
];

let assignments: Assignment[] = [
    { id: 'assign1', title: 'React Hooks Essay', description: 'Write a 500-word essay on the importance of React Hooks.', dueDate: { toDate: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) } as any, subject: 'Computer Science', teacherName: 'Dr. Evelyn Reed' },
    { id: 'assign2', title: 'CSS Grid Layout Practice', description: 'Create a complex layout using CSS Grid. Submit the CodePen link.', dueDate: { toDate: () => new Date(Date.now() + 5 * 24 * 60 * 60 * 1000) } as any, subject: 'Web Design', teacherName: 'Prof. Marcus Kane' },
    { id: 'assign3', title: 'Binary Tree Implementation', description: 'Implement a binary tree in JavaScript with traversal methods.', dueDate: { toDate: () => new Date(Date.now() + 10 * 24 * 60 * 60 * 1000) } as any, subject: 'Data Structures', teacherName: 'Dr. Alan Grant' },
];

let grades: Grade[] = [
    { id: 'grade1', studentId: 'mock-student-id', studentName: 'Student User', assignmentId: 'assign1', assignmentTitle: 'React Hooks Essay', subject: 'Computer Science', marks: 85, totalMarks: 100, grade: 'A', teacherName: 'Dr. Evelyn Reed', timestamp: { toDate: () => new Date() } as any },
    { id: 'grade2', studentId: 'mock-student-id', studentName: 'Student User', assignmentId: 'assign2', assignmentTitle: 'CSS Grid Layout Practice', subject: 'Web Design', marks: 92, totalMarks: 100, grade: 'A+', teacherName: 'Prof. Marcus Kane', timestamp: { toDate: () => new Date() } as any },
    { id: 'grade3', studentId: 'mock-student-id-2', studentName: 'Jane Smith', assignmentId: 'assign1', assignmentTitle: 'React Hooks Essay', subject: 'Computer Science', marks: 78, totalMarks: 100, grade: 'B+', teacherName: 'Dr. Evelyn Reed', timestamp: { toDate: () => new Date() } as any },
];


const listeners: { [key: string]: ((data: any[]) => void)[] } = {
    posts: [],
    users: [],
    lectures: [],
    assignments: [],
    grades: [],
};

const notifyListeners = (collectionName: 'posts' | 'users' | 'lectures' | 'assignments' | 'grades') => {
    let data: any[] = [];
    switch (collectionName) {
        case 'posts':
            data = posts;
            break;
        case 'users':
            data = users;
            break;
        case 'lectures':
            data = lectures;
            break;
        case 'assignments':
            data = assignments;
            break;
        case 'grades':
            data = grades;
            break;
    }
    
    // Sort posts by timestamp descending before notifying
    if (collectionName === 'posts' || collectionName === 'grades') {
        data.sort((a, b) => b.timestamp.toDate().getTime() - a.timestamp.toDate().getTime());
    }

    listeners[collectionName].forEach(cb => cb(data.map(item => ({
        id: item.id || item.uid,
        data: () => ({ ...item }),
        ...item
    }))));
};

export const addUser = (userData: Omit<UserProfile, 'uid' | 'profilePic'>) => {
    const newUser: UserProfile = {
        ...userData,
        uid: `mock-user-${Date.now()}`,
        profilePic: defaultAvatar || '',
    };
    users.push(newUser);
    notifyListeners('users');
    return Promise.resolve();
};


const mockDb = {
    collection: (name: 'posts' | 'users' | 'lectures' | 'assignments' | 'grades') => {
        return {
            onSnapshot: (callback: (snapshot: any) => void) => {
                let data: any[] = [];
                switch (name) {
                    case 'posts':
                        data = posts;
                        break;
                    case 'users':
                        data = users;
                        break;
                    case 'lectures':
                        data = lectures;
                        break;
                    case 'assignments':
                        data = assignments;
                        break;
                    case 'grades':
                        data = grades;
                        break;
                }

                const snapshot = {
                    docs: data.map(item => ({
                        id: (item as any).id || (item as any).uid,
                        data: () => ({ ...item }),
                    })),
                };
                callback(snapshot);

                // Simulate real-time updates
                const listener = (updatedData: any[]) => {
                    const filteredSnapshot = {
                        docs: updatedData.map(item => ({
                            id: item.id || item.uid,
                            data: () => ({ ...item }),
                        })),
                    };
                    callback(filteredSnapshot);
                };
                listeners[name].push(listener);
                
                return () => { // Unsubscribe function
                    const index = listeners[name].indexOf(listener);
                    if (index > -1) {
                        listeners[name].splice(index, 1);
                    }
                }
            }
        }
    },
    doc: (collectionName: 'posts' | 'users' | 'lectures' | 'assignments' | 'grades', id: string) => ({
        _collection: collectionName,
        _id: id,
        update: (data: any) => {
            if (collectionName === 'users') {
                users = users.map(u => u.uid === id ? { ...u, ...data } : u);
                notifyListeners('users');
            }
            if (collectionName === 'posts') {
                posts = posts.map(p => p.id === id ? { ...p, ...data } : p);
                notifyListeners('posts');
            }
            return Promise.resolve();
        },
        delete: () => {
             if (collectionName === 'posts') {
                posts = posts.filter(p => p.id !== id);
                notifyListeners('posts');
            }
            return Promise.resolve();
        },
         set: (data: any) => {
            if (collectionName === 'users') {
                const exists = users.some(u => u.uid === id);
                if (exists) {
                    users = users.map(u => u.uid === id ? { ...u, ...data } : u);
                } else {
                    users.push({ uid: id, ...data });
                }
                notifyListeners('users');
            }
            return Promise.resolve();
        }
    }),
    addDoc: (collectionRef: any, data: any) => {
        const collectionName = collectionRef._name;
        if (collectionName === 'posts') {
            const newPost: Post = {
                id: `${Date.now()}`,
                ...data,
                timestamp: { toDate: () => new Date() } as any,
                attendance: [],
            };
            posts = [newPost, ...posts];
            notifyListeners('posts');
        }
        if (collectionName === 'assignments') {
            const newAssignment: Assignment = {
                id: `${Date.now()}`,
                ...data,
                dueDate: { toDate: () => new Date(data.dueDate) } as any,
            };
            assignments = [newAssignment, ...assignments];
            notifyListeners('assignments');
        }
        if (collectionName === 'grades') {
            const newGrade: Grade = {
                id: `${Date.now()}`,
                ...data,
                timestamp: { toDate: () => new Date() } as any,
            };
            grades = [newGrade, ...grades];
            notifyListeners('grades');
        }
        return Promise.resolve();
    }
};


// Mock firestore query functions
export const collection = (db: any, name: 'posts' | 'users' | 'lectures' | 'assignments' | 'grades') => {
    return {
        _name: name,
        _filters: [],
        _orderBy: null,
    };
};

export const query = (collectionRef: any, ...constraints: any[]) => {
    constraints.forEach(c => {
        if (c._type === 'where') {
            collectionRef._filters.push(c);
        } else if (c._type === 'orderBy') {
            collectionRef._orderBy = c;
        }
    });
    return collectionRef;
};

export const where = (field: string, op: string, value: any) => {
    return { _type: 'where', field, op, value };
};

export const orderBy = (field: string, direction: 'asc' | 'desc' = 'asc') => {
    return { _type: 'orderBy', field, direction };
};

export const onSnapshot = (queryRef: any, callback: (snapshot: any) => void) => {
    let data: any[];
    switch(queryRef._name) {
        case 'posts': data = [...posts]; break;
        case 'users': data = [...users]; break;
        case 'lectures': data = [...lectures]; break;
        case 'assignments': data = [...assignments]; break;
        case 'grades': data = [...grades]; break;
        default: data = [];
    }

    queryRef._filters.forEach((f: any) => {
        data = data.filter((item: any) => {
            if (f.op === '==') return item[f.field] === f.value;
            // Add other operators if needed
            return true;
        });
    });

    if (queryRef._orderBy) {
        const { field, direction } = queryRef._orderBy;
        data.sort((a: any, b: any) => {
            const valA = (field === 'timestamp' || field === 'dueDate') ? a[field].toDate().getTime() : a[field];
            const valB = (field === 'timestamp' || field === 'dueDate') ? b[field].toDate().getTime() : b[field];
            if (valA < valB) return direction === 'asc' ? -1 : 1;
            if (valA > valB) return direction === 'asc' ? 1 : -1;
            return 0;
        });
    }

    const snapshot = {
        docs: data.map(item => ({
            id: (item as any).id || (item as any).uid,
            data: () => ({ ...item }),
        })),
    };
    
    callback(snapshot);

    const listener = (updatedData: any[]) => {
        // Re-apply filter and sort to the updated data for the specific listener
        let filteredData = [...updatedData];
        queryRef._filters.forEach((f: any) => {
            filteredData = filteredData.filter((item: any) => {
                if (f.op === '==') return item[f.field] === f.value;
                return true;
            });
        });

        if (queryRef._orderBy) {
            const { field, direction } = queryRef._orderBy;
             filteredData.sort((a: any, b: any) => {
                const valA = (field === 'timestamp' || field === 'dueDate') ? a[field].toDate().getTime() : a[field];
                const valB = (field === 'timestamp' || field === 'dueDate') ? b[field].toDate().getTime() : b[field];
                if (valA < valB) return direction === 'asc' ? -1 : 1;
                if (valA > valB) return direction === 'asc' ? 1 : -1;
                return 0;
            });
        }
        
        callback({ docs: filteredData.map(item => ({
            id: item.id || item.uid,
            data: () => ({ ...item }),
        })) });
    };

    listeners[queryRef._name].push(listener);

    return () => { // Unsubscribe function
        const index = listeners[queryRef._name].indexOf(listener);
        if (index > -1) {
            listeners[queryRef._name].splice(index, 1);
        }
    };
};

export const doc = (db: any, collectionName: 'posts' | 'users' | 'lectures' | 'assignments' | 'grades', id: string) => {
    return mockDb.doc(collectionName, id);
};

export const addDoc = (collectionRef: any, data: any) => {
    return mockDb.addDoc(collectionRef, data);
};

export const deleteDoc = (docRef: any) => {
    return docRef.delete();
}

export const updateDoc = (docRef: any, data: any) => {
    return docRef.update(data);
}

export const setDoc = (docRef: any, data: any) => {
    return docRef.set(data);
}

export const serverTimestamp = () => ({
    toDate: () => new Date(),
});

export const db = mockDb;

export const getAllUsers = () => users;
export const getAllAssignments = () => assignments;
