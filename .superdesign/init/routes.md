# Routes (static files, served from `stone-dermatology/`)

| Path | File | Purpose |
|---|---|---|
| / | stone-dermatology/index.html | Options landing page comparing A and B |
| /option-a/ | stone-dermatology/option-a/index.html | Option A "Dermatoscope" homepage |
| /option-a/journal.html | stone-dermatology/option-a/journal.html | Post listing |
| /option-a/post.html?p=slug | stone-dermatology/option-a/post.html | Single post |
| /option-b/ | stone-dermatology/option-b/index.html | Option B "Lakeside Journal" homepage |
| /option-b/journal.html | stone-dermatology/option-b/journal.html | Post listing |
| /option-b/post.html?p=slug | stone-dermatology/option-b/post.html | Single post |
| /content/posts.json | stone-dermatology/content/posts.json | Shared post feed |

Homepage sections (both options): nav, hero, trust/departments strip, three care columns (medical / surgical / cosmetic), skin-check or history block, providers (3), Esthetic Spa menu, journal (latest 3 posts), visit (address, hours table, insurance, appointment form), footer.
Live deploy: https://stone-dermatology-concepts.netlify.app

The unrelated Ionic/Angular app at the repo root (`src/`, `angular.json`) is not part of this design work.
