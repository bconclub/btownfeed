export interface Article {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    imageUrl: string;
    source: string;
    publishedAt: string;
    author: string;
    tags: string[];
    category: 'Gossip' | 'Interviews' | 'Industry' | 'Box Office';
}
