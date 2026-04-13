/* --- HAMBURGER --- */
const ham = document.getElementById('hamburger');
const mMenu = document.getElementById('mobile-menu');
ham.addEventListener('click',()=>{
  ham.classList.toggle('open');
  mMenu.classList.toggle('open');
});
document.querySelectorAll('.mobile-link,.mobile-menu .nav-cta').forEach(a=>{
  a.addEventListener('click',()=>{
    ham.classList.remove('open');
    mMenu.classList.remove('open');
  });
});

/* --- SCROLL NAV --- */
window.addEventListener('scroll',()=>{
  document.getElementById('main-nav').classList.toggle('scrolled',window.scrollY>60);
  if(mMenu.classList.contains('open')){
    ham.classList.remove('open');
    mMenu.classList.remove('open');
  }
});

/* --- REVEAL --- */
const obs = new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting) e.target.classList.add('visible');
}),{threshold:.07});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

/* --- MAPA D3 --- */
(async function(){
  const cont = document.getElementById('map-svg-container');
  if (!cont) return;

  await new Promise(r => setTimeout(r, 80));
  const W = cont.offsetWidth  || 520;
  const H = cont.offsetHeight || 520;

  const svg = d3.select('#map-svg-container').append('svg')
    .attr('width','100%').attr('height','100%')
    .attr('viewBox',`0 0 ${W} ${H}`)
    .style('display','block');

  const proj = d3.geoNaturalEarth1()
    .scale(W / 5.0)
    .translate([W / 2, H / 2]);
  const path = d3.geoPath().projection(proj);

  try {
    const world = await d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json');
    const countries = topojson.feature(world, world.objects.countries);

    const gridStep = W / 10;
    for(let x = 0; x <= W; x += gridStep){
      svg.append('line').attr('x1',x).attr('y1',0).attr('x2',x).attr('y2',H)
        .attr('stroke','#009FDC').attr('stroke-width',0.3).attr('opacity',0.08);
    }
    for(let y = 0; y <= H; y += gridStep){
      svg.append('line').attr('x1',0).attr('y1',y).attr('x2',W).attr('y2',y)
        .attr('stroke','#009FDC').attr('stroke-width',0.3).attr('opacity',0.08);
    }

    svg.append('g').selectAll('path')
      .data(countries.features)
      .join('path')
      .attr('d', path)
      .attr('fill', d => d.id === 152 ? '#0079A8' : '#009FDC')
      .attr('fill-opacity', d => d.id === 152 ? 1 : 0.72)
      .attr('stroke','#e8f5fb')
      .attr('stroke-width', d => d.id === 152 ? 1 : 0.4);

    const santiago = proj([-70.65,-33.45]);

    const dests = [
      { coord:[-87.6,41.85], label:'N. América' },
      { coord:[-3.7,40.4],   label:'Europa'     },
      { coord:[37.6,55.75],  label:'Europa Este' },
      { coord:[103.8,1.35],  label:'Asia'        },
      { coord:[151.2,-33.87],label:'Oceanía'     },
      { coord:[18.4,-10.0],  label:'África'      },
    ];

    function labelPill(x, y, text, anchor) {
      const pw = text.length * 5.5 + 12;
      const ph = 14;
      const px = anchor === 'end' ? x - pw : anchor === 'middle' ? x - pw/2 : x;
      const g = svg.append('g');
      g.append('rect')
        .attr('x', px - 4).attr('y', y - ph + 3)
        .attr('width', pw + 8).attr('height', ph)
        .attr('rx', 3).attr('fill','#0079A8').attr('opacity', 0.82);
      g.append('text')
        .attr('x', x).attr('y', y)
        .attr('text-anchor', anchor)
        .attr('font-family','Raleway,sans-serif').attr('font-size',7)
        .attr('font-weight',700).attr('fill','#fff').attr('letter-spacing','0.08em')
        .text(text.toUpperCase());
    }

    dests.forEach(({coord, label}) => {
      const pt = proj(coord);
      if(!pt) return;
      svg.append('line')
        .attr('x1',santiago[0]).attr('y1',santiago[1])
        .attr('x2',pt[0]).attr('y2',pt[1])
        .attr('stroke','#fff').attr('stroke-width',0.9)
        .attr('stroke-dasharray','4 4').attr('opacity',0.5);
      svg.append('circle').attr('cx',pt[0]).attr('cy',pt[1])
        .attr('r',3.5).attr('fill','#fff').attr('opacity',0.9);
      svg.append('circle').attr('cx',pt[0]).attr('cy',pt[1])
        .attr('r',1.5).attr('fill','#0079A8');
      const anchor = pt[0] > W*0.65 ? 'end' : 'start';
      const lx = pt[0] + (anchor === 'end' ? -6 : 6);
      labelPill(lx, pt[1] - 6, label, anchor);
    });

    const pingG = svg.append('g').attr('transform',`translate(${santiago[0]},${santiago[1]})`);
    const pingCircle = pingG.append('circle')
      .attr('r', 6).attr('fill','none')
      .attr('stroke','#fff').attr('stroke-width',1.5).attr('opacity',0.7);
    pingCircle.append('animateTransform')
      .attr('attributeName','transform').attr('type','scale')
      .attr('values','1;3.5;1').attr('dur','2.4s').attr('repeatCount','indefinite');
    pingCircle.append('animate')
      .attr('attributeName','opacity')
      .attr('values','0.7;0;0.7').attr('dur','2.4s').attr('repeatCount','indefinite');

    const pingCircle2 = pingG.append('circle')
      .attr('r', 6).attr('fill','none')
      .attr('stroke','#fff').attr('stroke-width',1).attr('opacity',0.4);
    pingCircle2.append('animateTransform')
      .attr('attributeName','transform').attr('type','scale')
      .attr('values','1;2.2;1').attr('dur','2.4s').attr('begin','0.8s')
      .attr('repeatCount','indefinite');
    pingCircle2.append('animate')
      .attr('attributeName','opacity')
      .attr('values','0.4;0;0.4').attr('dur','2.4s').attr('begin','0.8s')
      .attr('repeatCount','indefinite');

    pingG.append('circle').attr('r',5).attr('fill','#fff').attr('opacity',1);
    pingG.append('circle').attr('r',3).attr('fill','#009FDC').attr('opacity',1);

    const stLabelX = santiago[0] + 14;
    const stLabelY = santiago[1] - 6;
    svg.append('rect')
      .attr('x', stLabelX - 6).attr('y', stLabelY - 14)
      .attr('width', 76).attr('height', 26)
      .attr('rx', 3).attr('fill','#0D1B2A').attr('opacity', 0.82);
    svg.append('text')
      .attr('x', stLabelX).attr('y', stLabelY)
      .attr('font-family','Raleway,sans-serif').attr('font-size',8)
      .attr('font-weight',700).attr('fill','#fff').attr('letter-spacing','0.1em')
      .text('SANTIAGO');
    svg.append('text')
      .attr('x', stLabelX).attr('y', stLabelY + 10)
      .attr('font-family','Raleway,sans-serif').attr('font-size',6.5)
      .attr('font-weight',400).attr('fill','#009FDC').attr('letter-spacing','0.06em')
      .text('Desde 1984');

  } catch(e){ console.warn('Mapa no disponible',e); }
})();
