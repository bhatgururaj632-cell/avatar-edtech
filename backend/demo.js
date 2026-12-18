const lessons = [
  [/deadlock/i, "Two students each hold a lab tool the other needs and neither will put theirs down. That is a deadlock. It requires mutual exclusion, hold and wait, no preemption, and circular wait. A fixed order for requesting resources breaks circular wait.\n\nQuick check: Which condition does a fixed resource order break?"],
  [/recursion|call stack/i, "A recursive call places a new frame on the call stack. Each frame stores its own arguments and waits for the call it made. At the base case, calls return in reverse order.\n\nQuick check: What happens if a recursive function never reaches its base case?"],
  [/big.o|complexity/i, "At n = 1,024, n² is 1,048,576, while n log₂ n is only 10,240. Comparing every pair takes quadratic work; splitting and merging once at each level is a typical n log n pattern.\n\nQuick check: What happens to n² when n doubles?"],
  [/ohm|voltage divider/i, "Ohm’s law is V = IR. With 12 V across a 6 Ω resistor, the current is 2 A. For two series resistors, the voltage across the second is V_in × R₂/(R₁ + R₂) when the output is unloaded.\n\nQuick check: If resistance doubles and voltage stays fixed, what happens to the current?"],
];
const schoolLessons = [
  [/photosynth|how (do|does) (green )?plants (make|prepare) (their )?food/i, "Photosynthesis", "Green plants use light energy to turn carbon dioxide and water into glucose. Oxygen is released. Chlorophyll in the leaves absorbs light.\nWord equation: carbon dioxide + water → glucose + oxygen (with light and chlorophyll)."],
  [/respiration|why do (we|humans) breathe/i, "Respiration", "Cellular respiration releases usable energy from glucose. In aerobic respiration, cells use oxygen and produce carbon dioxide and water. Breathing moves air; respiration is a chemical process inside cells."],
  [/water cycle|how (does it rain|is rain formed)/i, "Water cycle", "Sunlight causes water to evaporate. Water vapour cools and condenses into tiny droplets that form clouds. Droplets can fall as precipitation, and water collects or flows back to rivers and seas."],
  [/\bcell\b|cellular organelles/i, "Cells", "A cell is the basic structural and functional unit of life. The cell membrane controls what enters and leaves. Many cells have a nucleus that contains most of their DNA."],
  [/\b(?:dna|heredity|genes|genetics|chromosomes)\b/i, "Heredity", "DNA carries genetic information. A gene is a section of DNA that helps determine a characteristic. We inherit versions of genes from our biological parents, and the environment can also influence traits."],
  [/\b(?:ecosystem|food chain|food web|producer|decomposer)\b/i, "Ecosystems", "An ecosystem includes living organisms and their physical surroundings. Producers like plants capture energy. Consumers get energy by eating, and decomposers return nutrients to the environment. A food-chain arrow points in the direction energy moves."],
  [/\b(?:heart|circulation|blood flow)\b/i, "Circulation", "The heart pumps blood. Its right side sends blood to the lungs to pick up oxygen; its left side sends oxygen-rich blood to the rest of the body. Blood brings oxygen and nutrients to cells."],
  [/\b(?:digest|digestion|digestive system)\b/i, "Digestion", "Digestion breaks food into smaller substances the body can absorb. It starts in the mouth, continues in the stomach, and most nutrient absorption happens in the small intestine."],
  [/\b(?:gravity|gravitational force|why do objects fall)\b/i, "Gravity", "Gravity is the attraction between objects with mass. Earth’s gravity pulls nearby objects toward its centre. Near Earth’s surface and ignoring air resistance, falling objects accelerate at about 9.8 m/s²."],
  [/\b(?:newton[’\x27]?s (?:(?:first|second|third) )?laws?|laws? of motion|inertia|f ?= ?ma)\b/i, "Newton’s laws", "First: motion stays the same unless a net force acts. Second: net force equals mass × acceleration (F = ma). Third: when one object pushes another, the second pushes back with equal force in the opposite direction, on the first object."],
  [/\b(?:velocity|speed|acceleration)\b/i, "Motion", "Average speed = total distance ÷ time. Velocity includes direction. Average acceleration = change in velocity ÷ time. Example: travelling 60 km in two hours gives an average speed of 30 km/h."],
  [/\b(?:reflection|refraction|mirror|light bends)\b/i, "Light", "Reflection is light bouncing off a surface. Refraction is a change in light’s direction when it travels between materials at an angle, because its speed changes. A straw in water can look bent because of refraction."],
  [/\b(?:sound|sound waves?|pitch|echo)\b/i, "Sound", "Sound comes from vibrations that travel as waves through a material such as air or water. Higher frequency means higher pitch. Sound can’t travel through a vacuum. An echo is reflected sound."],
  [/\b(?:electric current|electricity|circuit|voltage|resistance)\b/i, "Electric circuits", "Current is the rate of flow of electric charge. Voltage is energy transferred per unit charge, and resistance opposes current. A closed path is needed for steady current in a simple circuit."],
  [/\b(?:kinetic|potential energy|conservation of energy)\b/i, "Energy", "Kinetic energy is energy of motion. Gravitational potential energy depends on height. As a ball falls, gravitational potential energy decreases while kinetic energy increases. Energy is transferred or transformed, not destroyed."],
  [/\b(?:mass and weight|weight and mass|mass vs\.? weight)\b/i, "Mass and weight", "Mass is measured in kilograms. Weight is the force of gravity on an object, measured in newtons. Weight = mass × gravitational field strength. Your mass is the same on Earth and the Moon, but your weight is smaller on the Moon."],
  [/\b(?:acid|acids|bases|alkali|neutralisation|neutralization|ph scale|litmus)\b/i, "Acids and bases", "At room temperature, pH below 7 is acidic, 7 is neutral, and above 7 is basic. An acid turns blue litmus red; a base turns red litmus blue. An acid and a base can neutralise each other."],
  [/\b(?:atom|atoms|molecule|molecules|atomic number|protons?|electrons?|neutrons?)\b/i, "Atoms and molecules", "An atom has a nucleus with protons and usually neutrons, surrounded by electrons. Atomic number is the number of protons. A molecule is made of bonded atoms, like the two hydrogen atoms and one oxygen atom in water."],
  [/\b(?:physical change|chemical change|chemical reaction|rusting)\b/i, "Physical and chemical change", "A physical change changes the form or state without making a new substance, like ice melting. A chemical change produces new substances, like iron forming rust."],
  [/\b(?:periodic table|periods and groups)\b/i, "Periodic table", "The periodic table arranges elements by atomic number. Horizontal rows are periods and vertical columns are groups. Elements in many groups share similar chemical properties."],
  [/pythagor|right.angled triangle/i, "Pythagoras’ theorem", "In a right-angled triangle, a² + b² = c², where c is the hypotenuse. Example: if the shorter sides are 3 and 4, c² = 9 + 16 = 25, so c = 5."],
  [/\b(?:quadratic|discriminant)\b/i, "Quadratic equations", "A quadratic is ax² + bx + c = 0 with a ≠ 0. Its solutions are x = (−b ± √(b² − 4ac)) ÷ (2a). For x² − 5x + 6 = 0, factor as (x − 2)(x − 3) = 0, so x is 2 or 3."],
  [/\b(?:linear equation|solve for x|unknown variable)\b/i, "Linear equations", "Keep both sides equal by doing the same operation to both. For 2x + 3 = 11, subtract 3 from both sides to get 2x = 8, then divide both sides by 2 to get x = 4."],
  [/\b(?:percentages?|per cent)\b/i, "Percentages", "Percent means out of 100. To find 15% of 200, calculate 15 ÷ 100 × 200 = 30. To write 3 out of 4 as a percentage, calculate 3 ÷ 4 × 100 = 75%."],
  [/\b(?:fraction|fractions|numerator|denominator)\b/i, "Fractions", "A fraction shows a number of equal parts. The numerator tells how many parts you have; the denominator tells how many equal parts make a whole. To add 1/2 + 1/4, write 1/2 as 2/4, then add to get 3/4."],
  [/\b(?:hcf|gcd|lcm|least common multiple|highest common factor)\b/i, "HCF and LCM", "The HCF is the largest factor shared by the numbers. The LCM is the smallest positive multiple they share. For 12 and 18, the HCF is 6 and the LCM is 36."],
  [/\b(?:probability|coin toss|chance of rolling)\b/i, "Probability", "If all outcomes are equally likely, probability = favourable outcomes ÷ possible outcomes. A fair six-sided die has three even outcomes (2, 4, 6), so the probability of rolling an even number is 3/6 or 1/2."],
  [/(?:\b(?:median|mode in statistics|arithmetic mean|mean in statistics|average)\b|\bmean(?!\s+by)\s+of\b)/i, "Mean, median and mode", "Mean = total ÷ number of values. Median = middle value after sorting (or the mean of the two middle values). Mode = most frequent value. For 1, 2, 2, 3, 7, the mean is 3, median is 2, and mode is 2."],
  [/\b(?:trigonometr\w*|sin cos|tangent ratio)\b/i, "Trigonometry", "In a right triangle, sin θ = opposite ÷ hypotenuse; cos θ = adjacent ÷ hypotenuse; tan θ = opposite ÷ adjacent. Opposite and adjacent are relative to the angle you pick."],
  [/\b(?:arithmetic progression|common difference|arithmetical sequence)\b/i, "Arithmetic progressions", "An arithmetic progression adds the same amount each time. In 3, 7, 11, 15, the common difference is 4. The nth term is a + (n − 1)d, where a is the first term and d is the difference."],
  [/\b(?:circle area|area of a circle|circumference|perimeter of a circle)\b/i, "Circles", "For radius r, the area of a circle is πr² and its circumference is 2πr. If r = 7 cm, the area is 49π cm² and the circumference is 14π cm."],
  [/\b(?:ratio|ratios|proportion)\b/i, "Ratios", "A ratio compares quantities. Simplify 8:12 by dividing both numbers by 4 to get 2:3. A proportion says two ratios are equal, such as 2:3 = 8:12."],
  [/\b(?:simple interest|compound interest)\b/i, "Interest", "Simple interest = principal × annual rate × time, with rate as a decimal and time in years. ₹1,000 at 5% simple interest for two years earns ₹100. With interest compounded annually, the balance after t years is principal × (1 + rate)^t."],
  [/\b(?:parts of speech|noun|pronoun|verb|adjective|adverb)\b/i, "Parts of speech", "A noun names something; a pronoun can replace it. A verb expresses an action or state. An adjective describes a noun. An adverb often tells how, when or where. In ‘The blue bird flew quickly,’ bird is a noun, blue an adjective, flew a verb, and quickly an adverb."],
  [/\b(?:active voice|passive voice)\b/i, "Active and passive voice", "Active: the subject does the action (‘The student solved the problem’). Passive: the subject receives it (‘The problem was solved by the student’). Keep the tense when changing between them."],
  [/\b(?:verb tense|past tense|present tense|future tense)\b/i, "Tenses", "Tense tells when an action happens. Simple present: ‘I study every day.’ Simple past: ‘I studied yesterday.’ A common way to talk about the future: ‘I will study tomorrow.’"],
  [/\b(?:algorithm|flowchart)\b/i, "Algorithms", "An algorithm is a clear sequence of steps to solve a problem. A flowchart is one way to draw those steps. Example: read two numbers, compare them, then display the larger number or say they are equal."],
  [/\b(?:binary|base two|base 2)\b/i, "Binary numbers", "Binary uses only 0 and 1. From right to left the place values are 1, 2, 4, 8 and so on. Binary 1011 equals 8 + 0 + 2 + 1, which is 11 in decimal."],
  [/\b(?:renewable energy|non.renewable|fossil fuels)\b/i, "Energy sources", "Renewable sources are replenished on human timescales, such as sunlight and wind. Non-renewable sources such as coal and petroleum take much longer to form than we take to use them."],
  [/\b(?:democracy|democratic government)\b/i, "Democracy", "In a democracy, people take part in governing, often by electing representatives. Free and fair elections, protection of rights, and accountability help a democracy work."],
  [/\b(?:latitude|longitude|equator)\b/i, "Latitude and longitude", "Latitude measures how far north or south a place is from the equator. Longitude measures how far east or west it is from the prime meridian. Together they identify a place on Earth."],
];

function basicMath(questionText) {
  const q = questionText.trim().replace(/\?$/, "").replace(/^(?:what is|calculate|find)\s+/i, "").trim();
  const percent = q.match(/^(-?\d{1,8}(?:\.\d{1,6})?)\s*(?:%|percent)\s+of\s+(-?\d{1,8}(?:\.\d{1,6})?)$/i);
  if (percent) {
    const [,a,b] = percent;
    return `${a}% of ${b} = ${a} ÷ 100 × ${b} = ${Number((Number(a) * Number(b) / 100).toPrecision(12))}.`;
  }
  const pair = q.match(/^(-?\d{1,8}(?:\.\d{1,6})?)\s*([+\-−×*÷/])\s*(-?\d{1,8}(?:\.\d{1,6})?)$/);
  if (!pair) return null;
  const [,a,op,b] = pair, x = Number(a), y = Number(b);
  if ("/÷".includes(op) && y === 0) return "Division by zero is undefined. There is no number you can multiply by zero to get a nonzero result, and 0 ÷ 0 has no unique answer.";
  const value = op === "+" ? x+y : "-−".includes(op) ? x-y : "*×".includes(op) ? x*y : x/y;
  return `${a} ${op} ${b} = ${Number(value.toPrecision(12))}.`;
}

const question = "Ohm’s Law practice: A 6 Ω resistor has 12 V across it. What current flows?\nA) 0.5 A\nB) 2 A\nC) 6 A\nD) 72 A";
export function demoReply({topic, mode, language, messages}) {
  const last = messages.at(-1)?.content ?? "";
  const greeting = last.split("\n", 1)[0].trim();
  if (/^(?:hi+|hey+|hello+|good (?:morning|afternoon|evening)|hi there|hey there|hello there)[!.,?\s]*$/iu.test(greeting)) {
    return {reply: "Hi! I’m Avatar. Ask me a school question, like ‘How do plants make food?’ or ‘What’s 15% of 200?’"};
  }
  if (language !== "en-IN") return {reply: "The built-in practice examples are in English. Select English to try them. Other languages require a connected AI provider."};
  if (mode === "explain") {
    const direct = basicMath(last);
    if (direct) return {reply: direct};
  }
  const lesson = lessons.find(([pattern]) => pattern.test(last));
  const school = schoolLessons.find(([pattern]) => pattern.test(last));
  if (school && !lesson && mode !== "quiz") {
    const [,title,answer] = school;
    return {reply: mode === "teach-back"
      ? `**Self-check: ${title}**\n\n${answer}\n\nCompare that with your explanation. This mode does not grade your answer automatically.`
      : `**${title}**\n\n${answer}`};
  }
  if (mode === "quiz" && /ohm|voltage divider/i.test(topic)) {
    const choice = last.match(/^(?:option\s+)?([A-D])(?:[).:\s]|$)/i)?.[1]?.toUpperCase();
    const previous = messages.at(-2);
    if (choice && previous?.role === "assistant" && previous.content === question) {
      const correct = choice === "B";
      return {reply: `${correct ? "Correct." : "Not quite."} B is 2 A: I = V/R = 12 V ÷ 6 Ω.`, quizResult: {correct}};
    }
    return {reply: question};
  }
  if (!lesson) return {reply: "I don’t have a prepared answer for that question yet. Try asking about a school topic such as photosynthesis, gravity, fractions, probability, or parts of speech. You can also ask a one-step calculation, such as 15% of 200."};
  if (mode === "teach-back") return {reply: `Self-check (demo, not automatic grading):\n\n${lesson[1]}\n\nTry explaining it in your own words and use the checklist to mark what you covered.`};
  if (mode === "quiz") return {reply: "The demo has one scored starter quiz. Choose the Ohm’s Law card to try it."};
  return {reply: lesson[1]};
}
