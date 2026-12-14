# eyalhl.com

My personal site. The content is written once, and several styles draw it.

- `src/content/`: everything the site says (bio, projects, jobs, posts, contact, button labels). **Change facts here and nowhere else.**
- `src/site/`: turns the content into what a style receives. Hides unfilled facts and drafts on the published site.
- `src/themes/`: one folder per style. A style holds no text or links of its own, and the tests check that.
- `src/shell/`: the open tab, and the style switcher at the top.
- `src/settings.ts`: the default style, and whether visitors see the switcher.

A fact written as `blank('Years')` shows as `[Years]` while developing and is left out when published.

```powershell
npm run dev
npm test
npm run build
```

**Add a style:** make a folder in `src/themes/` with an `index.tsx`, and add it to `src/themes/index.ts`.

**Settle on a style:** set it as `defaultTheme` in `src/settings.ts` and turn `showStyleSwitcher` off.
