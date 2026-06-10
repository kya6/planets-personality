import type { PlanetKey } from "./planets";

export interface Choice {
  id: string; // A | B | C | D
  text: string;
  points: PlanetKey[]; // planets that gain +1 when this choice is selected
}

export interface Question {
  id: number;
  text: string;
  choices: Choice[];
}

// Source of truth: "Planet Calc Guidelines.txt" -- الأسئلة --
export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "كيف تبدأ يومك عادة؟",
    choices: [
      { id: "A", text: "أقرأ وأخطط مهامي", points: ["earth", "saturn", "neptune"] },
      { id: "B", text: "أتفقد الأخبار أو أشوف شيء جديد", points: ["mercury", "jupiter"] },
      { id: "C", text: "أستمتع بمشروب مع هدوء", points: ["venus"] },
      { id: "D", text: "أتحرك بسرعة وأباشر عملي", points: ["mars", "uranus"] },
    ],
  },
  {
    id: 2,
    text: "ما هو أكثر شيء يصف شخصيتك؟",
    choices: [
      { id: "A", text: "رومانسي وحساس", points: ["venus", "neptune"] },
      { id: "B", text: "مغامر وجريء", points: ["mars", "jupiter"] },
      { id: "C", text: "مبتكر وأحب الاختراعات", points: ["mercury", "uranus"] },
      { id: "D", text: "حالم وفني", points: ["earth", "saturn"] },
    ],
  },
  {
    id: 3,
    text: "في مجموعة أصدقاء، أنت غالبًا _",
    choices: [
      { id: "A", text: "مستمع جيد ووسيط بينهم", points: ["venus", "earth"] },
      { id: "B", text: "قائد ومنظم اللقاءات", points: ["mars", "jupiter", "saturn"] },
      { id: "C", text: "صاحب الأفكار المجنونة", points: ["uranus"] },
      { id: "D", text: "من يبدأ النقاشات", points: ["mercury", "neptune"] },
    ],
  },
  {
    id: 4,
    text: "كيف تتعامل مع المشاكل؟",
    choices: [
      { id: "A", text: "بهدوء وعقلانية", points: ["earth", "saturn"] },
      { id: "B", text: "أواجهها مباشرة", points: ["mars", "jupiter"] },
      { id: "C", text: "أبحث عن حل إبداعي", points: ["mercury", "uranus"] },
      { id: "D", text: "أتجاهلها وأركز على الإيجابي", points: ["venus", "neptune"] },
    ],
  },
  {
    id: 5,
    text: "لو خيّرناك بين وجهات سفر معينة، ماذا تفضّل؟",
    choices: [
      { id: "A", text: "مدينة تاريخية وثقافية", points: ["mercury", "jupiter"] },
      { id: "B", text: "جزيرة أو مدينة هادئة", points: ["venus", "neptune"] },
      { id: "C", text: "مدينة حديثة مليئة بالاختراعات", points: ["mars", "uranus"] },
      { id: "D", text: "منطقة جبلية وطبيعية", points: ["earth", "saturn"] },
    ],
  },
  {
    id: 6,
    text: "ما أكثر صفة يمدحك فيها الناس؟",
    choices: [
      { id: "A", text: "ذكاءك وسرعة ردك", points: ["mercury", "uranus"] },
      { id: "B", text: "قلبك الطيب", points: ["venus", "earth"] },
      { id: "C", text: "شجاعتك", points: ["mars", "neptune"] },
      { id: "D", text: "حكمتك", points: ["jupiter", "saturn"] },
    ],
  },
  {
    id: 7,
    text: "كيف تقضي وقت فراغك؟",
    choices: [
      { id: "A", text: "أقرأ وأتعلم", points: ["mercury", "jupiter"] },
      { id: "B", text: "أرسم أو أستمع للموسيقى", points: ["venus", "neptune"] },
      { id: "C", text: "أمارس الرياضة", points: ["mars", "uranus"] },
      { id: "D", text: "أرتب أموري وأنظم حياتي", points: ["earth", "saturn"] },
    ],
  },
  {
    id: 8,
    text: "ما هو أكبر دافع لك في الحياة؟",
    choices: [
      { id: "A", text: "الحرية والاستقلال", points: ["mars", "uranus"] },
      { id: "B", text: "مساعدة الآخرين", points: ["mercury", "earth"] },
      { id: "C", text: "النجاح والقيادة", points: ["jupiter", "saturn"] },
      { id: "D", text: "الحب والعلاقات", points: ["venus", "neptune"] },
    ],
  },
  {
    id: 9,
    text: "كيف يصفك أصدقاؤك؟",
    choices: [
      { id: "A", text: "الحالم", points: ["venus", "neptune"] },
      { id: "B", text: "المبدع", points: ["mercury", "uranus"] },
      { id: "C", text: "الجاد", points: ["earth", "saturn"] },
      { id: "D", text: "المغامر", points: ["mars", "jupiter"] },
    ],
  },
  {
    id: 10,
    text: "إذا واجهت تحديًا كبيرًا _",
    choices: [
      { id: "A", text: "أتعامل معه بخطة مدروسة", points: ["mercury", "venus"] },
      { id: "B", text: "أواجهه بلا خوف", points: ["earth", "mars"] },
      { id: "C", text: "أبحث عن حل مبتكر", points: ["uranus"] },
      { id: "D", text: "أستفيد منه للتعلم", points: ["jupiter", "saturn", "neptune"] },
    ],
  },
];

// answers: map of questionId -> choiceId
export function computeResult(
  answers: Record<number, string>
): PlanetKey {
  const scores: Record<string, number> = {};
  for (const q of QUESTIONS) {
    const choiceId = answers[q.id];
    if (!choiceId) continue;
    const choice = q.choices.find((c) => c.id === choiceId);
    if (!choice) continue;
    for (const p of choice.points) {
      scores[p] = (scores[p] || 0) + 1;
    }
  }
  let max = -1;
  for (const k in scores) if (scores[k] > max) max = scores[k];
  const winners = Object.keys(scores).filter(
    (k) => scores[k] === max
  ) as PlanetKey[];
  // tie -> pick one at random
  return winners[Math.floor(Math.random() * winners.length)];
}
