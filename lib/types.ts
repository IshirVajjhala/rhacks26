export type NutrientStatus = "healthy" | "moderate" | "excessive";

export type Verdict = "Healthy" | "Moderately Healthy" | "Unhealthy";

export interface NutrientInput {
  name: string;
  amount: number;
  unit: string;
}

export interface AnalysisInput {
  nutrients: NutrientInput[];
  ingredients: string[];
}

export interface NutrientAnalysisItem {
  name: string;
  amountPerServing: string;
  recommendedIntake: string;
  upperSafeLimit: string;
  percentageOfRecommended: number;
  status: NutrientStatus;
  roleInBody: string;
  shortTermEffects: string;
  longTermEffects: string;
  evidenceNotes: string;
}

export interface IngredientAnalysisItem {
  ingredientName: string;
  category: string;
  purposeInProduct: string;
  effectOnBody: string;
  shortTermEffects: string;
  longTermEffects: string;
  healthConcerns: string;
}

export interface OverallHealthSummary {
  overallHealthScore: number;
  verdict: Verdict;
  keyPositives: string[];
  keyConcerns: string[];
  regularConsumptionEffects: string;
  populationsToLimitOrAvoid: string[];
}

export interface AnalysisResponse {
  nutrientAnalysis: NutrientAnalysisItem[];
  ingredientAnalysis: IngredientAnalysisItem[];
  overallHealthSummary: OverallHealthSummary;
}
