(()=>{
'use strict';
const $=selector=>document.querySelector(selector);
const dialog=$('#site-search-dialog'),input=$('#site-search-query');
let language=document.documentElement.lang.startsWith('en')?'en':'zh-CN';

const t=(zh,en)=>language==='en'?en:zh;
const labels={home:['文档首页','Docs home'],guides:['使用指南','Guides'],demos:['功能演示','Demos'],updates:['产品更新','Updates'],faq:['常见问题','FAQ'],articles:['文章','Articles']};
const normalize=value=>String(value||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}\s._+\-]/gu,' ').replace(/\s+/g,' ').trim();
let items,request,limit=20,composing=false;
function highlightMatches(root,value,name){
  const native=!!(CSS.highlights&&window.Highlight);
  if(native)CSS.highlights.delete(name);
  const previous=root.querySelectorAll('mark.search-match');
  previous.forEach(mark=>mark.replaceWith(...mark.childNodes));if(previous.length)root.normalize();
  const words=[...new Set(normalize(value).split(' ').filter(Boolean))].sort((a,b)=>b.length-a.length);
  if(!words.length)return null;
  const pattern=new RegExp(words.map(word=>word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'giu');
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[],ranges=[];
  while(walker.nextNode())if(!walker.currentNode.parentElement.closest('script,style,button,.code-head,.article-meta,[hidden]'))nodes.push(walker.currentNode);
  for(const node of nodes){
    const text=node.textContent,matches=[...text.matchAll(pattern)];
    if(!matches.length)continue;
    const fragment=document.createDocumentFragment();let offset=0;
    for(const match of matches){
      if(native){const range=new Range();range.setStart(node,match.index);range.setEnd(node,match.index+match[0].length);ranges.push(range);}
      else{fragment.append(text.slice(offset,match.index));const mark=document.createElement('mark');mark.className='search-match';mark.textContent=match[0];fragment.append(mark);offset=match.index+match[0].length;}
    }
    if(!native){fragment.append(text.slice(offset));node.replaceWith(fragment);}
  }
  if(native){CSS.highlights.set(name,new Highlight(...ranges));return ranges[0]||null;}
  const first=root.querySelector('mark.search-match');
  if(!first)return null;
  const range=new Range();range.selectNodeContents(first);return range;
}
// Only bilingual hubs share one route. Article languages come from their own URLs.
const hubPaths=new Set(['/','/articles/','/help/','/updates/','/faq/','/categories/','/tags/','/archives/']);
function hubHref(href,locale){
  const url=new URL(href,location.href);
  if(url.origin!==location.origin||!hubPaths.has(url.pathname))return href;
  if(locale==='en')url.searchParams.set('lang','en');
  else url.searchParams.delete('lang');
  return url.pathname+url.search+url.hash;
}
function hubLanguage(fallback){
  const lang=new URLSearchParams(location.search).get('lang');
  if(lang==='en'||lang==='zh-CN')return lang;
  if(location.pathname==='/faq/'&&location.hash.endsWith('-en'))return 'en';
  return fallback;
}
function syncHubUrl(locale){
  const url=new URL(location.href);
  if(locale==='en')url.searchParams.set('lang','en');
  else url.searchParams.delete('lang');
  if(url.href!==location.href)history.replaceState(null,'',url);
}
function siteHref(slug, isEn) {
  if (slug === 'home') return isEn ? 'https://wisteriasoftware.uk/' : 'https://wisteriasoftware.uk/zh-Hans/';
  if (slug === 'englishflow') return 'https://wisteriasoftware.uk/englishflow/';
  if (slug === 'blue-bunny-play') return isEn ? 'https://wisteriasoftware.uk/blue-bunny-play/' : 'https://wisteriasoftware.uk/blue-bunny-play/zh-Hans/';
  if (slug === 'demo') return isEn ? 'https://wisteriasoftware.uk/demo' : 'https://wisteriasoftware.uk/democn';
  if (slug === 'outline-pro') return isEn ? 'https://wisteriasoftware.uk/outline-pro#pricing' : 'https://wisteriasoftware.uk/zh-Hans/outline-pro#pricing';
  if (slug === 'support-contact') return isEn ? 'https://wisteriasoftware.uk/support#contact' : 'https://wisteriasoftware.uk/zh-Hans/support#contact';
  return isEn ? 'https://wisteriasoftware.uk/' + slug : 'https://wisteriasoftware.uk/zh-Hans/' + slug;
}
function setLanguage(next){
  language=next==='en'?'en':'zh-CN';
  const isEn=language==='en';
  document.documentElement.dataset.uiLang=language;
  document.documentElement.lang=language;
  $('.site-header').dataset.shellLang=language;
  $('.nav-subtabs').setAttribute('aria-label',t('文档导航','Documentation'));
  $('.wisteria-footer').setAttribute('aria-label',t('页脚导航','Footer'));
  document.querySelectorAll('a[href^="/"]:not([data-site-link])').forEach(link=>{
    const href=link.getAttribute('href');
    const target=hubHref(href,language);
    if(target!==href)link.setAttribute('href',target);
  });
  document.querySelectorAll('.site-header [data-zh],.wisteria-footer [data-zh],#site-search-dialog [data-zh]').forEach(el=>el.textContent=el.dataset[isEn?'en':'zh']);
  document.querySelectorAll('[data-nav]').forEach(el=>el.textContent=t(...labels[el.dataset.nav]));
  const brand=$('.brand');if(brand){brand.setAttribute('aria-label',t('Wisteria Software 首页','Wisteria Software home'));brand.href=siteHref('home',isEn);}
  document.querySelectorAll('[data-site-link]').forEach(link=>{link.href=siteHref(link.dataset.siteLink,isEn);});
  const searchSpan=$('.header-search>span');if(searchSpan)searchSpan.textContent=t('搜索','Search');
  const searchBtn=$('.header-search');if(searchBtn)searchBtn.setAttribute('aria-label',t('搜索文档','Search documentation'));
  const langBtn=$('.home-language');if(langBtn){langBtn.textContent='EN/中';langBtn.setAttribute('aria-label',t('切换语言','Switch language'));}
  const themeBtn=$('.home-theme');if(themeBtn){themeBtn.textContent=t('外观','Theme');themeBtn.setAttribute('aria-label',t('切换明暗模式','Toggle color theme'));}
  $('.site-dialog-close').setAttribute('aria-label',t('关闭搜索','Close search'));
  $('#site-nav').setAttribute('aria-label',t('产品导航','Products'));
  input.placeholder=t('搜索文章、教程、更新…','Search articles, guides, updates…');
  if(items&&dialog.open)render();
  try{localStorage.setItem('wisteria-ui-language',language);}catch(_){}
}
function loadSearch(){
  if(!request)request=fetch('/home-search.json').then(response=>{
    if(!response.ok)throw Error('Search unavailable');return response.json();
  }).then(index=>{
    items=index.map(item=>({...item,titleText:normalize(item.title),summaryText:normalize(item.summary),keywordsText:normalize(item.keywords),bodyText:normalize(item.body)}));return items;
  }).catch(error=>{request=null;throw error;});
  return request;
}
function snippet(item,words){
  const body=(item.body||item.summary||'').replace(/\s+/g,' '),found=words.find(word=>body.toLowerCase().includes(word));
  if(!found){
    if(words.every(word=>normalize(item.title+' '+item.summary).includes(word))&&item.summary)return item.summary;
    if(words.some(word=>(item.keywords||'').toLowerCase().includes(word))){
      const labels=[...new Set([...(item.categories||[]),...(item.tags||[])])];
      words.forEach(word=>{if(!normalize(labels.join(' ')).includes(word))labels.push(word);});
      return labels.join(' · ');
    }
    if(item.summary)return item.summary;
  }
  const position=found?body.toLowerCase().indexOf(found):0,start=Math.max(0,position-22);
  return(start?'…':'')+body.slice(start,start+115)+(body.length>start+115?'…':'');
}
function render(){
  if(!items)return;
  const words=normalize(input.value).split(' ').filter(Boolean);
  const found=items.map(item=>{
    let score=0;
    for(const word of words){
      const title=item.titleText.includes(word),summary=item.summaryText.includes(word),keywords=item.keywordsText.includes(word),body=item.bodyText.includes(word);
      if(!title&&!summary&&!keywords&&!body)return null;
      score+=(title?40:0)+(summary?12:0)+(keywords?16:0)+(body?1:0);
    }
    if(!words.length)score+=item.pin||0;
    return{item,score};
  }).filter(Boolean).sort((a,b)=>Number(b.item.lang===language)-Number(a.item.lang===language)||b.score-a.score||(b.item.updated||b.item.date||'').localeCompare(a.item.updated||a.item.date||''));
  $('.site-search-meta').textContent=words.length?t(`找到 ${found.length} 篇结果`,`${found.length} results`):t(`全部文档 · ${items.length} 篇`,`All documentation · ${items.length}`);
  $('#site-search-results').replaceChildren(...found.slice(0,limit).map(({item})=>{
    const li=document.createElement('li'),link=document.createElement('a'),title=document.createElement('span'),description=document.createElement('p');
    const url=new URL(hubHref(item.href,item.lang),location.origin);
    if(words.length&&!['/help/','/updates/'].includes(url.pathname))url.searchParams.set('highlight',input.value.trim());
    link.href=url.href;link.lang=item.lang;title.className='site-search-result-title';title.textContent=item.lang===language?item.title:t('英文 · ','Chinese · ')+item.title;description.textContent=snippet(item,words);
    link.append(title,description);li.append(link);return li;
  }));
  highlightMatches($('#site-search-results'),input.value,'wisteria-results');
  $('.site-search-empty').hidden=found.length>0;$('.site-search-more').hidden=found.length<=limit;
}
async function fetchResults(){
  $('.site-search-meta').textContent=t('正在加载文档…','Loading documentation…');$('.site-search-retry').hidden=true;
  try{await loadSearch();render();}catch(_){$('.site-search-meta').textContent=t('文档加载失败，请重试','Unable to load documentation. Please retry.');$('.site-search-retry').hidden=false;}
}
function openSearch(value=''){
  if(document.querySelector('dialog[open]')&&!dialog.open)return;
  if(document.querySelector('.directory[data-open="true"]'))return;
  input.value=typeof value==='string'?value:'';limit=20;$('.site-search-scroll').scrollTop=0;
  if(!dialog.open)dialog.showModal();input.focus({preventScroll:true});
  if(items)render();else void fetchResults();
}
$('.home-theme').addEventListener('click',()=>{
  const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=theme;
  try{localStorage.setItem('wisteria-ui-theme',theme);}catch(_){}
});
document.querySelectorAll('[data-open-search]').forEach(button=>button.addEventListener('click',()=>openSearch()));
input.addEventListener('input',()=>{limit=20;$('.site-search-scroll').scrollTop=0;render();});
input.addEventListener('compositionstart',()=>{composing=true;});input.addEventListener('compositionend',()=>{composing=false;render();});
$('#site-search-form').addEventListener('submit',event=>{event.preventDefault();if(!composing)$('#site-search-results a')?.click();});
$('.site-search-more').addEventListener('click',()=>{limit+=20;render();});$('.site-search-retry').addEventListener('click',fetchResults);
document.addEventListener('keydown',event=>{
  if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'&&!document.querySelector('dialog[open]')){event.preventDefault();openSearch();}
});
if(!('closedBy'in HTMLDialogElement.prototype)){
  const outside=(event,target)=>{const box=target.getBoundingClientRect();return event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom;};
  document.querySelectorAll('dialog[closedby="any"]').forEach(target=>{let pressedOutside=false;target.addEventListener('pointerdown',event=>{pressedOutside=outside(event,target);});target.addEventListener('pointerup',event=>{if(pressedOutside&&outside(event,target))target.close();});});
}
window.WisteriaSite={openSearch,loadSearch,setLanguage,highlightMatches,hubLanguage,syncHubUrl};
})();
