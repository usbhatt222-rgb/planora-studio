// Floor plan data (metres, north is up) and the 2D drawing.
// Wall: [x1,y1,x2,y2,[[start,length,type,flip]...]]  types: d door, w window, s glass slider, g garage door, o opening, x glazed partition
// Furniture: [type, centreX, centreY, width, depth, rotation, option]
const PLANS = {
  villa: {
    w: 16, d: 11, view: [-1.5, -5.6, 19, 18.4],
    walls: [
      [0,0,16,0,[[1,2.4,'w'],[5,5.6,'s'],[12.4,2.6,'w']]],
      [16,0,16,11,[[3.4,.9,'w']]], [0,11,16,11,[[.9,1.9,'w'],[4.3,1.9,'w'],[7.45,1,'d',1],[9.3,1.6,'w'],[12.1,3.3,'g']]],
      [0,0,0,11,[[1,1.8,'w'],[4.8,.8,'w'],[7.6,1.8,'w']]],
      [4.5,0,4.5,5,[[3,.85,'d']]], [0,4,4.5,4,[[.8,.8,'d'],[2.7,1.4,'o']]], [2.4,4,2.4,6.2], [2.4,5,4.5,5],
      [0,6.2,7,6.2,[[2.6,.85,'d',1],[3.8,.85,'d',1]]], [3.6,6.2,3.6,11], [7,6.2,7,11], [8.8,6.2,8.8,11,[[1,.85,'d',1]]], [8.8,6.2,11.5,6.2],
      [11.5,0,11.5,11,[[1.7,.85,'d'],[4.05,.8,'d'],[5.25,.8,'d']]], [11.5,2.9,16,2.9], [14,2.9,14,5], [11.5,5,16,5,[[2.9,.8,'d']]]
    ],
    rooms: [
      ['Main bedroom',0,0,4.5,4,'carpet'],['Ensuite',0,4,2.4,2.2,'tile'],['Robe',2.4,4,2.1,1,'carpet'],
      ['Kitchen, living, dining',4.5,0,7,5,'wood',8,3.62],['',2.4,5,9.1,1.2,'wood'],['Bed 2',0,6.2,3.6,4.8,'carpet',1.35,7.75],['Bed 3',3.6,6.2,3.4,4.8,'carpet',5.3,7.75],
      ['Entry',7,6.2,1.8,4.8,'wood'],['Study',8.8,6.2,2.7,4.8,'wood',9.8,8.9],['Bed 4',11.5,0,4.5,2.9,'carpet'],['Bath',11.5,2.9,2.5,2.1,'tile'],
      ['Laundry',14,2.9,2,2.1,'tile'],['Garage',11.5,5,4.5,6,'concrete']
    ],
    outside: [['Alfresco',4.8,-3.4,6.2,3.4,'deck',8.3,-.55],['Pool',12,-4.4,3.4,3.4,'pool'],['',7,11,1.9,1.6,'pave'],['',11.9,11,3.7,1.6,'pave']],
    site: [-1.2,-5.3,18.4,17.8],
    furn: [
      ['bed',2.25,1.25,1.8,2.1,0],['side',1.05,.45,.45,.4,0],['side',3.45,.45,.45,.4,0],['rug',2.25,1.9,2.8,1.9,0],
      ['shower',.55,5.65,.9,.9,0],['vanity',1.7,5.9,1.2,.5,180],['wc',.35,4.55,.4,.65,270],['robe',3.45,4.3,1.9,.5,0],
      ['rug',6.3,2.2,2.6,2.2,0],['sofa',5.15,2.2,2.3,.95,270,1],['coffee',6.4,2.2,1,.65,90],['chair',6.5,.75,.75,.75,20],['tv',6.6,4.75,1.8,.35,180],
      ['dining',8.05,1.75,2.1,1,90],['counter',11.15,2.6,2.2,.62,90],['island',9.95,2.55,2.3,.85,90,1],['fridge',11.12,.95,.75,.72,90],
      ['bed',1.8,9.7,1.5,2,180],['robe',.95,6.55,1.7,.55,0],['desk',2.9,8.1,1.1,.55,90],['bed',5.3,9.7,1.5,2,180],['robe',5.9,6.55,1.9,.55,0],
      ['plant',7.35,10.4,.5,.5,0],['desk',10.15,10.55,1.8,.65,180],['task',10.15,9.95,.55,.55,0],['robe',11.15,8.2,2.2,.45,90],['chair',9.6,7.2,.75,.75,150],
      ['bed',13.75,1.15,1.5,2,0],['robe',15.65,1.3,2.2,.5,90],
      ['bath',12.75,4.62,1.7,.7,180],['vanity',12.9,3.2,1.1,.5,0],['wc',11.95,3.35,.4,.65,0],['counter',15,3.25,1.7,.6,0],['fridge',15.6,4.5,.65,.65,90],
      ['car',13.8,8.1,1.85,4.4,180],
      ['dining',6.9,-1.6,2,1,0],['sofa',9.6,-2.7,2,.85,0],['coffee',9.6,-1.5,.9,.6,0],['lounger',11.35,-3.3,.65,1.8,0],['lounger',11.35,-1.4,.65,1.8,0],
      ['tree',1.6,-3.2,2.4,2.4,0],['tree',3.6,-4.3,1.5,1.5,0],['tree',5.2,12,1.3,1.3,0],['tree',10.4,11.9,1.2,1.2,0],['tree',.6,11.95,1.1,1.1,0],['bush',2.2,11.75,.9,.7,0],['bush',3.4,11.75,.8,.6,0],['bush',16.35,-3.4,.8,.8,0],['bush',16.4,-1.6,.9,.8,0]
    ]
  },
  apt: {
    w: 10, d: 7.6, view: [-1.45, -3.2, 12.9, 11.8],
    walls: [
      [0,0,10,0,[[.9,1.8,'w'],[3.9,2.6,'s'],[7.7,1.7,'w']]], [10,0,10,7.6], [0,7.6,10,7.6,[[8.4,.95,'d',1]]], [0,0,0,7.6,[[1,1.4,'w']]],
      [3.4,0,3.4,7.6,[[2.65,.8,'d'],[5.6,.8,'d']]], [0,3.6,3.4,3.6,[[2.4,.75,'d',1]]], [0,5.4,3.4,5.4],
      [7,0,7,3.4,[[2.45,.8,'d',1]]], [7,3.4,10,3.4], [7.6,3.4,7.6,5.4,[[1,.8,'d',1]]], [7.6,5.4,10,5.4]
    ],
    rooms: [['Bed 1',0,0,3.4,3.6,'carpet'],['Ensuite',0,3.6,3.4,1.8,'tile'],['Study',0,5.4,3.4,2.2,'wood'],['Living, dining',3.4,0,3.6,4.6,'wood',5.2,2.4],['Kitchen',3.4,4.6,4.2,3,'wood',5.3,6.4],['',7,3.4,.6,1.2,'wood'],['Bed 2',7,0,3,3.4,'carpet'],['Bath, laundry',7.6,3.4,2.4,2,'tile'],['Entry',7.6,5.4,2.4,2.2,'wood']],
    outside: [['Balcony',3.4,-1.9,3.6,1.9,'deck',5.2,-.5]],
    furn: [
      ['rug',1.7,1.9,2.6,1.8,0],['bed',1.7,1.25,1.6,2.05,0],['side',.6,.45,.4,.4,0],['side',2.8,.45,.4,.4,0],
      ['shower',.55,4.15,.9,.9,0],['vanity',1.6,3.95,1,.48,0],['wc',.4,5.05,.4,.65,270],
      ['desk',1.6,5.8,1.8,.6,0],['task',1.6,6.4,.55,.55,180],['robe',.35,6.9,1.2,.45,270],
      ['rug',5.2,1.5,2.5,1.9,0],['sofa',4,1.5,2.1,.9,270,1],['coffee',5.2,1.5,.9,.6,90],['tv',6.75,1.5,1.6,.32,90],['dining',5.4,3.85,1.5,.85,0],['plant',6.6,.4,.5,.5,0],
      ['counter',5,7.27,2.9,.6,180],['fridge',6.85,7.25,.7,.68,180],['island',5.3,5.5,2,.75,0,1],
      ['bed',8.6,1.25,1.5,2,0],['robe',9.7,2.6,1.3,.5,90],['side',9.6,.4,.4,.4,0],
      ['bath',9.6,4.4,1.6,.7,90],['vanity',8.35,3.7,.95,.48,0],['wc',8.7,5.05,.4,.65,180],
      ['bench',9.7,6.3,1.2,.4,90],['plant',8,5.8,.4,.4,0],
      ['chair',4.4,-1,.7,.7,340],['side',5.2,-1.2,.45,.45,0],['chair',6,-1,.7,.7,20],['bush',3.75,-1.55,.5,.5,0],['bush',6.65,-1.55,.5,.5,0]
    ]
  },
  office: {
    w: 18, d: 11, view: [-1.4, -2, 20.8, 15],
    walls: [
      [0,0,18,0,[[1,3.4,'w'],[6.2,2,'w'],[9.4,.7,'w'],[10.4,.7,'w'],[12.2,2.2,'w'],[15.6,1.8,'w']]], [18,0,18,11,[[1,2,'w'],[5,2.2,'w'],[8,2.2,'w']]],
      [0,11,18,11,[[1.6,1.8,'s'],[6,2.4,'w'],[9.5,2.4,'w'],[13,2.4,'w']]], [0,0,0,11,[[1,2,'w'],[8,2,'w']]],
      [0,4,15,4,[[.3,3.9,'x'],[4.4,.9,'d',1],[5.7,2.1,'x'],[7.95,.85,'d',1],[9.35,.75,'d',1],[10.45,.75,'d',1],[11.7,2.2,'x'],[14,.85,'d',1]]],
      [5.5,0,5.5,4], [9,0,9,4], [10.25,0,10.25,4], [11.5,0,11.5,4], [15,0,15,4], [5,7,5,11,[[.6,1.2,'o'],[2.1,1.6,'x']]], [0,7,5,7,[[3.4,1.3,'o']]]
    ],
    rooms: [['Boardroom',0,0,5.5,4,'carpet',2.6,.5],['Meeting',5.5,0,3.5,4,'carpet',7.2,.5],['Call',9,0,1.25,4,'carpet',9.62,3.1],['Call',10.25,0,1.25,4,'carpet',10.87,3.1],['Director',11.5,0,3.5,4,'wood',13.2,.5],['Kitchen',15,0,3,4,'tile',16.2,3.5],['Lounge',0,4,5,3,'wood',2.4,6.55],['Reception',0,7,5,4,'wood',2.4,10.2],['Open workspace',5,4,13,7,'carpet',11.2,7.5]],
    outside: [['',1.2,11,2.6,1,'pave']],
    furn: [
      ['meeting',2.75,2,3.4,1.3,0],['tv',.25,2,1.6,.3,270],['meeting',7.2,2,1.9,1.05,0],['desk',9.62,.45,1,.55,0],['task',9.62,1.1,.5,.5,180],['desk',10.87,.45,1,.55,0],['task',10.87,1.1,.5,.5,180],
      ['desk',13.3,1.5,1.9,.8,0],['task',13.3,.85,.6,.6,0],['chair',12.8,2.8,.65,.65,190],['robe',14.7,2,2,.45,90],
      ['counter',16.5,.35,2.8,.6,0],['island',16.5,2.1,1.8,.8,0,1],
      ['rug',2,5.3,2.8,1.7,0],['sofa',1.9,4.6,2.2,.85,0],['coffee',1.9,5.7,1,.6,0],['chair',.75,5.9,.7,.7,250],['plant',4.4,4.6,.6,.6,0],['plant',.5,6.6,.5,.5,0],
      ['island',2.5,8.2,2.4,.8,0],['task',2.5,7.55,.55,.55,0],['sofa',.55,9.6,1.6,.8,270],['plant',4.5,10.5,.6,.6,0],
      ['pod',7.6,5.9,2.8,1.4,0],['pod',11.2,5.9,2.8,1.4,0],['pod',14.8,5.9,2.8,1.4,0],['pod',7.6,9.2,2.8,1.4,0],['pod',11.2,9.2,2.8,1.4,0],['pod',14.8,9.2,2.8,1.4,0],
      ['plant',9.4,5.9,.6,.6,0],['plant',13,5.9,.6,.6,0],['plant',9.4,9.2,.6,.6,0],['plant',13,9.2,.6,.6,0],['robe',17.65,7.5,1.2,.45,90],['plant',17.5,4.5,.6,.6,0]
    ]
  },
  cottage: {
    w: 9, d: 13, view: [-2.6, -4, 14.2, 20.2],
    walls: [
      [0,0,9,0,[[.8,1.8,'w'],[4,3.8,'s']]], [9,0,9,13,[[6.6,1.6,'w'],[10.2,1.6,'w']]], [0,13,9,13,[[1.1,1.8,'w'],[4.1,1,'d',1],[6.2,1.8,'w']]], [0,0,0,13,[[2,1.6,'w'],[6,.7,'w'],[7.7,.8,'w'],[10,1.6,'w']]],
      [0,5.4,9,5.4,[[4.1,1,'o']]], [4,5.4,4,13,[[.5,.8,'d'],[2.1,.8,'d'],[4.2,.85,'d']]], [5.2,5.4,5.2,13,[[.5,.85,'d',1],[4.2,.85,'d',1]]],
      [0,7.1,4,7.1], [0,9.2,9,9.2,[[4,1.2,'o']]]
    ],
    rooms: [['Kitchen, dining, living',0,0,9,5.4,'wood',4.5,4.65],['Laundry',0,5.4,4,1.7,'tile'],['Bathroom',0,7.1,4,2.1,'tile'],['Hall',4,5.4,1.2,7.6,'wood'],['Bed 1',0,9.2,4,3.8,'carpet'],['Bed 3',5.2,5.4,3.8,3.8,'carpet'],['Bed 2',5.2,9.2,3.8,3.8,'carpet']],
    outside: [['Deck',2.6,-2.8,6.4,2.8,'deck',7,-.6],['Verandah',0,13,9,1.7,'deck']],
    furn: [
      ['counter',.35,2.4,3.4,.62,270],['island',2,2.3,2.2,.85,90,1],['fridge',.4,4.6,.72,.7,270],['dining',4.2,2,1.9,1,90],
      ['rug',7.2,2.2,2.4,2.2,0],['sofa',8.4,2.2,2.2,.95,90,1],['coffee',7.2,2.2,.9,.6,90],['tv',5.75,2.4,1.4,.3,270],['plant',8.55,.45,.5,.5,0],
      ['counter',1.4,5.75,2.4,.6,0],['fridge',3.1,5.8,.65,.65,0],['bath',.45,8.15,1.7,.75,270],['shower',1.5,8.7,.9,.9,0],['vanity',1.9,7.4,1.2,.5,0],['wc',2.7,8.75,.4,.65,180],
      ['rug',2,11.6,2.7,1.7,0],['bed',2,11.85,1.7,2.1,180],['side',.85,12.7,.4,.4,0],['side',3.15,12.7,.4,.4,0],['robe',1.3,9.55,2.2,.55,0],
      ['bed',7.1,11.9,1.5,2,180],['robe',7.4,9.55,2.2,.55,0],['bed',7.2,6.5,1.4,2,0],['desk',8.65,8.2,1.3,.55,90],['robe',6.6,8.85,2,.5,180],
      ['dining',5,-1.4,1.8,.9,0],['chair',7.8,-1.5,.75,.75,30],['bench',2.4,13.5,1.3,.45,0],['plant',5.7,13.4,.4,.4,0],
      ['tree',.9,-2.2,2,2,0],['bush',9.6,-1,.8,.8,0],['bush',.6,15.3,.9,.7,0],['bush',1.9,15.3,.9,.7,0],['bush',7,15.3,.9,.7,0],['bush',8.2,15.3,.9,.7,0]
    ]
  }
};

// Splits a wall into solid pieces and openings.
function wallParts([x1, y1, x2, y2, ops = []]) {
  const L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1), solid = []; let s = 0;
  for (const o of [...ops].sort((p, q) => p[0] - q[0])) { solid.push([s, o[0]]); s = o[0] + o[1]; }
  solid.push([s, L]);
  return { L, a, solid: solid.filter(p => p[1] - p[0] > .001), ops, at: t => [x1 + Math.cos(a) * t, y1 + Math.sin(a) * t] };
}
const isOuter = (p, [x1, y1, x2, y2]) => (x1 === x2 && (x1 === 0 || x1 === p.w)) || (y1 === y2 && (y1 === 0 || y1 === p.d));

// Furniture symbols, drawn around 0,0 with the back edge at the top.
const SYM = (() => {
  const r = (x, y, w, h, q = .04) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}"/>`, c = (x, y, q) => `<circle cx="${x}" cy="${y}" r="${q}"/>`, l = d => `<path d="${d}"/>`, box = (w, d, q) => r(-w / 2, -d / 2, w, d, q);
  const seats = (w, d) => { let s = ''; const n = Math.max(1, Math.round(w / .68)); for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * w / n; s += r(x - .21, -d / 2 - .33, .42, .4, .1) + r(x - .21, d / 2 - .07, .42, .4, .1); } return s; };
  const leaf = (w, n) => { let s = c(0, 0, w / 2); for (let i = 0; i < n; i++) { const a = i / n * 6.283; s += l(`M0 0L${(Math.cos(a) * w / 2).toFixed(2)} ${(Math.sin(a) * w / 2).toFixed(2)}`); } return s; };
  return {
    bed: (w, d) => box(w, d, .06) + r(-w / 2 + .1, -d / 2 + .12, w / 2 - .15, .38, .08) + r(.05, -d / 2 + .12, w / 2 - .15, .38, .08) + l(`M${-w / 2} ${-d / 2 + .72}H${w / 2}M${-w / 2} ${-d / 2 + 1}H${w / 2}`),
    side: (w, d) => box(w, d) + c(0, 0, w * .22), rug: (w, d) => `<g stroke-dasharray=".08 .06">${box(w, d, .02)}</g>`,
    sofa: (w, d) => box(w, d, .1) + l(`M${-w / 2 + .16} ${d / 2}V${-d / 2 + .22}H${w / 2 - .16}V${d / 2}M0 ${-d / 2 + .22}V${d / 2}`),
    coffee: (w, d) => box(w, d, .1), chair: (w, d) => box(w, d, .16) + r(-w / 2 + .12, -d / 2 + .16, w - .24, d - .2, .1), task: w => c(0, 0, w / 2) + l(`M${-w * .35} ${-w * .35}Q0 ${-w * .7} ${w * .35} ${-w * .35}`),
    tv: (w, d) => box(w, d) + r(-w * .4, -.03, w * .8, .06, 0), dining: (w, d) => seats(w, d) + box(w, d, .05), meeting: (w, d) => seats(w, d) + box(w, d, .3), counter: (w, d) => box(w, d, 0) + r(-w * .36, -d * .3, .5, d * .6, .05) + (w > 2 ? c(w * .2, -.1, .09) + c(w * .2, .13, .09) + c(w * .32, -.1, .09) + c(w * .32, .13, .09) : ''),
    island: (w, d, o) => box(w, d, .02) + (o ? [-.3, 0, .3].map(k => c(k * w, d / 2 + .25, .17)).join('') : ''), fridge: (w, d) => box(w, d, .03) + l(`M${-w / 2} ${-d / 2}L${w / 2} ${d / 2}M${w / 2} ${-d / 2}L${-w / 2} ${d / 2}`),
    shower: (w, d) => box(w, d, 0) + l(`M${-w / 2} ${-d / 2}L${w / 2} ${d / 2}M${w / 2} ${-d / 2}L${-w / 2} ${d / 2}`) + c(0, 0, .06), vanity: (w, d) => box(w, d, .02) + `<ellipse rx=".2" ry=".14"/>`, wc: (w, d) => r(-w / 2, -d / 2, w, .18, .02) + `<ellipse cy=".1" rx="${w * .42}" ry="${d * .34}"/>`,
    bath: (w, d) => box(w, d, .04) + r(-w / 2 + .08, -d / 2 + .08, w - .16, d - .16, .24), robe: (w, d) => box(w, d, 0) + l(`M${-w / 2} 0H${w / 2}`) + (() => { let s = ''; for (let x = -w / 2 + .12; x < w / 2; x += .16) s += `M${x.toFixed(2)} ${-d * .36}V${d * .36}`; return l(s); })(),
    desk: (w, d) => box(w, d, .02) + r(-.25, -d * .32, .5, .08, 0), bench: (w, d) => box(w, d, .04), plant: w => leaf(w, 7), tree: w => leaf(w, 14) + c(0, 0, w * .3), bush: w => leaf(w, 6),
    lounger: (w, d) => box(w, d, .05) + l(`M${-w / 2} ${-d / 2 + .6}H${w / 2}`), pod: (w, d) => box(w, d, .02) + l(`M${-w / 2} 0H${w / 2}M0 ${-d / 2}V${d / 2}`) + [-1, 1].map(i => c(i * w / 4, -d / 2 - .25, .24) + c(i * w / 4, d / 2 + .25, .24)).join(''),
    car: (w, d) => box(w, d, .4) + r(-w / 2 + .2, -d / 2 + 1, w - .4, .6, .15) + r(-w / 2 + .22, d / 2 - 1, w - .44, .45, .12) + l(`M${-w / 2 + .2} ${-d / 2 + 1.7}V${d / 2 - 1.1}M${w / 2 - .2} ${-d / 2 + 1.7}V${d / 2 - 1.1}`)
  };
})();

// o: {dims, labels, furn, sizes, tint, ink, bg, notes, extra}
function planSVG(key, o = {}) {
  o = { dims: 1, labels: 1, furn: 1, sizes: 1, tint: 0, ink: '#16150f', ...o };
  const p = PLANS[key], v = o.view || p.view, ink = o.ink, f = n => +n.toFixed(3), T = { ext: .24, int: .12 };
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v.join(' ')}" width="${v[2] * 80}" height="${v[3] * 80}" fill="none" stroke="${ink}" stroke-width=".022" stroke-linecap="round" stroke-linejoin="round">`;
  if (o.bg) s += `<rect x="${v[0]}" y="${v[1]}" width="${v[2]}" height="${v[3]}" fill="${o.bg}" stroke="none"/>`;
  const tint = { carpet: '#fff6d6', tile: '#eef3f4', wood: '#fffdf6', concrete: '#f1f1ee', deck: '#ffefb3', pool: '#d3eef5', pave: '#f1f1ee' };
  for (const [n, x, y, w, h, t] of [...p.outside, ...p.rooms]) {
    if (o.tint || t === 'pool') s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${o.tint ? tint[t] : 'none'}" stroke="none"/>`;
    if (t === 'tile') { let d = ''; for (let a = x + .3; a < x + w; a += .3) d += `M${f(a)} ${y}V${f(y + h)}`; for (let a = y + .3; a < y + h; a += .3) d += `M${x} ${f(a)}H${f(x + w)}`; s += `<path d="${d}" stroke-width=".008" opacity=".45"/>`; }
    if (t === 'deck') { let d = ''; for (let a = y + .14; a < y + h; a += .14) d += `M${x} ${f(a)}H${f(x + w)}`; s += `<path d="${d}" stroke-width=".008" opacity=".5"/>`; }
  }
  for (const [, x, y, w, h, t] of p.outside) s += `<rect x="${x}" y="${y}" width="${w}" height="${h}"${t === 'pool' ? ' rx=".1" stroke-width=".05"' : ''}/>` + (t === 'pool' ? `<rect x="${x + .15}" y="${y + .15}" width="${w - .3}" height="${h - .3}" rx=".1"/>` : '');
  if (o.furn) for (const [t, x, y, w, d, r = 0, opt] of p.furn) s += `<g transform="translate(${x} ${y}) rotate(${r})" fill="${t === 'rug' ? 'none' : '#fff'}" stroke-width=".016">${SYM[t](w, d, opt)}</g>`;
  for (const W of p.walls) {
    const q = wallParts(W), t = isOuter(p, W) ? T.ext : T.int, deg = q.a * 57.2958;
    s += `<g transform="translate(${W[0]} ${W[1]}) rotate(${f(deg)})">`;
    for (const [a, b] of q.solid) { const e = a === 0 ? t / 2 : 0, g = b === q.L ? t / 2 : 0; s += `<rect x="${f(a - e)}" y="${-t / 2}" width="${f(b - a + e + g)}" height="${t}" fill="${ink}" stroke="none"/>`; }
    for (const [a, l, k, flip] of q.ops) {
      const m = flip ? -1 : 1;
      if (k === 'w' || k === 'x') s += `<rect x="${a}" y="${-t / 2}" width="${l}" height="${t}" fill="#fff"/><path d="M${a} 0h${l}"/>`;
      if (k === 's') s += `<rect x="${a}" y="${-t / 2}" width="${l}" height="${t}" fill="#fff"/><path d="M${a} ${-t / 6}h${l * .55}M${a + l * .45} ${t / 6}h${l * .55}" stroke-width=".04"/>`;
      if (k === 'g') s += `<path d="M${a} 0h${l}" stroke-dasharray=".2 .12" stroke-width=".05"/>`;
      if (k === 'd') s += `<path d="M${a} 0v${m * l}" stroke-width=".045"/><path d="M${a} ${m * l}A${l} ${l} 0 0 ${flip ? 1 : 0} ${a + l} 0" stroke-width=".014"/>`;
    }
    s += '</g>';
  }
  const txt = (x, y, t, z, w = 600, extra = '') => `<text x="${f(x)}" y="${f(y)}" font-size="${z}" font-weight="${w}" fill="${ink}" stroke="none" text-anchor="middle" ${extra}>${t}</text>`;
  if (o.labels) for (const [n, x, y, w, h, t, lx, ly] of [...p.rooms, ...p.outside]) {
    if (!n) continue; const z = o.fs || .27, cx = lx ?? x + w / 2, cy = ly ?? y + h / 2 + .08, tw = n.length * z * .54 + .16, small = !o.sizes || w < 1.8 || h < 1.5;
    s += `<rect x="${f(cx - tw / 2)}" y="${f(cy - z * .95)}" width="${f(tw)}" height="${f(small ? z * 1.3 : z * 2.3)}" rx=".07" fill="#fff" fill-opacity=".9" stroke="none"/>` + `<g font-family="Outfit,Arial,sans-serif">${txt(cx, cy, n, z)}</g>` + (small ? '' : `<g font-family="'IBM Plex Mono',monospace">${txt(cx, cy + z * .98, `${w.toFixed(1)} × ${h.toFixed(1)} m`, z * .74, 400)}</g>`);
  }
  if (o.dims) {
    const top = Math.min(0, ...p.outside.map(q => q[2])) - .55, lft = -.75;
    s += `<g font-family="'IBM Plex Mono',monospace" stroke-width=".016"><path d="M0 ${top}H${p.w}M0 ${top - .18}v.36M${p.w} ${top - .18}v.36M-.1 ${top + .1}l.2 -.2M${p.w - .1} ${top + .1}l.2 -.2M${lft} 0V${p.d}M${lft - .18} 0h.36M${lft - .18} ${p.d}h.36M${lft - .1} .1l.2 -.2M${lft - .1} ${p.d + .1}l.2 -.2"/>` +
      txt(p.w / 2, top - .14, `${p.w * 1000}`.replace(/(\d)(?=(\d{3})$)/, '$1 '), .3, 500) + `<g transform="translate(${lft - .14} ${p.d / 2}) rotate(-90)">${txt(0, 0, `${p.d * 1000}`.replace(/(\d)(?=(\d{3})$)/, '$1 '), .3, 500)}</g></g>`;
  }
  return s + (o.extra || '') + '</svg>';
}
