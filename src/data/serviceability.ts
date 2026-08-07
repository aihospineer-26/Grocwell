/* Launch market is Delhi only. Delhi proper is the 110001–110096 pincode block.
   Widening to NCR later means adding ranges here, not touching call sites. */
const SERVICEABLE_RANGES: { from: number; to: number; area: string }[] = [
  { from: 110001, to: 110096, area: 'Delhi' },
];

export const SERVICE_AREA_LABEL = 'Delhi';

export function isServiceablePincode(pincode: string): boolean {
  const digits = pincode.trim();
  if (!/^\d{6}$/.test(digits)) return false;
  const value = Number(digits);
  return SERVICEABLE_RANGES.some(r => value >= r.from && value <= r.to);
}

export function validatePincode(pincode: string): string | null {
  const digits = pincode.trim();
  if (!/^\d{6}$/.test(digits)) return 'Enter a valid 6-digit pincode';
  if (!isServiceablePincode(digits)) {
    return `We don't deliver to ${digits} yet — we're currently ${SERVICE_AREA_LABEL} only`;
  }
  return null;
}
