/* ====== EDIT YOUR LINKS HERE ====== */
const LINKS={
  linkedin:"https://www.linkedin.com/in/stereena/",
  email:"https://mail.google.com/mail/?view=cm&fs=1&to=stereenapatrick@gmail.com&su=Hello%20Stereena",
  pressganey:"https://www.pressganey.com/",
  interviewBetter:"https://interviewbetter.io/",
  foundersBar:"https://foundersbar.com/",
  railway:"https://docs.google.com/presentation/d/e/2PACX-1vTrXSm3xnWNX5zOM6TPQyQ_qneCQYJiM111Jo9RSgROm2fsl3wB9Y6iye_LoWH0LtLEaH0APdIv-e5m/pub?start=true&loop=false&delayms=3000",
  pelican:"https://docs.google.com/presentation/d/e/2PACX-1vS53_EjCq_hT-ErD4-XoQbOIbLJECFterFkjcEE3E1tcIfGkaS1xGa0kKi34Qd0rQw0nCiaGe7W4MKx/pub?start=true&loop=false&delayms=3000"
};
/* Writing cards and buttons appear only after you replace the YOUR- links */
const WRITING={
 platforms:[["Medium","https://YOUR-MEDIUM-PROFILE"],["LinkedIn articles","https://YOUR-LINKEDIN-ARTICLES"],["Substack","https://YOUR-SUBSTACK"]],
 articles:[
  {t:"Why every customer review deserves a thoughtful reply",p:"Medium",u:"https://YOUR-ARTICLE-1",b:"How a good reply protects a brand in public."},
  {t:"Handling a high-risk review without losing your brand voice",p:"LinkedIn",u:"https://YOUR-ARTICLE-2",b:"Escalation, tone and quality checks."},
  {t:"What Dubai brands can learn from online reviews",p:"Medium",u:"https://YOUR-ARTICLE-3",b:"Reputation in a customer-first market."}
 ]};
/* ====== PAGE SCRIPTS ====== */
const $=id=>document.getElementById(id);
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');
document.querySelectorAll('[data-link]').forEach(a=>a.href=LINKS[a.dataset.link]);

/* nav highlight, reveal, counters */
const links=[...document.querySelectorAll('nav a')];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const id=e.target.id==='about'?'top':e.target.id;links.forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+id))}}),{rootMargin:'-45% 0px -50% 0px'});
['top','about','works','projects','writing'].forEach(i=>io.observe($(i)));
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>rio.observe(el));
function count(el){const n=+el.dataset.n,s=el.dataset.s||'';if(rm){el.textContent=n+s;return}let t0;const f=t=>{t0=t0||t;const k=Math.min((t-t0)/1300,1);el.textContent=Math.round(n*(1-Math.pow(1-k,3)))+(k===1?s:'');k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}
document.querySelectorAll('[data-n]').forEach(count);

/* expertise accordion */
const sks=[...document.querySelectorAll('.sk')];
sks.forEach(s=>{const t=()=>sks.forEach(x=>x.classList.toggle('on',x===s&&!s.classList.contains('on')));s.onclick=t;s.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}}});

/* case studies */
const cases=[
{n:"Press Ganey",role:"Reputation management",sum:"Reviews for ~80 US enterprise accounts",
 ctx:"Enterprise brands in healthcare, retail and food service need every public review answered accurately, in their own voice, and quickly. A weak reply on a sensitive case can damage trust.",
 did:["Managed review responses for around 80 US-based client accounts.","Followed escalation procedures on high-risk cases.","Customised response templates to the review, the concern and the brand.","Kept replies consistent with client-specific guidelines.","Passed strict quality checks on accuracy, tone and compliance."],
 bring:[["Brand-safe replies","Every response fits the brand's voice and guidelines."],["Calm with high-risk cases","I assess the risk and escalate the right way."],["Quality at scale","Attention to detail across many accounts, even on minor issues."]],
 tags:["ORM","Review management","Brand voice","Escalations","QA"],link:"pressganey|Visit Website"},
{n:"Interview Better",role:"Product and marketing",sum:"Website, leads and customers",
 ctx:"Interview Better is an interview-training product with scheduled mock interviews, an ATS resume score checker and resume packages. It needed a smooth website and a steady flow of quality leads.",
 did:["Coordinated website design changes around market needs and customer expectations.","Checked site performance daily and worked with developers to fix glitches.","Scheduled mock interviews and answered customer queries, including technical issues.","Handed leads to sales and reported lead quality to the Ads Manager so ads could be sharper.","Helped create ad creatives for different audiences.","Supported ATS-friendly resumes for clients in India and the UAE.","Wrote SEO blogs and web content based on keyword research."],
 bring:[["Team coordination","I connect sales, marketing, ads and tech so issues get fixed fast."],["Lead quality feedback","I report which leads are weak so ads can be targeted better."],["Customer care","I handle queries, scheduling and technical problems calmly."]],
 tags:["SEO","Meta Ads","Lead handover","Website operations","Content writing"],link:"interviewBetter|Visit the product"},
{n:"FoundersBar",role:"Business development",sum:"100+ creator leads and outreach",
 ctx:"FoundersBar for Creators page helps small creators who have a good audience and want to start a business, including those who need MVP development. The goal was to find these creators in different niches and start conversations with them.",
 did:["Researched creators on LinkedIn, Instagram and YouTube, focusing on small creators with an engaged audience and a business idea.","Collected more than 100 leads from different countries, grouped by niche.","Drafted cold email outreach tailored to each niche.","Drafted outreach for real estate influencers with the potential to build their own business, a strong fit for Dubai where real estate creators are very active.","Built backlinks to raise the project's visibility by writing articles, posting on X (Twitter) and using other channels.","Kept lead records for follow-ups."],
 bring:[["Niche lead research","I find the right people, not just many people."],["Outreach that fits","I write emails that speak to each audience."],["Dubai market angle","I understand why real estate creators matter in the UAE."]],
 note:"The company has since removed the original posts and documents, so I have described the work here instead of linking it.",
 tags:["Lead research","Cold email","Real estate creators","Backlinks","MVP leads"],link:"foundersBar|Visit FoundersBar"}];
const steps=[["Monitor","Track incoming customer feedback across review platforms."],["Assess","Understand the context, the customer's concern and the risk level."],["Select","Choose the client-approved response template or the escalation route."],["Quality check","Verify grammar, tone, accuracy, personalisation and client guideline fit."],["Respond","Complete the reply within client requirements and SLAs."]];
const ct=$('ctabs'),cb=$('cbody');let cur=0,sp=0,touched=false;const seen=new Set();
cases.forEach((c,i)=>{const b=document.createElement('button');b.setAttribute('role','tab');b.innerHTML=`<small>0${i+1} · ${c.role}</small><strong>${c.n}</strong><span>${c.sum}</span>`;b.onclick=()=>{cur=i;draw()};ct.appendChild(b)});
function showStep(i){sp=i;[...$('steps').children].forEach((b,j)=>b.setAttribute('aria-selected',i===j));$('sp').textContent=steps[i][1]}
function draw(){const c=cases[cur],n=(cur+1)%cases.length,[k,t]=c.link.split('|');seen.add(cur);
[...ct.children].forEach((b,i)=>{b.setAttribute('aria-selected',i===cur);b.classList.toggle('new',!seen.has(i))});
cb.innerHTML=`<div class="chead"><div class="thumb"><img src="assets/case-${cur+1}.png" alt="" onerror="this.remove()"><b>0${cur+1}</b></div><div><span class="chip">${c.role}</span><h3>${c.n}</h3><p>${c.ctx}</p></div></div>
<div class="cgrid"><div class="cdid"><h4>What I did</h4><ul class="ticks">${c.did.map(x=>`<li>${x}</li>`).join('')}</ul>${c.note?`<p class="note">${c.note}</p>`:''}</div>
<div class="cbring"><h4>What I bring to the table</h4>${c.bring.map(x=>`<div class="bring"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}<div class="tags">${c.tags.map(x=>`<span>${x}</span>`).join('')}</div></div></div>
${cur===0?'<div class="proc"><h4>How I handle a review</h4><div class="steps" id="steps" role="tablist"></div><div class="sp" id="sp" aria-live="polite"></div></div>':''}
<div class="next"><a class="pill solid" href="${LINKS[k]}" target="_blank" rel="noopener">${t} ↗</a><span>Case ${cur+1} of ${cases.length}</span><button class="pill" id="nx">Next: ${cases[n].n} →</button></div>`;
if(cur===0){steps.forEach((s,i)=>{const b=document.createElement('button');b.innerHTML=`<b>${i+1}</b>${s[0]}`;b.setAttribute('role','tab');b.onclick=()=>{touched=true;showStep(i)};$('steps').appendChild(b)});showStep(0)}
$('nx').onclick=()=>{cur=n;draw();ct.scrollIntoView({behavior:rm?'auto':'smooth',block:'start'})}}
ct.addEventListener('keydown',e=>{if(/Arrow/.test(e.key)){e.preventDefault();cur=(cur+(/Down|Right/.test(e.key)?1:cases.length-1))%cases.length;draw();ct.children[cur].focus()}});
draw();
/* the review steps advance on their own until the visitor clicks one */
if(!rm)setInterval(()=>{const s=$('steps');if(!s||touched)return;const r=s.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)showStep((sp+1)%steps.length)},2600);

/* writing */
const real=u=>!u.includes('YOUR-');
const arts=WRITING.articles.filter(a=>real(a.u)),plats=WRITING.platforms.filter(p=>real(p[1]));
$('wcards').innerHTML=arts.map(a=>`<a href="${a.u}" target="_blank" rel="noopener"><div><small>${a.p}</small><h3>${a.t}</h3><p>${a.b}</p></div><span>Read article ↗</span></a>`).join('');
$('wplat').innerHTML=plats.length?plats.map(p=>`<a class="pill" href="${p[1]}" target="_blank" rel="noopener">Read on ${p[0]} ↗</a>`).join(''):'<p>New articles are on the way. Message me if you would like a writing sample.</p>';