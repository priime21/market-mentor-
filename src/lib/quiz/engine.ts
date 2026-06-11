import type { QuizQuestion } from "@/types";
import { mockQuizQuestions, mockGlobalDashboard } from "@/lib/mock/data";
import { getLocalDateString } from "@/lib/utils";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function shuffleChoices(q: QuizQuestion): QuizQuestion {
  const shuffled = shuffle(q.choices);
  const keyMap: Record<string, "A" | "B" | "C" | "D"> = {};
  const newChoices = shuffled.map((c, i) => {
    const newKey = (["A", "B", "C", "D"] as const)[i];
    keyMap[c.key] = newKey;
    return { key: newKey, text: c.text };
  });
  return {
    ...q,
    choices: newChoices,
    correctKey: keyMap[q.correctKey],
    whyOthersWrong: Object.fromEntries(
      Object.entries(q.whyOthersWrong).map(([k, v]) => [keyMap[k] ?? k, v])
    ),
  };
}

export interface QuizContext {
  equityTickers?: string[];
  cryptoTickers?: string[];
  thesisAssets?: string[];
}

/** Build scenario questions from today's briefing + user watchlists/theses */
export function generateContextualQuestions(ctx: QuizContext, count = 8): QuizQuestion[] {
  const contextual: QuizQuestion[] = [];
  const regime = mockGlobalDashboard.regime;
  const bias = mockGlobalDashboard.macroBias;

  if (ctx.equityTickers?.length) {
    contextual.push({
      id: "ctx-eq-1",
      question: `Today's regime is "${regime}" with macro bias "${bias}". Your equity watchlist includes ${ctx.equityTickers.join(", ")}. If ISM Services decelerates further while AI capex narratives hold, which read-through is most consistent?`,
      choices: [
        { key: "A", text: "Uniform rally across all watchlist names" },
        { key: "B", text: "Selective leadership in AI infrastructure names; cyclical watchlist names face RS pressure" },
        { key: "C", text: "Immediate defensive rotation invalidates all growth theses" },
        { key: "D", text: "Macro data irrelevant when watchlist names have individual catalysts" },
      ],
      correctKey: "B",
      explanation: "Mixed macro with growth scare crosscurrents typically produces rotation, not uniform direction. AI infrastructure names with capex visibility may outperform cyclical watchlist names.",
      whyOthersWrong: { A: "Mixed macro rarely produces uniform moves", C: "Too extreme without recession confirmation", D: "Macro regime still sets the backdrop" },
      concept: "Sector Rotation",
      difficulty: "Advanced",
      topic: "Equities",
    });
  }

  if (ctx.cryptoTickers?.length) {
    contextual.push({
      id: "ctx-cr-1",
      question: `BTC-led crypto tape with your watchlist (${ctx.cryptoTickers.join(", ")}). ETF inflows reverse positive while BTC dominance rises. What is the most likely near-term altcoin dynamic?`,
      choices: [
        { key: "A", text: "Immediate alt season with broad beta" },
        { key: "B", text: "BTC concentration first; selective alt strength in ecosystem names only" },
        { key: "C", text: "Stablecoin contraction guarantees alt collapse" },
        { key: "D", text: "Dominance irrelevant to alt performance" },
      ],
      correctKey: "B",
      explanation: "Rising BTC dominance with ETF inflows typically concentrates capital in BTC first. Alts with strong narratives may outperform, but broad alt beta lags.",
      whyOthersWrong: { A: "Dominance rise contradicts broad alt season", C: "Inflows suggest expanding not contracting liquidity", D: "Dominance is a key alt beta signal" },
      concept: "Bitcoin Dominance",
      difficulty: "Advanced",
      topic: "Crypto",
    });
  }

  if (ctx.thesisAssets?.length) {
    contextual.push({
      id: "ctx-th-1",
      question: `You track theses on ${ctx.thesisAssets.join(", ")}. Core CPI prints below consensus. Which thesis element should you reassess first?`,
      choices: [
        { key: "A", text: "Invalidating conditions — immediately mark all theses invalidated" },
        { key: "B", text: "What the market is pricing in — rate path and duration sensitivity may shift" },
        { key: "C", text: "Nothing — one CPI print never affects any thesis" },
        { key: "D", text: "Only crypto theses; equities unaffected" },
      ],
      correctKey: "B",
      explanation: "Disinflationary surprises repricing rate expectations affects what the market prices in — especially for rate-sensitive and duration-sensitive theses.",
      whyOthersWrong: { A: "One print rarely invalidates unless that was the explicit condition", C: "Macro shifts affect pricing-in assumptions", D: "Macro affects both asset classes" },
      concept: "Cross-Asset Analysis",
      difficulty: "Expert",
      topic: "Macro",
    });
  }

  contextual.push({
    id: "ctx-br-1",
    question: `Today's executive summary cites "${mockGlobalDashboard.executiveSummary.slice(0, 80)}..." Which second-order effect is most analytically sound?`,
    choices: [
      { key: "A", text: "Lower front-end rates may support duration-sensitive growth if disinflation trend holds" },
      { key: "B", text: "Soft landing guarantees multiple expansion across all sectors" },
      { key: "C", text: "Rotation regime means cash is the only valid allocation" },
      { key: "D", text: "BTC-led crypto tape eliminates macro sensitivity entirely" },
    ],
    correctKey: "A",
    explanation: "Disinflation supporting duration aligns with soft-landing rotation narrative. It does not guarantee broad multiple expansion or eliminate macro/crypto sensitivity.",
    whyOthersWrong: { B: "Soft landing ≠ uniform expansion", C: "Rotation implies selective not cash-only", D: "Crypto remains macro-sensitive" },
    concept: "Liquidity Cycles",
    difficulty: "Advanced",
    topic: "Macro",
  });

  const pool = [...contextual, ...mockQuizQuestions];
  const selected = shuffle(pool).slice(0, Math.min(count, pool.length));
  return shuffle(selected.map(shuffleChoices));
}

export function generateDailyQuiz(count = 7, ctx: QuizContext = {}): QuizQuestion[] {
  return generateContextualQuestions(ctx, count);
}

export function getQuizDate(): string {
  return getLocalDateString();
}

export interface QuizAnswerRecord {
  questionId: string;
  selectedKey: string;
  isCorrect: boolean;
  concept: string;
  topic: string;
}

export function computeQuizResult(
  questions: QuizQuestion[],
  answers: QuizAnswerRecord[]
) {
  const score = answers.filter((a) => a.isCorrect).length;
  const total = questions.length;
  const accuracy = total > 0 ? (score / total) * 100 : 0;

  const topicScores: Record<string, { correct: number; total: number }> = {};
  answers.forEach((a) => {
    if (!topicScores[a.topic]) topicScores[a.topic] = { correct: 0, total: 0 };
    topicScores[a.topic].total++;
    if (a.isCorrect) topicScores[a.topic].correct++;
  });

  let strongestTopic = "—";
  let weakestTopic = "—";
  let bestRate = -1;
  let worstRate = 2;

  Object.entries(topicScores).forEach(([topic, { correct, total: t }]) => {
    const rate = correct / t;
    if (rate > bestRate) { bestRate = rate; strongestTopic = topic; }
    if (rate < worstRate) { worstRate = rate; weakestTopic = topic; }
  });

  const missedConcepts = answers.filter((a) => !a.isCorrect).map((a) => a.concept);
  const questionsToReview = questions.filter((q) =>
    answers.some((a) => a.questionId === q.id && !a.isCorrect)
  );

  return {
    score,
    total,
    accuracy,
    strongestTopic,
    weakestTopic,
    missedConcepts: [...new Set(missedConcepts)],
    questionsToReview,
  };
}
