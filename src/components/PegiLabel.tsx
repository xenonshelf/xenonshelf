/** The ages PEGI rates at, each with its label in public/brand/pegi. */
const AGES = [3, 7, 12, 16, 18];

/** The PEGI age label as printed on a box: the official artwork (from Wikimedia Commons, where
    it is in the public domain; PEGI is a trademark of PEGI S.A.), shown to tell a game's rating. */
export function PegiLabel({ age, className = '' }: { age: number; className?: string }) {
  if (!AGES.includes(age)) return null;
  return <img src={`./brand/pegi/${age}.svg`} alt="" draggable={false} className={`pegi-label ${className}`} />;
}
