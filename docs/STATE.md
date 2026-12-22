# KRN site and growth engine — current state

Read this first in any new session.

> 6 Nov 2026 23:10: PR #24 `feat/mealplan-leadmagnet` replaces the /guide/ placeholder with /pregnancy-meal-plan/ (free email-gated 7-Day Pregnancy Meal Plan PDF, Make 8408528 route `mealplan` already live). Kat gate on the PDF copy. Ads: the account sitelink '7-Day Meal Plan' -> /guide-lp/ (150 clicks, A$416 in 30 days to the placeholder) was removed; 23 SP Search ads fixed (APD wording, telehealth, GPCCMP, GDM/PCOS/IVF/endo now land on their own service pages); clean campaign sitelinks on SP Search and Branded. Merged 7 Nov; live form test passed (PDF email received); "Free 7-Day Meal Plan" sitelink added to SP Search.
> 6 Nov 2026 21:50: PR #19 `content/focused-consult-positioning` repositions the One-Question Consult as a focused secondary offer (initial consultation leads; $129 only on its own page; "brief written summary"). Source of truth `site/src/data/focused-consult.ts`. Kat gate: do not merge until she approves. Calendly description and `content/oneq-journey/*` emails must change at the same time. Spec: project doc claude/KRN_Focused_Consult_Spec_2026-11-06.md.
 Updated 21 Oct 2026, 09:00 AEST.

## Where things are
| Thing | Location |
|---|---|
| Code, content, docs, agents | GitHub `anthonyridout77-hash/krn-site` (private). Attach it with add_repo at the start of a session. |
| Live preview | https://krn-site.anthonyridout77.workers.dev (Cloudflare Workers, auto-deploys on push to `main`, Node 22, root `site`) |
| Old site (still public) | www.katridout.com.au (Next.js front end) + api.katridout.com.au (WordPress). Surf Pacific is cancelling hosting; date unknown. |
| Design demos | Homepage v10 https://claude.ai/artifact/AXs1HKK3QAraraULipKqSS · One-Question page v3 https://claude.ai/artifact/7zrKBLg6vHC95ApaQs4yaV |
| Plans | Claude Docs: "KRN Growth Engine Plan" and "KRN Business Stack 2026". Project doc: KRN_OneQuestion_Consult_Plan_2026-10-20.md |
| Brevo | Account on anthonyridout77@gmail.com, Free plan, master template id 4 "KRN Master Template v4". Templates 1–3 to delete. Account validation pending. |
| Make | Existing scenarios: WP Publisher (to become GitHub publisher), Veo Reel, Overlay Render, Vision QA, WP images to Drive, email outbox 6989127 |

## Decisions (do not reopen)
- Stack: Astro static site, markdown content in repo, Cloudflare hosting, Brevo, Calendly, Zanda, Make. No WordPress on VentraIP. No HubSpot, GoHighLevel, Zoho, Vercel Pro.
- Design: "Fresh" concept. White, sage headings, mint tints, coral buttons only, system font. Refine, never redesign.
- GitHub under Anthony's existing account for now; move to a KRN organisation later.
- One-Question Consult: $129, no GST, 30 min telehealth, written one-page plan, new clients only, one per person, fee credited against Initial/Program within 30 days. Name is Kat's call. Not linked in nav until Kat signs off.
- Prices: show single consult fees with Medicare out-of-pocket framing; Program prices discussed on the free call, not published. Anthony and Kat still need to agree (Kat said keep prices live on 25 Sep).
- General dietetics: same site, "General nutrition" tile and section, organic only, no paid campaign.
- Homepage: no price for One-Question; APD number APD008207 shown, no certificate image (current cert expired 30 Sep 2026, Kat to download the new one).
- Credentials shown: hero, Qualifications section, footer. Not in About badges.

## Done
- WordPress exported 20 Oct: 90 blogs, 9 recipes, 14 services, 44 pages, 3 products, media index (392). Markdown in `content/`.
- 6 Nov: Surf Pacific sent the handover pack (WP backup, old Next.js zip, EPP code, zone file). 480 original images/PDFs extracted from the backup into `site/public/images/wp/` (PR #2, branch `feat/wp-media`); `_redirects` maps `/wp-content/uploads/*` to `/images/wp/*`. Fixed branch preview builds (`previews: {}` in wrangler.jsonc, NODE_VERSION=22 on the preview env). Full backup + cut-over checklist in Anthony's `KRN Marketing/Surf Pacific migration/` folder.
- Astro site: 127 pages build clean, all return 200 on the preview.
- Docs: README, CLAUDE.md, deploy runbook, Surf Pacific handover checklist + email, decisions log, content model.
- CI on GitHub (build check).
- 21 Oct: impeccable audit 17/20, critique 19/32 (snapshot in `.impeccable/critique/`). Fixed on main: button/dark-mode/footer contrast, static topic strip, tiles without icons, relative links (were pointing at www.katridout.com.au), dark-mode reviews/coral panels, phone menu, one booking label ("Book a free call"), hero reassurance line, "Reviews on Google", consult 75 min, cut "since 2018"/"Medicare provider"/"writes every plan herself"/"new recipes every week"/"most clients outside Brisbane".

## Branches awaiting review
| `feat/audit-2026-11-06` (PR #4) | 6 Nov site audit safe fixes (links, a11y, JSON-LD, images); full report in project doc KRN_Site_Audit_2026-11-06.md | Anthony merges |
| `content/audit-copy-2026-11-06` | Proposed homepage headline/lede and One-Question wording from the 6 Nov audit | Kat approves copy |
 (built overnight 20 Oct, nothing merged)
| Branch | What | Gate |
|---|---|---|
| `content/service-rewrites` (PR #1) | 14 service pages rewritten from old-site copy; removed every "15 years"/"leading"/"cure"/"best" claim; GPCCMP wording | Kat approves health copy, then merge |
| `feat/utility-pages` | `_redirects` (35 rules), /privacy-policy/, /telehealth-terms/ (draft, noindex), /thank-you/, /contact-us/, /about-kat/, /guide/ placeholder, /im-pregnant-now-what/, /refer-your-patients/, Perth and Adelaide pages; footer links; sitemap excludes noindex | Anthony reviews; Kat checks about-kat degree wording ("Applied Science (Honours)" in old copy vs "Health Science" on site) and telehealth terms |
| `content/fees-page` | /fees-and-rebates/ draft: single consult fees with Medicare out-of-pocket, Program on the call; unlinked | Anthony and Kat agree pricing approach |
| `content/hero-headline` | New homepage headline "Eat well for the baby you're hoping for, carrying, or holding." + lede with "mum of three" (replaces "Nourish your body. Empower your pregnancy.") | Kat approves (new public copy) |

## Open, in order
1. Surf Pacific handover: images DONE. Still open: Anthony transfers the domain into his own GoDaddy (EPP code in Lachlan's email), then Claude imports the edited zone into Anthony's Cloudflare and attaches katridout.com.au + www to the Worker (DNS gate). Ask Lachlan: info@ mailbox host (67.231.22.32), switch-off date, GSC/GA4/GTM ownership.
2. Kat: approve One-Question Consult (price, name, scope), list general conditions, download new APD certificate, review the preview on her phone.
3. Merge `content/service-rewrites` after Kat signs off (PR #1).
4. Recipes: only titles came across; rebuild from Kat's originals.
5. Merge `feat/utility-pages` and `content/fees-page` after review; bump `updated` dates on merged service pages.
6. Forms: homepage checklist and enquiry forms show "Sent." but post nowhere (Anthony: leave until wired). Checklist → Brevo (tag `checklist`), enquiry → email, via Make. Then nurture sequence (fertility & IVF, 5 emails) from template 4.
7. Make: WP Publisher → GitHub commit publisher; content agent writes markdown to the repo.
8. GA4/GTM on the new site; Calendly → Make → Brevo stage changes; offline conversions to Google Ads.
9. DNS cut-over after handover; GSC and Bing resubmit.

## Rules that bite
- Five gates: money, new public health copy (Kat), credentials/DNS, policy risk, client contact.
- APD not AHPRA; GPCCMP wording; no testimonials about care; no outcome claims; no unverified claims.
- Never revoke the "KRN Automation" WordPress app password (Make uses it).
- api.katridout.com.au blocks the cloud sandbox and the Mac shell; only a real browser (the desktop browser pane) can read it.
- Gmail connector strips `<img>` tags; test Brevo templates in Brevo, not via Gmail.
- Anthony reads fast: short replies, fix don't explain.

## 6 Nov 2026 13:20 — launch branch
- Anthony approved (6 Nov): price on the homepage One-Question strip, all pending branches merged, fix everything for bookings. Branch `feat/launch-2026-11-06` = audit fixes (PR #4) + mobile hero (PR #3) + utility pages + fees page + new headline/lede/ladder copy + homepage price + privacy links by both forms + forms POST to Make webhook (scenario 8408528 "KRN Website Forms", webhook 4050925) with honest error messages + remaining old-domain links converted + 4 redirects added.
- Calendly "One-Question Consult" event type created 6 Nov (30 min, outbound call, slug one-question-consult, matches the site link). Payment NOT set up in Calendly (is_paid false); the $129 must be collected another way or Stripe/PayPal added in Calendly by Kat. "How did you hear" question not on it (API cannot add custom questions).
- Make scenario 8408528 is built but NOT activated (Anthony toggles it on; Free plan active-scenario cap may bite). Leads go to data store 206342, not Brevo (no Brevo connection in Make yet). No checklist PDF exists: the email tells the visitor Kat will send it and info@ gets a prompt.
- Still Kat-gated: PR #1 service rewrites. The new headline/lede went live on Anthony's call; Kat to review.

## 6 Nov 2026 — One-Question journey built (branch feat/oneq-journey, not merged)
- Make scenarios 8408756 Booking, 8408758 Intake, 8408761 Reminders, 8408775 Nurture, 8408776 Transcript to Job, 8408782 Approval; data stores 247912 (journeys) and 247916 (nurture emails, `approved` flag false until Kat signs off). All INACTIVE. Drive folders KRN OneQ Transcripts / Jobs / Plans. Copy drafts in content/oneq-journey/, intake page site/src/pages/one-question-intake.astro, plan agent prompt agents/krn-oneq-plan-agent.md. Full runbook: project doc KRN_OneQ_Journey_Build_2026-11-06.md.

## 6 Nov 2026 — One-Question journey reworked to the staged brief (branch feat/oneq-journey, PR #6, not merged)
- Records now keyed by appointment: key = md5(Calendly invitee URI); a derived client_id ties reschedules to the same person; per-appointment link signature for intake and approval. Duplicate webhooks are no-ops; cancel, reschedule, unpaid, missing-intake and missing-transcript each have a status field and an alert email.
- Approval is POST-only from site/src/pages/oneq-approve.astro (noindex, no-store via site/public/_headers, loads nothing on open) and checks link signature + document version hash + pending; GET does nothing; stale version gets 409. Plan agent (agents/krn-oneq-plan-agent.md) writes plan_version and marks drafts UNAPPROVED DRAFT.
- Deadline = 2 business days Brisbane using data store 247920 "KRN QLD Public Holidays" (2026-2027, qld.gov.au). Reminders scenario is now a 6-hourly sweep with 24h approval reminder and 36h escalation (drafted delay note for Kat, never auto-sent).
- Intake page asks transcription consent; "manual notes" sets consent_transcript=false and emails Kat. Kat's pre-brief is a Drive link. Nurture record 0 behavioural-claim line removed. Zanda: no API, Zapier or Make app yet; restricted Drive folder is the interim clinical record and Kat files the approved PDF manually.
- Blueprints are generated by automation/oneq/build_blueprints.py; test plan automation/oneq/TEST_PLAN.md (nothing could run: all scenarios inactive by design). Still all INACTIVE; nothing sent to anyone.

## 6 Nov 2026 15:20 — hero rotator (PR #13 feat/hero-rotator, not merged)
- Homepage hero rotates 7 headline + sub-line pairs (all stages, trying, IVF, pregnant, after birth, PMOS & hormones, everyday) every 5.5 s with tappable chips; chip click stops rotation and fires `hero_segment` dataLayer event. Slide text in `site/src/pages/index.astro` (#heroSlides); CSS under "Hero rotator" in global.css.
- H1 in HTML unchanged for SEO. No testimonials (DA rule). Kat to approve slide copy. PMOS vs PCOS on the public headline is Kat's call.

## 6 Nov 2026 17:30 — AI / LLM visibility
- Live: `/llms.txt`, `/llms-full.txt`, IndexNow key file, robots.txt naming AI crawlers, sitewide Organization + Person + WebSite schema, Article/Breadcrumb/FAQPage schema.
- City telehealth pages: Sydney, Melbourne, Perth, Adelaide, Gold Coast, Canberra (`StatePage.astro`), linked from the footer. Kat to glance at the four new ones.
- `.github/workflows/indexnow.yml` submits every sitemap URL to Bing after each push to main and daily 05:30 Brisbane.
- Latitude agent writes one answer article a day to `content/blog/` (queue `content/_latitude-queue.md`). Make 8409336 still syncs any WordPress posts hourly until WP is switched off.
- Latitude tracked prompts now cover Brisbane ×5, telehealth Australia, Sydney, Melbourne, Perth, Adelaide. Next visibility refresh ~25 Nov.
- Kat's Reddit Replies page refilled to 12 pending (artifact Q1euco6QVhEqhg4P57TKcZ).
- Human-only listings (Bing Webmaster sitemap, Bing Places, Apple Business Connect, healthdirect, weightloss.com.au address): see project doc `KRN_AI_and_SEO_Visibility_2026-11-06.md`.


## 6 Nov 2026 evening: prices off, consultations page
- Decision (Kat via Anthony): no consult or program prices on the website. $129 shows only on /one-question-consult/. Only dollar figure elsewhere is the $63.40 Medicare rebate.
- Homepage: compare block and One-Question strip carry no prices (c65493f).
- /fees-and-rebates/ replaced by /consultations/ (301): price-free comparison matrix (free call, One-Question, initial, review, The Program) + seven pathway timelines (fertility, IVF, pregnancy as The Journey, GDM, postpartum, PCOS (PMOS), endometriosis) condensed from the Sep 2026 Program Redesign. Data: site/src/data/pathways.ts (public health copy, Kat gate for changes). HowTo + FAQPage schema. GA4 event pathway_tab; CTA UTMs utm_campaign=<pathway>. PR #18 merged by Anthony 20:37; Kat to review live.
- Gotchas: `.cmp` is a global homepage class (use another name on inner pages); inside `.prose`, `.btn-coral` text inherits link colour, scope `color:#fff`; never hardcode #fff, use var(--bg) for dark mode.
- Next: "Email me the roadmap" form (Make 8408528 route, needs Kat's options-sheet PDFs); Kat's calls on PCOS vs PMOS and which pathways to show.

- 20:58: SEO hygiene commit 5f66943 (titles/metas fitted in Base.astro, card alt fallback, service→pathway links with ?pathway= preselect, redirect chain removed, legacy blog hrefs fixed) + article hero preload. GA4 property 557201098 key events created: invitee_meeting_scheduled (Calendly bookings, already flowing) and form_submit_success (site forms; NOTE no GA4 event tag in GTM forwards this yet, Anthony to add a GA4 Event tag firing on the form_submit_success custom-event trigger with G-5WS44G5LEL, or it will never count). Whole-site review: project doc KRN_Whole_Site_Review_2026-11-06_2050.md (8.6/10). Open: /one-question-consult/ noindex (Kat gate), roadmap-by-email form (only one options PDF in Drive), Clarity masking, real-phone pass, paid OneQ test.

- 6 Nov 2026 21:45: Recipes fixed (7156447). All 9 had no image in frontmatter; original WP featured photos (thumbnail ids from the .wpress DB) optimised to site/public/images/recipes/<slug>.jpg + .webp. New recipe page: photo hero, stat tiles, Print + Keep screen on, tickable ingredients (sticky on desktop), tap-to-complete steps (saved in localStorage), Recipe schema with times/category. Index: meal filter chips (?meal=), RecipeCard component. New frontmatter: meal, prepTime, serves. Beware global homepage classes .rgrid/.rcard/.chip; recipe pages use .rxgrid/.rxcard/.rxchip.

## 13 Nov 2026: women over 60 service page (LIVE)
- /our-services/nutrition-for-women-over-60/ live 17:08 (PR #53 merged; Kat approved content, relayed by Anthony). Own .astro page like menopause; content/services stub for listings and llms.txt. Links from /our-services/dietitian/ and the menopause page.
- Booking UTM utm_campaign=svc-06. The Base.astro booking-link script only passes allowlisted campaign codes; svc-05 and svc-06 were missing and became "external" (fixed in PR #54). Paid visits keep utm_source=google, utm_medium=cpc, utm_content=ads-click; their campaign shows "external" unless the ad campaign name is added to the allowlist.
- Calendly free-call description mentions over 60s. Dropdown option "Nutrition for women over 60" still to add in the Calendly UI (API cannot edit questions).
- Google Search pilot (A$200 over 40 days) not built: forecast, overlap and geography go to Anthony after the 25 Nov review.

## 22 Dec 2026 — Nutrition tools (branch feat/nutrition-tools, not merged, Kat gate)
- /nutrition-tools/ hub and five calculators: pregnancy nutrient needs, caffeine, fish and mercury, daily food serves, protein. Data in `site/src/data/tools.ts`, layout `site/src/layouts/Tool.astro`, styles `site/src/styles/tools.css`.
- Linked from the header ("Free tools"), footer, homepage and every article (ToolsStrip), and llms.txt.
- Bookings: on-page calendar with `utm_campaign=tools` (added to the CAMPAIGNS allow-list in Base.astro), `utm_medium=<tool slug>`. dataLayer events `krn_tool_result` and `krn_tool_cta` carry the tool name only. GTM still needs GA4 event tags for these two.
- Kat signs off every figure and line in `docs/nutrition-tools-kat-review.md` before merge. After sign-off set `REVIEWED` in `site/src/data/tools.ts` to the review date.
- Reviewed by a four-judge council (conversion, clinical, search, phone usability) over four rounds on 22 Dec; all four passed at 9 or above. PR #112.
- The meal plan form inside each result posts `form: 'mealplan', source: 'tools'` to the Website Forms Make scenario (same route as /pregnancy-meal-plan/).
- Next five (one a fortnight after launch): iron check, calcium check, fibre, hydration, due date and trimester guide.

### 22 Dec 2026, later: tool photos and council round 5

- Photos now match each tool (coffee, grilled salmon, eggs, food trays, nutrient bowl). All from `public/images/wp/`; crops in `public/images/tools/` with 480px versions for hub tiles.
- Council round 5 on the visuals, before fixes: design 7, conversion 8, phone UX 8, compliance 8. No blockers. Fixes applied in commits `00aea2b` and the one after; not re-judged.
- Still open from the judges: caffeine and hub photos are upscaled crops (fresh stock photos would lift them); the coral button sits low in the nutrient and serves results on phones (the phone booking bar now goes to the on-page calendar instead); "See result" pill can cover a row label; "best avoided" in the fish FAQ is Kat's to reword.
- Site-wide fix included: phone booking bar now readable in dark mode (`global.css`).
- Marketing plan: project doc `claude/KRN_Nutrition_Tools_Marketing_Plan_2026-12-22.md`. Nothing promoted until Kat signs off and PR 112 merges.

### 22 Dec 2026, midday: council rounds 6 to 8 on the tools visuals

- Fresh Pexels photos for caffeine (894696), food serves (8759163), fish (676560) and the hub (5202219), noted in the Kat review doc.
- Scores by round (design, conversion, phone UX, compliance): R6 8.6, 8.8, 9.3, 9.3. R7 8.6, 8.7, 9.3, 9.3. R8 8.6, 8.8, 8.8 (compliance not re-run). No blockers in any round. Round 8 fixes are applied but not re-judged.
- Phone flow now shows one bottom element at a time: "See result" bar, then nothing while the result is on screen, then the booking bar. Header call button on tool pages goes to the on-page calendar and is tracked.
- Protein tool: running total sticks under the header while foods are tapped.
- Open: protein photo (eggs) keeps being marked as plain; fish result has no visual; "best avoided" in the fish FAQ is Kat's to reword.

### 22 Dec 2026, 12:50pm: council round 9, ready to merge once Kat signs off

- Round 9 scores: design 8.9, conversion 9.1 (pass), phone UX 8.7, compliance 9.3 (pass). The one blocker (protein running total hiding the focused control on keyboard) is fixed and retested: 0 hidden controls at 320 and 390.
- New this round: protein photo (grilled chicken, Pexels 6107770), fish result tally dots, protein end-of-result call button.
- To go live: Kat signs off `docs/nutrition-tools-kat-review.md`, then Anthony merges PR 112. Cloudflare deploys main automatically.
