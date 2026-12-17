# Name options

"GovFrauds" reads as an accusation, and it names a verdict the site can never give (reports are allegations, not findings). The five options below are neutral, civic and easy to say in Hindi and English.

**Not checked:** domain availability and trademark. Nothing here has been searched in any registry. Before choosing, check the .in and .org domains, the Indian trade mark register (class 36, 41, 42 and 45), app stores and social handles, and ask a lawyer.

To try a name in the UI, change `ACTIVE_BRAND` in `frontend/lib/brand.ts`. All five are already wired with a logo mark.

| # | Name | Meaning | Say it | Logo direction | Watch out for |
|---|------|---------|--------|----------------|---------------|
| 1 | **Sunwai** (सुनवाई) | "A hearing": being listened to | soon-WAH-ee | Two brackets holding three vertical bars, like a sound wave being held safely. Reads as "heard" | Unfamiliar in Tamil, Malayalam and Telugu. Common word, so expect other users of it |
| 2 | **Jan Dwar** (जन द्वार) | "The people's door" | jun DWAAR | An open arched doorway with a filled inner door. Entrance, not accusation | Two words: needs a clean domain such as jandwar. Sounds slightly like a government portal |
| 3 | **Khula Khata** (खुला खाता) | "Open ledger" | KHOO-laa KHAA-taa | A ledger page with three lines, one shorter. Transparency of accounts | "Khata" also means a bank account, which can confuse search. Alliteration is memorable |
| 4 | **Pardarshi** (पारदर्शी) | "Transparent" | paar-DAR-shee | A square window split in four panes. Clear, plain, calm | Long for non-Hindi speakers. Close to words used by existing government schemes |
| 5 | **Saakshi** (साक्षी) | "Witness" | SAAK-shee | A filled dot with two quiet ripples. A witness whose presence spreads outward | **High risk:** Sakshi is a well known Telugu media brand, so trademark conflict is likely |

## Recommendation

1. **Sunwai** if you want warmth and the idea of being heard. Best fit for a worried citizen.
2. **Jan Dwar** as the runner up: plain, protective, works in every Indian language as a loan phrase.

Avoid Saakshi unless a trademark search comes back clean.

## What swapping a name changes

One value, `ACTIVE_BRAND`, drives the header logo, page titles, metadata and the tagline. The wordmark uses the serif face; the mark is a plain SVG that takes the accent colour, so it works in light and dark mode. A final logo can replace the mark by editing one case in `components/ui/Logo.tsx`.
