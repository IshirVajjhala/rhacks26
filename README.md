# NutriScope (Next.js MVP)

Original-branded nutrition analysis app inspired by score-first food label experiences.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Input format

Use JSON with this shape:

```json
{
  "nutrients": [{ "name": "Sodium", "amount": 160, "unit": "mg" }],
  "ingredients": ["Enriched flour", "Sugar", "Palm oil"]
}
```

## Routes

- `/` home and product framing
- `/analyze` input form + API call
- `/results` analysis output cards and score
- `POST /api/analyze` deterministic mock analysis endpoint

## Notes

- The backend currently returns typed mock analysis for MVP speed.
- The API boundary is ready to replace with a real LLM or nutrition rules engine.
