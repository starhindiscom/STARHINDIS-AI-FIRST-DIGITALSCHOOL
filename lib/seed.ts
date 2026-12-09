import type { Account, Parent, Student, Teacher } from "./types";

export const STUDENTS: Student[] = [
  {
    id: "s-arjun",
    role: "student",
    name: "Arjun Reddy",
    lang: "te",
    classLabel: "Class VII",
    age: 12,
    guardianId: "p-lakshmi",
    attendancePresent: 46,
    attendanceTotal: 50,
  },
  {
    id: "s-meera",
    role: "student",
    name: "Meera Reddy",
    lang: "en",
    classLabel: "Class IV",
    age: 9,
    guardianId: "p-lakshmi",
    attendancePresent: 40,
    attendanceTotal: 44,
  },
  {
    id: "s-ravi",
    role: "student",
    name: "Ravi Kumar",
    lang: "hi",
    classLabel: "Class VII",
    age: 13,
    guardianId: "p-suresh",
    attendancePresent: 43,
    attendanceTotal: 50,
  },
];

export const PARENTS: Parent[] = [
  { id: "p-lakshmi", role: "parent", name: "Lakshmi Reddy", lang: "te" },
  { id: "p-suresh", role: "parent", name: "Suresh Kumar", lang: "hi" },
];

export const TEACHERS: Teacher[] = [
  {
    id: "t-fatima",
    role: "teacher",
    name: "Fatima Khan",
    lang: "en",
    classLabels: ["Class VII"],
    subjects: "Mathematics, Science, AI and Computing",
  },
];

export const ACCOUNTS: Account[] = [...STUDENTS, ...PARENTS, ...TEACHERS];

export const accountById = (id: string) => ACCOUNTS.find((a) => a.id === id);

export const childrenOf = (parentId: string) =>
  STUDENTS.filter((s) => s.guardianId === parentId);
