/* Hero intro timeline builder. Requires GSAP 3 (assets/gsap.min.js, v3.15.0).
   Pure builder: the site plays it inline from index.html, the HyperFrames
   sting (projects/timurv-ru/video) builds it stretched and registers it. */

/* ponytail: timings are literals scaled by `stretch`; add a config object only if a third consumer appears */
function buildHeroTimeline(opts) {
  var stretch = (opts && opts.stretch) || 1;
  var tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
  tl.fromTo('.name__letter',
    { opacity: 0, y: 1.5 }, /* svg viewBox units (81x9), ~21px at 1160 */
    { opacity: 1, y: 0, duration: 0.5 * stretch, stagger: 0.05 * stretch }, 0);
  tl.fromTo('.hero__tags .chip',
    { opacity: 0, y: 12 },
    { opacity: 1, y: 0, duration: 0.4 * stretch, stagger: 0.12 * stretch }, 0.6 * stretch);
  tl.fromTo(['.hero__about p', '.hero__top'],
    { opacity: 0 },
    { opacity: 1, duration: 0.6 * stretch, stagger: 0.1 * stretch }, 1.0 * stretch);
  return tl;
}
