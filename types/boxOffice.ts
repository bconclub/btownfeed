export interface BoxOfficeData {
    movieId: string;
    dailyParam: Record<string, number>; // date string -> amount in Crores
    openingDay: number;
    openingWeekend: number;
    week1: number;
    lifetime: number;
    budget: number;
    verdict: 'Blockbuster' | 'Hit' | 'Average' | 'Flop' | 'Disaster';
    roi: number;
}

export interface BoxOfficeTrend {
    movieId: string;
    movieTitle: string;
    rank: number;
    trend: 'up' | 'down' | 'stable';
    latestGross: number;
}
