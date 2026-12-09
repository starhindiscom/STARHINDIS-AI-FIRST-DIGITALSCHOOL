import { LESSONS } from "./content";
import { pick, pickLines } from "./i18n";
import type { Lang, Lesson } from "./types";

export interface TutorAnswer {
  lesson: Lesson;
  passages: string[];
  title: string;
  subjectId: string;
  score: number;
  confidence: "high" | "medium";
  translated: boolean;
}

const STOP = new Set([
  "a", "an", "the", "is", "are", "was", "were", "be", "of", "to", "in", "on", "at", "for", "and",
  "or", "how", "what", "why", "when", "where", "which", "who", "do", "does", "did", "can", "i",
  "me", "my", "you", "your", "it", "its", "this", "that", "with", "from", "by", "about", "explain",
  "tell", "please", "help", "kaise", "kya", "hai", "hain", "ela", "emi", "enti",
]);

function tokens(text: string): string[] {
  return (text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).filter(
    (w) => w.length > 1 && !STOP.has(w),
  );
}

/**
 * A small, deterministic stand-in for the AI gateway described in the PRD.
 * It retrieves from reviewed lesson material only, never generates free text,
 * and returns nothing when the material does not cover the question.
 */
export function askTutor(question: string, lang: Lang): TutorAnswer | null {
  const words = tokens(question);
  if (words.length === 0) return null;

  let best: { lesson: Lesson; score: number } | null = null;

  for (const lesson of LESSONS) {
    const haystack = new Set<string>([
      ...lesson.keywords.flatMap((k) => tokens(k)),
      ...tokens(pick("en", lesson.title)),
      ...Object.values(lesson.body).flatMap((lines) => (lines ?? []).flatMap((l) => tokens(l))),
    ]);
    let score = 0;
    for (const word of new Set(words)) {
      if (haystack.has(word)) score += 1;
      else if ([...haystack].some((h) => h.startsWith(word) || word.startsWith(h))) score += 0.5;
      for (const key of lesson.keywords) {
        if (tokens(key).includes(word)) score += 2;
      }
    }
    if (!best || score > best.score) best = { lesson, score };
  }

  if (!best || best.score < 2) return null;

  const translated = Boolean(best.lesson.body[lang]);
  const passages = pickLines(lang, best.lesson.body).slice(0, 3);

  return {
    lesson: best.lesson,
    passages,
    title: pick(lang, best.lesson.title),
    subjectId: best.lesson.subjectId,
    score: best.score,
    confidence: best.score >= 5 ? "high" : "medium",
    translated,
  };
}

export const SUGGESTED_QUESTIONS: Record<Lang, string[]> = {
  en: [
    "How do plants make food?",
    "How do I add fractions with the same bottom number?",
    "What does an AI model learn from?",
    "How many degrees are in a triangle?",
  ],
  te: [
    "మొక్కలు ఆహారం ఎలా తయారు చేస్తాయి?",
    "ఒకే కింది సంఖ్య ఉన్న భిన్నాలను ఎలా కలపాలి?",
    "AI మోడల్ ఏమి నుండి నేర్చుకుంటుంది?",
    "త్రిభుజంలో ఎన్ని డిగ్రీలు?",
  ],
  hi: [
    "पौधे भोजन कैसे बनाते हैं?",
    "एक जैसे नीचे के अंक वाली भिन्न कैसे जोड़ें?",
    "AI मॉडल किससे सीखता है?",
    "त्रिभुज में कितनी डिग्री होती हैं?",
  ],
  ur: [
    "پودے خوراک کیسے بناتے ہیں؟",
    "ایک جیسے نیچے والے عدد کی کسر کیسے جمع کریں؟",
    "اے آئی ماڈل کس سے سیکھتا ہے؟",
    "مثلث میں کتنی ڈگریاں ہوتی ہیں؟",
  ],
};
