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

## From the NRVs but the page could not be opened on 22 Dec: Kat to confirm
- Iron RDI women 19 to 50: 18 mg
- Folate RDI 400 / 600 / 500 µg DFE
- Fluids AI pregnancy 2.3 L (9 cups), breastfeeding 2.6 L (10 cups)
- Protein RDI breastfeeding 67 g (1.1 g/kg)

## Wording that is Kat's clinical call
- Iodine supplement 150 µg a day when planning, pregnant or breastfeeding (NHMRC statement), with "check with your GP first if you have a thyroid condition".
- Folic acid "from at least one month before pregnancy".
- Caffeine FAQ on trying to conceive ("some women choose to follow the pregnancy limit").
- Fish checker naming salmon, barramundi and tinned tuna as lower mercury choices.
- Protein per food (approximate, rounded; Australian Food Composition Database): 2 eggs 13 g, Greek yoghurt 200 g 12 g, milk 250 mL 9 g, cheese 40 g 10 g, chicken 100 g 28 g, lean beef 100 g 30 g, fish 100 g 24 g, tuna 95 g tin 20 g, firm tofu 150 g 18 g, legumes 1 cup 14 g, nuts 30 g 6 g, peanut butter 1 tbsp 5 g, bread 2 slices 8 g, oats ½ cup 5 g.
- Protein powder FAQ.
- The "why" and "foods" line for each nutrient.
- Byline: "Free tool from Katrina Ridout, Accredited Practising Dietitian. Built on Australian guidelines."

## Deliberate choices
- No BMI, kilojoule, weight gain or weight loss tools. The serves tool only ever shows room to add.
- Weight is optional in the protein tool.
- Nothing a visitor enters is saved or sent. Tracking sends the tool name only (`krn_tool_result`, `krn_tool_cta`). The tool area is masked from Clarity.
- Every result ends with one step: the free call calendar on the same page (`utm_campaign=tools`, `utm_medium=<tool>`).
