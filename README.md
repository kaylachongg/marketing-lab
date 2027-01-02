# MarketingLab

A personal marketing university: 12 academies, Google and Meta Ads simulators, an SEO lab, analytics practice, missions, a skills profile, career pathways and a portfolio.

Next.js (App Router), TypeScript and Tailwind CSS. No accounts, API keys or environment variables are needed.

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # content integrity, simulators, scoring
npm run typecheck
npm run lint
npm run build
```

Deploy by importing the repository in Vercel. The defaults work.

## Where things are

| Path | Contents |
| --- | --- |
| `src/content` | Lessons, academies, missions, careers, exercises and sample data. Edit these to change the curriculum. |
| `src/content/google-questions.ts` | Written answers behind “Ask a question” in the Google Ads simulator. Add an entry to answer a new question. |
| `src/content/lesson-questions.ts` | Written answers behind “Ask a question” in the lessons |
| `src/content/lessons/quiz-notes.ts` | Why each wrong quiz option is wrong. Every new quiz question needs an entry. |
| `src/lib/sim` | Google and Meta simulation engines (pure functions, seeded so that results repeat) |
| `src/lib/store` | State, persistence and first-visit data |
| `src/views` | One interactive view for each area |
| `src/components` | Shared interface components |
| `src/app` | Routes |
| `supabase` | Schema and steps for moving data out of the browser |

## Rules the code keeps

- **Skill levels change only when the person changes them** on My Skills. Lessons and missions add evidence.
- **Simulated work is always labelled.** Items made in a simulator can't be relabelled as professional experience.
- **Simulator results are teaching estimates**, not forecasts. No ad account or AI service is connected.
- Data lives in this browser's local storage. Export backups from Settings.
