// Interações simples: abas do painel de produtos, formulário de cotação e animação do fluxo de ar.
{
// ---- Abas do painel de produtos ----
const tabs=document.getElementById('tabs'),panes=document.querySelectorAll('#pmain .pane');
tabs.addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;const i=+b.dataset.i;
  tabs.querySelectorAll('.tab').forEach((t,j)=>{t.classList.toggle('on',j===i);t.setAttribute('aria-selected',j===i)});
  panes.forEach((p,j)=>p.hidden=j!==i)});

// ---- Formulário de cotação → WhatsApp ----
const form=document.getElementById('form');
form.addEventListener('submit',e=>{
  e.preventDefault();const v=id=>document.getElementById(id).value.trim();
  const msg=`Olá! Gostaria de uma cotação.\nNome: ${v('fNome')}\nEmpresa: ${v('fEmp')}\nEquipamento: ${v('fEq')}\nProcesso: ${v('fProc')}\nResina: ${v('fRes')||'-'}\nProdução: ${v('fKg')||'-'}\n${v('fMsg')}`;
  const a=document.createElement('a');a.href=`https://wa.me/${form.dataset.whatsapp}?text=`+encodeURIComponent(msg);a.target='_blank';a.rel='noopener';a.textContent='Abrir conversa no WhatsApp com a mensagem pronta';
  const o=document.getElementById('out');o.textContent='';o.append(a);a.click();
});

// ---- Animação do caminho do ar (seção Como funciona) ----
const path=document.getElementById('air'),dots=document.getElementById('dots'),L=path.getTotalLength(),N=18,cs=[];
for(let i=0;i<N;i++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('r','4.5');dots.append(c);cs.push(c)}
const st=[...document.querySelectorAll('#steps div')],t0=performance.now();
const col=u=>u<.33?'#3b8fd6':u<.6?'#4fc3f0':'#e8f6ff';
const reduz=matchMedia('(prefers-reduced-motion:reduce)').matches;
(function f(now){const t=(now-t0)/1000;cs.forEach((c,i)=>{const u=((t*.09)+i/N)%1,p=path.getPointAtLength(u*L);c.setAttribute('cx',p.x);c.setAttribute('cy',p.y);c.setAttribute('fill',col(u));c.setAttribute('opacity',u>.96?0:1)});
  const s=Math.floor((t*.25)%4);st.forEach((el,i)=>el.classList.toggle('on',i===s));if(!reduz)requestAnimationFrame(f)})(t0);
}
