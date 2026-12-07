// RENDANG DAGING — one perfect Indonesian dish, written out by this program.
// Deterministic: the same recipe text is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `RENDANG DAGING — West Sumatran Beef Rendang, Serves 4

Ingredients: 800g beef chuck, 5cm cubes; 400ml coconut milk; 2 lemongrass stalks; 3 kaffir lime leaves; 1 turmeric leaf; 2 tbsp tamarind water; 1 tbsp palm sugar; salt.
Spice paste, blended smooth: 8 shallots, 5 garlic cloves, 4 dried chillies (soaked), 3cm galangal, 3cm ginger, 1 tsp coriander, 1/2 tsp cumin.

Fry the paste in 2 tbsp oil on medium heat 5 minutes until dark and fragrant. Add the beef, coat well, then the coconut milk, lemongrass, lime and turmeric leaves and tamarind. Simmer uncovered on low heat 2.5-3 hours, stirring every 15 minutes so it never catches. The sauce thickens, the oil splits, the beef turns dark brown — that is rendang, not a curry. When the meat shreds with a fork and the paste clings dry and glossy, season with palm sugar and salt, rest 10 minutes, serve with steamed rice.

It smells of toasted coconut and lemongrass; each bite is tender, caramelised beef in a spice crust — warm and fiery.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
