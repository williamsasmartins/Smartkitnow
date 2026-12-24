# SmartKitNow SEO Optimization Project

## Project Context

This is the SEO optimization project for **SmartKitNow.com**, a calculator tools website. For the current page count per category, count the entries in `src/components/calculators/<Category>/registry.ts` — do not trust a number written here.

## Current Status

- **Site**: https://www.smartkitnow.com
- **Total pages**: count the entries in the per-category `registry.ts` files; do not trust a number written here
- **CTR target**: 2.5%+ — read the current figure from Search Console
- **Average position target**: < 10 — read the current figure from Search Console
- **Schema markup**: `SoftwareApplication` and `BreadcrumbList` are injected by `src/pages/CalculatorPage.tsx`; FAQPage comes from `src/hooks/useFaqJsonLd.ts`
- **Baseline SEO metadata**: every registry entry already has `seoTitle` and `seoDescription`; the work now is curation, not a first pass

## Primary Goals

1. Upgrade weak or generic meta tags (the mechanical baseline is already in place)
2. Add FAQPage via `src/hooks/useFaqJsonLd.ts` to the calculators that still lack it (as of 2026-12-24 just two: `Conversion/SmartUnitConverterCalculator.tsx` and `DailyQuotes/DailyHoroscopeCalculator.tsx`) — never in SEOHead: the note at `src/components/SEOHead.tsx:155` says a second copy causes duplicate FAQPage errors in Search Console
3. Improve internal linking structure
4. Enhance thin content pages
5. Achieve top 10 rankings for primary keywords

## Category Priority

### Optimize First (HIGH)
- `/sports/` - Fantasy calculators
- `/financial/` - High CPC keywords
- `/health/` - BMI, TDEE tools
- `/video/` - Already ranking
- `/conversion/` - High volume

### Optimize Second (MEDIUM)
- `/pets/` - Largest category
- `/automotive/`
- `/construction/`
- `/everyday/`
- `/math/`
- `/science/`
- `/electrical/`
- `/cooking/`
- `/time/`

### Optimize Last (LOW)
- `/funny/` - Entertainment only

## Key Files

- `.agent/skills/seo-optimization/SKILL.md` - Main skill instructions
- `.agent/skills/seo-optimization/resources/all_pages.csv` - All 739 URLs
- `.agent/skills/seo-optimization/resources/prompts.md` - Ready prompts
- `.agent/skills/seo-optimization/resources/title_templates.json` - Title formulas
- `.agent/skills/seo-optimization/resources/schema_templates.json` - JSON-LD templates

## Workflow

1. **Audit**: Run technical SEO audit on the site
2. **Plan**: Review all_pages.csv and prioritize by category
3. **Execute**: Generate optimizations in batches (by category)
4. **Output**: Save as actionable files (CSV, JSON, code)
5. **Track**: Record what each batch covered in `antigravity-smartkitnow/progress.md`, creating the file on the first batch

## Rules

- Always process HIGH priority categories first
- Generate unique content for each page (no duplicates)
- Titles must be under 60 characters
- Meta descriptions must land in 150-160 characters (same hard range as `.claude/agents/calc-seo-reviewer.md`)
- Include the current calendar year in titles for freshness — read it from the system date, never hardcode it here
- Use power words: Free, Instant, Accurate, Easy
- Add CTA to meta descriptions

## Commands

When optimizing SmartKitNow:

```
@.agent/skills/seo-optimization/resources/all_pages.csv - See all pages
@.agent/skills/seo-optimization/resources/prompts.md - Get prompts
@.agent/skills/seo-optimization/SKILL.md - Full instructions
```

## Output Format

For meta tag optimizations, output as CSV:
```
URL,Current_Title,Optimized_Title,Current_Meta,Optimized_Meta
```

For schema markup, output as individual JSON files per page.
