
export interface Flavor {
  id: string;
  name: string;
  description: string;
  category: 'Classic' | 'Seasonal' | 'Vegan';
  image: string;
  color: string;
}

export interface RecommendationRequest {
  mood: string;
  preferences: string;
}

export interface RecommendationResponse {
  suggestedFlavors: string[];
  reasoning: string;
}
