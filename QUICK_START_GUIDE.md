# Quick Start Guide: Launch in 24 Hours

## Your Fastest Path to Going Live

### What I Just Set Up For You

✅ **Static JSON data files** in `/public/data/`:
- `movies.json` - Sample Bollywood movies with box office data
- `news.json` - Sample news articles

✅ **Data utility functions** in `/lib/data.ts`:
- Functions to fetch movies and news
- Ready to swap for real API later

✅ **Documentation:**
- `BACKEND_OPTIONS.md` - Compare Firebase vs Supabase vs other options
- `DATA_STRATEGY.md` - Legal ways to get data
- This guide!

---

## Step 1: Choose Your Approach

### Option A: Go Live TODAY (Static JSON) 🚀
**Time: 2-4 hours**
- Use the JSON files I created
- Add 20-50 movies manually
- Deploy to Vercel (free)
- **You can be live tonight!**

### Option B: Professional Setup (Supabase) 📊
**Time: 2-3 days**
- Set up Supabase (free tier)
- Migrate JSON data to database
- Add admin panel
- Deploy to Vercel

---

## OPTION A: Launch in 24 Hours (Recommended First)

### Hour 1: Add Real Data

1. **Get TMDb API Key** (Free, Legal)
   ```
   Go to: https://www.themoviedb.org/settings/api
   Sign up → Request API key → Use for free
   ```

2. **Edit the JSON files**
   - Add 20-50 popular Bollywood movies to `public/data/movies.json`
   - Use TMDb for movie info (legal with attribution)
   - Add 10-20 news items to `public/data/news.json`
   - Write original content or curate with attribution

### Hour 2: Update Your Components

The JSON files are ready to use. Example:

```typescript
// In any page or component
import { getMovies, getNews } from '@/lib/data';

export default async function MoviesPage() {
  const movies = await getMovies();

  return (
    <div>
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
```

### Hour 3: Test Production Build

```bash
npm run build
npm start
```

Fix any errors that come up.

### Hour 4: Deploy to Vercel

```bash
# Push to GitHub first
git add .
git commit -m "Prepare for launch"
git push

# Then go to vercel.com
# 1. Import your GitHub repo
# 2. Click Deploy
# 3. Done! You're live.
```

**That's it. You're live with real content.**

---

## OPTION B: Professional Setup with Supabase

### Day 1: Supabase Setup

1. **Create Supabase Project**
   ```
   Go to: https://supabase.com
   Sign up → New Project → Wait 2 mins for setup
   ```

2. **Create Database Tables**

   ```sql
   -- Movies table
   create table movies (
     id uuid default uuid_generate_v4() primary key,
     slug text unique not null,
     title text not null,
     year integer,
     language text,
     genres text[],
     rating decimal,
     synopsis text,
     director text,
     poster_url text,
     release_date date,
     created_at timestamp with time zone default timezone('utc'::text, now())
   );

   -- Box office table
   create table box_office (
     id uuid default uuid_generate_v4() primary key,
     movie_id uuid references movies(id),
     domestic decimal,
     overseas decimal,
     total decimal,
     currency text default 'INR Crores',
     last_updated timestamp,
     source text
   );

   -- News table
   create table news (
     id uuid default uuid_generate_v4() primary key,
     slug text unique not null,
     title text not null,
     category text,
     excerpt text,
     content text,
     author text,
     published_date timestamp,
     image_url text,
     tags text[],
     source text
   );

   -- Enable Row Level Security
   alter table movies enable row level security;
   alter table box_office enable row level security;
   alter table news enable row level security;

   -- Allow public read access
   create policy "Public can read movies"
     on movies for select
     using (true);

   create policy "Public can read box office"
     on box_office for select
     using (true);

   create policy "Public can read news"
     on news for select
     using (true);
   ```

3. **Get Supabase Credentials**
   - Go to Project Settings → API
   - Copy URL and anon/public key

4. **Add Environment Variables**

   Create `.env.local`:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=your-project-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

5. **Install Supabase Client**
   ```bash
   npm install @supabase/supabase-js
   ```

6. **Create Supabase Client**

   Create `lib/supabase.ts`:
   ```typescript
   import { createClient } from '@supabase/supabase-js'

   const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
   const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

   export const supabase = createClient(supabaseUrl, supabaseAnonKey)
   ```

7. **Update Data Functions**

   Modify `lib/data.ts`:
   ```typescript
   import { supabase } from './supabase'

   export async function getMovies() {
     const { data, error } = await supabase
       .from('movies')
       .select('*, box_office(*)')
       .order('release_date', { ascending: false })

     if (error) {
       console.error('Error:', error)
       return []
     }

     return data
   }
   ```

### Day 2: Migrate Data

1. Import your JSON data into Supabase
2. Use Supabase dashboard or write a migration script
3. Test all pages work with new backend

### Day 3: Deploy

1. Add environment variables to Vercel
2. Deploy

---

## Data Sources (Legal & Free)

### 1. TMDb API ⭐ RECOMMENDED
```
URL: https://www.themoviedb.org/settings/api
Cost: FREE (1000 requests/day)
Data: Movies, cast, crew, posters, ratings
Requirement: Attribution
```

**How to use:**
```javascript
// Example: Get movie by IMDb ID
const response = await fetch(
  `https://api.themoviedb.org/3/find/${imdbId}?api_key=${API_KEY}&external_source=imdb_id`
);
```

### 2. Manual Curation
- Pick 50 popular Bollywood films
- Enter box office data from trade reports (cite source!)
- Write original reviews and analysis

### 3. User-Generated Content
- Let users submit reviews
- Create polls
- Build community ratings

---

## My Recommendation: Hybrid Approach

### Week 1: Launch with Static JSON
- Go live fast
- Prove the concept
- Get users

### Week 2: Add Supabase
- Move data to database
- Add user features
- Scale properly

### Week 3+: Enhance
- TMDb integration for posters
- User authentication
- Real-time updates
- Admin panel

---

## What About Firebase?

**Supabase is better for you because:**
- Easier to use
- PostgreSQL (better for relational data like cast/crew)
- Generous free tier
- Better pricing as you scale
- Can self-host if needed

**But if you prefer Firebase:**
- It works fine too
- Setup is similar
- Free tier: 50k reads/day

**Honestly? Start with static JSON, decide later.**

---

## Next Steps

1. **Choose your path** (A or B above)
2. **Get TMDb API key** (5 minutes)
3. **Add real data** to JSON files (1-2 hours)
4. **Test build** (`npm run build`)
5. **Deploy to Vercel** (10 minutes)

**You can be live tonight.**

---

## Questions?

### "How much data do I need to launch?"
- 20-50 movies is fine
- 10-20 news items
- Quality > Quantity

### "Can I add data later?"
- YES! Start small, grow over time
- Much better than fake data

### "What if I want to change backends?"
- That's why we use `lib/data.ts`
- Just update those functions
- Components don't need to change

### "Is static JSON professional?"
- GitHub uses static JSON for some features
- It's fine for MVP
- Migrate when you need to (users, real-time, etc.)

---

## Cost Breakdown

### Free Forever Option:
- Static JSON files: **$0**
- Vercel hosting: **$0** (free tier)
- TMDb API: **$0** (with attribution)
- **Total: $0/month**

### Professional Option:
- Supabase: **$0** (free tier handles 50k users)
- Vercel: **$0**
- Domain: **$12/year**
- **Total: $1/month**

### When You Scale:
- Supabase Pro: **$25/month** (500k requests)
- Vercel Pro: **$20/month** (optional)
- **Total: $25-45/month**

---

## Launch Checklist

Before going live:
- [ ] Add 20+ movies with real data
- [ ] Add 10+ news items (original or curated with attribution)
- [ ] Test on mobile (responsive)
- [ ] Run `npm run build` successfully
- [ ] Add meta descriptions for SEO (basic)
- [ ] Add source attribution to all data
- [ ] Deploy to Vercel
- [ ] Test live site
- [ ] Share with friends!

**That's it. You're live. 🚀**

Enhance later:
- [ ] Set up Supabase
- [ ] Add user authentication
- [ ] Build admin panel
- [ ] Add real-time updates
- [ ] Custom domain
- [ ] Analytics
- [ ] SEO optimization
- [ ] Monetization

---

## Bottom Line

**Don't overthink it.**

1. Use the JSON files I created
2. Add real data (TMDb + manual)
3. Deploy to Vercel
4. You're live

Enhance later when you have users.

**Perfect is the enemy of done.**
