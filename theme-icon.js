function renderThemeIcon(container, dark, changed) {
  const motion = changed && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const circle = 'M12 6c3.31 0 6 2.69 6 6c0 3.31 -2.69 6 -6 6c-3.31 0 -6 -2.69 -6 -6c0 -3.31 2.69 -6 6 -6Z';
  const disc = 'M12 2c5.52 0 10 4.48 10 10c0 5.52 -4.48 10 -10 10c-5.52 0 -10 -4.48 -10 -10c0 -5.52 4.48 -10 10 -10Z';
  const notch = 'M18 -4c5.52 0 10 4.48 10 10c0 5.52 -4.48 10 -10 10c-5.52 0 -10 -4.48 -10 -10c0 -5.52 4.48 -10 10 -10Z';
  const clear = 'M22 -4c3.31 0 6 2.69 6 6c0 3.31 -2.69 6 -6 6c-3.31 0 -6 -2.69 -6 -6c0 -3.31 2.69 -6 6 -6Z';
  const crescent = 'M7 6c0 6.08 4.92 11 11 11c0.53 0 1.05 -0.04 1.56 -0.11c-1.61 2.47 -4.39 4.11 -7.56 4.11c-4.97 0 -9 -4.03 -9 -9c0 -3.17 1.64 -5.95 4.11 -7.56c-0.07 0.51 -0.11 1.03 -0.11 1.56Z';
  const star1 = 'M15.22 6.03l2.53 -1.94l-3.19 -0.09l-1.06 -3l-1.06 3l-3.19 0.09l2.53 1.94l-0.91 3.06l2.63 -1.81l2.63 1.81l-0.91 -3.06Z';
  const star2 = 'M19.61 12.25l1.64 -1.25l-2.06 -0.05l-0.69 -1.95l-0.69 1.95l-2.06 0.05l1.64 1.25l-0.59 1.98l1.7 -1.17l1.7 1.17l-0.59 -1.98Z';
  const spokes = 'M12 21v1M21 12h1M12 3v-1M3 12h-1';
  const diagonal = 'M18.5 18.5l0.5 0.5M18.5 5.5l0.5 -0.5M5.5 5.5l-0.5 -0.5M5.5 18.5l-0.5 0.5';
  function animate(attr, from, to, start, duration) {
    return motion ? `<animate attributeName="${attr}" values="${from};${to}" begin="${start}s" dur="${duration}s" fill="freeze"/>` : '';
  }
  function show(at, value) {
    return motion ? `<set attributeName="opacity" to="${value}" begin="${at}s" fill="freeze"/>` : '';
  }
  function ray(start, end, at) {
    return `<path d="${end}" opacity="${motion ? 0 : 1}">${show(at,1)}${animate('d',start,end,at,0.2)}</path>`;
  }
  const svg = '<svg width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor">';
  const stroke = 'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  if (dark) {
    const stars = [star1,star2].map((d,i) =>
      `<path d="${d}" opacity="${motion ? 0 : 1}">${animate('opacity',0,1,0.4+i*0.4,0.4)}</path>`).join('');
    container.innerHTML = `${svg}
      <defs><mask id="theme-disc"><path fill="white" d="${disc}">${animate('d',circle,disc,0,0.4)}</path>
      <path fill="black" d="${notch}">${animate('d',clear,notch,0,0.4)}</path></mask></defs>
      <path d="M0 0h24v24H0z" mask="url(#theme-disc)" opacity="${motion ? 1 : 0}">${show(0.4,0)}</path>
      <path fill="none" ${stroke} d="${spokes}${diagonal}" opacity="${motion ? 1 : 0}">${animate('opacity',1,0,0,0.4)}</path>
      <path d="${crescent}" ${stroke} opacity="${motion ? 0 : 1}">${show(0.4,1)}</path>${stars}</svg>`;
  } else {
    const sun = 'M12 7c2.76 0 5 2.24 5 5c0 2.76 -2.24 5 -5 5c-2.76 0 -5 -2.24 -5 -5c0 -2.76 2.24 -5 5 -5Z';
    container.innerHTML = `${svg}<g ${stroke}>
      <path fill="currentColor" fill-opacity="${motion ? 0 : 1}" stroke-dasharray="34" d="${sun}">
      ${animate('stroke-dashoffset',34,0,0,0.4)}${animate('fill-opacity',0,1,0.5,0.4)}</path>
      <g fill="none">${ray('M12 19v1M19 12h1M12 5v-1M5 12h-1',spokes,1)}
      ${ray('M17 17l0.5 0.5M17 7l0.5 -0.5M7 7l-0.5 -0.5M7 17l-0.5 0.5',diagonal,1.2)}</g></g></svg>`;
  }
  if (motion) container.firstElementChild.setCurrentTime(0);
}
