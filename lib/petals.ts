/** Fire a rose-petal shower from anywhere on the page (gate opening, scroll unrolling). */
export const PETALS_EVENT = "wedding:petals";

export function releasePetals() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(PETALS_EVENT));
}
