// Stable demo ID scheme: PREFIX-NNNN. Seed data hand-assigns numbers; records
// created at runtime (via forms) get the next free number per prefix so IDs
// never collide with seeded ones.

const PREFIX_RANGES: Record<string, number> = {
  V: 1001,
  N: 100,
  D: 10,
  C: 20,
  R: 20,
  A: 2000,
  CT: 1000,
  DOC: 3000,
  LS: 1,
  HB: 1000,
  IA: 50,
};

export function nextId(prefix: keyof typeof PREFIX_RANGES, existingIds: string[]): string {
  const nums = existingIds
    .filter((id) => id.startsWith(prefix + "-"))
    .map((id) => parseInt(id.slice(prefix.length + 1), 10))
    .filter((n) => !Number.isNaN(n));
  const max = nums.length ? Math.max(...nums) : PREFIX_RANGES[prefix] - 1;
  return `${prefix}-${max + 1}`;
}
