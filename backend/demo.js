const lessons = [
  [/deadlock/i, "Two students each hold a lab tool the other needs and neither will put theirs down. That is a deadlock. It requires mutual exclusion, hold and wait, no preemption, and circular wait. A fixed order for requesting resources breaks circular wait.\n\nQuick check: Which condition does a fixed resource order break?"],
  [/recursion|call stack/i, "A recursive call places a new frame on the call stack. Each frame stores its own arguments and waits for the call it made. At the base case, calls return in reverse order.\n\nQuick check: What happens if a recursive function never reaches its base case?"],
  [/big.o|complexity/i, "At n = 1,024, n² is 1,048,576, while n log₂ n is only 10,240. Comparing every pair takes quadratic work; splitting and merging once at each level is a typical n log n pattern.\n\nQuick check: What happens to n² when n doubles?"],
  [/ohm|voltage divider/i, "Ohm’s law is V = IR. With 12 V across a 6 Ω resistor, the current is 2 A. For two series resistors, the voltage across the second is V_in × R₂/(R₁ + R₂) when the output is unloaded.\n\nQuick check: If resistance doubles and voltage stays fixed, what happens to the current?"],
];
const question = "Ohm’s Law practice: A 6 Ω resistor has 12 V across it. What current flows?\nA) 0.5 A\nB) 2 A\nC) 6 A\nD) 72 A";
export function demoReply({topic, mode, language, messages}) {
  const last = messages.at(-1)?.content ?? "";
  if (language !== "en-IN") return {reply: "The built-in practice examples are in English. Select English to try them. Other languages require a connected AI provider."};
  const lesson = lessons.find(([pattern]) => pattern.test(topic) || pattern.test(last));
  if (!lesson) return {reply: "This is a built-in demo, not a live AI answer. Try a starter topic: Deadlocks, Recursion, Ohm’s Law, or Big-O."};
  if (mode === "quiz" && /ohm|voltage divider/i.test(topic)) {
    const choice = last.match(/^(?:option\s+)?([A-D])(?:[).:\s]|$)/i)?.[1]?.toUpperCase();
    const previous = messages.at(-2);
    if (choice && previous?.role === "assistant" && previous.content === question) {
      const correct = choice === "B";
      return {reply: `${correct ? "Correct." : "Not quite."} B is 2 A: I = V/R = 12 V ÷ 6 Ω.`, quizResult: {correct}};
    }
    return {reply: question};
  }
  if (mode === "teach-back") return {reply: `Self-check (demo, not automatic grading):\n\n${lesson[1]}\n\nTry explaining it in your own words and use the checklist to mark what you covered.`};
  if (mode === "quiz") return {reply: "The demo has one scored starter quiz. Choose the Ohm’s Law card to try it."};
  return {reply: lesson[1]};
}
