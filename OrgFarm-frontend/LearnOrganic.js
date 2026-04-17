/*
  ============================================================
  FarmQuest — app.js
  Gamified Organic Farming Learning Application
  Content sourced from: "Organic Farming: Cultivating
  Sustainable Agriculture" (Kundu, D'Souza et al., 2024)

  Table of Contents
  -----------------
  1.  Course Data    — units, lessons, questions
  2.  Achievements   — definitions and unlock conditions
  3.  Daily Tips     — rotating facts from the book
  4.  State          — player progress (persists via localStorage)
  5.  App Controller — screen navigation, HUD, toast, XP
  6.  Home Screen    — unit map, lesson node rendering
  7.  Lesson Engine  — question flow, combo
  8.  Question Renderers
      8a. Flashcard
      8b. Multiple Choice
      8c. True / False
      8d. Fill in the Blank
      8e. Match Pairs
      8f. Word Sort
  9.  Answer Checker — evaluate each question type
  10. Complete Screen
  11. Achievements Screen
  12. Progress Screen
  13. Confetti
  14. Utilities
  15. Init
  ============================================================
*/


/* ============================================================
   1. COURSE DATA
   All content drawn from the textbook chapters.
   Each unit has multiple lessons; each lesson has questions.

   Question types:
     flashcard  — read + "Got it" button (no check needed)
     mcq        — 4 options, one correct (ans = index 0-3)
     tf         — true or false (ans = true | false)
     fill       — type one word/phrase (blank = answer string)
     match      — drag pairs (pairs = [[left,right], ...])
     wordsort   — arrange items in correct order
   ============================================================ */

const UNITS = [

  /* ══════════════════════════════════════════════════════
     UNIT 1 — Foundations of Organic Farming
     Chapters 1, 2, 3, 5 of the textbook
  ══════════════════════════════════════════════════════ */
  {
    id       : 1,
    emoji    : '🌱',
    title    : 'Foundations of Organic Farming',
    desc     : 'Definitions, principles, history, and why organic farming matters.',
    color    : '#2d5a27',
    lessons  : [

      /* ── Lesson 1-1 ── */
      {
        id         : '1-1',
        title      : 'What Is Organic Farming?',
        emoji      : '📖',
        xpReward   : 25,
        questions  : [

          {
            type    : 'flashcard',
            icon    : '📖',
            title   : 'Defining Organic Farming',
            content : `<strong>Organic farming</strong> is a system that avoids synthetic fertilizers, pesticides, hormones, and feed additives. Instead, it relies on:
              <ul style="margin:10px 0 0 16px;line-height:2">
                <li>Crop rotations & crop residues</li>
                <li>Animal manures & off-farm organic waste</li>
                <li>Biological nutrient mobilization systems</li>
                <li>Beneficial microbes (biofertilizers)</li>
              </ul>
              <div class="highlight">The FAO defines it as "a distinctive management system that promotes and enhances agro-ecosystem health — including biodiversity, biological cycles, and soil biological activity."</div>
              <strong>Key idea:</strong> Organic farming gives back to nature, nurturing soil health to sustain whole ecosystems.`,
          },

          {
            type : 'mcq',
            q    : 'According to the USDA, what does organic farming primarily rely on INSTEAD of synthetic fertilizers?',
            opts : [
              'High-yielding GMO seeds and precision sprayers',
              'Crop rotations, animal manures, and biological nutrient systems',
              'Automated irrigation and inorganic mineral feeds',
              'Government subsidies and chemical-free greenhouses',
            ],
            ans  : 1,
            exp  : 'The USDA definition centres on crop rotations, crop residues, animal manures, off-farm organic waste, and biological systems — avoiding all synthetic inputs.',
          },

          {
            type : 'tf',
            q    : 'The IFOAM definition of organic farming allows the limited use of synthetic pesticides when natural alternatives are not available.',
            ans  : false,
            exp  : 'IFOAM explicitly states organic farming "refrains from synthetic substances." There is no allowance for synthetic pesticides under IFOAM standards — natural and biological alternatives must be used.',
          },

          {
            type  : 'fill',
            q     : 'Organic farming is considered an eco-friendly, ___ -free environment approach to food production that prioritises soil health.',
            blank : 'pollution',
            exp   : 'The book describes organic farming as ensuring "sustainable production in an eco-friendly, pollution-free environment." Avoiding chemical runoff protects water, soil, and biodiversity.',
          },

          {
            type : 'mcq',
            q    : 'The National Organic Standards Board defines organic farming as an ecological system that emphasises what primary goal?',
            opts : [
              'Maximising annual crop yield at the lowest cost',
              'Restoring, maintaining, and enhancing ecological harmony with minimal off-farm inputs',
              'Exporting produce to premium international markets',
              'Replacing all animal farming with plant-based systems',
            ],
            ans  : 1,
            exp  : 'The NOSB definition emphasises "minimal use of off-farm inputs and management practices aimed at restoring, maintaining, and enhancing ecological harmony."',
          },
        ],
      },

      /* ── Lesson 1-2 ── */
      {
        id         : '1-2',
        title      : 'The 4 IFOAM Principles',
        emoji      : '⚖️',
        xpReward   : 30,
        questions  : [

          {
            type    : 'flashcard',
            icon    : '⚖️',
            title   : 'IFOAM\'s Four Core Principles',
            content : `The International Federation of Organic Agriculture Movements (IFOAM) defines organic farming through four principles:
              <br><br>
              🏥 <strong>HEALTH</strong> — Sustain and enhance the health of soil, plant, animal, human, and planet as <em>one and indivisible</em>.<br>
              🌿 <strong>ECOLOGY</strong> — Work with living ecological systems and cycles; emulate and sustain natural processes.<br>
              ⚖️ <strong>FAIRNESS</strong> — Ensure equitable relationships and opportunities for all living beings and the environment — equity, respect, justice, and stewardship.<br>
              🛡️ <strong>CARE</strong> — Manage with precaution and responsibility to protect current and future generations. Avoid unpredictable technologies like genetic engineering.`,
          },

          {
            type : 'match',
            q    : 'Match each IFOAM Principle to its core idea:',
            pairs: [
              ['HEALTH',   'Soil, plant, animal, human & planet health — one indivisible system'],
              ['ECOLOGY',  'Work with living ecological systems and natural cycles'],
              ['FAIRNESS', 'Equity, respect, and justice for all living beings'],
              ['CARE',     'Precaution and responsibility for current and future generations'],
            ],
            exp  : 'All four IFOAM principles are interconnected. Health links all life forms; Ecology grounds practice in nature; Fairness ensures equity for everyone in the food chain; Care demands responsible decision-making, especially about new technologies.',
          },

          {
            type : 'tf',
            q    : 'The IFOAM Principle of HEALTH recognises that the health of individuals and communities is intrinsically linked to the health of ecosystems.',
            ans  : true,
            exp  : 'Exactly right. The Health Principle states: "Healthy soils produce healthy crops, which in turn foster the health of animals and people." Health is holistic — from microbe to planet.',
          },

          {
            type : 'mcq',
            q    : 'The Principle of CARE states that organic farming should avoid which type of technology due to its unpredictable nature?',
            opts : [
              'Drip irrigation and water recycling',
              'Genetic engineering (GMOs)',
              'Biofertilizers and mycorrhizal inoculants',
              'Solar-powered farm equipment',
            ],
            ans  : 1,
            exp  : 'The Care Principle explicitly states that organic agriculture "avoids significant risks by adopting appropriate technologies and refraining from unpredictable ones, such as genetic engineering."',
          },

          {
            type : 'mcq',
            q    : 'According to the Principle of ECOLOGY, for crops the key environment is the soil; for animals it is the farm ecosystem. What is the key environment for aquatic organisms in organic farming?',
            opts : [
              'The market supply chain',
              'Synthetic pond treatments',
              'The aquatic environment — clean, healthy water',
              'Controlled hydroponic systems',
            ],
            ans  : 2,
            exp  : 'The Ecology Principle specifies: "for crops it\'s the soil; for animals, the farm ecosystem; and for aquatic organisms, the aquatic environment." Each system must align with its natural ecological context.',
          },
        ],
      },

      /* ── Lesson 1-3 ── */
      {
        id         : '1-3',
        title      : 'History of the Organic Movement',
        emoji      : '📜',
        xpReward   : 25,
        questions  : [

          {
            type    : 'flashcard',
            icon    : '🏛️',
            title   : '12,000 Years of Organic Farming',
            content : `Organic farming is not new — it dates to the <strong>Neolithic age</strong> (12,000+ years ago).
              <br><br>
              <strong>Ancient Indian references:</strong><br>
              • <em>Rig Veda</em> (2500–1500 BC) — mentions organic manure<br>
              • <em>Arthashastra</em> by Kautilya (300 BC) — describes oil-cake and animal excreta as fertilisers<br>
              <br>
              <strong>Modern milestones:</strong><br>
              • <strong>1940s</strong> — Sir Albert Howard writes "An Agricultural Testament"; J.I. Rodale founds Rodale Institute<br>
              • <strong>1962</strong> — Rachel Carson publishes "Silent Spring" — exposes DDT's harm<br>
              • <strong>1972</strong> — IFOAM founded in Versailles, France<br>
              • <strong>1990</strong> — US Organic Foods Production Act (OFPA) passed<br>
              • <strong>2014</strong> — Global organic market reaches $80 billion; 43.7 million hectares`,
          },

          {
            type : 'mcq',
            q    : 'Who is often called the "Father of Organic Farming" and wrote "An Agricultural Testament" (1940), drawing on his observations in India?',
            opts : [
              'J.I. Rodale',
              'Rudolf Steiner',
              'Sir Albert Howard',
              'Rachel Carson',
            ],
            ans  : 2,
            exp  : 'Sir Albert Howard (1873–1947) worked in India where he observed traditional farming practices, developed the Indore composting method, and established foundational organic agriculture principles in his 1940 book.',
          },

          {
            type : 'tf',
            q    : 'Rachel Carson\'s 1962 book "Silent Spring" catalysed the organic movement by exposing the devastating environmental effects of DDT and synthetic pesticides.',
            ans  : true,
            exp  : '"Silent Spring" documented how DDT was killing bird populations, contaminating water, and threatening human health — shocking the public into demanding safer food and farming practices. It is widely credited as a catalyst for the modern organic movement.',
          },

          {
            type  : 'fill',
            q     : 'IFOAM (International Federation of Organic Agriculture Movements) was founded in ___ in Versailles, France.',
            blank : '1972',
            exp   : 'IFOAM was founded in 1972 to build capacity, raise awareness on sustainable agriculture, and advocate for agro-ecological farming policies. Today it has members in over 100 countries.',
          },

          {
            type : 'wordsort',
            q    : 'Arrange these milestones in the ORGANIC MOVEMENT from earliest to most recent:',
            items: [
              'Rig Veda mentions organic manure (2500 BC)',
              'Arthashastra describes fertilisers (300 BC)',
              'Sir Albert Howard — An Agricultural Testament (1940)',
              'Rachel Carson — Silent Spring (1962)',
              'IFOAM founded in Versailles, France (1972)',
              'US Organic Foods Production Act passed (1990)',
            ],
            correct : [0, 1, 2, 3, 4, 5],
            exp  : 'Organic farming has a 12,000-year history. The "modern" movement emerged in the 20th century, but ancient Indian, Greek, and Chinese texts all describe organic soil management practices.',
          },
        ],
      },

      /* ── Lesson 1-4 ── */
      {
        id         : '1-4',
        title      : 'Why Organic Farming Matters',
        emoji      : '🌍',
        xpReward   : 30,
        questions  : [

          {
            type    : 'flashcard',
            icon    : '🌍',
            title   : 'Triple Impact: Environment · Health · Livelihoods',
            content : `<strong>🌿 Environmental Benefits</strong><br>
              Preserves biodiversity · protects water quality · sequesters carbon (organic soil stores <strong>26% more carbon</strong> than conventional soil) · reduces greenhouse gas emissions by avoiding synthetic nitrogen fertilisers (which release N₂O, 298× more potent than CO₂!).
              <br><br>
              <strong>🍅 Human Health Benefits</strong><br>
              No synthetic pesticide residues · organic produce contains up to <strong>68% more antioxidants</strong> · antibiotic-free, hormone-free livestock products · safer working conditions for farmers.
              <br><br>
              <strong>🏘️ Rural Livelihoods</strong><br>
              Premium market prices · diversified income streams · lower input costs (locally available organic materials) · community resilience through cooperatives and CSA programmes.`,
          },

          {
            type : 'mcq',
            q    : 'Studies show organic produce can contain up to how much MORE antioxidants than conventionally grown food?',
            opts : ['12% more', '28% more', '68% more', '95% more'],
            ans  : 2,
            exp  : 'Research cited in the book shows organic fruits and vegetables can contain up to 68% more antioxidants. This is attributed to natural soil fertility, absence of synthetic chemicals, and the plant\'s own defence mechanisms.',
          },

          {
            type : 'mcq',
            q    : 'Organic soil stores approximately how much MORE carbon than conventionally farmed soil — making organic farming a key climate mitigation strategy?',
            opts : ['5% more', '15% more', '26% more', '50% more'],
            ans  : 2,
            exp  : 'Organic soil stores 26% more carbon through composting, cover cropping, and reduced tillage. This carbon sequestration helps fight climate change while simultaneously improving soil fertility.',
          },

          {
            type : 'tf',
            q    : 'The Green Revolution in 1960s India initially increased food production, but its long-term effects include soil fertility decline, groundwater depletion, and increased pest resistance.',
            ans  : true,
            exp  : 'The book explicitly states: "As time passes, heavy dependence on chemical farming has shown its darker side. The land is losing its fertility and demanding larger quantities of fertilisers. Pests are becoming immune, requiring stronger and costlier pesticides."',
          },

          {
            type : 'mcq',
            q    : 'Which government scheme in India specifically promotes organic farming through a CLUSTER-BASED approach to reduce certification costs for small farmers?',
            opts : [
              'MOVCDNER',
              'Paramparagat Krishi Vikas Yojana (PKVY)',
              'National Mission for Sustainable Agriculture',
              'Soil Health Card Scheme',
            ],
            ans  : 1,
            exp  : 'PKVY (Paramparagat Krishi Vikas Yojana) uses a cluster-based approach — groups of farmers collectively practice organic farming, reducing per-farmer certification costs and enabling collective marketing.',
          },
        ],
      },
    ],
  },


  /* ══════════════════════════════════════════════════════
     UNIT 2 — Soil Health & Science
     Chapters 7, 8 of the textbook
  ══════════════════════════════════════════════════════ */
  {
    id       : 2,
    emoji    : '🪱',
    title    : 'Soil Health & Science',
    desc     : 'Understand the living soil — nutrients, microbes, and fertility.',
    color    : '#6b3a2a',
    lessons  : [

      /* ── Lesson 2-1 ── */
      {
        id         : '2-1',
        title      : 'Understanding Soil Health',
        emoji      : '🔬',
        xpReward   : 30,
        questions  : [

          {
            type    : 'flashcard',
            icon    : '🌍',
            title   : 'Soil Is a Living Ecosystem',
            content : `<strong>Soil health</strong> = the condition and vitality of soil as a living ecosystem that supports plant growth, sustains biodiversity, and contributes to environmental quality.
              <br><br>
              <strong>Three dimensions of soil health:</strong><br>
              🪨 <strong>Physical</strong> — texture (sand/silt/clay), structure, porosity, compaction resistance. Good physical health means water infiltration, root penetration, and air exchange.<br>
              ⚗️ <strong>Chemical</strong> — nutrient content, pH (ideal 6.0–7.0), CEC (Cation Exchange Capacity — the soil's ability to hold nutrients).<br>
              🦠 <strong>Biological</strong> — diversity and abundance of bacteria, fungi, protozoa, nematodes, earthworms. These cycle nutrients, decompose matter, fix nitrogen, and suppress disease.
              <div class="highlight">💡 One teaspoon of healthy soil contains more microorganisms than there are people on Earth!</div>`,
          },

          {
            type : 'match',
            q    : 'Match each soil property to its correct dimension:',
            pairs: [
              ['Texture, structure, and porosity',               'Physical dimension'],
              ['pH level and Cation Exchange Capacity (CEC)',    'Chemical dimension'],
              ['Bacteria, fungi, and earthworm activity',        'Biological dimension'],
              ['Water-holding capacity and aeration',            'Physical dimension'],
            ],
            exp  : 'Healthy organic soil must be balanced in all three dimensions. Organic farming improves all three simultaneously through composting (biological + chemical), cover cropping (physical + chemical), and reduced tillage (physical + biological).',
          },

          {
            type : 'mcq',
            q    : 'CEC (Cation Exchange Capacity) is critical for soil fertility because it measures the soil\'s ability to:',
            opts : [
              'Drain water rapidly to prevent waterlogging',
              'Retain and release nutrient ions to plant roots',
              'Resist wind and water erosion',
              'Produce nitrogen gas from organic matter',
            ],
            ans  : 1,
            exp  : 'CEC is the soil\'s capacity to hold positively charged nutrient ions (calcium, magnesium, potassium, ammonium) and release them to plants as needed. High CEC = greater soil fertility potential.',
          },

          {
            type : 'tf',
            q    : 'Soil organisms (bacteria, fungi, earthworms etc.) make up less than 1% of total soil mass but play a vital role in nutrient cycling and plant health.',
            ans  : true,
            exp  : 'The book states: "Although soil organisms comprise <1% of the total mass of a soil, they have a vital role in supporting all plants and thus animals." They decompose organic matter, fix nitrogen, suppress disease, and stimulate plant growth.',
          },

          {
            type  : 'fill',
            q     : 'Loamy soil is considered ideal for organic agriculture because it has a balanced combination of sand, silt, and ___, giving good water retention, drainage, and aeration.',
            blank : 'clay',
            exp   : 'Loamy soil (sand + silt + clay in balanced proportions) is ideal for organic farming. It retains moisture without waterlogging, drains excess water, allows root penetration, and holds nutrients effectively.',
          },
        ],
      },

      /* ── Lesson 2-2 ── */
      {
        id         : '2-2',
        title      : 'Soil Microbes — The Invisible Workers',
        emoji      : '🦠',
        xpReward   : 30,
        questions  : [

          {
            type    : 'flashcard',
            icon    : '🦠',
            title   : 'The Underground Army',
            content : `Every gram of healthy soil contains <strong>several thousand different bacterial species</strong>, plus fungi, algae, cyanobacteria, actinomycetes, protozoa, nematodes, and earthworms.
              <br><br>
              <strong>What soil microbes DO:</strong>
              <ul style="margin:8px 0 0 16px;line-height:2">
                <li>Decompose organic matter into plant-available nutrients</li>
                <li>Fix atmospheric nitrogen (Rhizobium in legume roots)</li>
                <li>Release phytohormones that stimulate plant growth</li>
                <li>Facilitate phosphorus and iron uptake (mycorrhizae)</li>
                <li>Synthesise antibiotics that suppress soil-borne diseases</li>
                <li>Break down toxic waste and pollutants</li>
              </ul>
              <div class="highlight">🍄 Mycorrhizal fungi extend far beyond root tips, sometimes increasing the plant's effective root surface by 700% — dramatically improving water and nutrient access.</div>`,
          },

          {
            type : 'mcq',
            q    : 'Mycorrhizal fungi form partnerships with plant roots. What is their PRIMARY benefit to the plant?',
            opts : [
              'They perform photosynthesis on behalf of the plant',
              'They extend root reach, dramatically improving water and phosphorus uptake',
              'They protect plants from sunlight damage',
              'They produce oxygen directly for root cells',
            ],
            ans  : 1,
            exp  : 'Mycorrhizal hyphae extend far beyond where roots can reach, delivering phosphorus, water, and micronutrients in exchange for plant sugars. They can increase the effective root surface area by up to 700%.',
          },

          {
            type : 'tf',
            q    : 'Adding organic amendments like manure to soil can increase microbial biomass and soil respiration rates by two to three times.',
            ans  : true,
            exp  : 'The book confirms: "Adding organic amendments such as manure results in increased microbial biomass and soil respiration rates by two to three times." The carbon in manure feeds bacterial populations, dramatically boosting biological activity.',
          },

          {
            type : 'mcq',
            q    : 'Which biofertiliser bacteria form root nodules on legumes and fix atmospheric nitrogen for free, potentially supplying 40–120 kg N/ha?',
            opts : ['Azotobacter', 'Pseudomonas', 'Rhizobium', 'Trichoderma'],
            ans  : 2,
            exp  : 'Rhizobium bacteria form symbiotic root nodules on legumes (beans, peas, lentils, chickpeas), converting atmospheric N₂ into plant-available ammonium. The legume-Rhizobium partnership can fix 40–120 kg of nitrogen per hectare — completely free!',
          },

          {
            type : 'mcq',
            q    : 'Land degradation practices (deforestation, intensive farming, monoculture) harm soil primarily by:',
            opts : [
              'Increasing soil carbon and making it more fertile',
              'Disrupting and reducing soil microbial diversity and activity',
              'Attracting more beneficial insects to the farm',
              'Making soil drier which reduces leaching losses',
            ],
            ans  : 1,
            exp  : 'The book states that land degradation "can disrupt the balance and diversity of soil microbial communities, leading to negative consequences for ecosystem functioning." Reduced microbial diversity means less nutrient cycling, more disease, and poorer soil structure.',
          },
        ],
      },

      /* ── Lesson 2-3 ── */
      {
        id         : '2-3',
        title      : 'Nutrient Cycling & Soil Fertility',
        emoji      : '🔄',
        xpReward   : 35,
        questions  : [

          {
            type    : 'flashcard',
            icon    : '🔄',
            title   : 'The Nutrient Cycle: Inputs vs Outputs',
            content : `The <strong>nutrient cycle</strong> is the continuous recycling of nutrients into and out of the soil.
              <br><br>
              <strong>INPUTS</strong> (adding nutrients):<br>
              Mineral fertilisers · organic manures (FYM, compost, green manure) · atmospheric deposition · biological nitrogen fixation by legumes · sedimentation
              <br><br>
              <strong>OUTPUTS</strong> (removing nutrients):<br>
              Harvested crops and residues · leaching · gaseous losses (volatilisation) · water erosion
              <br><br>
              <div class="highlight">
              ⚠️ <strong>Negative balance</strong> (outputs > inputs) = "soil mining" — nutrients depleted faster than replaced — unsustainable long-term.<br>
              ✅ Organic farming closes the loop by returning organic matter, using biological N-fixation, and composting all farm wastes.
              </div>`,
          },

          {
            type : 'mcq',
            q    : 'INM (Integrated Nutrient Management) achieves balanced plant nutrition by combining which three source categories?',
            opts : [
              'Synthetic fertilisers only, applied at high rates',
              'Organic manures, chemical fertilisers (when needed), and biofertilisers in an integrated system',
              'Only legume-based nitrogen fixation',
              'Only commercially prepared liquid fertilisers',
            ],
            ans  : 1,
            exp  : 'INM integrates organic manures (compost, FYM, green manure), chemical fertilisers where needed, and biofertilisers (Rhizobium, Azotobacter, mycorrhizae). The goal is maximum nutrient use efficiency while maintaining soil health and minimising pollution.',
          },

          {
            type : 'tf',
            q    : 'A negative soil nutrient balance (where crop outputs exceed nutrient inputs) is called "soil mining" and leads to long-term fertility decline.',
            ans  : true,
            exp  : 'Correct. A negative nutrient balance means the farm is depleting soil capital without replenishment. Over time, yields decline and more external inputs are needed. Organic farming avoids this by returning organic matter, composting, and using biological nitrogen fixation.',
          },

          {
            type : 'mcq',
            q    : 'Which of these practices is identified in the book as a MAJOR CAUSE of soil fertility decline in India?',
            opts : [
              'Diverse crop rotations with legumes',
              'Intensive monoculture cultivation with complete removal of crop residues',
              'Integrating livestock into farming systems',
              'Regular organic matter additions through composting',
            ],
            ans  : 1,
            exp  : 'The book lists "continuous monoculture cultivation," "intensive tillage," "complete clearing of crop residues," and "soil erosion" as major causes of soil fertility decline. Monoculture removes biodiversity, depletes specific nutrients, and destroys soil structure.',
          },

          {
            type  : 'fill',
            q     : 'Rock ___ is an organic soil amendment that slowly releases phosphorus, a critical nutrient for root development and flowering in plants.',
            blank : 'phosphate',
            exp   : 'Rock phosphate is a naturally occurring mineral that releases phosphorus slowly over years as it weathers. It is listed as an approved organic soil amendment under NPOP standards and provides a sustainable phosphorus source without synthetic chemical processing.',
          },
        ],
      },
    ],
  },


  /* ══════════════════════════════════════════════════════
     UNIT 3 — Composting & Crop Management
     Chapters 9, 10 of the textbook
  ══════════════════════════════════════════════════════ */
  {
    id       : 3,
    emoji    : '♻️',
    title    : 'Composting & Crop Management',
    desc     : 'Master compost-making, cover cropping, and crop rotation.',
    color    : '#7a5c00',
    lessons  : [

      /* ── Lesson 3-1 ── */
      {
        id         : '3-1',
        title      : 'Three Indian Composting Methods',
        emoji      : '🌿',
        xpReward   : 30,
        questions  : [

          {
            type    : 'flashcard',
            icon    : '🌿',
            title   : 'Composting — Turning Waste into Wealth',
            content : `<strong>Composting</strong> = biological decomposition of organic matter under controlled conditions to produce compost — a nutrient-rich soil amendment.
              <br><br>
              <strong>Three classic Indian methods:</strong>
              <br><br>
              🏺 <strong>INDORE METHOD</strong> (Howard & Wad, 1924–31, aerobic)<br>
              Pit composting with layered cattle dung, plant residues, ash, and soil. Turn weekly. Ready in <strong>3–4 months</strong>.
              <br><br>
              🏗️ <strong>BANGALORE METHOD</strong> (C.N. Acharya, anaerobic)<br>
              Trench composting — alternate layers of waste and organic material. No turning required. Less labour.
              <br><br>
              🧱 <strong>NADEP METHOD</strong> (Nadep Kaka, Maharashtra)<br>
              Above-ground brick tank (10×6×3 ft) with air holes. Ready in <strong>90–120 days</strong>. Yields ~3 tonnes per tank. Contains 0.5–1.5% N, 0.5–0.9% P, 1.2–1.4% K.`,
          },

          {
            type : 'mcq',
            q    : 'The Indore Method of composting was developed between 1924–1931 at Indore, India. Who developed it?',
            opts : [
              'C.N. Acharya at the Indian Institute of Science, Bangalore',
              'Albert Howard and Y.D. Wad at the Institute of Plant Nutrition, Indore',
              'Nadep Kaka, a farmer from Maharashtra',
              'J.I. Rodale at the Rodale Institute, Pennsylvania',
            ],
            ans  : 1,
            exp  : 'Albert Howard (the "Father of Organic Farming") and Y.D. Wad developed the Indore Method at the "Institute of Plant Nutrition" in Indore between 1924–1931. This aerobic pit method became a global composting blueprint.',
          },

          {
            type : 'match',
            q    : 'Match each composting method to its distinguishing feature:',
            pairs: [
              ['Indore Method',    'Aerobic pit composting — weekly turning — 3–4 months'],
              ['Bangalore Method', 'Anaerobic trench composting — no turning required'],
              ['Nadep Method',     'Above-ground brick tank with air holes — 90–120 days'],
              ['Vermicomposting',  'Uses earthworms (Eisenia foetida) — ready in 60 days'],
            ],
            exp  : 'Each method suits different farm contexts: Indore for aerobic, high-quality compost; Bangalore for urban waste with less labour; Nadep for above-ground use; Vermicomposting for fastest nutrient-rich output.',
          },

          {
            type : 'tf',
            q    : 'The Bangalore Method is an AEROBIC composting process that requires regular weekly turning of the material.',
            ans  : false,
            exp  : 'The Bangalore Method is ANAEROBIC — it does NOT require turning. The book states "the main advantage of this method is that there is no need of turning of manure," making it less labour-intensive than the Indore Method.',
          },

          {
            type : 'mcq',
            q    : 'For field crops, the recommended application rate of compost is 10–15 tonnes per hectare. For vegetables, how much more compost is recommended?',
            opts : [
              'The same amount — 10–15 tonnes per hectare',
              'Slightly less — 5–10 tonnes per hectare',
              'More — 20–25 tonnes per hectare, applied 3–4 weeks before sowing',
              'Much more — 50 tonnes per hectare at sowing',
            ],
            ans  : 2,
            exp  : 'Vegetables are higher-value, nutrient-demanding crops. The book specifies 20–25 tonnes/hectare for vegetables, applied 3–4 weeks before sowing and mixed in by ploughing to allow further decomposition before planting.',
          },
        ],
      },

      /* ── Lesson 3-2 ── */
      {
        id         : '3-2',
        title      : 'Vermicomposting',
        emoji      : '🪱',
        xpReward   : 30,
        questions  : [

          {
            type    : 'flashcard',
            icon    : '🪱',
            title   : 'Earthworms — Nature\'s Best Composters',
            content : `<strong>Vermicompost</strong> = mixture of earthworm castings, cocoons, microorganisms, macro/micro-nutrients, and decomposed organic matter.
              <br><br>
              <strong>Nutrient content:</strong> 1.2–2.5% N · 1.6–1.8% P · 1.0–1.5% K<br>
              Contains actinomycetes at <strong>8× the level of farmyard manure</strong> — these microbes suppress plant diseases!
              <br><br>
              <strong>Best species:</strong> <em>Eisenia foetida</em> (red earthworm, 3–4 inches)<br>
              ✦ Feeds on ~90% organic matter + 10% soil<br>
              ✦ Matures in 4 weeks<br>
              ✦ Produces 2–3 cocoons/week (3–4 eggs each)<br>
              ✦ <strong>One adult = 250 offspring in 6 months!</strong>
              <br><br>
              <strong>Conditions needed:</strong> 30% moisture · 25–30°C · shaded location<br>
              <strong>Ready in:</strong> 60 days`,
          },

          {
            type : 'mcq',
            q    : 'Vermicompost contains actinomycetes at how many times the level found in regular farmyard manure?',
            opts : ['2×', '4×', '8×', '15×'],
            ans  : 2,
            exp  : 'Vermicompost contains actinomycetes — disease-suppressing soil bacteria — at 8× the levels in regular FYM. These organisms produce antibiotics and are crucial for protecting plants from soil-borne diseases.',
          },

          {
            type : 'tf',
            q    : 'Earthworms secrete auxin and cytokinin hormones that accelerate plant growth and increase plant immunity to diseases.',
            ans  : true,
            exp  : 'The book states: "Earthworms secrete auxin and cytokinin hormones which accelerate plant growth and increase immunity of plants against diseases." These are the same growth hormones used in plant tissue culture — a remarkable hidden benefit of vermicompost!',
          },

          {
            type  : 'fill',
            q     : 'One adult Eisenia foetida earthworm produces 2–3 cocoons per week (each with 3–4 eggs), giving potentially ___ offspring in just 6 months.',
            blank : '250',
            exp   : 'The math: 2–3 cocoons/week × 3–4 eggs × ~26 weeks = ~250 potential offspring from one parent in 6 months. This exponential reproductive rate means vermicompost bed populations grow rapidly in optimal conditions.',
          },

          {
            type : 'mcq',
            q    : 'At what temperature range are earthworms most active and productive for vermicomposting?',
            opts : [
              '10–15°C (cool conditions)',
              '25–30°C with 30% moisture',
              '40–45°C (warm conditions)',
              '35–38°C in full sunlight',
            ],
            ans  : 1,
            exp  : 'Earthworms are most active between 25–30°C with 30% moisture in shaded conditions. Too hot or too dry and they die; too cold and their metabolism slows dramatically. Vermicompost beds must be maintained in these "Goldilocks" conditions.',
          },
        ],
      },

      /* ── Lesson 3-3 ── */
      {
        id         : '3-3',
        title      : 'Cover Crops & Crop Rotation',
        emoji      : '🔄',
        xpReward   : 35,
        questions  : [

          {
            type    : 'flashcard',
            icon    : '🌾',
            title   : 'Cover Crops + Rotation = Soil Building',
            content : `<strong>Cover crops</strong> are grown to PROTECT and IMPROVE soil — not for harvest. Benefits:
              <ul style="margin:8px 0 0 16px;line-height:2">
                <li>Nitrogen fixation (legumes + Rhizobia)</li>
                <li>Erosion control (root systems hold soil)</li>
                <li>Weed suppression (shading + allelopathic chemicals)</li>
                <li>Soil structure improvement (root biopores)</li>
                <li>Biodiversity habitat</li>
              </ul>
              <strong>Four types:</strong> Legumes (N-fixation) · Grasses (erosion) · Brassicas (biofumigation) · Broadleaf (fast cover)
              <br><br>
              <strong>Crop rotation</strong> = growing different crop families in sequence. Core principles:
              <div class="highlight">Follow a nitrogen-DEPLETING crop (corn, wheat) with a nitrogen-FIXING crop (legumes). Host-specific pests collapse when their host plant is rotated away — no chemicals needed!</div>`,
          },

          {
            type : 'mcq',
            q    : 'Mustard (a brassica cover crop) suppresses soil-borne pathogens through biofumigation. Which compounds create this effect when mustard decomposes?',
            opts : [
              'Chlorophyll and carotenoids from leaf breakdown',
              'Glucosinolates that release biofumigant compounds',
              'Phytohormones that inhibit microbial growth',
              'Alkaloids that acidify the surrounding soil',
            ],
            ans  : 1,
            exp  : 'Mustard (and other brassicas) release glucosinolates as they decompose, which produce isothiocyanates — powerful natural biofumigants that suppress soil-borne pathogens like Fusarium, Pythium, and some soil pests. Natural fumigation at zero cost!',
          },

          {
            type : 'tf',
            q    : 'Rye, used as a grass cover crop, can suppress weed seed germination by releasing allelopathic chemicals into the soil.',
            ans  : true,
            exp  : 'Rye releases benzoxazinoids (allelopathic compounds) that chemically inhibit weed seed germination. Combined with physical shading from its dense canopy, rye is one of the most effective natural weed suppressants available in organic farming.',
          },

          {
            type : 'mcq',
            q    : 'Crop rotation controls soil-borne pests WITHOUT chemicals primarily because:',
            opts : [
              'Different crops produce natural pesticides that kill all pests',
              'Host-specific pests cannot survive when their required food plant is rotated away',
              'Rotating crops always improves soil temperature, killing pathogens',
              'Chemical residues from previous crops protect the following crop',
            ],
            ans  : 1,
            exp  : 'Many soil pests and pathogens are HOST-SPECIFIC — they can only infect certain plant families. When that host crop is rotated away and replaced with a non-host, the pest population collapses. This is one of organic farming\'s most powerful and cost-free pest management tools.',
          },

          {
            type : 'wordsort',
            q    : 'Arrange the steps for implementing cover cropping in the CORRECT ORDER:',
            items: [
              '1. Set your goal (N-fixation? Erosion control? Weed suppression?)',
              '2. Select the right cover crop species for your goal',
              '3. Determine optimal planting time after main crop harvest',
              '4. Monitor growth and manage as needed',
              '5. Terminate (mow/roll/incorporate) before planting next main crop',
            ],
            correct : [0, 1, 2, 3, 4],
            exp  : 'Effective cover cropping follows this 5-step sequence. The most important decision is GOAL-SETTING first — your objective determines which species to choose. Never skip termination planning or cover crops can become weeds in the next crop!',
          },
        ],
      },

      /* —— Lesson 3-4 —— */
      {
        id         : '3-4',
        title      : 'Seed Selection & Organic Propagation',
        emoji      : '🌾',
        xpReward   : 35,
        questions  : [

          {
            type    : 'flashcard',
            icon    : '🌱',
            title   : 'Organic Seeds Start the Organic Chain',
            content : `<strong>Chapter 10 (Seed Selection and Propagation)</strong> explains that the organic chain remains incomplete without organic propagating material.
              <br><br>
              <strong>Organic seed rule:</strong>
              <ul style="margin:8px 0 0 16px;line-height:2">
                <li>Annual crops: grown organically for at least <strong>one generation</strong></li>
                <li>Biennial/perennial crops: grown organically for at least <strong>two generations</strong></li>
              </ul>
              <strong>When organic seed is unavailable:</strong> untreated conventional seed can be used as mother seed initially, then grown organically for one season before certification.
              <br><br>
              <strong>Organic seed treatment options mentioned in the e-book:</strong> neem seed kernel extract, garlic extract, vermiwash, compost tea, and beejamrutha for seed priming.
              <div class="highlight">🔬 The chapter also notes chlorophyll fluorescence (CF)-based sorting: cabbage seeds with the lowest CF showed the highest germination, faster emergence, and fewer infected seedlings.</div>`,
          },

          {
            type : 'mcq',
            q    : 'According to the e-book, organic seeds for annual crops must come from plants grown organically for at least:',
            opts : [
              'One generation (annual); biennial/perennial require two generations',
              'Two generations for all crop types',
              'One growing season only for all crop types',
              'Three years regardless of crop type',
            ],
            ans  : 0,
            exp  : 'Chapter 10 states that annual crops require one organic generation, while biennial and perennial crops require two organic generations for seed legitimacy in organic systems.',
          },

          {
            type : 'tf',
            q    : 'Organic seed production guidelines encourage synthetic fungicides and chemical fertilizers to maintain seed purity.',
            ans  : false,
            exp  : 'The chapter clearly says organic seed farming prohibits synthetic chemical inputs and instead relies on organic manures, biofertilizers, cultural practices, and biopesticides.',
          },

          {
            type  : 'fill',
            q     : 'In seed sorting, chlorophyll ___ (CF) is used as a quality signal; lower CF in cabbage seeds was linked to better germination.',
            blank : 'fluorescence',
            exp   : 'The e-book describes CF-based sorting technologies and reports that cabbage seeds with lower chlorophyll fluorescence showed improved germination percentage, uniformity, and seedling health.',
          },

          {
            type : 'mcq',
            q    : 'Which set of materials is specifically cited in the chapter for organic seed treatment/priming?',
            opts : [
              'Urea, DAP, carbendazim, and glyphosate',
              'Neem seed kernel extract, garlic extract, vermiwash, compost, and beejamrutha',
              'Only synthetic growth regulators and fungicides',
              'Only farmyard manure with no liquid treatments',
            ],
            ans  : 1,
            exp  : 'The chapter lists natural compounds such as neem seed kernel extract, garlic extract, vermiwash, compost, and beejamrutha as effective organic seed treatment/priming options.',
          },

          {
            type : 'wordsort',
            q    : 'Arrange the organic seed development flow in the correct sequence:',
            items: [
              '1. Procure untreated conventional seed as mother seed (if organic seed unavailable)',
              '2. Grow mother seed organically for one season under organic standards',
              '3. Select healthy plants and harvest seed from organic crop',
              '4. Process and certify seed through approved organic procedures',
              '5. Supply certified organic seed to farmers',
            ],
            correct : [0, 1, 2, 3, 4],
            exp  : 'The chapter outlines this transition pathway: untreated mother seed can start the cycle, but certified seed is produced only after organic management and proper certification workflow.',
          },
        ],
      },
    ],
  },


  /* ══════════════════════════════════════════════════════
     UNIT 4 — Pest & Weed Management
     Chapters 11, 12 of the textbook
  ══════════════════════════════════════════════════════ */
  {
    id       : 4,
    emoji    : '🐞',
    title    : 'Pest & Weed Management',
    desc     : 'Natural pest control, IPM, and weed management without herbicides.',
    color    : '#3a2d80',
    lessons  : [

      /* ── Lesson 4-1 ── */
      {
        id         : '4-1',
        title      : 'Weed Management Without Herbicides',
        emoji      : '🌿',
        xpReward   : 30,
        questions  : [

          {
            type    : 'flashcard',
            icon    : '⚠️',
            title   : 'The Weed Challenge in Organic Farming',
            content : `Weeds = "plants in the wrong place." They compete for water, light, nutrients, and space.
              <br><br>
              <strong>Impact on yields:</strong> Weeds cause <strong>30% global yield losses</strong> — greater than animal pests (18%) or plant pathogens (16%)!
              <br><br>
              <strong>Organic weed control methods (no synthetic herbicides):</strong>
              <ul style="margin:8px 0 0 16px;line-height:2">
                <li>🍂 <strong>Mulching</strong> — 4–6 inch layer blocks light, prevents germination</li>
                <li>🌾 <strong>Cover crops</strong> — dense canopy + allelopathic chemicals</li>
                <li>🔄 <strong>Crop rotation</strong> — disrupts weed life cycles</li>
                <li>🔥 <strong>Flame weeding</strong> — heat ruptures young weed cells</li>
                <li>☀️ <strong>Soil solarization</strong> — clear plastic raises soil to 50–60°C</li>
                <li>✋ <strong>Mechanical cultivation</strong> — hoes, tillers, blind cultivation</li>
              </ul>
              <div class="highlight">⚠️ Dry grass mulches can reduce weed growth by 78% in vegetable production!</div>`,
          },

          {
            type : 'mcq',
            q    : 'Research shows weeds cause what percentage of global crop yield losses — making them the BIGGEST threat, greater than animal pests or diseases?',
            opts : ['10% losses', '20% losses', '30% losses', '50% losses'],
            ans  : 2,
            exp  : 'The book cites research showing weeds cause ~30% global yield losses vs 18% for animal pests and 16% for pathogens. In developing countries, losses can reach 25–40% for specific crops. This makes weed management the single most critical challenge in organic farming.',
          },

          {
            type : 'match',
            q    : 'Match each weed control method to how it works:',
            pairs: [
              ['Mulching',              'Physical barrier blocks sunlight, preventing weed germination'],
              ['Flame weeding',         'Brief heat ruptures cell membranes of young weed seedlings'],
              ['Soil solarization',     'Clear plastic traps solar heat (50–60°C) to kill weed seeds in soil'],
              ['Allelopathic cover crops', 'Release chemicals that inhibit germination of weed seeds'],
            ],
            exp  : 'Each method targets weeds at a different growth stage or through a different mechanism. The most effective organic weed programs combine multiple methods: rotation breaks the cycle, mulching provides constant suppression, and mechanical cultivation handles young flushes.',
          },

          {
            type : 'tf',
            q    : 'The "stale seedbed" technique encourages weed seeds to germinate BEFORE the main crop is sown, then kills them mechanically — reducing the in-season weed burden.',
            ans  : true,
            exp  : 'The stale seedbed technique: prepare soil early → let weed seeds germinate → kill them mechanically (shallow tillage or flame weeding) → plant the main crop into now-depleted weed seedbank. The book cites a ~30% reduction in the weed seed bank over two years.',
          },

          {
            type : 'mcq',
            q    : 'Blind cultivation as a mechanical weed control method is designed to remove which type of weeds most effectively?',
            opts : [
              'Large, established weeds with deep root systems',
              'Shallow-rooted young weed seedlings (usually 2–5 cm deep)',
              'Perennial weeds spreading by underground rhizomes',
              'Aquatic weeds in paddy fields',
            ],
            ans  : 1,
            exp  : 'Blind cultivation removes shallow-rooted young weed seedlings (2–5 cm deep) without disturbing deeper crop seeds. Equipment moves at high speed (5–10 km/h) regardless of row placement, drying out tiny germinating weeds while leaving the deeper-sown crop undisturbed.',
          },
        ],
      },

      /* ── Lesson 4-2 ── */
      {
        id         : '4-2',
        title      : 'Integrated Pest Management (IPM)',
        emoji      : '🐞',
        xpReward   : 35,
        questions  : [

          {
            type    : 'flashcard',
            icon    : '🐞',
            title   : 'IPM — Working with Nature, Not Against It',
            content : `<strong>IPM (Integrated Pest Management)</strong> = careful consideration of all pest control techniques, integrating appropriate measures that discourage pest development while minimising risks to health and the environment.
              <br><br>
              <strong>Four IPM pillars:</strong>
              <br>
              🛡️ <strong>Prevention</strong> — crop rotation, resistant varieties, sanitation<br>
              👁️ <strong>Monitoring</strong> — traps, scouting, visual inspections to track pest populations<br>
              ⚔️ <strong>Intervention</strong> — biological → cultural → physical → botanical (as last resort)<br>
              📊 <strong>Evaluation</strong> — continuously assess and adapt strategies
              <br><br>
              <strong>Biological control tools:</strong>
              <ul style="margin:8px 0 0 16px;line-height:2">
                <li>🐞 Ladybugs — eat up to <strong>5,000 aphids per lifetime!</strong></li>
                <li>🦟 Parasitic wasps (Trichogramma) — lay eggs inside pest larvae</li>
                <li>🦠 Bacillus thuringiensis (Bt) — kills caterpillars only, safe for all other organisms</li>
                <li>🌿 Neem oil — disrupts insect hormones</li>
              </ul>`,
          },

          {
            type : 'mcq',
            q    : 'Bacillus thuringiensis (Bt) is one of organic farming\'s most valuable biopesticides. Why is it considered species-specific and environmentally safe?',
            opts : [
              'It breaks down instantly in sunlight and soil within 24 hours',
              'Its crystal proteins are toxic ONLY to caterpillars (Lepidoptera), harmless to bees, birds, and humans',
              'It is diluted with water before application, reducing its toxicity',
              'Government approval means it is safe for all organisms',
            ],
            ans  : 1,
            exp  : 'Bt produces crystal proteins (Cry proteins) that rupture the gut cells of ONLY Lepidoptera caterpillars when ingested. The same proteins are completely harmless to bees, beetles, birds, and humans — this species-specificity makes Bt a cornerstone of organic IPM.',
          },

          {
            type : 'match',
            q    : 'Match each IPM category to its specific tools or methods:',
            pairs: [
              ['Prevention',   'Crop rotation + resistant varieties + farm sanitation'],
              ['Biological',   'Ladybugs, Trichogramma wasps, Bt, Neem oil'],
              ['Physical',     'Pheromone traps, nets, sticky traps, light traps'],
              ['Evaluation',   'Monitoring records, yield data, pest population logs'],
            ],
            exp  : 'IPM layers multiple approaches — prevention reduces baseline pest pressure, biological controls maintain suppression, physical methods target specific pests, and continuous evaluation allows adaptation. No single tool is sufficient; the power is in their integration.',
          },

          {
            type : 'tf',
            q    : 'Pheromone traps attract specific pest species using synthetic copies of their own mating chemicals, trapping them without harming any beneficial insects.',
            ans  : true,
            exp  : 'Pheromone traps are highly species-specific. They use synthetic copies of insect sex pheromones to lure adult pests (especially moths) into traps thinking they\'ve found a mate. Only the target species is attracted — beneficial insects are completely unaffected.',
          },

          {
            type : 'mcq',
            q    : 'In the case study from the book, which biological control agent was successfully used against the Asian citrus psyllid (which spreads citrus greening disease)?',
            opts : [
              'Bacillus thuringiensis (Bt)',
              'Tamarixia radiata (a parasitic wasp)',
              'Trichoderma harzianum',
              'Nuclear Polyhedrosis Virus (NPV)',
            ],
            ans  : 1,
            exp  : 'The book describes the successful deployment of Tamarixia radiata (a tiny parasitic wasp native to Southeast Asia) against the Asian citrus psyllid in California. These wasps lay eggs inside psyllid nymphs, killing them and naturally controlling the spread of citrus greening disease.',
          },
        ],
      },
    ],
  },


  /* ══════════════════════════════════════════════════════
     UNIT 5 — Certification, Markets & Future Trends
     Chapters 6, 16, 18, 19, 24, 25 of the textbook
  ══════════════════════════════════════════════════════ */
  {
    id       : 5,
    emoji    : '📋',
    title    : 'Certification, Markets & Future',
    desc     : "Navigate India's organic certification system and emerging innovations.",
    color    : '#1a4a7a',
    lessons  : [

      /* ── Lesson 5-1 ── */
      {
        id         : '5-1',
        title      : "India's NPOP Certification",
        emoji      : '🇮🇳',
        xpReward   : 30,
        questions  : [

          {
            type    : 'flashcard',
            icon    : '🏛️',
            title   : "NPOP — India's National Organic Standard",
            content : `<strong>NPOP</strong> (National Programme for Organic Production) — established 2001 by India's Ministry of Commerce and Industry.
              <br><br>
              <strong>Implementing body:</strong> APEDA (Agricultural and Processed Food Products Export Development Authority)
              <br><br>
              <strong>Key objectives:</strong>
              <ul style="margin:8px 0 0 16px;line-height:2">
                <li>Establish organic farming and processing standards</li>
                <li>Ensure product authenticity through certification</li>
                <li>Promote through proper labelling (India Organic logo)</li>
                <li>Facilitate organic product exports</li>
              </ul>
              <strong>Conversion period:</strong> 2 years for annual crops · 3 years for perennial crops<br>
              <strong>Buffer zone:</strong> Minimum 3 metres between organic and conventional fields
              <div class="highlight">📋 Documents needed for certification application: PAN card, field map, soil/water analysis, land documents (Chitta), annual cropping pattern, comprehensive production plan from seed to sale.</div>`,
          },

          {
            type : 'mcq',
            q    : 'APEDA is the implementing body for NPOP in India. What does APEDA stand for?',
            opts : [
              'All Products Export Development Authority',
              'Agricultural and Processed Food Products Export Development Authority',
              'Accredited Producers Export and Distribution Authority',
              'Agriculture Policy Evaluation and Development Agency',
            ],
            ans  : 1,
            exp  : 'APEDA (Agricultural and Processed Food Products Export Development Authority) accredits certification bodies, oversees NPOP compliance, and facilitates export certification for Indian organic products to international markets.',
          },

          {
            type : 'mcq',
            q    : 'Under NPOP, how long is the CONVERSION PERIOD before annual crops can receive organic certification?',
            opts : ['6 months', '1 year', '2 years', '5 years'],
            ans  : 2,
            exp  : 'NPOP requires 2 years for annual crops and 3 years for perennial crops. During this period, all organic practices must be followed — but the farmer cannot yet receive certified organic premium prices. This financial gap is why schemes like PKVY provide transition support.',
          },

          {
            type : 'tf',
            q    : 'Under NPOP, certification officers can collect soil, water, and plant samples for testing at any time — and if prohibited chemicals are found, the certification is revoked.',
            ans  : true,
            exp  : 'Yes — the book states: "If any chemicals or toxic substances are detected, the certification will be revoked." Surprise inspections are also possible. This strict enforcement is what makes the India Organic logo meaningful to consumers.',
          },

          {
            type : 'wordsort',
            q    : 'Arrange the 5 steps of the NPOP organic certification process in the correct order:',
            items: [
              '1. Submit application with all required documents',
              '2. Inspector scrutinises and registers the application',
              '3. Annual on-farm inspection with records review',
              '4. Soil/water/plant sampling if malpractice suspected',
              '5. Certificate issued online if farm is fully compliant',
            ],
            correct : [0, 1, 2, 3, 4],
            exp  : 'This process takes approximately 6 months from application to certificate issuance. Annual inspections (and possible surprise inspections) are required every year to MAINTAIN certification — it is not a one-time process.',
          },
        ],
      },

      /* ── Lesson 5-2 ── */
      {
        id         : '5-2',
        title      : 'Organic Markets & Future Trends',
        emoji      : '🚀',
        xpReward   : 35,
        questions  : [

          {
            type    : 'flashcard',
            icon    : '📈',
            title   : 'A Growing Global Market',
            content : `<strong>Global organic market growth:</strong>
              <br>
              $15.2 billion (1999) → <strong>$80 billion (2014)</strong> — more than 5× in 15 years!
              <br>
              Organic farmland: 11 million ha (1999) → <strong>43.7 million ha (2014)</strong>
              <br>
              2.8 million organic producers worldwide (2018)
              <br><br>
              <strong>Emerging innovations (Chapter 25):</strong>
              <ul style="margin:8px 0 0 16px;line-height:2">
                <li>🛰️ <strong>Precision organic farming</strong> — sensors, drones, AI for targeted management</li>
                <li>⛓️ <strong>Blockchain traceability</strong> — tamper-proof farm-to-consumer supply chains</li>
                <li>🌳 <strong>Agroforestry</strong> — trees + crops + livestock in one system</li>
                <li>🔥 <strong>Biochar</strong> — permanent carbon storage + soil improvement</li>
                <li>🌿 <strong>Permaculture</strong> — self-sustaining systems modelled on natural ecosystems</li>
              </ul>
              <div class="highlight">⚠️ Three main barriers to scaling up organic farming: land access · knowledge transfer · market access (Chapter 23)</div>`,
          },

          {
            type : 'mcq',
            q    : 'The global organic market grew from $15.2 billion in 1999 to approximately how much in 2014?',
            opts : ['$30 billion', '$55 billion', '$80 billion', '$120 billion'],
            ans  : 2,
            exp  : 'The global organic market grew from $15.2 billion (1999) to $80 billion (2014) — more than 5× in 15 years. Organic farmland simultaneously grew from 11 million to 43.7 million hectares, driven by consumer demand for health and environmental benefits.',
          },

          {
            type : 'mcq',
            q    : 'Biochar differs from compost in one key way. What unique climate benefit does biochar provide that compost does NOT?',
            opts : [
              'It rapidly releases nitrogen to feed soil bacteria',
              'It permanently stores carbon in soil for hundreds of years, unlike compost which decomposes',
              'It raises soil pH more effectively than lime',
              'It increases rainfall absorption more than any other amendment',
            ],
            ans  : 1,
            exp  : 'Biochar is produced by pyrolysis (burning organic matter without oxygen). Unlike compost which eventually decomposes (releasing carbon back to the atmosphere), biochar\'s stable structure means carbon can remain locked in soil for hundreds to thousands of years — true permanent sequestration.',
          },

          {
            type : 'tf',
            q    : 'The Paramparagat Krishi Vikas Yojana (PKVY) promotes organic farming through a cluster-based approach, helping groups of farmers collectively reduce certification costs.',
            ans  : true,
            exp  : 'PKVY uses a CLUSTER approach — groups of farmers collectively practice organic farming, share certification costs, enable collective marketing, and facilitate knowledge sharing. This model makes organic certification accessible to small and marginal farmers who could not afford it individually.',
          },

          {
            type : 'mcq',
            q    : 'Cost-benefit analysis shows organic farming has higher production costs than conventional farming. What compensates for this economically?',
            opts : [
              'Government direct income support that covers all extra costs',
              'Premium market prices — organic products command above 20% price premium on average',
              'Lower labour costs due to mechanisation',
              'Guaranteed export contracts from EU markets',
            ],
            ans  : 1,
            exp  : 'Research cited in the book (2004–2010) found organic products commanded a premium of above 20% for most products. This premium reflects higher production costs, environmental benefits, and consumers\' willingness to pay for health and sustainability assurances.',
          },
        ],
      },

      /* —— Lesson 5-3 —— */
      {
        id         : '5-3',
        title      : 'Global Standards, Labels & PGS-India',
        emoji      : '🛡️',
        xpReward   : 35,
        questions  : [

          {
            type    : 'flashcard',
            icon    : '📜',
            title   : 'How Certification Builds Market Trust',
            content : `<strong>From Chapters 16 & 24:</strong> certification systems convert organic claims into verifiable trust.
              <br><br>
              <strong>NPOP timeline:</strong> launched in <strong>2000</strong> under APEDA and notified under FTDR Act in <strong>2001</strong>.
              <br>
              NPOP received EU equivalency (EC 2092/91), enabling easier access to European markets for NPOP-certified products.
              <br><br>
              <strong>Label requirements under NPOP include:</strong>
              <ul style="margin:8px 0 0 16px;line-height:2">
                <li>Use of the term “organic” only for certified products</li>
                <li>Certification body certificate number</li>
                <li>India Organic logo</li>
                <li>Producer/processor details</li>
              </ul>
              <strong>PGS-India:</strong> a participatory, peer-review certification model where smallholder groups inspect each other and Regional Councils issue local-market certificates (PGS-Green / PGS-Organic).
              <div class="highlight">🧾 The book also highlights the tradeoff: record-keeping and inspections increase administrative load, but compliance improves access to premium markets.</div>`,
          },

          {
            type : 'mcq',
            q    : 'Which timeline is correct for India’s NPOP according to the textbook?',
            opts : [
              'Launched in 2000 and notified under FTDR Act in 2001',
              'Launched in 1990 and notified in 1991',
              'Launched in 2005 and notified in 2010',
              'Launched and notified in 2014',
            ],
            ans  : 0,
            exp  : 'The chapter states NPOP was launched in 2000 and officially notified under the FTDR Act in 2001.',
          },

          {
            type : 'tf',
            q    : 'NPOP-certified products always require a separate EU organic certification before entering European markets.',
            ans  : false,
            exp  : 'The text notes EU equivalency for NPOP (EC 2092/91), which allows NPOP-certified products easier access to European markets without separate EU certification in that equivalency framework.',
          },

          {
            type : 'match',
            q    : 'Match each term to its correct function:',
            pairs: [
              ['APEDA', 'Implements and administers NPOP systems and accreditation support'],
              ['NPOP', 'India’s national framework for organic production standards and certification'],
              ['India Organic logo', 'Label mark indicating compliance with NPOP standards'],
              ['PGS-India', 'Peer-reviewed certification model for smallholder/local organic systems'],
            ],
            exp  : 'These systems work together: governance (APEDA/NPOP), proof on pack (India Organic logo), and participatory local assurance (PGS-India).',
          },

          {
            type : 'mcq',
            q    : 'Which item is explicitly listed in the chapter as a key NPOP label requirement?',
            opts : [
              'Only crop variety name with no certification reference',
              'Mandatory certificate number from the certification body',
              'Retail MRP only',
              'Farmer Aadhaar number printed publicly',
            ],
            ans  : 1,
            exp  : 'The textbook’s labelling section includes the organic certificate number, India Organic logo, and producer/processor details as core transparency elements.',
          },

          {
            type : 'wordsort',
            q    : 'Arrange the certification journey in the right order:',
            items: [
              '1. Producer submits application to certification system',
              '2. Approved agency/group conducts inspection and verification',
              '3. Records and compliance checks are reviewed',
              '4. Certification body/Regional Council issues certificate',
              '5. Product is marketed with compliant organic labeling',
            ],
            correct : [0, 1, 2, 3, 4],
            exp  : 'Whether under third-party systems or participatory systems, certification follows this logic: apply, inspect, verify records, issue certificate, then label and market.',
          },
        ],
      },
    ],
  },
];


/* ============================================================
   2. ACHIEVEMENTS
   Each achievement has: icon, name, desc, and a check(state)
   function that returns true when the achievement is earned.
   ============================================================ */

const ACHIEVEMENTS = [
  {
    id    : 'first_lesson',
    icon  : '🌱',
    name  : 'First Sprout',
    desc  : 'Complete your very first lesson',
    check : (s) => s.lessonsCompleted >= 1,
  },
  {
    id    : 'five_lessons',
    icon  : '🌿',
    name  : 'Growing Strong',
    desc  : 'Complete 5 lessons',
    check : (s) => s.lessonsCompleted >= 5,
  },
  {
    id    : 'ten_lessons',
    icon  : '🌳',
    name  : 'Forest Farmer',
    desc  : 'Complete 10 lessons',
    check : (s) => s.lessonsCompleted >= 10,
  },
  {
    id    : 'all_lessons',
    icon  : '🌲',
    name  : 'Master Farmer',
    desc  : 'Complete ALL lessons in FarmQuest',
    check : (s) => s.lessonsCompleted >= totalLessons(),
  },
  {
    id    : 'combo_3',
    icon  : '🔥',
    name  : 'On Fire',
    desc  : 'Get 3 correct answers in a row',
    check : (s) => s.maxCombo >= 3,
  },
  {
    id    : 'combo_5',
    icon  : '⚡',
    name  : 'Lightning',
    desc  : 'Get 5 correct answers in a row',
    check : (s) => s.maxCombo >= 5,
  },
  {
    id    : 'perfect_lesson',
    icon  : '💎',
    name  : 'Diamond Farmer',
    desc  : 'Complete a lesson with ZERO mistakes',
    check : (s) => s.perfectLessons >= 1,
  },
  {
    id    : 'xp_200',
    icon  : '⭐',
    name  : 'Star Pupil',
    desc  : 'Earn 200 total XP',
    check : (s) => s.totalXP >= 200,
  },
  {
    id    : 'xp_500',
    icon  : '🏅',
    name  : 'Gold Standard',
    desc  : 'Earn 500 total XP',
    check : (s) => s.totalXP >= 500,
  },
  {
    id    : 'xp_1000',
    icon  : '🏆',
    name  : 'Champion',
    desc  : 'Earn 1000 total XP',
    check : (s) => s.totalXP >= 1000,
  },
  {
    id    : 'unit_1',
    icon  : '📖',
    name  : 'Foundations Scholar',
    desc  : 'Complete all lessons in Unit 1',
    check : (s) => s.unitsCompleted.includes(1),
  },
  {
    id    : 'unit_2',
    icon  : '🔬',
    name  : 'Soil Scientist',
    desc  : 'Complete all lessons in Unit 2',
    check : (s) => s.unitsCompleted.includes(2),
  },
  {
    id    : 'unit_3',
    icon  : '♻️',
    name  : 'Compost Master',
    desc  : 'Complete all lessons in Unit 3',
    check : (s) => s.unitsCompleted.includes(3),
  },
  {
    id    : 'all_units',
    icon  : '👑',
    name  : 'Organic Champion',
    desc  : 'Complete all 5 units',
    check : (s) => s.unitsCompleted.length >= 5,
  },
];


/* ============================================================
   3. DAILY TIPS
   Rotating facts from the textbook, shown in the tip banner.
   ============================================================ */

const DAILY_TIPS = [
  '🌍 One teaspoon of healthy soil contains more microorganisms than there are people on Earth!',
  '🐞 A single ladybug can eat up to 5,000 aphids in its lifetime — nature\'s pest controller!',
  '🌱 Organic soil stores 26% more carbon than conventional soil, helping fight climate change.',
  '🪱 Vermicompost contains actinomycetes at 8× the levels of regular farmyard manure!',
  '🌿 Legumes can fix 40–120 kg of nitrogen per hectare per year — completely free!',
  '💰 The global organic market grew from $15.2 billion (1999) to $80 billion (2014).',
  '⚠️ Nitrous oxide from synthetic fertilisers is 298× more potent than CO₂ as a greenhouse gas!',
  '🐝 Organic farms support 50% more bee species than conventional farms.',
  '🍅 Organic produce can contain up to 68% more antioxidants than conventionally grown food.',
  '📖 Ancient Indian Rig Veda (2500–1500 BC) already described organic manure practices!',
  '🌾 Rye, as a cover crop, releases allelopathic chemicals that chemically suppress weed germination.',
  '🧱 The Nadep composting method (Maharashtra) produces ~3 tonnes of compost per tank in 90–120 days.',
  '☀️ Soil solarization using clear plastic can control 70–100% of parasitic weeds like Orobanche.',
  '🔄 Crop rotation can reduce synthetic nitrogen fertiliser needs by up to 50% when legumes are included.',
  '🏛️ India had over 15,000 certified organic farms and 2.5 million organic hectares in 2004.',
  '🌾 Organic seed standards: annual crops need 1 organic generation; biennial/perennial crops need 2.',
  '📅 India\'s NPOP was launched in 2000 and notified under FTDR Act in 2001.',
  '✅ The India Organic logo signals production, processing, and certification under NPOP standards.',
  '🧪 Neem seed kernel extract, garlic extract, vermiwash, and beejamrutha are cited for organic seed priming.',
  '🔍 In chapter examples, low chlorophyll fluorescence (CF) seed lots showed stronger germination and fewer infections.',
];


/* ============================================================
   4. STATE
   Player progress, persisted to localStorage.
   ============================================================ */

/** Get the active logged-in session from browser storage */
function getActiveSession() {
  try {
    const ls = JSON.parse(localStorage.getItem('orgfarm_session') || 'null');
    if (ls && ls.loggedIn === true && ls.email) return ls;

    const ss = JSON.parse(sessionStorage.getItem('orgfarm_session') || 'null');
    if (ss && ss.loggedIn === true && ss.email) return ss;
  } catch (_) { /* ignore */ }
  return null;
}

/** Get the current user's email from the active session */
function getCurrentUserEmail() {
  const session = getActiveSession();
  return session ? session.email : null;
}

/** Block FarmQuest access until the user signs in */
function requireLoginForFarmQuest() {
  if (getActiveSession()) return true;

  alert('Please log in first to access FarmQuest.');
  window.location.href = 'Login.html';
  return false;
}

/** Get a per-user localStorage key so each account has separate progress */
function getStateKey() {
  const email = getCurrentUserEmail();
  if (email) {
    const safe = email.toLowerCase().replace(/[^a-z0-9]/g, '_');
    return `farmquest_v1_${safe}`;
  }
  return 'farmquest_v1_guest';
}

/** Default state for a new player */
function defaultState() {
  return {
    totalXP           : 0,
    level             : 1,
    streak            : 0,
    gems              : 0,
    lessonsCompleted  : 0,
    perfectLessons    : 0,
    maxCombo          : 0,
    unitsCompleted    : [],       // array of unit IDs (numbers)
    completedLessons  : {},       // { lessonId: { stars, xp } }
    unlockedLessons   : ['1-1'], // lesson IDs the player can attempt
    achievements      : [],       // achievement IDs earned
    lastPlayedDate    : '',       // 'YYYY-MM-DD' for streak tracking
  };
}

/** Load state from localStorage, or return default */
function loadState() {
  try {
    const saved = localStorage.getItem(getStateKey());
    if (saved) {
      return Object.assign(defaultState(), JSON.parse(saved));
    }
  } catch (_) { /* ignore parse errors */ }
  return defaultState();
}

/** Save state to localStorage */
function saveState(state) {
  try {
    localStorage.setItem(getStateKey(), JSON.stringify(state));
  } catch (_) { /* ignore quota errors */ }
}

// The live state object — read and mutate this throughout the app
let STATE = loadState();


/* ============================================================
   5. APP CONTROLLER
   Screen navigation, HUD updates, toast, XP float.
   ============================================================ */

const App = {

  /* ── Screen visibility ── */

  /** Show a screen by ID; hide all others */
  showScreen(id) {
    document.querySelectorAll('.screen').forEach((el) => {
      el.classList.remove('active');
      el.classList.add('hidden');
    });
    const target = document.getElementById(id);
    target.classList.remove('hidden');
    // Slight delay so CSS transition picks up the active class
    requestAnimationFrame(() => target.classList.add('active'));
  },

  showHome() {
    App.showScreen('screen-home');
    App.updateHUD();
    App.renderHome();
    // Mark the Learn button as active
    document.querySelectorAll('.bnav-btn').forEach((b) =>
      b.classList.toggle('active', b.dataset.screen === 'home')
    );
  },

  showAchievements() {
    App.showScreen('screen-achievements');
    App.renderAchievements();
    document.querySelectorAll('.bnav-btn').forEach((b) =>
      b.classList.toggle('active', b.dataset.screen === 'achievements')
    );
  },

  showProgress() {
    App.showScreen('screen-progress');
    App.renderProgress();
    document.querySelectorAll('.bnav-btn').forEach((b) =>
      b.classList.toggle('active', b.dataset.screen === 'progress')
    );
  },

  /* ── HUD (top bar stats) ── */

  updateHUD() {
    // XP bar: progress toward next level (every 150 XP = 1 level)
    const xpPerLevel = 150;
    const xpInLevel  = STATE.totalXP % xpPerLevel;
    const pct        = Math.min((xpInLevel / xpPerLevel) * 100, 100);

    document.getElementById('hud-xp-fill').style.width = `${pct}%`;
    document.getElementById('hud-xp-label').textContent = `${STATE.totalXP} XP`;
    document.getElementById('hud-level-badge').textContent = `Lv ${STATE.level}`;

    document.getElementById('chip-streak').textContent = STATE.streak;
    document.getElementById('chip-gems').textContent   = STATE.gems;

    // Summary stats on home
    const xpEl    = document.getElementById('stat-xp');
    const doneEl  = document.getElementById('stat-done');
    const strEl   = document.getElementById('stat-streak');
    const achEl   = document.getElementById('stat-ach');
    if (xpEl)   xpEl.textContent   = STATE.totalXP;
    if (doneEl) doneEl.textContent = STATE.lessonsCompleted;
    if (strEl)  strEl.textContent  = STATE.streak;
    if (achEl)  achEl.textContent  = STATE.achievements.length;
  },

  /* ── Add XP ── */

  addXP(amount, clickEvent = null) {
    STATE.totalXP += amount;
    STATE.gems    += Math.floor(amount / 20);

    // Level up?
    const newLevel = Math.floor(STATE.totalXP / 150) + 1;
    if (newLevel > STATE.level) {
      STATE.level = newLevel;
      App.toast(`🎉 Level Up! You're now Level ${STATE.level}!`);
    }

    // Show floating +XP at click position
    if (clickEvent) {
      App.showXPFloat(amount, clickEvent.clientX, clickEvent.clientY);
    }

    App.updateHUD();
    saveState(STATE);
  },

  /* ── Show the +XP float animation ── */

  showXPFloat(amount, x, y) {
    const el = document.getElementById('xp-float');
    el.textContent = `+${amount} XP`;
    el.style.left  = `${x - 20}px`;
    el.style.top   = `${y - 20}px`;
    el.classList.remove('animate');
    void el.offsetWidth; // force reflow to restart animation
    el.classList.add('animate');
  },

  /* ── Toast notification ── */

  toast(message, durationMs = 2800) {
    const el = document.getElementById('toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(App._toastTimer);
    App._toastTimer = setTimeout(() => el.classList.remove('show'), durationMs);
  },

};


/* ============================================================
   6. HOME SCREEN
   Renders the unit map and lesson nodes.
   ============================================================ */

function totalLessons() {
  return UNITS.reduce((sum, u) => sum + u.lessons.length, 0);
}

/** Check whether a lesson is already completed */
function lessonIsDone(lessonId) {
  return Boolean(STATE.completedLessons[lessonId]);
}

/** Check whether a lesson is available (unlocked) */
function lessonIsUnlocked(lessonId) {
  return STATE.unlockedLessons.includes(lessonId) || lessonIsDone(lessonId);
}

App.renderHome = function () {
  // Tip banner — rotate by day
  const tipIndex = Math.floor(Date.now() / 86400000) % DAILY_TIPS.length;
  document.getElementById('tip-text').textContent = DAILY_TIPS[tipIndex];

  // Build unit blocks
  const map = document.getElementById('unit-map');
  map.innerHTML = '';

  UNITS.forEach((unit) => {
    const doneLessons  = unit.lessons.filter((l) => lessonIsDone(l.id)).length;
    const totalLes     = unit.lessons.length;
    const progPct      = Math.round((doneLessons / totalLes) * 100);

    // ── Unit wrapper ──
    const block = document.createElement('div');
    block.className = 'unit-block';

    // ── Unit header ──
    block.innerHTML = `
      <div class="unit-header" style="background: linear-gradient(135deg, ${unit.color}18, ${unit.color}08)">
        <div class="unit-header-icon">${unit.emoji}</div>
        <div class="unit-header-text">
          <div class="unit-label">Unit ${unit.id}</div>
          <div class="unit-title">${unit.title}</div>
          <div class="unit-desc">${unit.desc}</div>
        </div>
        <div class="unit-progress-text">${doneLessons}/${totalLes}</div>
      </div>
      <div class="unit-prog-bar">
        <div class="unit-prog-fill" style="width: ${progPct}%"></div>
      </div>
      <div class="lessons-row" id="lessons-row-${unit.id}"></div>
    `;

    map.appendChild(block);

    // ── Lesson nodes ──
    const row = block.querySelector(`#lessons-row-${unit.id}`);

    unit.lessons.forEach((lesson) => {
      const done      = lessonIsDone(lesson.id);
      const unlocked  = lessonIsUnlocked(lesson.id);
      const isPerfect = STATE.completedLessons[lesson.id]?.stars === 3;

      // Determine node state class
      let stateClass;
      if (done && isPerfect)         stateClass = 'perfect';
      else if (done)                 stateClass = 'complete';
      else if (unlocked)             stateClass = 'available';
      else                           stateClass = 'locked';

      // Stars
      const stars = done
        ? (isPerfect ? '⭐⭐⭐' : '⭐⭐☆')
        : '☆☆☆';

      const node = document.createElement('div');
      node.className = 'lesson-node';
      node.innerHTML = `
        <div class="lesson-btn ${stateClass}" title="${lesson.title}">
          ${lesson.emoji}
          ${done ? '<div class="done-badge">✓</div>' : ''}
        </div>
        <div class="lesson-stars">${stars}</div>
        <div class="lesson-name">${lesson.title}</div>
      `;

      // Click only if unlocked
      if (unlocked) {
        node.querySelector('.lesson-btn').addEventListener('click', (e) => {
          App.showXPFloat(0, e.clientX, e.clientY); // just a click feedback
          Lesson.start(unit.id, lesson);
        });
      }

      row.appendChild(node);
    });
  });
};


/* ============================================================
   7. LESSON ENGINE
   Controls the flow of questions within a lesson.
   ============================================================ */

const Lesson = {

  // ── Session variables (reset on each lesson start) ──
  unitId     : null,
  lesson     : null,
  questions  : [],
  qIndex     : 0,
  correct    : 0,
  wrong      : 0,
  combo      : 0,
  maxCombo   : 0,
  answered   : false,

  // Temporary input storage for each question type
  selectedOption   : null,  // MCQ / TF
  slotWords        : [],    // word-sort placed words
  matchLeft        : null,  // match-pairs — selected left item
  matchRight       : null,  // match-pairs — selected right item
  matchedCount     : 0,     // match-pairs — how many pairs completed
  allMatchDone     : false, // match-pairs — all pairs matched correctly

  /* ── Start a lesson ── */

  start(unitId, lesson) {
    Lesson.unitId    = unitId;
    Lesson.lesson    = lesson;
    Lesson.questions = [...lesson.questions]; // copy so we don't mutate data
    Lesson.qIndex    = 0;
    Lesson.correct   = 0;
    Lesson.wrong     = 0;
    Lesson.combo     = 0;
    Lesson.maxCombo  = 0;
    Lesson.answered  = false;

    App.showScreen('screen-lesson');
    Lesson.renderQuestion();

    // Close button
    document.getElementById('btn-lesson-close').onclick = () => {
      if (confirm('Leave this lesson? Your progress will not be saved.')) {
        App.showHome();
      }
    };
  },

  /* ── Render the current question ── */

  renderQuestion() {
    const q = Lesson.questions[Lesson.qIndex];

    // Reset session state
    Lesson.answered       = false;
    Lesson.selectedOption = null;
    Lesson.slotWords      = [];
    Lesson.matchLeft      = null;
    Lesson.matchRight     = null;
    Lesson.matchedCount   = 0;
    Lesson.allMatchDone   = false;

    // Progress bar
    const pct = (Lesson.qIndex / Lesson.questions.length) * 100;
    document.getElementById('lesson-prog-fill').style.width = `${pct}%`;


    // Combo pill
    const comboPill = document.getElementById('combo-pill');
    if (Lesson.combo >= 2) {
      comboPill.textContent = `🔥 ×${Lesson.combo} Combo!`;
      comboPill.classList.add('active');
    } else {
      comboPill.classList.remove('active');
    }

    // Reset footer
    const feedbackPanel = document.getElementById('feedback-panel');
    feedbackPanel.className  = 'feedback-panel';
    document.getElementById('feedback-headline').textContent = '';
    document.getElementById('feedback-detail').textContent   = '';

    const btnCheck = document.getElementById('btn-check');
    btnCheck.textContent = 'Check Answer';
    btnCheck.className   = 'btn-check';
    btnCheck.disabled    = true;
    btnCheck.onclick     = Lesson.checkAnswer;

    // Render question content
    const area = document.getElementById('question-area');
    area.innerHTML = '';
    area.style.animation = 'none';
    void area.offsetWidth;
    area.style.animation = 'fadeUp .35s var(--ease)';

    if      (q.type === 'flashcard') Render.flashcard(q, area);
    else if (q.type === 'mcq')       Render.mcq(q, area);
    else if (q.type === 'tf')        Render.tf(q, area);
    else if (q.type === 'fill')      Render.fill(q, area);
    else if (q.type === 'match')     Render.match(q, area);
    else if (q.type === 'wordsort')  Render.wordsort(q, area);

    // Scroll to top of lesson body
    document.querySelector('.lesson-main').scrollTo({ top: 0, behavior: 'smooth' });
  },

  /* ── Enable the check button ── */

  enableCheck() {
    const btn     = document.getElementById('btn-check');
    btn.disabled  = false;
    btn.className = 'btn-check ready';
  },

  /* ── Check the current answer ── */

  checkAnswer() {
    if (Lesson.answered) return;
    Lesson.answered = true;

    const q       = Lesson.questions[Lesson.qIndex];
    const correct = Checker.evaluate(q);

    const feedbackPanel    = document.getElementById('feedback-panel');
    const feedbackHeadline = document.getElementById('feedback-headline');
    const feedbackDetail   = document.getElementById('feedback-detail');
    const btnCheck         = document.getElementById('btn-check');

    if (correct) {
      // ── Correct ──
      Lesson.correct++;
      Lesson.combo++;
      if (Lesson.combo > Lesson.maxCombo) Lesson.maxCombo = Lesson.combo;

      const xpGain = 10 + (Lesson.combo > 2 ? (Lesson.combo - 2) * 2 : 0);
      App.addXP(xpGain);

      const comboMsg = Lesson.combo >= 3 ? ` 🔥 ${Lesson.combo}× Combo!` : '';
      feedbackHeadline.textContent = `✅ Correct!${comboMsg}`;
      feedbackDetail.textContent   = q.exp || '';
      feedbackPanel.className      = 'feedback-panel show correct';

      btnCheck.textContent = 'Continue →';
      btnCheck.className   = 'btn-check go-correct';

    } else {
      // ── Wrong ──
      Lesson.wrong++;
      Lesson.combo  = 0;

      feedbackHeadline.textContent = '❌ Not quite!';
      feedbackDetail.textContent   = q.exp || '';
      feedbackPanel.className      = 'feedback-panel show wrong';

      btnCheck.textContent = 'Got It →';
      btnCheck.className   = 'btn-check go-wrong';

    }

    btnCheck.disabled = false;
    btnCheck.onclick  = Lesson.advance;
  },

  /* ── Advance to next question or end ── */

  advance() {
    Lesson.qIndex++;
    if (Lesson.qIndex >= Lesson.questions.length) {
      Lesson.end();
    } else {
      Lesson.renderQuestion();
    }
  },

  /* ── End the lesson and show results ── */

  end() {
    const total    = Lesson.questions.length;
    const accuracy = Math.round((Lesson.correct / Math.max(1, total)) * 100);
    const stars    = Lesson.wrong === 0 ? 3 : Lesson.wrong <= 1 ? 2 : 1;
    const xpBonus  = Lesson.wrong === 0 ? 20 : 0;   // perfect bonus
    const xpEarned = Lesson.lesson.xpReward + xpBonus;

    // Update state
    const lessonId = Lesson.lesson.id;

    // Only count if first completion or improvement
    const prevStars = STATE.completedLessons[lessonId]?.stars || 0;
    if (!lessonIsDone(lessonId)) {
      STATE.lessonsCompleted++;
    }

    STATE.completedLessons[lessonId] = { stars, xp: xpEarned };

    if (Lesson.wrong === 0) STATE.perfectLessons++;
    if (Lesson.maxCombo > STATE.maxCombo) STATE.maxCombo = Lesson.maxCombo;

    // Add XP
    App.addXP(xpEarned);

    // Unlock next lesson (within the same unit, then the next unit's first lesson)
    Lesson.unlockNext(Lesson.unitId, lessonId);

    // Check unit completion
    Lesson.checkUnitCompletion(Lesson.unitId);

    // Check achievements
    Lesson.checkAchievements();

    // Streak update
    Lesson.updateStreak();

    saveState(STATE);

    // Show complete screen
    Complete.show(xpEarned, accuracy, Lesson.maxCombo, Lesson.wrong === 0);
  },

  /* ── Unlock the next lesson ── */

  unlockNext(unitId, lessonId) {
    const unit    = UNITS.find((u) => u.id === unitId);
    const index   = unit.lessons.findIndex((l) => l.id === lessonId);
    const nextLesson = unit.lessons[index + 1];

    if (nextLesson && !lessonIsUnlocked(nextLesson.id)) {
      STATE.unlockedLessons.push(nextLesson.id);
    } else if (!nextLesson) {
      // Last lesson of a unit — unlock first lesson of next unit
      const nextUnit = UNITS.find((u) => u.id === unitId + 1);
      if (nextUnit) {
        const first = nextUnit.lessons[0];
        if (!lessonIsUnlocked(first.id)) {
          STATE.unlockedLessons.push(first.id);
        }
      }
    }
  },

  /* ── Check if a unit is fully completed ── */

  checkUnitCompletion(unitId) {
    const unit     = UNITS.find((u) => u.id === unitId);
    const allDone  = unit.lessons.every((l) => lessonIsDone(l.id));
    if (allDone && !STATE.unitsCompleted.includes(unitId)) {
      STATE.unitsCompleted.push(unitId);
      setTimeout(() => App.toast(`🎉 Unit ${unitId} Complete! Well done!`), 1000);
    }
  },

  /* ── Evaluate achievement conditions ── */

  checkAchievements() {
    ACHIEVEMENTS.forEach((ach) => {
      if (!STATE.achievements.includes(ach.id) && ach.check(STATE)) {
        STATE.achievements.push(ach.id);
        setTimeout(() => App.toast(`🏆 Achievement Unlocked: ${ach.name}!`), 1500);
      }
    });
  },

  /* ── Update daily streak ── */

  updateStreak() {
    const today = new Date().toISOString().split('T')[0]; // 'YYYY-MM-DD'
    const last  = STATE.lastPlayedDate;

    if (last === today) return; // already played today

    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    STATE.streak = (last === yesterday) ? STATE.streak + 1 : 1;
    STATE.lastPlayedDate = today;
  },
};


/* ============================================================
   8. QUESTION RENDERERS
   Each renderer creates HTML inside the question area element.
   They also wire up event listeners for interactivity.
   ============================================================ */

const Render = {};


/* ── 8a. Flashcard ── */

Render.flashcard = function (q, area) {
  const card = document.createElement('div');
  card.className = 'flashcard';

  card.innerHTML = `
    <span class="flashcard-icon">${q.icon}</span>
    <h3 class="flashcard-title">${q.title}</h3>
    <div class="flashcard-body">${q.content}</div>
    <p class="flashcard-hint">Take your time to read carefully ✦</p>
    <button class="flashcard-got-it" id="btn-flashcard-got-it">
      ✓ Got it — Continue
    </button>
  `;

  area.appendChild(card);

  // "Got it" acts as a correct answer; no "Check" needed
  document.getElementById('btn-flashcard-got-it').onclick = () => {
    // Give a small XP reward for reading
    App.addXP(5);
    Lesson.combo++;
    if (Lesson.combo > Lesson.maxCombo) Lesson.maxCombo = Lesson.combo;
    Lesson.correct++;
    Lesson.advance();
  };
};


/* ── 8b. Multiple Choice ── */

Render.mcq = function (q, area) {
  // Type badge
  area.innerHTML += `<div class="q-type-badge">🔵 Multiple Choice</div>`;

  // Prompt
  const prompt = document.createElement('p');
  prompt.className = 'q-prompt';
  prompt.textContent = q.q;
  area.appendChild(prompt);

  // Options list
  const optsList = document.createElement('div');
  optsList.className = 'mcq-options';

  q.opts.forEach((text, idx) => {
    const btn = document.createElement('button');
    btn.className = 'mcq-option';
    btn.dataset.index = idx;
    btn.innerHTML = `
      <span class="option-key">${'ABCD'[idx]}</span>
      <span>${text}</span>
    `;

    btn.addEventListener('click', () => {
      if (Lesson.answered) return;
      // Deselect all, select this one
      optsList.querySelectorAll('.mcq-option').forEach((b) =>
        b.classList.remove('selected')
      );
      btn.classList.add('selected');
      Lesson.selectedOption = idx;
      Lesson.enableCheck();
    });

    optsList.appendChild(btn);
  });

  area.appendChild(optsList);
};


/* ── 8c. True / False ── */

Render.tf = function (q, area) {
  area.innerHTML += `<div class="q-type-badge">✅ True or False</div>`;

  const prompt = document.createElement('p');
  prompt.className = 'q-prompt';
  prompt.textContent = q.q;
  area.appendChild(prompt);

  const wrap = document.createElement('div');
  wrap.className = 'tf-wrap';

  ['TRUE', 'FALSE'].forEach((label) => {
    const btn = document.createElement('button');
    const isTrue = label === 'TRUE';
    btn.className = `tf-btn ${isTrue ? 'true-btn' : 'false-btn'}`;
    btn.innerHTML = `
      <span class="tf-icon">${isTrue ? '✅' : '❌'}</span>
      <span>${label}</span>
    `;

    btn.addEventListener('click', () => {
      if (Lesson.answered) return;
      wrap.querySelectorAll('.tf-btn').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      Lesson.selectedOption = isTrue;
      Lesson.enableCheck();
    });

    wrap.appendChild(btn);
  });

  area.appendChild(wrap);
};


/* ── 8d. Fill in the Blank ── */

Render.fill = function (q, area) {
  area.innerHTML += `<div class="q-type-badge">✏️ Fill in the Blank</div>`;

  const prompt = document.createElement('p');
  prompt.className = 'q-prompt';
  prompt.textContent = q.q;
  area.appendChild(prompt);

  // Show the sentence with a blank input inside a styled box
  const wrap = document.createElement('div');
  wrap.className = 'fill-wrap';
  wrap.innerHTML = `
    <span>Your answer:</span>
    <input
      type="text"
      class="fill-blank-input"
      id="fill-input"
      placeholder="type here…"
      autocomplete="off"
      spellcheck="false"
    />
  `;

  area.appendChild(wrap);

  // Enable check when user types something
  const input = wrap.querySelector('#fill-input');
  input.addEventListener('input', () => {
    const hasValue = input.value.trim().length > 0;
    if (hasValue) Lesson.enableCheck();
    else {
      document.getElementById('btn-check').disabled = true;
      document.getElementById('btn-check').className = 'btn-check';
    }
  });

  // Allow Enter key to submit
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !document.getElementById('btn-check').disabled) {
      Lesson.checkAnswer();
    }
  });

  setTimeout(() => input.focus(), 300);
};


/* ── 8e. Match Pairs ── */

Render.match = function (q, area) {
  area.innerHTML += `<div class="q-type-badge">🔗 Match Pairs</div>`;

  const prompt = document.createElement('p');
  prompt.className = 'q-prompt';
  prompt.textContent = q.q;
  area.appendChild(prompt);

  // Shuffle right-side items for the challenge
  const leftItems  = q.pairs.map((p) => p[0]);
  const rightItems = [...q.pairs.map((p) => p[1])].sort(() => Math.random() - 0.5);

  const grid = document.createElement('div');
  grid.className = 'match-grid';

  // Column headers
  grid.innerHTML = `
    <div>
      <div class="match-col-label">Select from here…</div>
      <div id="match-left-col"></div>
    </div>
    <div>
      <div class="match-col-label">…then match here</div>
      <div id="match-right-col"></div>
    </div>
  `;

  area.appendChild(grid);

  const leftCol  = grid.querySelector('#match-left-col');
  const rightCol = grid.querySelector('#match-right-col');

  // Left column items
  leftItems.forEach((text) => {
    const item = document.createElement('div');
    item.className = 'match-item';
    item.dataset.side  = 'left';
    item.dataset.value = text;
    item.textContent   = text;
    item.style.marginBottom = '8px';

    item.addEventListener('click', () => {
      if (Lesson.answered || item.classList.contains('matched')) return;

      // Deselect other left items
      leftCol.querySelectorAll('.match-item').forEach((i) =>
        i.classList.remove('selected-item')
      );
      item.classList.add('selected-item');
      Lesson.matchLeft = text;

      // If we already have a right selection, attempt the match
      if (Lesson.matchRight) attemptMatch();
    });

    leftCol.appendChild(item);
  });

  // Right column items
  rightItems.forEach((text) => {
    const item = document.createElement('div');
    item.className = 'match-item';
    item.dataset.side  = 'right';
    item.dataset.value = text;
    item.textContent   = text;
    item.style.marginBottom = '8px';

    item.addEventListener('click', () => {
      if (Lesson.answered || item.classList.contains('matched')) return;

      // Deselect other right items
      rightCol.querySelectorAll('.match-item').forEach((i) =>
        i.classList.remove('selected-item')
      );
      item.classList.add('selected-item');
      Lesson.matchRight = text;

      // If we already have a left selection, attempt the match
      if (Lesson.matchLeft) attemptMatch();
    });

    rightCol.appendChild(item);
  });

  /** Try to match the currently selected left and right items */
  function attemptMatch() {
    const lVal = Lesson.matchLeft;
    const rVal = Lesson.matchRight;

    // Find the correct pair
    const correctPair = q.pairs.find((p) => p[0] === lVal);
    const isCorrect   = correctPair && correctPair[1] === rVal;

    if (isCorrect) {
      // Mark both sides as matched
      grid.querySelectorAll('.match-item').forEach((item) => {
        if (item.dataset.value === lVal || item.dataset.value === rVal) {
          item.classList.add('matched');
          item.classList.remove('selected-item');
        }
      });

      Lesson.matchedCount++;
      Lesson.matchLeft  = null;
      Lesson.matchRight = null;

      // All pairs matched?
      if (Lesson.matchedCount === q.pairs.length) {
        Lesson.allMatchDone = true;
        Lesson.enableCheck();
      }

    } else {
      // Flash wrong on selected items, then clear selection
      grid.querySelectorAll('.selected-item').forEach((item) => {
        item.classList.add('wrong-flash');
        setTimeout(() => {
          item.classList.remove('wrong-flash', 'selected-item');
        }, 600);
      });
      Lesson.matchLeft  = null;
      Lesson.matchRight = null;
    }
  }
};


/* ── 8f. Word Sort ── */

Render.wordsort = function (q, area) {
  area.innerHTML += `<div class="q-type-badge">📋 Word Sort</div>`;

  const prompt = document.createElement('p');
  prompt.className = 'q-prompt';
  prompt.textContent = q.q;
  area.appendChild(prompt);

  // Instruction
  const instr = document.createElement('p');
  instr.className = 'wordsort-instruction';
  instr.textContent = 'Tap items to add them in order. Tap a placed item to remove it.';
  area.appendChild(instr);

  // Answer drop zone
  const answerZone = document.createElement('div');
  answerZone.className = 'wordsort-answer-zone';
  answerZone.id        = 'sort-answer-zone';
  answerZone.innerHTML = '<span class="placeholder-text">Your arrangement will appear here…</span>';
  area.appendChild(answerZone);

  // Word bank (items in shuffled order)
  const shuffled   = [...q.items].sort(() => Math.random() - 0.5);
  const bankWrap   = document.createElement('div');
  bankWrap.className = 'word-bank';
  bankWrap.id        = 'sort-bank';
  area.appendChild(bankWrap);

  shuffled.forEach((text, bankIdx) => {
    const chip = document.createElement('button');
    chip.className     = 'word-chip';
    chip.textContent   = text;
    chip.dataset.text  = text;
    chip.dataset.bankIdx = bankIdx;

    chip.addEventListener('click', () => {
      if (Lesson.answered || chip.classList.contains('used')) return;

      // Add to answer zone
      Lesson.slotWords.push({ text, bankIdx });
      chip.classList.add('used');

      // Refresh answer zone
      refreshAnswerZone();

      // Enable check if all items placed
      if (Lesson.slotWords.length === q.items.length) {
        Lesson.enableCheck();
      }
    });

    bankWrap.appendChild(chip);
  });

  /** Refresh the answer zone with currently placed words */
  function refreshAnswerZone() {
    if (Lesson.slotWords.length === 0) {
      answerZone.innerHTML = '<span class="placeholder-text">Your arrangement will appear here…</span>';
      answerZone.classList.remove('has-words');
      return;
    }

    answerZone.innerHTML = '';
    answerZone.classList.add('has-words');

    Lesson.slotWords.forEach((entry, slotIdx) => {
      const placed = document.createElement('button');
      placed.className   = 'placed-chip';
      placed.textContent = `${entry.text} ✕`;

      placed.addEventListener('click', () => {
        if (Lesson.answered) return;
        // Remove from slots
        Lesson.slotWords.splice(slotIdx, 1);
        // Re-enable the bank chip
        const bankChip = bankWrap.querySelector(`[data-bank-idx="${entry.bankIdx}"]`);
        if (bankChip) bankChip.classList.remove('used');

        refreshAnswerZone();

        // Disable check button if not all placed
        if (Lesson.slotWords.length < q.items.length) {
          document.getElementById('btn-check').disabled = true;
          document.getElementById('btn-check').className = 'btn-check';
        }
      });

      answerZone.appendChild(placed);
    });
  }
};


/* ============================================================
   9. ANSWER CHECKER
   Evaluates whether the user's answer is correct.
   Returns true (correct) or false (wrong).
   ============================================================ */

const Checker = {

  evaluate(q) {
    if      (q.type === 'flashcard') return true; // flashcards are always "correct"
    else if (q.type === 'mcq')       return Checker.mcq(q);
    else if (q.type === 'tf')        return Checker.tf(q);
    else if (q.type === 'fill')      return Checker.fill(q);
    else if (q.type === 'match')     return Checker.match(q);
    else if (q.type === 'wordsort')  return Checker.wordsort(q);
    return false;
  },

  mcq(q) {
    const isCorrect = Lesson.selectedOption === q.ans;

    // Visually mark all options
    document.querySelectorAll('.mcq-option').forEach((btn) => {
      btn.disabled = true;
      const idx    = parseInt(btn.dataset.index, 10);
      if (idx === q.ans)                          btn.classList.add('state-correct');
      else if (idx === Lesson.selectedOption)     btn.classList.add('state-wrong');
    });

    return isCorrect;
  },

  tf(q) {
    const isCorrect = Lesson.selectedOption === q.ans;

    document.querySelectorAll('.tf-btn').forEach((btn) => {
      btn.disabled = true;
    });

    // Mark the selected button
    const selected = document.querySelector('.tf-btn.selected');
    if (selected) {
      selected.classList.add(isCorrect ? 'state-correct' : 'state-wrong');
    }

    // If wrong, show the correct answer too
    if (!isCorrect) {
      const correctSel = q.ans ? '.true-btn' : '.false-btn';
      const correctBtn = document.querySelector(correctSel);
      if (correctBtn) correctBtn.classList.add('state-correct');
    }

    return isCorrect;
  },

  fill(q) {
    const input     = document.getElementById('fill-input');
    const userVal   = (input?.value || '').trim().toLowerCase();
    const expected  = q.blank.toLowerCase();
    const isCorrect = userVal === expected;

    if (input) {
      input.disabled  = true;
      input.className = `fill-blank-input ${isCorrect ? 'correct' : 'wrong'}`;
      if (!isCorrect) {
        // Show the correct answer
        input.value = q.blank;
        input.className = 'fill-blank-input correct';
      }
    }

    return isCorrect;
  },

  match(q) {
    // All pairs must have been matched through the interactive UI
    return Lesson.allMatchDone;
  },

  wordsort(q) {
    // Compare placed word texts to correct order
    const placedTexts  = Lesson.slotWords.map((s) => s.text);
    const correctTexts = q.correct.map((idx) => q.items[idx]);

    const isCorrect = JSON.stringify(placedTexts) === JSON.stringify(correctTexts);

    // Visual feedback — colour placed chips
    const zone = document.getElementById('sort-answer-zone');
    if (zone) {
      zone.querySelectorAll('.placed-chip').forEach((chip, i) => {
        const wasCorrect = placedTexts[i] === correctTexts[i];
        chip.style.background = wasCorrect
          ? 'var(--c-green)'
          : 'var(--c-coral)';
        chip.style.pointerEvents = 'none';
      });
    }

    return isCorrect;
  },
};


/* ============================================================
   10. COMPLETE SCREEN
   ============================================================ */

const Complete = {

  show(xpEarned, accuracy, bestCombo, isPerfect) {
    // Set result values
    document.getElementById('res-xp').textContent     = `+${xpEarned}`;
    document.getElementById('res-acc').textContent    = `${accuracy}%`;
    document.getElementById('res-combo').textContent  = bestCombo;

    // Title and trophy based on performance
    if (isPerfect) {
      document.getElementById('complete-trophy').textContent = '🏆';
      document.getElementById('complete-title').textContent  = 'Perfect Lesson!';
      document.getElementById('complete-sub').textContent    = 'Flawless — not a single mistake!';
      Complete.launchConfetti();
    } else if (accuracy >= 70) {
      document.getElementById('complete-trophy').textContent = '⭐';
      document.getElementById('complete-title').textContent  = 'Lesson Complete!';
      document.getElementById('complete-sub').textContent    = 'Great work — keep practising!';
    } else {
      document.getElementById('complete-trophy').textContent = '🌱';
      document.getElementById('complete-title').textContent  = 'Lesson Done!';
      document.getElementById('complete-sub').textContent    = 'Try again to improve your score!';
    }

    App.showScreen('screen-complete');

    // Button: continue to home
    document.getElementById('btn-complete-continue').onclick = () => {
      App.showHome();
    };

    // Button: retry the same lesson
    document.getElementById('btn-complete-retry').onclick = () => {
      Lesson.start(Lesson.unitId, Lesson.lesson);
    };
  },

  launchConfetti() {
    const zone   = document.getElementById('confetti-zone');
    zone.innerHTML = '';
    const colours = ['#3d7a35','#b8860b','#2563a8','#c0392b','#f59e0b','#7c3aed','#16a34a'];

    for (let i = 0; i < 70; i++) {
      const confetto   = document.createElement('div');
      confetto.className = 'confetto';

      const size     = 6 + Math.random() * 8;
      const colour   = colours[Math.floor(Math.random() * colours.length)];
      const duration = 1.5 + Math.random() * 2;
      const delay    = Math.random() * 0.8;

      confetto.style.cssText = `
        left: ${Math.random() * 100}%;
        top: -15px;
        width: ${size}px;
        height: ${size}px;
        background: ${colour};
        border-radius: ${Math.random() > 0.5 ? '50%' : '3px'};
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
      `;

      zone.appendChild(confetto);
    }
  },
};


/* ============================================================
   11. ACHIEVEMENTS SCREEN
   ============================================================ */

App.renderAchievements = function () {
  const grid = document.getElementById('ach-grid');
  grid.innerHTML = '';

  ACHIEVEMENTS.forEach((ach) => {
    const unlocked = STATE.achievements.includes(ach.id);

    const card = document.createElement('div');
    card.className = `ach-card${unlocked ? ' unlocked' : ''}`;
    card.innerHTML = `
      <span class="ach-icon">${ach.icon}</span>
      <div class="ach-name">${ach.name}</div>
      <div class="ach-desc">${ach.desc}</div>
      <div class="ach-status">${unlocked ? '✓ Unlocked' : '🔒 Locked'}</div>
    `;

    grid.appendChild(card);
  });
};


/* ============================================================
   12. PROGRESS SCREEN
   ============================================================ */

App.renderProgress = function () {
  const container = document.getElementById('progress-content');
  container.innerHTML = '';

  UNITS.forEach((unit) => {
    const done  = unit.lessons.filter((l) => lessonIsDone(l.id)).length;
    const total = unit.lessons.length;
    const pct   = total > 0 ? Math.round((done / total) * 100) : 0;

    const row = document.createElement('div');
    row.className = 'progress-unit-row';
    row.innerHTML = `
      <div class="progress-unit-name">
        ${unit.emoji} Unit ${unit.id}: ${unit.title}
      </div>
      <div class="progress-bar-row">
        <div class="progress-track">
          <div class="progress-fill" style="width: ${pct}%"></div>
        </div>
        <div class="progress-pct">${done}/${total}</div>
      </div>
    `;

    container.appendChild(row);
  });

  // Overall stats
  const totalLes   = totalLessons();
  const totalDone  = STATE.lessonsCompleted;
  const overallPct = Math.round((totalDone / totalLes) * 100);

  container.innerHTML += `
    <div class="progress-unit-row" style="margin-top:20px;background:var(--c-green-light);border-color:rgba(61,122,53,.25)">
      <div class="progress-unit-name" style="color:var(--c-forest)">🌿 Overall Progress</div>
      <div class="progress-bar-row">
        <div class="progress-track">
          <div class="progress-fill" style="width:${overallPct}%"></div>
        </div>
        <div class="progress-pct">${overallPct}%</div>
      </div>
      <div style="font-size:.8rem;color:var(--c-text-muted);margin-top:8px">
        ${totalDone} of ${totalLes} lessons done · ${STATE.totalXP} XP · Level ${STATE.level}
      </div>
    </div>
  `;
};


/* ============================================================
   15. INIT
   Wire up the welcome screen button and launch the app.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  if (!requireLoginForFarmQuest()) return;

  /* ── Welcome "Begin" button ── */
  const startButton = document.getElementById('btn-welcome-start');
  if (startButton) {
    startButton.addEventListener('click', (event) => {
      if (!requireLoginForFarmQuest()) {
        event.preventDefault();
        return;
      }

      // Activate FarmQuest mode (hides OrgFarm navbar)
      document.body.classList.add('farmquest-active');
      // Animate out the welcome screen, then show home
      const welcome = document.getElementById('screen-welcome');
      welcome.style.transition = 'opacity .6s ease, transform .6s ease';
      welcome.style.opacity    = '0';
      welcome.style.transform  = 'scale(.96)';

      setTimeout(() => App.showHome(), 600);
    });
  }

  /* ── Apply initial HUD state for returning players ── */
  App.updateHUD();

});
