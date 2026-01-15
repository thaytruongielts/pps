
export const READING_PASSAGE = `Paragraph A Plastic is everywhere. It is in the packaging of the food we eat, the fibers of the clothes we wear, the cars we drive, and the devices we use to communicate. Since its mass production began in the 1950s, plastic has revolutionized modern life, offering convenience, affordability, and durability. However, this miracle material has a dark side. The very quality that makes plastic so useful—its resistance to degradation—has turned it into an environmental nightmare. Unlike natural materials such as wood or paper, which decompose relatively quickly, plastic can persist in the environment for hundreds, if not thousands, of years.

Paragraph B The scale of the problem is staggering. Researchers estimate that over 8.3 billion tons of plastic have been produced to date. Of this, only about 9% has been recycled. The vast majority ends up in landfills or, worse, the natural environment. Each year, roughly 8 million tons of plastic waste escapes into the oceans from coastal nations. This is equivalent to setting five garbage bags full of trash on every foot of coastline around the world. Once in the ocean, plastic breaks down into smaller fragments called microplastics, which are ingested by marine life, eventually entering the human food chain.

Paragraph C The impact on wildlife is devastating. Sea turtles often mistake plastic bags for jellyfish, their favorite food, leading to intestinal blockages and starvation. Seabirds are found with stomachs full of plastic caps and lighters. But the threat is not just physical; it is chemical. Plastics often contain additives to make them flexible or fire-resistant, and these chemicals can leach into the water or the bodies of organisms. Furthermore, plastic debris acts as a magnet for other toxic pollutants in the water, concentrating them to dangerous levels.

Paragraph D Despite the grim statistics, there is a growing global movement to address the plastic crisis. Governments are implementing bans on single-use plastics like straws and bags. Innovations in biodegradable materials, derived from plants like corn or seaweed, are offering potential alternatives. Moreover, the concept of a "circular economy" is gaining traction. In a circular economy, products are designed to be reused, repaired, or recycled, rather than thrown away. This shift requires not just technological solutions but a fundamental change in consumer behavior and industrial design.

Paragraph E One of the most promising yet challenging areas is plastic recycling. Traditional mechanical recycling, where plastic is washed and melted down, degrades the quality of the material, limiting the number of times it can be reused. However, chemical recycling technologies are emerging that can break plastic down into its original molecular building blocks, allowing it to be "reborn" as high-quality plastic infinitely. While currently expensive and energy-intensive, these technologies could be a game-changer if they can be scaled up sustainably.

Paragraph F Ultimately, solving the plastic pollution problem requires a multi-faceted approach. Clean-up efforts, such as the massive systems deployed to collect trash from the Great Pacific Garbage Patch, are necessary to deal with the legacy waste. However, "turning off the tap" of new plastic production is arguably more critical. This involves strict regulations on manufacturers, forcing them to take responsibility for the entire lifecycle of their products.

Paragraph G The road ahead is long, and the clock is ticking. The decisions made in the next decade will determine whether our oceans remain teeming with life or become a soup of synthetic debris. It is a test of human ingenuity and collective will. We invented plastic, and now we must invent a way to live without being buried by it.`;

export const QUESTIONS = [
  // Part 1: Matching (1-5)
  { id: 1, type: 'matching', question: 'Paragraph A', correctAnswer: 'vi' },
  { id: 2, type: 'matching', question: 'Paragraph B', correctAnswer: 'v' },
  { id: 3, type: 'matching', question: 'Paragraph C', correctAnswer: 'i' },
  { id: 4, type: 'matching', question: 'Paragraph E', correctAnswer: 'ii' },
  { id: 5, type: 'matching', question: 'Paragraph F', correctAnswer: 'iv' },
  // Part 2: Choice (6-10)
  { id: 6, type: 'choice', question: 'According to the text, why is plastic considered an "environmental nightmare"?', options: ['It is too expensive to produce.', 'It is difficult to mold into different shapes.', 'It is extremely resistant to natural degradation.', 'It releases toxic smoke when produced.'], correctAnswer: 'C' },
  { id: 7, type: 'choice', question: 'What statistic is mentioned regarding plastic recycling?', options: ['Over half of all plastic ever made has been recycled.', 'About 9% of all plastic produced has been recycled.', '8 million tons of plastic are recycled annually.', 'Recycling rates are higher in coastal nations.'], correctAnswer: 'B' },
  { id: 8, type: 'choice', question: 'Why do sea turtles eat plastic bags?', options: ['They are attracted to the bright colors.', 'They confuse the bags with jellyfish.', 'The plastic smells like food to them.', 'They use the bags for building nests.'], correctAnswer: 'B' },
  { id: 9, type: 'choice', question: 'What is a "circular economy" as described in the text?', options: ['An economy based solely on plastic production.', 'A system where goods are designed for reuse and recycling.', 'A global trade network for waste disposal.', 'The financial cycle of oil companies.'], correctAnswer: 'B' },
  { id: 10, type: 'choice', question: 'What is the main disadvantage of traditional mechanical recycling mentioned?', options: ['It is too toxic for workers.', 'It cannot handle colored plastics.', 'It lowers the quality of the plastic material.', 'It requires more water than chemical recycling.'], correctAnswer: 'C' },
  // Part 3: True False (11-15)
  { id: 11, type: 'true-false', question: 'Plastic production has decreased significantly since the 1950s.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], correctAnswer: 'FALSE' },
  { id: 12, type: 'true-false', question: 'Microplastics can eventually end up being eaten by humans.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], correctAnswer: 'TRUE' },
  { id: 13, type: 'true-false', question: 'Biodegradable materials made from seaweed are currently cheaper than traditional plastic.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], correctAnswer: 'NOT GIVEN' },
  { id: 14, type: 'true-false', question: 'Chemical recycling allows plastic to be recycled an infinite number of times without losing quality.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], correctAnswer: 'TRUE' },
  { id: 15, type: 'true-false', question: 'The Great Pacific Garbage Patch has been completely cleaned up by recent technologies.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], correctAnswer: 'FALSE' },
  // Part 4: Gap Filling (16-20)
  { id: 16, type: 'gap-fill', question: 'While clean-up efforts are important for removing (16) __________, it is even more distinct to stop the production of new plastic.', correctAnswer: 'legacy waste' },
  { id: 17, type: 'gap-fill', question: 'This approach necessitates strict (17) __________ on manufacturers.', correctAnswer: 'regulations' },
  { id: 18, type: 'gap-fill', question: 'Additionally, we are seeing a rise in the use of (18) __________ materials derived from plants.', correctAnswer: 'biodegradable' },
  { id: 19, type: 'gap-fill', question: 'A major shift in perspective is the move towards a (19) __________, where items are reused rather than discarded.', correctAnswer: 'circular economy' },
  { id: 20, type: 'gap-fill', question: 'The future depends on human (20) __________ and our determination to fix the mess we have created.', correctAnswer: 'ingenuity' },
];

export const MATCHING_HEADINGS = [
  { key: 'i', val: 'The biological and chemical dangers to animals' },
  { key: 'ii', val: 'A potential technological breakthrough in recycling' },
  { key: 'iii', val: 'The historical origin of plastic production' },
  { key: 'iv', val: 'The necessity of stopping plastic at the source' },
  { key: 'v', val: 'The overwhelming quantity of plastic waste' },
  { key: 'vi', val: 'The dual nature of plastic: useful but persistent' },
  { key: 'vii', val: 'The economic benefits of plastic production' },
  { key: 'viii', val: 'Global strategies and shifting mindsets' }
];
