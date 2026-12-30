import { SYLLABUS_SECTIONS } from "./syllabus";
import { GLOSSARY } from "./glossary";
import { FORMULAS } from "./formulas";
import { SAMPLE_A, SAMPLE_A_ADDITIONAL, SAMPLE_B, SAMPLE_C, SAMPLE_D } from "./official";
import { NOTES } from "./notes";
import { SECTIONS_1 } from "./sectionQuestions1to3";
import { SECTIONS_2 } from "./sectionQuestions4to6";
import { HARD_1 } from "./hardQuestions1to3";
import { HARD_2 } from "./hardQuestions4to6";

const ISTQB = "© International Software Testing Qualifications Board (ISTQB®)";
const exam = (id, name, questions, source) => ({ id, name, questions, minutes: 60, passPoints: 26, source: `Official ISTQB ${source}. ${ISTQB}.` });

const course = {
  id: "ctfl-v4",
  code: "CTFL v4.0",
  name: "Foundation Level",
  level: "Foundation Level",
  tone: "coral",
  askIdeas: ["What is the difference between a defect and a failure?", "How does boundary value analysis work?", "When do I use a decision table?"],
  examName: "Foundation Level Exam Prep",
  syllabus: SYLLABUS_SECTIONS,
  glossary: GLOSSARY,
  formulas: FORMULAS,
  sectionQuestions: [...SECTIONS_1, ...SECTIONS_2, ...HARD_1, ...HARD_2],
  notes: NOTES,
  points: { K1: 1, K2: 1, K3: 1 },
  exams: [
    exam("fl-mock-a", "Sample Exam A", SAMPLE_A, "Sample Exam set A, v1.7, 1 April 2025"),
    exam("fl-mock-b", "Sample Exam B", SAMPLE_B, "Sample Exam set B, v1.7, 1 April 2025"),
    exam("fl-mock-c", "Sample Exam C", SAMPLE_C, "Sample Exam set C, v1.6, 25 March 2025"),
    exam("fl-mock-d", "Sample Exam D", SAMPLE_D, "Sample Exam set D, v1.5, 2 May 2025"),
    { id: "fl-mock-a-extra", name: "Sample Exam A, additional questions", questions: SAMPLE_A_ADDITIONAL, source: `Additional questions from the official ISTQB Sample Exam set A, v1.7, 1 April 2025. ${ISTQB}.` },
  ],
  facts: [["Questions", "40 multiple choice"], ["Total points", "40"], ["Pass mark", "26 points (65%)"], ["Duration", "60 min (+25% non-native)"], ["Points per question", "1"], ["Entry requirement", "None"]],
  studyMinutes: { 1: 180, 2: 130, 3: 80, 4: 390, 5: 335, 6: 20 },
  levels: [["K1", "Remember", "Recognize, recall, identify."], ["K2", "Understand", "Explain, compare, summarize, give examples."], ["K3", "Apply", "Use a technique in a given situation."]],
  sources: [
    ["Syllabus", "CTFL v4.0.1", "The Learn tab is based on the official syllabus."],
    ["Sample exams", "Sets A v1.7, B v1.7, C v1.6 and D v1.5", "Questions, answers and official rationales are ISTQB’s. Only the layout is adapted."],
  ],
  credit: `${ISTQB} and the authors of the syllabus and sample exams. Used here for non-commercial study.`,
};
export default course;
