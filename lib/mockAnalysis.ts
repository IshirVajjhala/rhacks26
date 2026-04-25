import { AnalysisInput, AnalysisResponse, NutrientStatus, Verdict } from "@/lib/types";

const nutrientKnowledge: Record<
  string,
  {
    recommended: number;
    limit?: number;
    unit: string;
    role: string;
    excessShort: string;
    excessLong: string;
  }
> = {
  sodium: {
    recommended: 2300,
    limit: 2300,
    unit: "mg",
    role: "Supports fluid balance and nerve signaling.",
    excessShort: "Can cause temporary water retention and thirst.",
    excessLong: "High intake is linked to elevated blood pressure over time.",
  },
  sugar: {
    recommended: 25,
    limit: 50,
    unit: "g",
    role: "Provides quick energy.",
    excessShort: "Can contribute to blood sugar spikes and crashes.",
    excessLong: "Frequent excess intake can increase risk of weight gain and metabolic strain.",
  },
  saturatedfat: {
    recommended: 20,
    limit: 20,
    unit: "g",
    role: "Concentrated energy source, but should be limited.",
    excessShort: "May increase post-meal lipid load.",
    excessLong: "Long-term high intake can raise LDL cholesterol in many people.",
  },
};

function normalizedName(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "");
}

function statusFromPct(pct: number): NutrientStatus {
  if (pct <= 35) return "healthy";
  if (pct <= 80) return "moderate";
  return "excessive";
}

function verdictFromScore(score: number): Verdict {
  if (score >= 75) return "Healthy";
  if (score >= 50) return "Moderately Healthy";
  return "Unhealthy";
}

export function buildMockAnalysis(input: AnalysisInput): AnalysisResponse {
  const nutrientAnalysis = input.nutrients.map((nutrient) => {
    const key = normalizedName(nutrient.name);
    const known = nutrientKnowledge[key];

    const recommended = known?.recommended ?? Math.max(nutrient.amount * 2, 1);
    const upperLimit = known?.limit;
    const pct = Math.round((nutrient.amount / recommended) * 100);
    const status = statusFromPct(pct);

    return {
      name: nutrient.name,
      amountPerServing: `${nutrient.amount} ${nutrient.unit}`,
      recommendedIntake: `${recommended} ${known?.unit ?? nutrient.unit}`,
      upperSafeLimit: upperLimit ? `${upperLimit} ${known?.unit ?? nutrient.unit}` : "Not established",
      percentageOfRecommended: pct,
      status,
      roleInBody: known?.role ?? "Contributes to normal physiological function in appropriate amounts.",
      shortTermEffects:
        known?.excessShort ??
        "Excess intake may increase short-term physiological stress depending on the nutrient.",
      longTermEffects:
        known?.excessLong ??
        "Regular overconsumption may contribute to long-term health risk.",
      evidenceNotes:
        "General guidance aligned with public health recommendations (NIH/WHO/FDA patterns). Use product context and serving frequency for interpretation.",
    };
  });

  const ingredientAnalysis = input.ingredients.map((ingredient) => ({
    ingredientName: ingredient,
    category: ingredient.toLowerCase().includes("oil")
      ? "Fat source"
      : ingredient.toLowerCase().includes("sugar")
        ? "Sweetener"
        : "Food ingredient",
    purposeInProduct: "Contributes to flavor, texture, stability, or shelf life.",
    effectOnBody: "Physiological impact depends on dose, frequency, and overall dietary pattern.",
    shortTermEffects: "Generally minimal at low intake; effects rise with larger portions.",
    longTermEffects: "Frequent intake in highly processed patterns may reduce overall diet quality.",
    healthConcerns: "Assess in context of total nutrient load and habitual consumption.",
  }));

  const excessiveCount = nutrientAnalysis.filter((n) => n.status === "excessive").length;
  const moderateCount = nutrientAnalysis.filter((n) => n.status === "moderate").length;
  const baseScore = 86 - excessiveCount * 20 - moderateCount * 8 - Math.max(input.ingredients.length - 6, 0) * 2;
  const score = Math.max(0, Math.min(100, baseScore));
  const verdict = verdictFromScore(score);

  return {
    nutrientAnalysis,
    ingredientAnalysis,
    overallHealthSummary: {
      overallHealthScore: score,
      verdict,
      keyPositives: [
        "Output is structured to highlight dose-relative risk.",
        "Nutrients are compared against recommended intake levels.",
      ],
      keyConcerns: excessiveCount
        ? [`${excessiveCount} nutrient(s) exceed conservative healthy thresholds per serving.`]
        : ["No severe nutrient excess detected per serving in this quick analysis."],
      regularConsumptionEffects:
        "Regular consumption of products high in sodium, added sugar, or saturated fat can compound cardiometabolic risk over time.",
      populationsToLimitOrAvoid: [
        "People managing hypertension, diabetes, or lipid disorders should review high-risk nutrients closely.",
        "Children and older adults may benefit from lower sodium and added sugar exposure.",
      ],
    },
  };
}
