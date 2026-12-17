import { calculateAverage } from "./l2_calculateAverage.js";
import { findTopStudent } from "./l2_findTopStudent.js";
import { filterFailed } from "./l2_filterFailed.js";
import { addLetterGrade } from "./l2_addLetterGrade.js";

const grades = [
    { name: "Макар", score: 85 },
    { name: "Денис", score: 92 },
    { name: "Анна", score: 78 },
    { name: "Даша", score: 88 },
    { name: "Студент_X", score: 45 }
];

console.log("Средний балл:", calculateAverage(grades));
console.log("Лучший студент:", findTopStudent(grades));
console.log("Должники:", filterFailed(grades, 60));
console.log("Оценки:", addLetterGrade(grades));
