# birthday pending.

Good things are worth counting down to.

A configuration-driven birthday experience featuring automatic date-based profile rotation, dynamic theming, interactive gift discovery questionnaires and serverless form submissions.

## Run locally

Use Node.js 22.14 or later in the 22.x series and npm. In the project directory run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Use `npm run typecheck` for strict TypeScript checks, `npm test` for Vitest and React Testing Library, `npm run build` to check types and create `dist/`, and `npm run preview` to serve the generated site locally.

## How it works

React and plain CSS render a themed letter, live countdown, questionnaire and birthday greeting. Lucide provides icons and Canvas Confetti provides a short, replayable celebration. All artwork ships with the app.

| Location | Responsibility |
| --- | --- |
| `src/config/birthdays.ts` | Recipients, copy, colours, typography and decorations |
| `src/config/ellaQuestions.ts` | Ella’s prompts, choices, feedback and text limit |
| `src/config/site.ts` | Default Europe/London timezone and tagline |
| `src/types/birthday.ts` | Profile, theme and question contracts |
| `src/utils/dates.ts` | Calendar validation, annual selection, midnight and countdown |
| `src/hooks/useBirthday.ts` | Clock updates, tab visibility and development simulation |
| `src/components/` | Landing page, accessible questionnaire and celebration |
| `src/services/submissions.ts` | Final validation, email payload and Formspree acknowledgement |

### Rotation

Birthdays recur each year. The selector compares calendar dates using the configured IANA timezone. A birthday today remains active through the entire local day. At the next midnight the nearest eligible date wins, including across New Year. Higher numeric priority wins a tie (default zero), followed by ascending profile ID. A 29 February birthday is observed on 28 February in common years. Empty or fully disabled calendars show a generic landing page.

The selector rejects duplicate enabled IDs, empty IDs, non-finite priorities and impossible month/day combinations. The countdown finds the first instant of the selected calendar day in the configured timezone. The hook updates every second and refreshes when the tab becomes visible. Background tabs can throttle timers.

### Add or personalise a recipient

1. Copy one of the typed profiles in `src/config/birthdays.ts`, give it a unique ID, set its first name, month, day and enabled flag, then add it to `birthdays`. Pip is a fictional example. Pip remains enabled for 8 June. Change the placeholder name in `src/config/sister.ts` to personalise the 20 December edition. Its optional `labels` override the default questionnaire wording.
2. Edit the heading, subtitle, countdown label, birthday message, quiz introduction and completion text. Set `quiz.enabled` to false to hide the investigation.
3. Copy the theme object and adjust its colour and font values. The theme becomes CSS custom properties scoped to the active edition. Pick `hearts`, `stars` `confetti` or `theatre` for the letter decoration. Check contrast after changing colours.
4. Give each question a unique ID, title, prompt, feedback and required flag. Use `single` or `multiple` with distinct options, or `text` with a positive maximum length. Keep at least one question in an enabled questionnaire. Ella’s final confession allows 1,000 characters.

### Preview transitions and submissions

In the development server, append `?now=2026-12-14T23:59:55Z` to see Ella’s birthday begin after five seconds. Try `?now=2026-12-15T23:59:55Z` for the handoff to the theatre countdown, then try `?now=2026-12-19T23:59:55Z` for opening night and `?now=2026-12-20T23:59:55Z` for the handoff to Pip. The simulated UTC clock continues ticking. Production builds always use the device’s clock.

For email-free practice, copy `.env.example` to `.env.local`, set `VITE_MOCK_SUBMISSIONS=true` and restart Vite. The page labels the preview and confirms that no answers were sent. Production builds remove this mode. Automated tests mock the network.

## Connect Formspree

1. Create a form in a free Formspree account. Set and verify the planner’s destination inbox.
2. Copy the public form endpoint (format `https://formspree.io/f/FORMID`) into `VITE_FORMSPREE_ENDPOINT` in `.env.local`. Keep mock mode false when checking delivery. Restart the dev server after changes.
3. The final submission button (Final Curtain in the theatre edition) submits one JSON request with recipient ID, first name, birthday occurrence, UTC submission time and numbered questions with readable answers. Success requires the provider’s JSON acknowledgement. Verify delivery separately in the destination inbox.
4. Enable the spam protections and domain restrictions available on your plan. The form includes Formspree’s honeypot. Provider quotas, filtering and network connectivity affect delivery. An ambiguous network failure can occur after the server accepts a request, so a manual retry may duplicate a message.

[Formspree AJAX documentation](https://help.formspree.io/articles/building-your-form/submit-forms-with-javascript-ajax/)

## Deploy to GitHub Pages

1. Create an empty public GitHub repository. Use the description at the top of this README. Add its URL as the local `origin` and push the existing `main` branch when ready to publish.
2. In **Settings → Secrets and variables → Actions → Variables**, create a repository variable named `VITE_FORMSPREE_ENDPOINT` with the public endpoint.
3. In **Settings → Pages → Build and deployment**, select **GitHub Actions**. From **Actions**, run **Deploy Birthday Pending** or push to `main`.
4. Check the workflow and open the deployment URL reported by GitHub. Relative Vite asset paths support repository subpaths. All navigation stays on one page. Rebuild after changing the endpoint.
5. Use a clearly marked test submission and verify the email in the planner’s inbox. Complete live acceptance before adding a release tag.

[Vite deployment guide](https://vite.dev/guide/static-deploy.html#github-pages)

## Privacy and limitations

Everything in this public frontend, including configuration and `VITE_` build variables, is visible to visitors. Obtain the recipient’s permission before publishing their information. Keep private messages, birth years, photographs, contact details and credentials out of source and build configuration.

Drafts live in component memory. Reloading or switching birthday occurrences clears them. Only final submission shares answers with Formspree and the planner. There are no analytics, authentication or database in the app. Anyone with the public endpoint can submit directly, bypassing frontend validation. A public deployment cannot verify the sender’s identity. The planner controls provider-side retention and inbox access.

The displayed time depends on the device clock. Shared birthdays feature one recipient per day. Provider acceptance and inbox delivery are separate checks.

## Future improvements

Add a content-authoring preview for checking new themes and questionnaire copy, and consider translated editions if recipients need them.
