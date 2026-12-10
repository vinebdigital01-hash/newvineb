---
name: keyword-research
description: Researches and scores search demand across Search Console, Keyword Planner, Trends, and buyer conversations for Delhi NCR.
---

# Keyword Research Skill

## Rules & Scoring
- Never invent search volumes; write `UNKNOWN` if missing.
- Sources order: Search Console (positions 5-20, high impressions/low CTR) > Keyword Planner Delhi NCR export > Google Trends > manual queries.
- Score each keyword (1 to 5):
  - Demand (D), Buyer Intent (I), Business Fit (F), Difficulty (K)
  - Priority = (D * I * F) / K
- Map ONE page to ONE primary search intent.
- Update `/state/keywords.csv` with source date and evidence tags.
