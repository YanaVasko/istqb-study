import { SYLLABUS_SECTIONS } from "./syllabus";
import { GLOSSARY } from "./glossary";
import { FORMULAS } from "./formulas";
import { SAMPLE_A, SAMPLE_A_ADDITIONAL, SAMPLE_B } from "./official";
import { NOTES } from "./notes";
import { SECTIONS_1 } from "./sectionQuestions1";
import { SECTIONS_2 } from "./sectionQuestions2and3";
import { HARD_1 } from "./hardQuestions1";
import { HARD_2 } from "./hardQuestions2and3";
import { OLD_IDS } from "./migrate";

const ISTQB = "© International Software Testing Qualifications Board (ISTQB®)";

const course = {
  id: "ctal-tm-v3",
  code: "CTAL-TM v3.0",
  name: "Advanced Level Test Management",
  level: "Advanced Level",
  tone: "sky",
  askIdeas: ["What is the difference between FMEA and PRAM?", "How does the IDEAL model work?", "How do I calculate the cost of quality?"],
  examName: "Test Manager Exam Prep",
  syllabus: SYLLABUS_SECTIONS,
  glossary: GLOSSARY,
  formulas: FORMULAS,
  sectionQuestions: [...SECTIONS_1, ...SECTIONS_2, ...HARD_1, ...HARD_2],
  notes: NOTES,
  /* passPoints comes from the official exam rules. A set without it gets no pass or fail verdict. */
  exams: [
    { id: "mock-a", name: "Sample Exam A", questions: SAMPLE_A, minutes: 120, passPoints: 58, source: `Official ISTQB Sample Exam set A, v1.3.3, 9 January 2026. The wording of question 18 is slightly shortened. ${ISTQB}.` },
    { id: "mock-b", name: "Sample Exam B", questions: SAMPLE_B, minutes: 120, passPoints: 58, source: `Official ISTQB Sample Exam set B, v1.1, 29 September 2026. The wording of questions 27, 42 and 45 is slightly shortened. ${ISTQB}.` },
    { id: "mock-a-extra", name: "Sample Exam A, additional questions", questions: SAMPLE_A_ADDITIONAL, source: `Additional questions from the official ISTQB Sample Exam set A, v1.3.3, 9 January 2026. ${ISTQB}.` },
  ],
  facts: [["Questions", "50 multiple choice"], ["Total points", "88"], ["Pass mark", "58 points (65%)"], ["Duration", "120 min (+25% non-native)"], ["Points per question", "K2 = 1 · K3 = 2 · K4 = 3"], ["Entry requirement", "ISTQB Foundation Level"]],
  studyMinutes: { 1: 750, 2: 390, 3: 225 },
  levels: [["K2", "Understand", "Explain, summarize, compare, give examples."], ["K3", "Apply", "Use a procedure in a given situation."], ["K4", "Analyze", "Break a situation down and decide."]],
  sources: [
    ["Syllabus", "CTAL-TM v3.0, 3 May 2024", "The topics in Learn are the official text, word for word. The summaries are written for this app."],
    ["Sample exams", "Set A v1.3.3 and set B v1.1", "Questions, answers and official rationales are ISTQB’s. Only the layout is adapted."],
  ],
  credit: `${ISTQB} and the authors of the syllabus and sample exams. Used here for non-commercial study.`,
  oldIds: OLD_IDS,
};
export default course;
