<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Trek, package, rental and photo data live in `src/data/` (treks.ts, photos.json); contact details in `src/data/site.ts` — pages read only from these so content can be updated in one place.
- Enquiries are sent by opening WhatsApp/email with a pre-filled message (no backend) — keeps the site static-hostable.
- New standalone yatras live in `src/data/yatras.ts` and use `/yatras/$slug`; the shared homepage catalogue combines them with the unchanged trek records so new offerings do not overwrite legacy packages.
- Homepage gallery selections and Sankri FAQ content live in `src/data/homepage.ts`, reusing approved photo records so attribution and content remain centralized.
- Founder records and approved portraits live in `src/data/founders.ts` so homepage and About profiles share consistent names and roles.
