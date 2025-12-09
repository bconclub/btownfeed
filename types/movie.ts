export interface Movie {
    id: string;
    title: string;
    slug: string;
    posterUrl: string;
    backdropUrl: string;
    releaseDate: string;
    language: string;
    genre: string[];
    budget: number; // in Crores
    synopsis: string;
    cast: CastMember[];
    crew: CrewMember[];
    rating: number; // 0-10
    trailerUrl: string;
    runtime: number; // minutes
}

export interface CastMember {
    id: string;
    name: string;
    role: string;
    imageUrl: string;
}

export interface CrewMember {
    id: string;
    name: string;
    job: string;
}
