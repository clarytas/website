# clarytas.com

Site-ul de prezentare Clarytas: Next.js, exportat ca site static (HTML/CSS/JS) și găzduit pe serverul DirectAdmin (`domains/clarytas.com/public_html`). Nu are nevoie de Node.js pe server.

## Cum îl pornești local

```bash
npm install
npm run dev        # http://localhost:3000, se reîncarcă la fiecare modificare
npm run build      # produce folderul out/ = site-ul complet, gata de urcat
```

Formularul de contact merge doar pe server (are nevoie de PHP); local afișează mesajul de eroare.

## Unde modifici ce

| Vrei să schimbi… | Fișierul |
| --- | --- |
| Meniul, industriile din meniu, titlurile și descrierile SEO ale industriilor, linkuri (LinkedIn, aplicație) | `lib/site.ts` |
| Textele unei pagini | `components/pages/<Pagina>Content.tsx` (ex. `PlatformContent.tsx`, `IndBanksContent.tsx`) |
| Întrebările frecvente (FAQ) ale unei pagini | `lib/faqs.json` |
| Titlul și descrierea SEO ale unei pagini | `app/<pagina>/page.tsx` (`pageMeta(...)`) |
| Răspunsurile asistentului „Ask Clarytas” | `lib/assistant.ts` |
| Fondatorii (nume, rol, poză) | `components/Founders.tsx`, poze în `public/team/` |
| Datele de pe globul „Regulatory Map & Watch” | `lib/home/regwatch.ts` |
| Footer | `components/Footer.tsx` |
| Culori și stiluri comune | `app/globals.css` |
| Politica de confidențialitate | `content/pages/privacy.md` |
| Adresa la care ajung mesajele din formular | `public/contact.php` (`$TO`, `$FROM`) |
| Toolkit-ul (pagina și PDF-ul) | `components/Toolkit.tsx`; PDF-ul se reface cu `npm run build && node scripts/pdf.mjs && npm run build` |
| Subiectele din formular și linkurile de tip `/contact/?topic=pricing` | `components/ContactForm.tsx` (`TOPICS`) |
| Paginile Platform, Solutions, FAQ, Pricing, Security și meniul | `lib/info.ts` |
| Peisajul animat din hero (culori, formă, efect de mouse) | `lib/home/heroRelief.ts` |
| Lanțul din hero și numele de pe creste (`NAMES`) | `lib/home/heroRoutes.ts` (formula terenului e aceeași ca în `heroRelief.ts`; se schimbă în ambele) |
| Secțiunea Agentic AI de pe homepage | `components/Agentic.tsx` |
| Paginile Developers și meniul lor | `lib/developers.ts` |
| Cardurile de pe homepage | `components/Modules.tsx` |
| Redirect-uri de pe site-ul vechi | `public/.htaccess` |
| Fișierul pentru asistenți AI | `app/llms.txt/route.ts` (generat la build) |

Textele paginilor au fost convertite automat din mockup-ul aprobat, de aceea stilurile sunt scrise direct în cod (`style={{ ... }}`). Textul dintre taguri se poate edita liber.

## Blog (Resources)

Fiecare articol este un fișier Markdown în `content/resources/`. Numele fișierului devine adresa: `kyb-vs-kyc.md` → `clarytas.com/resources/kyb-vs-kyc/`.

1. Copiază `content/resources/_template.md`, redenumește-l (fără `_` la început).
2. Completează titlul, descrierea, data și textul.
3. Șterge linia `draft: true` când vrei să apară pe site.
4. `seoTitle` (sub 60 de caractere) și `seoDescription` (sub 160) sunt textele din Google, când trebuie să difere de titlul paginii.
5. Imaginile articolelor merg în `public/blog/` (1600×900), cu câmpurile `image` și `imageAlt`. Sursa și licența fiecărei fotografii se notează în `content/resources/_photo-credits.txt`.

Articolele apar automat în pagina Resources, în sitemap și cu date structurate (Article, FAQ). Pentru a vedea și ciornele local: `SHOW_DRAFTS=1 npm run dev`.

Glosarul (`/glossary/...`) funcționează la fel, din `content/glossary/`.

## Publicare pe server

Se publică singur: când `main` se schimbă, GitHub (`.github/workflows/site.yml`) construiește site-ul și îl urcă pe server prin FTP criptat. Nu șterge nimic de pe server. La fiecare pull request doar îl construiește, ca verificare.

Se pregătește o singură dată:

1. În DirectAdmin, la FTP Management, se face un cont FTP care se deschide direct în `public_html` al domeniului.
2. În GitHub, la Settings > Secrets and variables > Actions, se adaugă `FTP_HOST`, `FTP_USER` și `FTP_PASSWORD`. Parola nu se scrie în cod sau în mesaje.

Înapoi la versiunea veche: în GitHub, Revert la pull requestul cu problema, apoi merge.

De mână, dacă e nevoie: `npm run build`, apoi se urcă **conținutul** lui `out/` (inclusiv `.htaccess`) în `public_html`, prin File Manager.

### Filmul de pe prima pagină

Fișierele sunt în `public/film/`, fereastra în `components/HeroFilm.tsx`. Pentru un film nou se schimbă numărul din nume (`platform-2`), fiindcă browserele păstrează o lună fișierele vechi.

Cele două carduri din secțiunea „Agentic AI” nu sunt filme: sunt animate în pagină, din `components/AgenticScenes.tsx` (pașii și textele) și `components/SourceLand.tsx` (relieful cu puncte). Se testează pe calculator, pe telefon și cu „Reduce motion” pornit, când apare doar imaginea finală.

Vechiul WordPress este în `wordpress-vechi`, în afara lui `public_html`. Nu se repune live.

### Paginile Developers

Paginile `/developers/` apar pe site (meniu, footer, sitemap, llms.txt) doar dacă build-ul le cere:

```bash
NEXT_PUBLIC_DEVELOPERS=1 npm run build   # cu Developers
npm run build                            # fără Developers
```

## Verificare rapidă după publicare

- Toate paginile din meniu se deschid, inclusiv cele 8 industrii.
- `/sitemap.xml`, `/robots.txt`, `/llms.txt` răspund.
- `/insights` duce la `/resources/`.
- Formularul de contact trimite un email la adresa din `contact.php`.

## Important: scripturile vechi din `scripts/`

Din 22 decembrie 2026, varianta albă se editează direct în acest repo. `build_light.sh`, `lighten.py` și `refine_*.py` au generat prima versiune și **nu mai trebuie rulate**, pentru că ar suprascrie modificările făcute de atunci.
