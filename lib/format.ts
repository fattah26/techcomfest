export const digitsOnly = (v: string) => v.replace(/\D/g, "");

/** "18000" → "18.000" */
export function formatThousands(v: string) {
  const d = digitsOnly(v);
  return d ? Number(d).toLocaleString("id-ID") : "";
}

/** "18.000" → 18000 */
export const parseNumber = (v: string) => Number(digitsOnly(v));