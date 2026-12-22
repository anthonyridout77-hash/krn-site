# Nutrition tools: figures and wording for Kat's sign-off

Branch `feat/nutrition-tools`. Nothing goes live until Kat ticks this list (gate 2: new public health copy).
Figures live in `site/src/data/tools.ts`. Change a figure there and here together.

## Checked against the source on 22 Dec 2026
| Figure | Value | Source |
|---|---|---|
| Caffeine limit, pregnant and breastfeeding | 200 mg a day | FSANZ, recommended maximum caffeine levels |
| Caffeine limit, other adults | 400 mg a day | FSANZ, same page |
| Caffeine per serve: instant 80 mg/250 mL, espresso 145 mg/50 mL, decaf 2 to 4 mg, tea 10 to 50 mg, cola 35 mg/375 mL, energy drink 80 mg/250 mL, chocolate 20 mg/100 g | as listed | Pregnancy, Birth and Baby (healthdirect), reviewed July 2024 |
| Fish: pregnant, planning, breastfeeding. 150 g serve. 1 a week orange roughy or catfish and no other fish, or 1 a fortnight shark (flake) or billfish and no other fish | as listed | FSANZ, mercury in fish |
| Fish: children to 6 years, 75 g serve, same pattern | as listed | FSANZ, mercury in fish |
| Fish: everyone else, 1 a week shark or billfish and no other fish | as listed | FSANZ, mercury in fish |
| Other fish in pregnancy: 2 to 3 serves a week is safe | as listed | FSANZ, pregnancy and healthy eating |
| Daily serves, all eight adult groups | table on the serves page | Australian Dietary Guidelines, recommended serves for adults |
| Iodine RDI 150 / 220 / 270 µg | before / pregnant / breastfeeding | NRV |
| Choline AI 425 / 440 / 550 mg | | NRV |
| Calcium RDI 1000 mg at all three stages (19 to 50) | | NRV |
| Fibre AI 25 / 28 / 30 g | | NRV |
| Iron RDI pregnancy 27 mg, breastfeeding 9 mg | | NRV (iron PDF) |
| Protein RDI 46 g (0.75 g/kg) women 19 to 70; 57 g (0.94 g/kg) over 70; pregnancy 60 g (1.0 g/kg) in second and third trimesters | | NRV (protein) |
| Fluids AI women 2.1 L (about 8 cups) | | NRV (water) |
| Folic acid supplement, at least 400 µg, planning and first 3 months | | Australian Dietary Guidelines |

## Confirmed by the council's clinical judge on 22 Dec 2026 (NHMRC NRV summary and PDFs)
- Iron RDI women 19 to 50: 18 mg
- Folate RDI 400 / 600 / 500 µg DFE
- Fluids AI 2.1 / 2.3 / 2.6 L
- Protein RDI breastfeeding 67 g (1.1 g/kg)
- NHMRC iodine statement: 150 µg daily when pregnant, breastfeeding or considering pregnancy, with the thyroid caveat
- Folic acid at least 400 µg from one month before to the end of the first trimester (Pregnancy, Birth and Baby)
- Energy drinks must carry a statement that they are not recommended for children, pregnant or lactating women (FSANZ, warning and advisory statements)

## Not confirmed: Kat to check
- Protein per food (list below)
- Higher-dose folic acid caveat wording
- Salmon and tinned tuna named as "other fish" choices

## Wording that is Kat's clinical call
- Iodine supplement 150 µg a day when planning, pregnant or breastfeeding (NHMRC statement), with "check with your GP first if you have a thyroid condition".
- Folic acid "from at least one month before pregnancy".
- Caffeine FAQ on trying to conceive ("some women choose to follow the pregnancy limit").
- Protein per food (approximate, rounded; Australian Food Composition Database): 2 eggs 13 g, Greek yoghurt 200 g 12 g, milk 250 mL 9 g, cheese 40 g 10 g, chicken 100 g 28 g, lean beef 100 g 30 g, fish 100 g 24 g, tuna 95 g tin 20 g, firm tofu 150 g 18 g, legumes 1 cup 14 g, nuts 30 g 6 g, peanut butter 1 tbsp 5 g, bread 2 slices 8 g, oats ½ cup 5 g.
- Protein powder FAQ.
- The "why" and "foods" line for each nutrient.
- Byline: "Free tool from Katrina Ridout, Accredited Practising Dietitian (APD) and Accredited Nutritionist (AN). Built on Australian guidelines."
- Every call prompt heading that changes with the result (set by `K.next(...)` in each tool page), e.g. "Want help with energy without the extra coffee?", "Food rules in pregnancy can feel like a lot", "Want help adding more [food group]?", and the five stage prompts in the nutrient tool ("Getting ready to conceive?", "First trimester and food feels hard?", "Knowing the targets is the easy part", "Third trimester and running out of room?", "Feeding a baby and forgetting to feed yourself?").
- Listeria line on pregnancy fish results; "see your GP or midwife if you cannot keep food or fluids down" (first trimester); "mention ongoing tiredness to your GP or midwife" (caffeine); under-19 lines; "Iron needs are at their highest now" (third trimester).
- Once signed off, set `REVIEWED` in `site/src/data/tools.ts` to the review date. That switches on the "Reviewed" line and review schema.

## Deliberate choices
- No BMI, kilojoule, weight gain or weight loss tools. The serves tool only ever shows room to add.
- The nutrient calculator has an optional weight box (added 22 Dec, see the section below). No other tool asks for weight.
- Tool answers are worked out on the page. They are sent only if the visitor chooses "Email me this result": then the answers (stage, age group, weight if entered, amounts tapped in) go to Make with their first name and email so the emailed link can reopen them. The email option is hidden when the 14 to 18 age group is chosen. The meal plan form sends a first name and email only.
- Every result ends with one step: the free call calendar on the same page (`utm_campaign=tools`, `utm_medium=<tool>`).

## Photos (added 22 Dec)

Five stock photos from Pexels (free licence, no attribution needed): caffeine 894696, food serves 8759163, fish 676560, protein 6107770, tools hub 5202219. The nutrient calculator photo is from the site's own library; it shows a bowl in a paper takeaway dish, so Kat may prefer a home-plated photo there.

## One wording item for Kat

The fish checker FAQ uses "best avoided". House rules ban "best". Kat to reword that sentence.

Fish checker photo is also Pexels stock (676560), swapped in on council advice for a brighter, cooked fillet.
Protein calculator photo is Pexels stock (6107770): grilled chicken breast.

Fish checker result now shows a tally of the serves entered (dots). It restates the inputs only and sets no target.

## Email me this result (22 Dec 2026, waiting on Kat)

New opt-in box inside each tool result. Nothing is live until this PR is merged and the Make scenario "KRN Tool Result Email" (9342487) is switched on.

Wording for Kat to approve:

- Privacy line under each tool, changed to: "Your answers are worked out on this page. Nothing is saved or sent to us unless you ask us to email your result."
- Tick box, unticked by default: "Also send me Kat's short email series. Unsubscribe any time."
- Note under the button: "We email you a link that opens this tool with your answers filled in. We keep your name, your email and which tool you used."
- Email subject: "Your result from the [tool name]"
- Email body: "Hi [first name], You asked me to email your result from the [tool name]. This link opens the tool with your answers filled in, so you can come back to it any time. [Open my result] The tool gives general information. It is a guide, not personal advice, and everybody's needs are different. If you would like to talk yours through, book a free 15-minute call with me. I will listen to where you are at and suggest a next step. Telehealth Australia-wide or in person at Milton. Kat Ridout, Accredited Practising Dietitian, Katrina Ridout Nutrition"

How it works: the email holds no health statement and no result text, only a link back to the tool. People who tick the box join the existing Nourished email series (lead store 206342, source website-tool-[tool]). Order to go live: Kat approves, switch the scenario on, send one test, then merge.

## Nutrient calculator: age and weight inputs, and named email option (22 Dec 2026, waiting on Kat)

Why: the nutrient tool only asked for a stage, so it was a look-up table and not a calculator. It now also asks age group and, optionally, weight.

For Kat to approve or change:

1. Age group. New choice "19 to 50" (default) or "14 to 18". Figures for 14 to 18, before pregnancy / pregnant / breastfeeding, from the NHMRC Nutrient Reference Values:
   - Folate 400 / 600 / 500 µg DFE (600 and 500 re-read 22 Dec; the 400 figure for girls 14 to 18 not pregnant still to be checked by Kat)
   - Iodine 150 / 220 / 270 µg
   - Iron 15 / 27 / 10 mg
   - Choline 400 / 415 / 525 mg
   - Calcium 1,300 / 1,300 / 1,300 mg
   - Protein 45 / 58 / 63 g (all three re-read 22 Dec)
   - Fibre 22 / 25 / 27 g
   - Fluids 1.6 / 1.8 / 2.3 L. Fluids note for this age reads "about 6 cups a day before pregnancy".
2. Weight, optional. Label: "Your weight in kilograms (optional)". Hint: "Only used for your protein target. If you are pregnant, use your weight before pregnancy. Leave it blank for the standard figure." With a weight entered, protein is weight times the NRV rate: 19 to 50, 0.75 / 1.0 / 1.1 g per kg; 14 to 18, 0.77 / 1.02 / 1.1 g per kg. The higher pregnancy rate still starts in the second trimester. Accepts 35 to 250 kg.
   - Decision for Kat: keep the weight box or take it out. "Weight before pregnancy" is our wording, not the NRV's. If Kat would rather not ask for weight on this page, it comes out in one edit and the tool keeps the age choice.
3. New FAQ: "Why does the calculator ask for my weight? It is optional. The Australian protein target is set in grams for each kilogram of body weight, so adding your weight gives a protein figure for you. Leave it blank and you get the standard figure. Nothing else in the result uses it."
4. Result line for 14 to 18: "These are the targets for ages 14 to 18."
5. Guide line changed to: "This table is for women aged 19 to 50. Several targets differ for ages 14 to 18, so choose that age in the calculator above to see them."

Email option, all five tools: it now sits open, above the meal plan option, and is named for the result. Labels: "Email me my targets", "Email me my caffeine tally" (or "Email me my tally and these swaps" when the day is over or near the limit), "Email me my fish check", "Email me my day of serves", "Email me my protein target and day". The email itself is unchanged: a link back to the tool, no health wording.

## Tick box wording (22 Dec 2026)

The tick box on "Email me this result" stays unticked by default. Wording changed from "Also send me Kat's short email series. Unsubscribe any time." to "Yes, also send me Kat's free guide and her short emails with practical food ideas. Unsubscribe any time." The free guide is Nourished: 7 Nutrition Foundations, which email 1 of the series links to.

Series emails, same day: email 1 and the footer no longer say the person asked for the Preconception Checklist, because tool and meal plan leads never did. Email 1 now opens "Thanks for signing up. Here is the guide I like to start people with:" with the subject and heading "A guide to start with". Email 6 says "from these emails". The footer says "You are receiving this because you asked for Kat's emails at katridout.com.au."

## Kat sign-off, 22 Dec 2026 (relayed by Anthony, 5:06pm)

Confirmed: the optional weight box stays; folate 400 µg DFE for girls 14 to 18 not pregnant; the new lines in series email 1, email 6 and the footer.

## Sign-off

22 Dec 2026: Kat confirmed the tool content and the open points above, relayed by Anthony in chat at 5:24pm. Kept as they are on her confirmation: the "best avoided" wording in the fish FAQ, the optional weight box (35 to 250 kg), the 14 to 18 option, the chocolate caffeine figure and the higher-dose folic acid line. The pages now show "Reviewed December 2026".
