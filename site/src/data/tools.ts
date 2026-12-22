/* Nutrition tools: registry, reference figures and sources.
   Every figure here is from an Australian public source (named in SOURCES) and is listed for
   Kat's sign-off in docs/nutrition-tools-kat-review.md. Change a figure here and in that file together. */

export interface ToolMeta { slug: string; title: string; short: string; blurb: string; forWho: string; image: string; imageAlt: string; imagePos?: string }

export const TOOLS: ToolMeta[] = [
  { slug: 'pregnancy-nutrient-calculator', title: 'Pregnancy nutrient needs calculator', short: 'Nutrient needs by stage', blurb: 'See how your daily targets for folate, iodine, iron, choline and more change from planning a pregnancy through to breastfeeding.', forWho: 'Planning, pregnant, breastfeeding', image: '/images/tools/nutrients.webp', imageAlt: 'A bowl of greens, boiled egg, tofu, corn and tomato' },
  { slug: 'pregnancy-caffeine-calculator', title: 'Pregnancy caffeine calculator', short: 'Caffeine tally', blurb: 'Add up your coffee, tea, cola and chocolate and compare the total with the Australian limit for pregnancy and breastfeeding.', forWho: 'Pregnant, breastfeeding', image: '/images/tools/caffeine.webp', imageAlt: 'A cup of coffee with latte art on a timber table' },
  { slug: 'pregnancy-fish-mercury-checker', title: 'Fish and mercury checker', short: 'Fish and mercury', blurb: 'Check your week of fish against the Australian mercury advice for pregnancy, breastfeeding and young children.', forWho: 'Planning, pregnant, breastfeeding, children', image: '/images/tools/fish.webp', imageAlt: 'A cooked salmon fillet with snow peas on a white plate' },
  { slug: 'daily-food-serves-calculator', title: 'Daily food serves calculator', short: 'Daily food serves', blurb: 'Tally today against the Australian Dietary Guidelines for your life stage and see which food groups have room to add.', forWho: 'All adults', image: '/images/tools/serves.webp', imageAlt: 'Bread, strawberries, almonds and a salad bowl with egg on a white table' },
  { slug: 'pregnancy-protein-calculator', title: 'Pregnancy protein calculator', short: 'Protein by stage', blurb: 'Find your daily protein target for your stage, then build a day of food that gets you there.', forWho: 'Planning, pregnant, breastfeeding', image: '/images/tools/protein.webp', imageAlt: 'Grilled chicken breast, sliced, on a white board' },
];

/* ISO date of Kat's last clinical review, e.g. '2026-12-23'. Leave empty until she has signed off
   docs/nutrition-tools-kat-review.md: the reviewed line and schema only appear once this is set. */
export const REVIEWED = '2026-12-22';

export const toolUrl = (slug: string) => `/nutrition-tools/${slug}/`;

export const SOURCES = {
  nrv: { label: 'Nutrient Reference Values for Australia and New Zealand (NHMRC)', href: 'https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients' },
  adgServes: { label: 'Australian Dietary Guidelines: recommended number of serves for adults', href: 'https://www.eatforhealth.gov.au/food-essentials/how-much-do-we-need-each-day/recommended-number-serves-adults' },
  adgPregnancy: { label: 'Australian Dietary Guidelines: healthy eating during your pregnancy', href: 'https://www.eatforhealth.gov.au/sites/default/files/files/the_guidelines/n55h_healthy_eating_during_pregnancy.pdf' },
  fsanzMercury: { label: 'Food Standards Australia New Zealand: mercury in fish', href: 'https://www.foodstandards.gov.au/consumer/chemicals/mercury' },
  fsanzPregnancy: { label: 'Food Standards Australia New Zealand: pregnancy and healthy eating', href: 'https://www.foodstandards.gov.au/consumer/nutrition/pregnancy/pregnancy-and-healthy-eating' },
  fsanzCaffeine: { label: 'Food Standards Australia New Zealand: caffeine powders and high caffeine content foods (recommended maximum levels)', href: 'https://www.foodstandards.gov.au/consumer/prevention-of-foodborne-illness/caffeine-powders-and-high-caffeine-content-foods' },
  pbbCaffeine: { label: 'Pregnancy, Birth and Baby (healthdirect): caffeine during pregnancy', href: 'https://www.pregnancybirthbaby.org.au/caffeine-during-pregnancy' },
  afcd: { label: 'Australian Food Composition Database (FSANZ)', href: 'https://www.foodstandards.gov.au/science-data/food-nutrient-databases/afcd' },
};

/* Life stages used by the nutrient and protein tools (women 19 to 50 years). */
export const STAGES = [
  { id: 'planning', label: 'Planning a pregnancy' },
  { id: 't1', label: 'Pregnant, first trimester' },
  { id: 't2', label: 'Pregnant, second trimester' },
  { id: 't3', label: 'Pregnant, third trimester' },
  { id: 'bf', label: 'Breastfeeding' },
] as const;

/* Age groups used by the nutrient tool. */
export const AGES = [
  { id: 'adult', label: '19 to 50' },
  { id: 'teen', label: '14 to 18' },
] as const;

/* NRV daily targets, women 19 to 50. base = not pregnant, preg = pregnancy, bf = lactation.
   teen = the same three figures for ages 14 to 18. perKg = protein RDI in grams per kg of body weight.
   kind: RDI (Recommended Dietary Intake) or AI (Adequate Intake). */
export const NUTRIENTS = [
  { id: 'folate', name: 'Folate', unit: 'µg DFE', kind: 'RDI', base: 400, preg: 600, bf: 500, teen: { base: 400, preg: 600, bf: 500 },
    why: 'Supports your baby\u2019s early brain and spinal cord development and making new cells.',
    foods: 'Leafy greens, broccoli, legumes, avocado, oranges, and bread and breakfast cereals fortified with folic acid.' },
  { id: 'iodine', name: 'Iodine', unit: 'µg', kind: 'RDI', base: 150, preg: 220, bf: 270, teen: { base: 150, preg: 220, bf: 270 },
    why: 'Needed for thyroid hormones, which guide your baby\u2019s brain and nervous system development.',
    foods: 'Bread made with iodised salt, dairy foods, eggs, and cooked seafood.' },
  { id: 'iron', name: 'Iron', unit: 'mg', kind: 'RDI', base: 18, preg: 27, bf: 9, teen: { base: 15, preg: 27, bf: 10 },
    why: 'Carries oxygen in your blood. Blood volume rises in pregnancy, so the target rises too.',
    foods: 'Lean red meat, chicken, fish, legumes, tofu, iron-fortified cereals and leafy greens. Add a vitamin C food such as capsicum or citrus to help absorb iron from plant foods.' },
  { id: 'choline', name: 'Choline', unit: 'mg', kind: 'AI', base: 425, preg: 440, bf: 550, teen: { base: 400, preg: 415, bf: 525 },
    why: 'Works alongside folate in your baby\u2019s brain development.',
    foods: 'Eggs, lean meat, chicken, fish, milk, legumes and wholegrains.' },
  { id: 'calcium', name: 'Calcium', unit: 'mg', kind: 'RDI', base: 1000, preg: 1000, bf: 1000, teen: { base: 1300, preg: 1300, bf: 1300 },
    why: 'Builds your baby\u2019s bones and teeth and looks after your own.',
    foods: 'Milk, yoghurt, cheese, calcium-fortified soy drinks, firm tofu set with calcium, tinned fish with bones, almonds.' },
  { id: 'protein', name: 'Protein', unit: 'g', kind: 'RDI', base: 46, preg: 60, bf: 67, teen: { base: 45, preg: 58, bf: 63 }, perKg: { base: 0.75, preg: 1.0, bf: 1.1 }, perKgTeen: { base: 0.77, preg: 1.02, bf: 1.1 }, pregFrom: 't2',
    why: 'Builds new tissue for you and your baby. The higher target applies from the second trimester.',
    foods: 'Lean meat, chicken, fish, eggs, dairy foods, tofu, legumes, nuts and seeds.' },
  { id: 'fibre', name: 'Fibre', unit: 'g', kind: 'AI', base: 25, preg: 28, bf: 30, teen: { base: 22, preg: 25, bf: 27 },
    why: 'Keeps your bowels regular, which matters more as pregnancy slows digestion.',
    foods: 'Wholegrain bread and cereals, oats, legumes, vegetables, fruit, nuts and seeds.' },
  { id: 'fluids', name: 'Fluids', unit: 'L', kind: 'AI', base: 2.1, preg: 2.3, bf: 2.6, teen: { base: 1.6, preg: 1.8, bf: 2.3 },
    why: 'Supports your higher blood volume in pregnancy and milk supply when breastfeeding.',
    foods: 'Mostly water. Milk and other drinks count too. That is about 8 cups a day before pregnancy, and a little more when pregnant or breastfeeding.',
    foodsTeen: 'Mostly water. Milk and other drinks count too. That is about 6 cups a day before pregnancy, and a little more when pregnant or breastfeeding.' },
] as const;

/* Caffeine per serve, from the Pregnancy, Birth and Baby chart (healthdirect, reviewed July 2024).
   lo and hi are the same unless the source gives a range. */
export const CAFFEINE = {
  limitPregBf: 200,
  limitAdult: 400,
  items: [
    { id: 'espresso', label: 'Espresso-style coffee', serve: '50 mL of espresso, the base of most cafe coffees', lo: 145, hi: 145 },
    { id: 'instant', label: 'Instant coffee', serve: '250 mL cup', lo: 80, hi: 80 },
    { id: 'decaf', label: 'Decaffeinated coffee', serve: '1 cup', lo: 2, hi: 4 },
    { id: 'tea', label: 'Tea', serve: '1 cup, weak to strong', lo: 10, hi: 50 },
    { id: 'cola', label: 'Cola', serve: '375 mL can', lo: 35, hi: 35 },
    { id: 'energy', label: 'Energy drink', serve: '250 mL can', lo: 80, hi: 80 },
    { id: 'choc', label: 'Chocolate', serve: '100 g bar', lo: 20, hi: 20 },
  ],
};

/* Australian Dietary Guidelines: average daily serves. Order: veg, fruit, grains, protein foods, dairy. */
export const SERVE_GROUPS = [
  { id: 'veg', short: 'vegetables', name: 'Vegetables and legumes', serve: '75 g: ½ cup cooked vegetables or legumes, or 1 cup of salad' },
  { id: 'fruit', short: 'fruit', name: 'Fruit', serve: '150 g: 1 medium apple, banana or orange, or 2 small fruits such as apricots' },
  { id: 'grain', short: 'grain foods', name: 'Grain foods, mostly wholegrain', serve: '1 slice of bread, ½ cup cooked rice, pasta or porridge, or ⅔ cup cereal flakes' },
  { id: 'protein', short: 'protein foods', name: 'Lean meat, fish, eggs, tofu, nuts and legumes', serve: '65 g cooked lean red meat, 80 g cooked chicken, 100 g cooked fish, 2 large eggs, 170 g tofu, 1 cup cooked legumes or 30 g nuts' },
  { id: 'dairy', short: 'dairy foods', name: 'Milk, yoghurt, cheese and alternatives', serve: '1 cup of milk, ¾ cup (200 g) yoghurt or 2 slices (40 g) of cheese' },
];
export const SERVE_TARGETS = [
  { id: 'w19', label: 'Woman, 19 to 50', serves: [5, 2, 6, 2.5, 2.5] },
  { id: 'preg', label: 'Pregnant', serves: [5, 2, 8.5, 3.5, 2.5] },
  { id: 'bf', label: 'Breastfeeding', serves: [7.5, 2, 9, 2.5, 2.5] },
  { id: 'w51', label: 'Woman, 51 to 70', serves: [5, 2, 4, 2, 4] },
  { id: 'w70', label: 'Woman, over 70', serves: [5, 2, 3, 2, 4] },
  { id: 'm19', label: 'Man, 19 to 50', serves: [6, 2, 6, 3, 2.5] },
  { id: 'm51', label: 'Man, 51 to 70', serves: [5.5, 2, 6, 2.5, 2.5] },
  { id: 'm70', label: 'Man, over 70', serves: [5, 2, 4.5, 2.5, 3.5] },
];

/* Protein RDI by stage (women), grams a day for the reference woman and grams per kg of body weight. */
export const PROTEIN_STAGES = [
  { id: 'planning', label: 'Planning a pregnancy, or not pregnant (19 to 70)', g: 46, perKg: 0.75 },
  { id: 't1', label: 'Pregnant, first trimester', g: 46, perKg: 0.75 },
  { id: 't23', label: 'Pregnant, second or third trimester', g: 60, perKg: 1.0 },
  { id: 'bf', label: 'Breastfeeding', g: 67, perKg: 1.1 },
  { id: 'w70', label: 'Woman over 70', g: 57, perKg: 0.94 },
];
/* Approximate protein per everyday serve, rounded, from the Australian Food Composition Database. */
export const PROTEIN_FOODS = [
  { id: 'eggs', label: '2 eggs', g: 13 },
  { id: 'yog', label: 'Greek yoghurt, 200 g tub', g: 12 },
  { id: 'milk', label: 'Milk, 1 cup (250 mL)', g: 9 },
  { id: 'cheese', label: 'Cheese, 2 slices (40 g)', g: 10 },
  { id: 'chicken', label: 'Cooked chicken, 100 g', g: 28 },
  { id: 'beef', label: 'Cooked lean beef, 100 g', g: 30 },
  { id: 'fish', label: 'Cooked salmon or white fish, 100 g', g: 24 },
  { id: 'tuna', label: 'Tinned tuna, small tin (95 g)', g: 20 },
  { id: 'tofu', label: 'Firm tofu, 150 g', g: 18 },
  { id: 'legumes', label: 'Lentils or chickpeas, 1 cup cooked', g: 14 },
  { id: 'nuts', label: 'Nuts, small handful (30 g)', g: 6 },
  { id: 'pb', label: 'Peanut butter, 1 tablespoon', g: 5 },
  { id: 'bread', label: 'Wholegrain bread, 2 slices', g: 8 },
  { id: 'oats', label: 'Rolled oats, ½ cup dry', g: 5 },
];
