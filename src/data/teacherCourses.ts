import type { SupportedLang } from '../translations';

export interface TeacherCourse {
  name: string;
  description: string;
  url: string;
}

export interface TeacherCourseInfo {
  /** Shown under the list, e.g. a conflict-of-interest disclosure. */
  note?: Record<SupportedLang, string>;
  courses: Record<SupportedLang, TeacherCourse[]>;
}

/**
 * Courses an instructor currently runs, keyed by teacher id. These are facts
 * supplied by the instructor, not ratings, and the profile labels them so.
 */
export const TEACHER_COURSES: Record<string, TeacherCourseInfo> = {
  // Сейитбек Усманов — also the site owner, hence the disclosure.
  'teacher-1789274914326': {
    note: {
      ky: 'Маалыматты мугалим өзү берген. Сейитбек Усманов — Kursotzyv.org сайтынын негиздөөчүсү.',
      ru: 'Информацию предоставил преподаватель. Сейитбек Усманов — основатель Kursotzyv.org.',
    },
    courses: {
      ky: [
        {
          name: 'GetForce вайб-кодинг курсу',
          description:
            '15 күндүк онлайн курс: AI куралдары менен тиркеме жасоо. Программалоо тажрыйбасы талап кылынбайт. Баасы: жазуулар — $249, түз эфирдеги сабактар — $349, жекече менторлук — $2,500.',
          url: 'https://getforce.org/kg',
        },
        {
          name: 'SEO, AEO жана GEO курсу',
          description:
            'Сайтты Google издөөсүндө жана AI жоопторунда көрүнүктүү кылуу боюнча практикалык курс: кыргыз тилинде 7 түз эфирдеги сабак, англис тилиндеги 63 кыска материал. Баасы: $500.',
          url: 'https://www.geo.getforce.org/course/',
        },
      ],
      ru: [
        {
          name: 'Курс вайб-кодинга GetForce',
          description:
            '15-дневный онлайн-курс: создание приложений с помощью ИИ-инструментов. Опыт программирования не нужен. Цена: записи — $249, живые занятия — $349, менторство 1:1 — $2,500.',
          url: 'https://getforce.org/',
        },
        {
          name: 'Курс по SEO, AEO и GEO',
          description:
            'Практический курс о том, как сайт находят в Google и в ответах ИИ: 7 живых занятий на кыргызском языке и 63 коротких урока на английском. Цена: $500.',
          url: 'https://www.geo.getforce.org/course/',
        },
      ],
    },
  },
};
