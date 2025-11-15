'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { UserInfo } from '@/type/user';
import { CourseDetail, UserCourse } from '@/type/course';

interface StorageContextType {
  user: UserInfo | null;
  userCourse: UserCourse[];
  courseDetail: CourseDetail | null;
  setUser: (user: UserInfo | null) => void;
  setUserCourse: (userCourse: UserCourse[]) => void;
  setCourseDetail: (course: CourseDetail | null) => void;
  logout: () => void;
}

export const StorageContext = createContext<StorageContextType>({
  user: null,
  setUser: () => {},
  logout: () => {},
  userCourse: [],
  courseDetail: null,
  setUserCourse: () => {},
  setCourseDetail: () => {},
});

export function StorageProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [userCourse, setUserCourse] = useState<UserCourse[]>([]);
  const [courseDetail, setCourseDetail] = useState<CourseDetail | null>(null);
  const router = useRouter();

  const logout = () => {
    setUser(null);
    router.push('/');
  };

  useEffect(() => {
    if (user === null) {
      router.push('/');
    }
  }, [user, router]);

  return (
    <StorageContext.Provider
      value={{ user, setUser, logout, setUserCourse, userCourse, courseDetail, setCourseDetail }}
    >
      {children}
    </StorageContext.Provider>
  );
}

export function useStorage() {
  const context = useContext(StorageContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
