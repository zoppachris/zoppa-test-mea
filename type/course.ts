export interface CourseDetail {
  course_id: number;
  title: string;
  image: string;
  price: number;
  link_landing_page: string;
  type: number;
  buy_active: number;
  learning_active: number;
  commission: number;
  instructors: Instructor[];
  instructor_role: string;
  chapters: Chapter[];
  category: Category;
  partner_id: number;
  commission_partner: number;
  certificate_active: number;
  exclusive_landingpage: number;
  hide_skip_lesson: number;
}

export interface UserCourse extends CourseDetail {
  rating: number;
  progress: number;
  forum_active: number;
  homepage_shown_status: number;
  verified_partner: number;
  ownership: number;
  tracker_status: number;
}

export interface Instructor {
  instructor_id: number;
  name: string;
  biography: string;
  photo: string;
}

export interface Category {
  id: number;
  name: string;
}

export interface Chapter {
  id: number;
  chapter_id?: number;
  course_id?: number;
  title: string;
  position?: number;
  lessons?: Lesson[];
}

export interface Lesson {
  lesson_id: number;
  chapter_id: number;
  title: string;
  description: string;
  article: string;
  link: string;
  uploaded_video_size: number;
  backup_link: string;
  type: number;
  position: number;
  thumbnail_video: string;
  origin_link: string;
  completed: boolean;
  certificate_required: number;
}
