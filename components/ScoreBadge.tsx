import { Verdict } from "@/lib/types";

interface ScoreBadgeProps {
  score: number;
  verdict: Verdict;
}

export function ScoreBadge({ score, verdict }: ScoreBadgeProps) {
  const tone = score >= 75 ? "good" : score >= 50 ? "moderate" : "bad";

  return (
    <div className={`score-badge score-${tone}`}>
      <p className="score-value">{score}</p>
      <p className="score-label">Overall Score</p>
      <p className="score-verdict">{verdict}</p>
    </div>
  );
}
