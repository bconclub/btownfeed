// Utility functions to fetch data from JSON files
// This is a simple starting point - you can later replace this with API calls

export async function getMovies() {
  try {
    const response = await fetch('/data/movies.json', {
      cache: 'no-store' // Always get fresh data
    });

    if (!response.ok) {
      throw new Error('Failed to fetch movies');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching movies:', error);
    return [];
  }
}

export async function getMovieBySlug(slug: string) {
  const movies = await getMovies();
  return movies.find((movie: any) => movie.slug === slug);
}

export async function getNews() {
  try {
    const response = await fetch('/data/news.json', {
      cache: 'no-store'
    });

    if (!response.ok) {
      throw new Error('Failed to fetch news');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching news:', error);
    return [];
  }
}

export async function getNewsBySlug(slug: string) {
  const news = await getNews();
  return news.find((article: any) => article.slug === slug);
}

export async function getNewsByCategory(category: string) {
  const news = await getNews();
  return news.filter((article: any) =>
    article.category.toLowerCase() === category.toLowerCase()
  );
}

export async function getFeaturedMovies(limit = 6) {
  const movies = await getMovies();
  // Return top rated movies
  return movies
    .sort((a: any, b: any) => b.rating - a.rating)
    .slice(0, limit);
}

export async function getLatestNews(limit = 5) {
  const news = await getNews();
  // Sort by date, most recent first
  return news
    .sort((a: any, b: any) =>
      new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
    )
    .slice(0, limit);
}

// When you move to a real backend (Supabase, etc.),
// you'll just update these functions - your components won't need to change!
