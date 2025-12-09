export interface Review {
    id: string;
    movieId: string;
    reviewerName: string;
    publication?: string; // For critics
    rating: number; // 0-5 or 0-10
    comment: string;
    date: string;
    type: 'critic' | 'audience';
}

export interface MovieScore {
    movieId: string;
    criticScore: number; // Percentage
    audienceScore: number; // Percentage
    totalCriticReviews: number;
    totalAudienceReviews: number;
}
