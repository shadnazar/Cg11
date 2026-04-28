/**
 * Generates 4 product-aware review strings based on a product's name,
 * key ingredients and benefits. Used by the product detail page AND the
 * cart page so every cart line gets contextual testimonials out-of-the-box
 * (works automatically for any newly added product).
 */
export function buildReviewsFor(product) {
  const name = product?.short_name || product?.name || 'this product';
  const ingList = (product?.key_ingredients || '').split(/[+,]/).map(s => s.trim()).filter(Boolean);
  const firstIng = ingList[0] || 'the active formula';
  const secondIng = ingList[1] || firstIng;
  const benefits = (product?.benefits || []).filter(Boolean);
  const firstBenefit = benefits[0] || 'visible results';
  const secondBenefit = benefits[1] || firstBenefit;

  return [
    {
      name: 'Ritika M.', loc: 'Mumbai', r: 5,
      t: `Genuinely impressed with ${name}. Within 2 weeks of daily use I could see ${String(firstBenefit).toLowerCase()} — skin just looks and feels better.`,
      v: true, days: '14 days ago',
    },
    {
      name: 'Sneha K.', loc: 'Bangalore', r: 5,
      t: `The ${firstIng} in this formula actually delivers. I was skeptical, but by week 3 I noticed ${String(secondBenefit).toLowerCase()} and I'm not going back.`,
      v: true, days: '7 days ago',
    },
    {
      name: 'Deepa S.', loc: 'Delhi', r: 4,
      t: `Lightweight, non-greasy, layers beautifully with the rest of my routine. The combination of ${firstIng} and ${secondIng} feels thoughtful — friends noticed the change!`,
      v: true, days: '21 days ago',
    },
    {
      name: 'Ananya R.', loc: 'Chennai', r: 5,
      t: `${name} is now a staple. Great value, clean formula, and Indian-skin-friendly. Love that it targets ${String(firstBenefit).toLowerCase()} without irritating.`,
      v: true, days: '3 days ago',
    },
  ];
}

/** Pick a random subset (stable per-slug so the same user sees the same order in a session). */
export function pickRandomReviews(product, count = 3) {
  const all = buildReviewsFor(product);
  // Deterministic shuffle based on product slug so each product shows a consistent review order
  const seedStr = String(product?.slug || product?.name || 'x');
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  const arr = [...all];
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, count);
}
