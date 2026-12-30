import { SYLLABUS_SECTIONS } from "./syllabus";
import { GLOSSARY } from "./glossary";
import { SAMPLE_A } from "./official";
import { NOTES } from "./notes";
import { SECTION_QUESTIONS } from "./sectionQuestions";
import { HARD_QUESTIONS } from "./hardQuestions";

const ISTQB = "© International Software Testing Qualifications Board (ISTQB®)";

const course = {
  id: "ct-genai-v1",
  code: "CT-GenAI v1.1",
  name: "Testing with Generative AI",
  level: "Specialist Level",
  tone: "violet",
  askIdeas: ["What is the difference between RAG and fine-tuning?", "When do I use few-shot prompting?", "How do I spot a hallucination?"],
  examName: "Generative AI Exam Prep",
  syllabus: SYLLABUS_SECTIONS,
  specialKeywords: "Generative AI keywords",
  glossary: GLOSSARY,
  sectionQuestions: [...SECTION_QUESTIONS, ...HARD_QUESTIONS],
  notes: NOTES,
  points: { K1: 1, K2: 1, K3: 2 },
  exams: [
    { id: "ai-mock-a", name: "Sample Exam A", questions: SAMPLE_A, minutes: 60, passPoints: 30, source: `Official ISTQB Sample Exam set A, v1.1, 27 April 2026. ${ISTQB}.` },
  ],
  facts: [["Questions", "40 multiple choice"], ["Total points", "46"], ["Pass mark", "30 points (65%)"], ["Duration", "60 min (+25% non-native)"], ["Points per question", "1 or 2"], ["Entry requirement", "Foundation Level (CTFL) certificate"]],
  studyMinutes: { 1: 100, 2: 365, 3: 160, 4: 110, 5: 80 },
  levels: [["K1", "Remember", "Recognize, recall, identify."], ["K2", "Understand", "Explain, compare, summarize, give examples."], ["K3", "Apply", "Use a technique in a given situation."]],
  sources: [
    ["Syllabus", "CT-GenAI v1.1", "The Learn tab is based on the official syllabus. Hands-on exercises for training courses are left out."],
    ["Sample exam", "Set A v1.1", "Questions, answers and official rationales are ISTQB’s. Only the layout is adapted."],
  ],
  credit: `${ISTQB} and the authors of the syllabus and sample exam. Used here for non-commercial study.`,
};
export default course;
