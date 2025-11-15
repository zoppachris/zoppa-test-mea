'use client';

import { useStorage } from '@/context/useStorage';
import api from '@/lib/axios/axiosClient';
import { Chapter, CourseDetail, Lesson } from '@/type/course';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import styles from '@/styles/Course.module.css';

interface SelectedChapter {
  chapterIndex: number;
  totalLesson: number;
  chapter: Chapter | null;
}

interface SelectedLesson {
  lessonIndex: number;
  lesson: Lesson | null;
}

const PageCourse = () => {
  const params = useParams();
  const { course_id } = params;
  const { user, setCourseDetail, courseDetail } = useStorage();
  const router = useRouter();

  const [selectedChapter, setSelectedChapter] = useState<SelectedChapter>({
    chapterIndex: 0,
    totalLesson: 0,
    chapter: null,
  });

  const [selectedLesson, setSelectedLesson] = useState<SelectedLesson | null>({
    lessonIndex: 0,
    lesson: null,
  });

  const fetchData = async () => {
    try {
      const res = await api.get(`/course?course_id=${course_id}&user_id=${user?.user_id}`);

      if (res.status !== 200) {
        throw new Error('An error occured!');
      }

      const resData = res.data?.data as CourseDetail;

      setSelectedLesson({
        lessonIndex: 0,
        lesson: resData.chapters[0]?.lessons?.[0] || null,
      });

      setSelectedChapter({
        chapterIndex: 0,
        totalLesson: resData.chapters[0]?.lessons?.length || 0,
        chapter: resData.chapters?.[0] || null,
      });

      setCourseDetail(resData || null);
    } catch (error) {
      alert('Gagal Mendapatkan data.');
    }
  };

  function handleNext() {
    const tempChapter = selectedChapter;
    const tempLesson = selectedLesson;

    if (selectedLesson?.lessonIndex === selectedChapter.totalLesson - 1) {
      const nextChapIndex = tempChapter.chapterIndex + 1;
      const nextChap = courseDetail?.chapters[nextChapIndex];

      setSelectedChapter({
        chapterIndex: nextChapIndex,
        chapter: nextChap || null,
        totalLesson: nextChap?.lessons?.length || 0,
      });

      setSelectedLesson({
        lessonIndex: 0,
        lesson: nextChap?.lessons?.[0] || null,
      });
    } else if (tempLesson) {
      const nextLessIndex = tempLesson.lessonIndex + 1;
      const nextLess = tempChapter.chapter?.lessons?.[nextLessIndex];

      setSelectedLesson({
        lessonIndex: nextLessIndex,
        lesson: nextLess || null,
      });
    }
  }

  function handlePrev() {
    const tempChapter = selectedChapter;
    const tempLesson = selectedLesson;

    if (selectedLesson?.lessonIndex === 0 && selectedChapter.chapterIndex !== 0) {
      const prevChapIndex = tempChapter.chapterIndex - 1;
      const prevChap = courseDetail?.chapters[prevChapIndex];

      setSelectedChapter({
        chapterIndex: prevChapIndex,
        chapter: prevChap || null,
        totalLesson: prevChap?.lessons?.length || 0,
      });

      setSelectedLesson({
        lessonIndex: 0,
        lesson: prevChap?.lessons?.[0] || null,
      });
    } else if (tempLesson) {
      const prevLessIndex = tempLesson.lessonIndex - 1;
      const prevLess = tempChapter.chapter?.lessons?.[prevLessIndex];

      setSelectedLesson({
        lessonIndex: prevLessIndex,
        lesson: prevLess || null,
      });
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <section className={styles.section}>
      <div style={{ width: 'fit-content' }}>
        <button className="customBtn" onClick={() => router.replace('/mea/my-course')}>
          Kembali
        </button>
      </div>
      <span>
        {selectedChapter?.chapter?.title && selectedLesson?.lesson?.title
          ? `${selectedChapter.chapter.title} - ${selectedLesson.lesson.title}`
          : 'Bab - Materi'}
      </span>
      <div className={styles.container}>
        <div className={styles.videoWrapper}>
          <iframe
            src={selectedLesson?.lesson?.backup_link || selectedLesson?.lesson?.origin_link}
            title={selectedLesson?.lesson?.title}
            allow="accelerometer;
            autoplay;
            clipboard-write;
            encrypted-media;
            gyroscope;
            picture-in-picture;
            web-share"
            allowFullScreen
          ></iframe>
        </div>

        <div className={styles.buttonWrapper}>
          <div>
            <button
              disabled={selectedChapter.chapterIndex === 0 && selectedLesson?.lessonIndex === 0}
              className="customBtn"
              onClick={handlePrev}
            >
              {`< Sebelumnya`}
            </button>
          </div>
          <div>
            <button
              className="customBtn"
              type="button"
              onClick={handleNext}
              disabled={
                selectedChapter.chapterIndex === (courseDetail?.chapters?.length ?? 0) - 1 &&
                selectedLesson?.lessonIndex === selectedChapter.totalLesson - 1
              }
            >
              {`Selanjutnya >`}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageCourse;
