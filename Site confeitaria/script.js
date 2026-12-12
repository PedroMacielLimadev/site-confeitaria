(()=>{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- illustrations ---------- */
const svg=i=>`<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">${i}</svg>`;
const shadow=`<ellipse cx="100" cy="171" rx="80" ry="7" fill="#000" opacity=".38"/>`;
const star=(x,y,s=1,c='#ffc21a')=>`<path class="tw" transform="translate(${x} ${y}) scale(${s})" d="M0 -8Q1 -1 8 0Q1 1 0 8Q-1 1 -8 0Q-1 -1 0 -8Z" fill="${c}"/>`;
const drips=(l,y,c)=>l.map(([x,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w/2}" fill="${c}"/>`).join('');
const berry=(x,y,r=10)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#e11d5a"/><path d="M${x-r*.6} ${y-r*.8}q${r*.6} -${r*.8} ${r*1.2} 0q-${r*.6} ${r*.25} -${r*1.2} 0z" fill="#3f9d5a"/><circle cx="${x-r*.3}" cy="${y+r*.1}" r="1.2" fill="#ffd6e3"/><circle cx="${x+r*.35}" cy="${y+r*.45}" r="1.2" fill="#ffd6e3"/>`;

const layered=({sponge,cream,frost,top})=>{
  const tops={
    straw:[72,100,128].map((x,i)=>berry(x,i===1?74:79)).join(''),
    carrot:[[70,6],[100,-4],[130,8]].map(([x,r])=>`<g transform="translate(${x} 86) rotate(${r})"><path d="M-8 -24h16l-8 24z" fill="#ff8a1f"/><path d="M-3 -24q-2 -8 -7 -10M3 -24q2 -8 7 -10M0 -24v-10" stroke="#3f9d5a" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M-4 -17h5M-2 -10h4" stroke="#c4600b" stroke-width="1.4"/></g>`).join(''),
    velvet:[66,100,134].map(x=>`<path d="M${x-11} 86q0 -14 11 -14t11 14z" fill="#fff"/>`).join('')+[[58,80],[75,84],[92,70],[108,72],[122,82],[142,79],[84,76],[130,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#b3122f"/>`).join('')
  };
  return svg(`${shadow}<ellipse cx="100" cy="166" rx="84" ry="9" fill="#dcdaf0"/><rect x="46" y="98" width="108" height="66" rx="8" fill="${sponge}"/><rect x="46" y="120" width="108" height="9" fill="${cream}"/><rect x="46" y="142" width="108" height="9" fill="${cream}"/><rect x="40" y="84" width="120" height="22" rx="11" fill="${frost}"/>${drips([[48,12,26],[76,12,16],[104,12,30],[134,12,20]],96,frost)}${tops[top]}`);
};
const jar=()=>svg(`<ellipse cx="100" cy="172" rx="52" ry="6" fill="#000" opacity=".38"/><defs><clipPath id="jc"><rect x="64" y="62" width="72" height="106" rx="16"/></clipPath></defs><g clip-path="url(#jc)"><rect x="64" y="62" width="72" height="106" fill="#fff" opacity=".07"/><rect x="64" y="150" width="72" height="18" fill="#4b2a20"/><rect x="64" y="130" width="72" height="20" fill="#7a4631"/><rect x="64" y="118" width="72" height="12" fill="#fff4ea"/><rect x="64" y="96" width="72" height="22" fill="#e11d5a"/><rect x="64" y="84" width="72" height="12" fill="#fff4ea"/><rect x="64" y="62" width="72" height="22" fill="#f7e3d0"/></g><rect x="64" y="62" width="72" height="106" rx="16" fill="none" stroke="#cfcde6" stroke-opacity=".7" stroke-width="3"/><rect x="58" y="46" width="84" height="20" rx="6" fill="#ffc21a"/><rect x="58" y="46" width="84" height="6" rx="3" fill="#fff" opacity=".35"/><rect x="73" y="78" width="4" height="70" rx="2" fill="#fff" opacity=".28"/>`);
const brig=()=>svg(shadow+[[56,'#ffb6cc'],[100,'#cfcde6'],[144,'#ffc21a']].map(([x,c])=>{
  const sp=[[-12,-8,20],[8,-14,-40],[-4,-18,70],[12,-2,10],[-14,4,-60],[2,2,30],[-6,-10,-20]].map(([dx,dy,r],i)=>`<rect x="${x+dx-3}" y="${116+dy}" width="6" height="2.2" rx="1.1" transform="rotate(${r} ${x+dx} ${116+dy})" fill="${['#fff','#ffc21a','#ffb6cc','#cfcde6'][i%4]}"/>`).join('');
  return `<circle cx="${x}" cy="116" r="22" fill="#4b2a20"/><ellipse cx="${x-8}" cy="106" rx="6" ry="3.5" fill="#fff" opacity=".18"/>${sp}<path d="M${x-19} 130h38l-5 30h-28z" fill="${c}"/><path d="M${x-12} 130l2 30M${x} 130v30M${x+12} 130l-2 30" stroke="#0b0e12" stroke-opacity=".18" stroke-width="1.2"/>`;
}).join(''));
const cupc=()=>svg(shadow+[[54,'#ffb6cc','#fff'],[100,'#cfcde6','#ffb6cc'],[146,'#ffc21a','#cfcde6']].map(([x,l,f])=>`<path d="M${x-20} 124h40l-6 38h-28z" fill="${l}"/><path d="M${x-8} 124l1.5 38M${x+8} 124l-1.5 38" stroke="#0b0e12" stroke-opacity=".16" stroke-width="1.3"/><ellipse cx="${x}" cy="122" rx="25" ry="10" fill="${f}"/><ellipse cx="${x}" cy="111" rx="19" ry="9" fill="${f}"/><ellipse cx="${x}" cy="101" rx="13" ry="8" fill="${f}"/><circle cx="${x}" cy="91" r="5" fill="#e11d5a"/>`).join(''));
const hero=()=>svg(`<ellipse cx="100" cy="176" rx="72" ry="7" fill="#1b2748" opacity=".25"/><ellipse cx="100" cy="168" rx="80" ry="9" fill="#fff" opacity=".92"/>
<rect x="34" y="120" width="132" height="46" rx="7" fill="#f7e3d0"/><rect x="34" y="140" width="132" height="7" fill="#ffb6cc"/><rect x="28" y="110" width="144" height="18" rx="9" fill="#fff"/>${drips([[40,11,22],[70,11,14],[104,11,26],[134,11,18]],120,'#fff')}
<rect x="54" y="78" width="92" height="36" rx="6" fill="#f7e3d0"/><rect x="54" y="95" width="92" height="6" fill="#ffb6cc"/><rect x="48" y="70" width="104" height="16" rx="8" fill="#fff"/>${drips([[58,10,18],[88,10,12],[116,10,20]],80,'#fff')}
<rect x="72" y="50" width="56" height="26" rx="5" fill="#f7e3d0"/><rect x="66" y="43" width="68" height="14" rx="7" fill="#fff"/>${berry(88,38,8)}${berry(112,38,8)}${berry(100,33,8)}
${star(38,62,1.1)}${star(162,84,.9,'#fff')}${star(150,34,1.2)}${star(52,150,.8,'#fff')}${star(150,148,.7)}`);

/* ---------- products ---------- */
const P=[
 {id:'ninho',cat:'bolo',name:'Ninho com morango',desc:'Massa branca fofinha, creme de leite ninho e morangos frescos por cima.',price:'R$ 120',unit:'a partir de, bolo de 1 kg',art:layered({sponge:'#f7e4cd',cream:'#ffb6cc',frost:'#fff',top:'straw'})},
 {id:'cenoura',cat:'bolo',name:'Cenoura com brigadeiro',desc:'O clássico de cenoura com cobertura cremosa de chocolate.',price:'R$ 85',unit:'a partir de, bolo de 1 kg',art:layered({sponge:'#d98a3d',cream:'#f4d9a6',frost:'#4b2a20',top:'carrot'})},
 {id:'velvet',cat:'bolo',name:'Red velvet',desc:'Massa vermelha aveludada com recheio e cobertura de cream cheese.',price:'R$ 140',unit:'a partir de, bolo de 1 kg',art:layered({sponge:'#b3122f',cream:'#fff1f4',frost:'#fff6f8',top:'velvet'})},
 {id:'brigadeiro',cat:'doce',name:'Brigadeiros gourmet',desc:'Chocolate de verdade enrolado à mão, para a mesa da festa.',price:'R$ 220',unit:'o cento',art:brig()},
 {id:'pote',cat:'doce',name:'Bolo de pote',desc:'Camadas de massa, creme e fruta, prontas para levar na mão.',price:'R$ 14',unit:'por unidade',art:jar()},
 {id:'cupcake',cat:'doce',name:'Caixa de cupcakes',desc:'Seis cupcakes com cobertura em cores combinadas com a sua festa.',price:'R$ 60',unit:'caixa com 6',art:cupc()}
];
const grid=$('#grid');
grid.innerHTML=P.map(p=>`<article class="card reveal" data-cat="${p.cat}" data-id="${p.id}" data-cursor="Pedir"><div class="art">${p.art}</div><div class="card-b"><span class="tag">${p.cat==='bolo'?'Bolo':'Doce'}</span><h3>${p.name}</h3><p>${p.desc}</p><div class="card-f"><div class="price"><small>${p.unit}</small><b>${p.price}</b></div><button class="btn sm" type="button">Encomendar</button></div></div></article>`).join('');
$('.disc').innerHTML=hero();
const grp=$('.grp'); grp.after(grp.cloneNode(true));
$('#yr').textContent=new Date().getFullYear();

/* ---------- toast ---------- */
let tt; const toast=m=>{const t=$('#toast'); t.textContent=m; t.classList.add('show'); clearTimeout(tt); tt=setTimeout(()=>t.classList.remove('show'),2400)};

/* ---------- order composer ---------- */
const f={name:$('#f-nome'),prod:$('#f-prod'),qty:$('#f-qtd'),date:$('#f-data'),obs:$('#f-obs'),msg:$('#f-msg')};
f.prod.innerHTML=P.map(p=>`<option value="${p.id}">${p.name}</option>`).join('')+'<option value="outro">Outro pedido (conte nas observações)</option>';
const d0=new Date(); f.date.min=`${d0.getFullYear()}-${String(d0.getMonth()+1).padStart(2,'0')}-${String(d0.getDate()).padStart(2,'0')}`;
const fmt=v=>{const [y,m,d]=v.split('-'); return `${d}/${m}/${y}`};
const build=()=>{
  const n=f.name.value.trim()||'[seu nome]', o=f.prod.options[f.prod.selectedIndex].text, q=f.qty.value.trim(), d=f.date.value?fmt(f.date.value):'[data]', ob=f.obs.value.trim();
  f.msg.value=`Olá, site-confeitaria! Aqui é ${n}.\n\nQuero encomendar: ${o}${q?` (${q})`:''}.\nData do evento ou retirada: ${d}.${ob?`\nObservações: ${ob}`:''}\n\nPode me passar valores e disponibilidade?`;
};
const form=$('#order');
form.addEventListener('input',build); form.addEventListener('change',build);
form.addEventListener('submit',e=>e.preventDefault());
build();
$('#copy').addEventListener('click',async()=>{
  f.msg.focus(); f.msg.select();
  try{ await navigator.clipboard.writeText(f.msg.value); toast('Mensagem copiada. É só colar no WhatsApp ou Instagram.'); }
  catch{ let ok=false; try{ok=document.execCommand('copy')}catch{} toast(ok?'Mensagem copiada. É só colar no WhatsApp ou Instagram.':'Texto selecionado. Copie com Ctrl+C ou segurando o toque.'); }
});
const pick=id=>{
  const p=P.find(x=>x.id===id); if(!p) return;
  f.prod.value=id; build(); toast(`${p.name} entrou na sua mensagem`);
  $('#encomendas').scrollIntoView({behavior:reduce?'auto':'smooth'});
};
grid.addEventListener('click',e=>{const c=e.target.closest('.card'); if(c) pick(c.dataset.id)});
grid.addEventListener('pointermove',e=>{
  const c=e.target.closest('.card'); if(!c) return;
  const r=c.getBoundingClientRect(); c.style.setProperty('--mx',(e.clientX-r.left)+'px'); c.style.setProperty('--my',(e.clientY-r.top)+'px');
});

/* ---------- menu filter ---------- */
$$('.chip').forEach(b=>b.addEventListener('click',()=>{
  $$('.chip').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  $$('.card').forEach(c=>{
    const show=b.dataset.k==='todos'||c.dataset.cat===b.dataset.k;
    c.hidden=!show;
    if(show){c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop');}
  });
}));

/* ---------- scroll reveal ---------- */
$$('[data-stagger]').forEach(g=>$$(':scope > .reveal',g).forEach((el,i)=>el.style.setProperty('--d',(i*90)+'ms')));
const revealEls=$$('.reveal');
const done=el=>{
  const delay=parseInt(el.style.getPropertyValue('--d'))||0;
  el.classList.add('in');
  setTimeout(()=>{el.classList.remove('reveal','in','from-left','from-right','zoom'); el.style.removeProperty('--d');},1000+delay);
};
if('IntersectionObserver' in window && !reduce){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){done(e.target); io.unobserve(e.target);}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  revealEls.forEach(el=>io.observe(el));
}else{ revealEls.forEach(el=>el.classList.add('in')); }

/* ---------- sticky nav, progress, active link, back to top ---------- */
const nav=$('.nav'), prog=$('.progress'), totop=$('.totop'), bar=$('.totop .bar');
const links=$$('.links a'), secs=links.map(a=>$(a.getAttribute('href')));
const C=157.08; let tick=false;
const onScroll=()=>{
  if(tick) return; tick=true;
  requestAnimationFrame(()=>{
    tick=false;
    const y=scrollY, max=root.scrollHeight-innerHeight, p=max>0?Math.min(1,y/max):0;
    nav.classList.toggle('scrolled',y>16);
    prog.style.setProperty('--p',p);
    bar.style.strokeDashoffset=C*(1-p);
    const show=y>480;
    totop.classList.toggle('show',show); totop.tabIndex=show?0:-1; totop.setAttribute('aria-hidden',show?'false':'true');
    let cur=-1; const line=innerHeight*.35;
    secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<=line) cur=i;});
    links.forEach((a,i)=>{a.classList.toggle('active',i===cur); if(i===cur) a.setAttribute('aria-current','true'); else a.removeAttribute('aria-current');});
  });
};
addEventListener('scroll',onScroll,{passive:true}); addEventListener('resize',onScroll); onScroll();
totop.addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'}));

const burger=$('.burger');
const setMenu=o=>{nav.classList.toggle('open',o); burger.setAttribute('aria-expanded',String(o)); burger.setAttribute('aria-label',o?'Fechar menu':'Abrir menu');};
burger.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
$$('.menu a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape') setMenu(false)});

/* ---------- custom cursor ---------- */
if(matchMedia('(hover: hover) and (pointer: fine)').matches){
  root.classList.add('has-cursor');
  const dot=$('.c-dot'), ring=$('.c-ring');
  let x=0,y=0,rx=0,ry=0,seen=false;
  const state=t=>{
    ring.classList.remove('hover','label','hide'); ring.textContent=''; dot.classList.remove('hide');
    if(!t||!t.closest) return;
    if(t.closest('input,textarea,select')){ring.classList.add('hide'); dot.classList.add('hide'); return;}
    if(t.closest('a,button,summary,label,[role="button"]')){ring.classList.add('hover'); dot.classList.add('hide'); return;}
    const lab=t.closest('[data-cursor]');
    if(lab){ring.classList.add('label'); ring.textContent=lab.dataset.cursor; dot.classList.add('hide');}
  };
  addEventListener('pointermove',e=>{
    if(e.pointerType==='touch') return;
    x=e.clientX; y=e.clientY;
    if(!seen){seen=true; rx=x; ry=y;}
    root.classList.add('cursor-on');
    dot.style.transform=`translate(${x}px,${y}px)`;
  },{passive:true});
  document.addEventListener('pointerover',e=>state(e.target));
  document.addEventListener('pointerdown',()=>ring.classList.add('down'));
  document.addEventListener('pointerup',()=>ring.classList.remove('down'));
  root.addEventListener('mouseleave',()=>root.classList.remove('cursor-on'));
  const loop=()=>{
    const k=reduce?1:.2; rx+=(x-rx)*k; ry+=(y-ry)*k;
    ring.style.transform=`translate(${rx}px,${ry}px)`;
    requestAnimationFrame(loop);
  };
  loop();
}
})();
