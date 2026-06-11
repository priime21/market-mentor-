import type { QuizResult } from "@/types";
import { Card } from "../layout/DashboardLayout";

export function QuizResultsCard({ result }: { result: QuizResult }) {
  return (
    <Card>
      <h2 className="text-lg font-semibold text-foreground">Assessment Complete</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="text-center rounded-lg bg-surface-elevated p-4">
          <p className="text-3xl font-bold text-foreground">{result.score}/{result.total}</p>
          <p className="text-xs text-muted">Score</p>
        </div>
        <div className="text-center rounded-lg bg-surface-elevated p-4">
          <p className="text-3xl font-bold text-accent">{result.accuracy.toFixed(0)}%</p>
          <p className="text-xs text-muted">Accuracy</p>
        </div>
        <div className="text-center rounded-lg bg-surface-elevated p-4">
          <p className="text-sm font-medium text-positive">{result.strongestTopic}</p>
          <p className="text-xs text-muted">Strongest Topic</p>
        </div>
      </div>
      <div className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
        <div><span className="text-muted">Weakest topic:</span> <span className="text-warning">{result.weakestTopic}</span></div>
        <div><span className="text-muted">Missed concepts:</span> {result.missedConcepts.join(", ") || "None"}</div>
      </div>
      {result.questionsToReview.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-medium text-muted mb-2">Questions to Review</p>
          <ul className="list-disc list-inside text-xs text-muted space-y-1">
            {result.questionsToReview.map((q) => <li key={q.id}>{q.concept}: {q.question.slice(0, 80)}...</li>)}
          </ul>
        </div>
      )}
    </Card>
  );
}
