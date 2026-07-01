// QA PAYLOAD — Test 3.7 (force verdict: COMMENT).
// Contains only stylistic / medium-severity issues — NO security or critical
// patterns — so the synthesizer should land on `comment`, not request_changes.
// Target: ~3-4 medium findings (unused var, missing JSDoc, non-idiomatic loop,
// magic number). If the LLM escalates, remove one issue and re-push per the manual.

export function sumEvens(numbers: number[]): number {
  // Unused variable — dead code.
  const unusedTotal = 0;

  // Non-idiomatic C-style loop instead of for..of / reduce.
  let result = 0;
  for (let i = 0; i < numbers.length; i = i + 1) {
    // Magic number 2, no explanation.
    if (numbers[i] % 2 === 0) {
      result = result + numbers[i];
    }
  }
  return result;
}

// Missing JSDoc on an exported function; vague single-letter param name.
export function tx(n: number): number {
  return n * 100;
}
