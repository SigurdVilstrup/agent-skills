/* drain-the-sea state switcher. Inline into pitch.html after the frames.
   Markup: <figure class="frame ..." data-states="default,empty,loading,error,denied"> ...
   Adds pill buttons under the frame that set ?state=<x> on the mock iframe. */
document.querySelectorAll('.frame[data-states]').forEach(f => {
  const ifr = f.querySelector('iframe'), base = ifr.getAttribute('src').split('?')[0];
  const nav = document.createElement('nav'); nav.className = 'frame__states';
  f.dataset.states.split(',').forEach((s, i) => {
    const b = document.createElement('button');
    b.textContent = s; b.setAttribute('aria-pressed', i === 0);
    b.onclick = () => {
      ifr.src = `${base}?state=${s}`;
      nav.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    };
    nav.append(b);
  });
  f.append(nav);
});
