import {services} from './services.js';
import {styles} from './styles.js';

const icons=[
'M3 4h18v16H3z M3 9h18M8 9v11',
'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0M15 15l6 6M7 11l3-3 2 2',
'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
'M12 2l10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5',
'M9 18h6M10 22h4M9 15a7 7 0 1 1 6 0M12 15v-5',
'M5 7h14a2 2 0 0 1 2 2v10H3V9a2 2 0 0 1 2-2M12 3v4M8 12v2M16 12v2M1 11v4M23 11v4',
'M4 4h16v17H4zM9 3h6v3H9zM8 13l3 3 5-6'
];
const svg=d=>'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+d+'"/></svg>';
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const optional='<span class="opt">Optional</span>';
const validEmail=/^[^\s@<>]+@(?:[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?\.)+[a-z]{2,63}$/i;
export function website(value){
  const raw=value.trim();
  if(!raw || /[\s\\]/.test(raw) || /^https?:\/($|[^/])/i.test(raw))return '';
  try{
    const u=new URL(/^https?:\/\//i.test(raw)?raw:'https://'+raw);
    if(u.username||u.password||!validEmail.test('a@'+u.hostname)||u.hostname.length>253)return '';
    const normalized=u.href.replace(/\/$/,raw.endsWith('/')?'/':'');
    return normalized.length<=180?normalized:'';
  }catch{return ''}
}
export function route(path,params){
  const id=params.get('service');
  const audit=path.replace(/\/$/,'').endsWith('/audit');
  return {id:audit?'ai-visibility':id,shopify:params.get('review')==='shopify'};
}
export class FrostrekEnquiry extends HTMLElement {
  constructor(){
    super();
    this.root=this.attachShadow({mode:'open'});
    this.drafts=new Map();
    this.contact={};
    this.step=0;
    this.root.addEventListener('click',e=>this.clickAction(e));
    this.root.addEventListener('submit',e=>{e.preventDefault();this.advance()});
    for(const event of ['input','change'])this.root.addEventListener(event,e=>{
      const el=e.target;
      if(el.id==='service' && event==='change')this.switchTo(el.value);
      if(!el.name)return;
      (this.step===0?this.project:this.contact)[el.name]=el.value;
      this.clearError(el);
    });
  }
  connectedCallback(){
    if(this.service)return;
    const r=route(location.pathname,new URLSearchParams(location.search));
    this.switchTo(this.getAttribute('service')||r.id,false);
    if(this.service.id==='ai-visibility'&&(this.getAttribute('review')==='shopify'||r.shopify))this.choose('review','Shopify store');
  }
  switchTo(id,focus=true){
    this.service=services.find(s=>s.id===id)||services[0];
    if(!this.drafts.has(this.service.id))this.drafts.set(this.service.id,{});
    this.project=this.drafts.get(this.service.id);
    this.step=0;
    this.draw(focus);
  }
  choose(k,value){
    const d=this.project;
    if(k==='review'){
      if(d.review==='Shopify store'&&d.choice==='E-commerce / D2C')d.choice='';
      if(value==='Shopify store')d.choice='E-commerce / D2C';
      this.root.querySelector('#choice').value=d.choice||'';
    }
    d[k]=value;
    this.root.querySelectorAll('[data-key="'+k+'"]').forEach(b=>b.setAttribute('aria-pressed',String(b.value===value)));
  }
  clickAction(e){
    const b=e.target.closest('button');
    if(!b)return;
    const {key,service,action}=b.dataset;
    if(service)return this.switchTo(service);
    if(key)return this.choose(key,this.project[key]===b.value?'':b.value);
    if(action==='sample'){
      Object.assign(this.contact,{name:'Alex Sharma',email:'alex@example.com',company:'Example Studio'});
      this.draw(false);
      this.root.querySelector('#name').focus();
    }
    if(action==='back'||action==='edit'){
      this.step=action==='edit'?0:this.step-1;
      this.draw();
    }
  }
  clearError(el){
    el.removeAttribute('aria-invalid');
    const msg=this.root.getElementById(el.id+'-error');
    if(msg)msg.textContent='';
  }
  error(id,msg){
    const el=this.root.getElementById(id);
    el.setAttribute('aria-invalid','true');
    this.root.getElementById(id+'-error').textContent=msg;
    el.focus();
  }
  advance(){
    if(this.step>=2)return;
    const d=this.project,c=this.contact;
    const form=this.root.querySelector('form');
    for(const el of form.elements)if(el.name){
      (this.step?c:d)[el.name]=el.value.trim();
      this.clearError(el);
    }
    if(!this.step){
      if(this.service.id==='ai-visibility'){
        const u=website(d.website);
        if(!u)return this.error('website','Enter a website address such as https://example.com.');
        d.website=u;
      }
      if(!d.details)return this.error('details','Briefly describe what you need.');
    }else{
      if(!c.name)return this.error('name','Enter your name.');
      if(!validEmail.test(c.email))return this.error('email','Enter a valid work email.');
    }
    this.step++;
    this.draw();
  }
  get brief(){
    const d=this.project,s=this.service,c=this.contact;
    const fields=[['Service',s.name],['Enquiry',d.for==='A client'?'Partnership · Client project':'Project enquiry']];
    if(s.id==='ai-visibility')fields.push(['Review',d.review],['Website',d.website]);
    fields.push(['Focus',d.focus],['For',d.for],[s.field,d.field],[s.select,d.choice],['Project details',d.details],['Name',c.name],['Work email',c.email],['Company',c.company]);
    return Object.fromEntries(fields.filter(([,v])=>v?.trim()));
  }
  chips(k,label,values){
    return '<fieldset><legend>'+esc(label)+optional+'</legend><div class="chips">'+values.map(v=>'<button type="button" data-key="'+k+'" value="'+esc(v)+'" aria-pressed="'+(this.project[k]===v)+'">'+esc(v)+'</button>').join('')+'</div></fieldset>';
  }
  field(k,label,ph,required=false,choices=null){
    const v=(this.step?this.contact:this.project)[k]||'';
    const attrs=' id="'+k+'" name="'+k+'" aria-describedby="'+k+'-error" placeholder="'+esc(ph)+'" '+(required?'required':'');
    const html=choices?'<select'+attrs+'><option value="">Select…</option>'+choices.map(o=>'<option '+(v===o?'selected':'')+'>'+esc(o)+'</option>').join('')+'</select>':
    k==='details'?'<textarea rows="3" maxlength="1500"'+attrs+'>'+esc(v)+'</textarea>':
    '<input type="'+(k==='email'?'email':'text')+'" maxlength="180"'+attrs+' value="'+esc(v)+'">';
    return '<div class="field"><label for="'+k+'">'+esc(label)+(required?' <span class="star">*</span>':optional)+'</label>'+html+'<div class="error" role="alert" id="'+k+'-error"></div></div>';
  }
  content(){
    const s=this.service,partner=this.project.for==='A client';
    if(this.step===2)return '<h1 tabindex="-1">Review your enquiry</h1><p>This is how your project brief would look.</p><dl>'+Object.entries(this.brief).map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd>').join('')+'</dl><div class="notice">✓ Preview complete. No message has been sent.</div>';
    if(this.step===1)return '<h1 tabindex="-1">How can we reach you?</h1><p>'+esc(s.name)+' · '+(partner?'Partner':'Project')+' enquiry</p><div class="notice">Preview only. Use sample details to try this step.<button type="button" data-action="sample">Use sample contact details</button></div><div class="pair">'+this.field('name','Full name','Alex Sharma',true)+this.field('email','Work email','alex@example.com',true)+'</div>'+this.field('company','Company','Example Studio')+'<small>* Required fields</small>';
    return '<h1 tabindex="-1">'+esc(s.title)+'</h1><p>'+esc(s.intro)+'</p>'+
    (s.id==='ai-visibility'?this.chips('review','Which review do you need?',['Shopify store','General website'])+this.field('website','Website URL','https://example.com',true):'')+
    this.chips('focus',s.question,s.options)+this.chips('for','Who is this for?',['My business','A client'])+
    '<div class="pair">'+this.field('field',s.field,s.hint)+this.field('choice',s.select,'',false,s.choices)+'</div>'+
    this.field('details','Project details',s.example,true)+(s.notice?'<small>'+esc(s.notice)+'</small>':'');
  }
  draw(focus=true){
    const active=s=>s===this.service;
    const panel=this.step===2?'section':'form';
    this.root.innerHTML='<style>'+styles+'</style><div class="layout"><aside><div class="rail">Choose a service</div><nav aria-label="Choose a service">'+services.map((s,i)=>'<button type="button" data-service="'+s.id+'" aria-pressed="'+active(s)+'">'+svg(icons[i])+esc(s.name)+(active(s)?'<b aria-hidden="true">›</b>':'')+'</button>').join('')+'</nav><label for="service">Choose a service</label><select id="service">'+services.map(s=>'<option value="'+s.id+'" '+(active(s)?'selected':'')+'>'+esc(s.name)+'</option>').join('')+'</select><div class="land"></div></aside><div class="panel"><ol>'+['Project','Contact','Review'].map((s,i)=>'<li '+(i===this.step?'aria-current="step"':'')+' class="'+(i<=this.step?'active':'')+'"><b>'+(i<this.step?'✓':i+1)+'</b>'+s+'</li>').join('')+'</ol><'+panel+' autocomplete="off" novalidate>'+this.content()+
    '<footer>'+(this.step?'<button type="button" data-action="back">← Back</button>':'')+
    (this.step!==1?'<small>Preview only · Nothing will be sent</small>':'')+
    (this.step===2?'<button type="button" data-action="edit" class="primary">Edit project details</button>':'<button class="primary" type="submit">'+(this.step?'Review enquiry →':'Continue →')+'</button>')+'</footer></'+panel+'></div></div>';
    if(focus){
      this.root.querySelector('h1').focus({preventScroll:true});
      if(this.getBoundingClientRect().top<0)this.scrollIntoView({block:'start'});
    }
  }
}
if (typeof window !== 'undefined' && typeof customElements !== 'undefined' && !customElements.get('frostrek-enquiry')) {
  customElements.define('frostrek-enquiry', FrostrekEnquiry);
}

