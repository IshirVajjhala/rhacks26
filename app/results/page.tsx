import { SectionCard } from "@/components/SectionCard";
import { ScoreBadge } from "@/components/ScoreBadge";
import { StatusChip } from "@/components/StatusChip";
import { buildMockAnalysis } from "@/lib/mockAnalysis";
import { AnalysisResponse } from "@/lib/types";

interface ResultsPageProps {
  searchParams: Promise<{ data?: string }>;
}

const fallbackData = buildMockAnalysis({
  nutrients: [
    { name: "Sodium", amount: 700, unit: "mg" },
    { name: "Sugar", amount: 15, unit: "g" },
  ],
  ingredients: ["Enriched flour", "Sugar", "Palm oil", "Salt"],
});

function resolveData(raw?: string): AnalysisResponse {
  if (!raw) return fallbackData;

  try {
    return JSON.parse(decodeURIComponent(raw)) as AnalysisResponse;
  } catch {
    return fallbackData;
  }
}

export default async function ResultsPage({ searchParams }: ResultsPageProps) {
  const params = await searchParams;
  const data = resolveData(params.data);

  return (
    <div className="grid">
      <div className="row-between section-card">
        <div>
          <h1 style={{ margin: 0 }}>Overall Health Summary</h1>
          <p className="muted">Balanced interpretation using recommended-intake context.</p>
        </div>
        <ScoreBadge
          score={data.overallHealthSummary.overallHealthScore}
          verdict={data.overallHealthSummary.verdict}
        />
      </div>

      <SectionCard title="Nutrient Analysis">
        <div className="grid">
          {data.nutrientAnalysis.map((nutrient) => (
            <article key={nutrient.name} className="info-tile">
              <div className="row-between">
                <h3 style={{ margin: 0 }}>{nutrient.name}</h3>
                <StatusChip status={nutrient.status} />
              </div>
              <p>
                <strong>Amount per serving:</strong> {nutrient.amountPerServing}
              </p>
              <p>
                <strong>Recommended intake:</strong> {nutrient.recommendedIntake}
              </p>
              <p>
                <strong>Upper safe limit:</strong> {nutrient.upperSafeLimit}
              </p>
              <p>
                <strong>Percentage of recommended intake:</strong> {nutrient.percentageOfRecommended}%
              </p>
              <p>
                <strong>Role in body:</strong> {nutrient.roleInBody}
              </p>
              <p>
                <strong>Short-term effects of excess:</strong> {nutrient.shortTermEffects}
              </p>
              <p>
                <strong>Long-term effects of excess:</strong> {nutrient.longTermEffects}
              </p>
              <p>
                <strong>Evidence-based notes:</strong> {nutrient.evidenceNotes}
              </p>
            </article>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Ingredient Analysis">
        <div className="grid">
          {data.ingredientAnalysis.map((ingredient) => (
            <article key={ingredient.ingredientName} className="info-tile">
              <h3 style={{ marginTop: 0 }}>{ingredient.ingredientName}</h3>
              <p>
                <strong>Category:</strong> {ingredient.category}
              </p>
              <p>
                <strong>Purpose in product:</strong> {ingredient.purposeInProduct}
              </p>
              <p>
                <strong>Effect on body:</strong> {ingredient.effectOnBody}
              </p>
              <p>
                <strong>Short-term effects:</strong> {ingredient.shortTermEffects}
              </p>
              <p>
                <strong>Long-term effects:</strong> {ingredient.longTermEffects}
              </p>
              <p>
                <strong>Health concerns:</strong> {ingredient.healthConcerns}
              </p>
            </article>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Verdict and Context">
        <p>
          <strong>Verdict:</strong> {data.overallHealthSummary.verdict}
        </p>
        <p>
          <strong>Potential effects of regular consumption:</strong>{" "}
          {data.overallHealthSummary.regularConsumptionEffects}
        </p>
        <p>
          <strong>Key positive aspects</strong>
        </p>
        <ul>
          {data.overallHealthSummary.keyPositives.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          <strong>Key concerns</strong>
        </p>
        <ul>
          {data.overallHealthSummary.keyConcerns.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          <strong>Populations who should limit or avoid</strong>
        </p>
        <ul>
          {data.overallHealthSummary.populationsToLimitOrAvoid.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </SectionCard>
    </div>
  );
}
