---
name: daily-plan
description: Produces the daily focused 6.5-hour operating plan for Vine B Digital, checking data freshness, prioritizing high-impact tasks, and listing needed approvals.
---

# Daily Plan Skill

Execute when `START DAY` is invoked or via daily scheduled automation.

## Procedure
1. Read `/state/tasks.csv`, `/state/keywords.csv`, yesterday's `/reports/daily/*.md`, and new files in `/data`.
2. Determine data status: list which files are fresh, stale (>7 days), or missing.
3. Identify maximum 3 priority outcomes for the day aligned with the weekday theme:
   - Monday: Keywords & Strategy
   - Tuesday: Technical SEO & Flagship Page
   - Wednesday: Content & Video Scripts
   - Thursday: Local SEO, Links, PR
   - Friday: Conversion Optimization, Ads, Weekly Report
   - Saturday: Product Validation, Backlog & System Review
4. Construct a time-block table totaling 6.5 focused hours with columns: Time, Task, Exact Steps, Owner (AGENT or ME), Output File, Done-When, KPI Impact.
5. List all drafts or actions requiring human approval.
