'use client';

import { useStorage } from '@/context/useStorage';
import api from '@/lib/axios/axiosClient';
import { UserCourse } from '@/type/course';
import React, { useEffect } from 'react';
import styles from '@/styles/MyCourse.module.css';
import CardCourse from '@/components/CardCourse';

const MyCoursePage = () => {
  const { user, userCourse, setUserCourse } = useStorage();

  const fetchData = async () => {
    try {
      const res = await api.get(`/user/${user?.user_id}/courses/active`);

      if (res.status !== 200) {
        throw new Error('An error occured!');
      }

      const resData = res.data?.data as UserCourse[];

      setUserCourse(resData || []);
    } catch (error) {
      alert('Gagal Mendapatkan data.');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <section className={styles.section}>
      <span className={styles.classInfo}>Kelas ({userCourse.length})</span>
      <div className={styles.cardContainer}>
        {userCourse &&
          userCourse.length > 0 &&
          userCourse.map(course => <CardCourse key={course.course_id} data={course} />)}
      </div>
    </section>
  );
};

export default MyCoursePage;
