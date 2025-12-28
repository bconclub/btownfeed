# Data Strategy for Btown Feed

## Legitimate Data Sources for Bollywood Content

### 1. Box Office Data

**Official Sources:**
- **Bollywood Hungama** - Box office reports (check if they offer API/RSS)
- **Box Office India** - Industry reports
- **Trade analysts on Twitter** - Taran Adarsh, Komal Nahta (cite tweets)
- **Film distributors** - Official press releases

**Strategy:**
- Start by manually entering data from official reports
- Cite sources for every number
- Add "Last Updated" timestamps
- Mark as "Unverified" vs "Confirmed"

### 2. Movie Information

**TMDb API (The Movie Database):**
```
Free tier: 1000 requests/day
URL: https://www.themoviedb.org/settings/api
Includes: Titles, cast, crew, posters, ratings
Coverage: Good for Bollywood films
License: Attribution required
```

**OMDb API:**
```
Free tier: 1000 requests/day
URL: http://www.omdbapi.com/
Coverage: Some Bollywood content
```

### 3. News Content

**Legitimate Approaches:**
- RSS feeds from news sites (legal and encouraged)
- Official press releases
- Curated summaries with attribution
- Embed YouTube videos (legal via YouTube API)
- Link to original articles (don't copy)

**RSS Feeds to Use:**
- Bollywood Hungama RSS
- Filmfare RSS
- Indian Express Entertainment
- Times of India Bollywood

### 4. User-Generated Content

**Your Own Data:**
- User reviews (users submit to YOUR site)
- Polls and voting
- Comments and discussions
- Community ratings

**This is YOUR competitive advantage** - original content!

---

## Recommended Initial Data Structure

### Start with Static JSON (Easiest)

**Option A: Manual Curation (Recommended for Launch)**

1. Pick 50 popular Bollywood movies
2. Use TMDb API to get basic info
3. Manually enter box office from trusted sources
4. Write your own news/analysis
5. Launch with quality over quantity

**Option B: Hybrid Approach**

1. Use TMDb API for movie metadata
2. Manual entry for box office numbers
3. RSS feeds for news headlines (link out)
4. Focus on original reviews/analysis

---

## Legal & Ethical Guidelines

### ✅ SAFE TO DO:
- Use official APIs with attribution
- Link to source articles
- Cite box office reports with sources
- Aggregate publicly available facts
- Create original content and analysis
- Use RSS feeds as intended
- Embed YouTube videos via their API

### ⚠️ RISKY:
- Automated web scraping without permission
- Copying full articles
- Using copyrighted images without license
- Not attributing sources

### ❌ DON'T DO:
- Scraping sites that prohibit it in ToS
- Copying paywalled content
- Using copyrighted photos without permission
- Presenting scraped content as your own

---

## Practical Starting Point

### Week 1: MVP with Manual Data

```json
// public/data/featured-movies.json
[
  {
    "id": "jawan",
    "title": "Jawan",
    "year": 2023,
    "rating": 8.2,
    "boxOffice": {
      "domestic": 640,
      "overseas": 410,
      "total": 1050,
      "currency": "INR Crores"
    },
    "source": "Bollywood Hungama Box Office Report",
    "lastUpdated": "2023-09-30"
  }
]
```

**Manually curate:**
- 50 movies (focus on recent/popular)
- 20 news items per week
- Your own reviews and analysis

### Week 2-3: Add TMDb Integration

- Get movie posters, cast, crew
- Keep box office manual (most accurate)
- Auto-update movie metadata

### Week 4+: Add Backend (Supabase)

- User accounts
- User reviews
- Real-time box office updates
- Admin panel for data entry

---

## Data Attribution Best Practices

### Always Include:

1. **Source Citation**
   ```
   Box Office: ₹640 Cr (Source: Bollywood Hungama, Sept 2023)
   ```

2. **Last Updated Timestamp**
   ```
   Updated: 2 hours ago
   ```

3. **Confidence Level**
   ```
   Status: Confirmed | Estimated | Unverified
   ```

4. **Original Links**
   ```
   Read full story at [Original Site]
   ```

---

## Content You Can Create (100% Legal)

### Original Content Ideas:
- Your own reviews and ratings
- Analysis articles
- Opinion pieces on trends
- Curated "best of" lists
- Weekly box office summaries (citing sources)
- Comparison charts (using public data)
- User polls and community features
- Discussion forums

**This is how you differentiate from others!**

---

## Recommended Tools for Data Collection

### APIs:
- TMDb - Movie metadata
- YouTube - Trailers
- Twitter API - Trade analyst tweets
- RSS readers - News aggregation

### Manual Tools:
- Google Sheets - Track box office manually
- Airtable - Database for curation
- Admin panel - Build your own data entry UI

### Automation (Legal):
- RSS feed readers
- API integrations
- Social media embeds
- Official widgets

---

## My Recommendation

**Phase 1 (Launch):**
1. Manually curate 50 quality movies
2. Use TMDb API for posters/metadata (free, legal)
3. Write 10-20 original news/analysis pieces
4. Add user review submission
5. **Focus on quality and original voice**

**Phase 2 (Growth):**
1. Add Supabase backend
2. Build admin panel for easy data entry
3. RSS integration for news headlines
4. Community features (polls, forums)

**Phase 3 (Scale):**
1. Consider partnerships with data providers
2. Build trade analyst relationships
3. Hire content team for original reporting
4. Monetize with ads/premium features

---

## Bottom Line

**Don't scrape.** Start with:
- TMDb API (legal, free)
- Manual curation (quality)
- Original content (your value)
- User contributions (your moat)

Quality beats quantity. Launch with 50 great entries rather than 5000 questionable ones.
