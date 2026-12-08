import Link from "next/link";
import { ArrowUpRight, Award } from "lucide-react";

import { Sparkle } from "@/components/ui/sparkle";
import { WindowBar } from "@/components/ui/window-bar";
import { courses } from "@/lib/content/portfolio";
import styles from "@/styles/portfolio.module.css";

export function CoursesSection() {
  return (
    <section aria-labelledby="courses-title" className={`${styles.wrap} ${styles.courses}`} data-reveal id="cursos">
      <WindowBar label="cursos/" tone="wine" />
      <div className={styles.coursesHead}>
        <p className={styles.kicker}>sempre estudando</p>
        <h2 id="courses-title"><mark>Cursos</mark></h2>
      </div>
      <ul className={styles.courseList}>
        {courses.map((course) => (
          <li className={styles.courseCard} key={course.title}>
            <span aria-hidden="true" className={styles.courseIcon}><Award /></span>
            <div>
              <p className={styles.courseSchool}>{course.school}</p>
              <h3>{course.title}</h3>
            </div>
            {course.url && (
              <Link className={styles.courseLink} href={course.url} rel="noreferrer" target="_blank">
                Ver curso <ArrowUpRight aria-hidden="true" />
              </Link>
            )}
            <Sparkle className={styles.courseStar} />
          </li>
        ))}
      </ul>
    </section>
  );
}
