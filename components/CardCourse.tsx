import React from 'react';

import styles from '@/styles/MyCourse.module.css';
import { UserCourse } from '@/type/course';
import Image from 'next/image';
import Link from 'next/link';

interface Props {
  data: UserCourse;
}

const CardCourse: React.FC<Props> = ({ data }: Props) => (
  <article className={styles.card}>
    <div className={styles.cardImageWrapper}>
      <Image
        src={data.image}
        alt={data.title}
        fill
        sizes="(max-width: 640px) 500px, (max-width: 768px) 600px, 500px"
        className={styles.cardImage}
      />
    </div>

    <div className={styles.cardContent}>
      <span className={styles.cardTitle}>{data.title}</span>

      <div className={styles.instructorContainer}>
        {data.instructors.map(instructor => (
          <div key={instructor.instructor_id} className={styles.instructorWrapper}>
            <Image
              alt="profile-picture"
              src={
                instructor.photo ||
                'https://www.shutterstock.com/shutterstock/photos/2470054311/display_1500/stock-vector-avatar-gender-neutral-silhouette-vector-illustration-profile-picture-no-image-for-social-media-2470054311.jpg'
              }
              width={30}
              height={30}
              className="profilImage"
            />
            <div className={styles.profileWrapper}>
              <span>{instructor.name}</span>
              {/* <span>{instructor.biography}</span> */}
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className={styles.cardFooter}>
      <Link href={`/mea/course/${data.course_id}`}>
        <button className="customBtn">tes</button>
      </Link>
    </div>
  </article>
);

export default CardCourse;
