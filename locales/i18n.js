/* Norwegian Cat Oracle V5.17.6 | compatible i18n core
 * Stable IDs; no translation of user-authored content; no external translation API.
 * English translations are explicitly curated JSON files. Missing templates fall back to zh-TW.
 */
(()=>{
 'use strict';
 const KEY='NorwegianCat_Language_v5170'; // Shared with the standalone install page.
 const valid=lang=>lang==='zh-TW'||lang==='en';
 let saved=''; try{saved=localStorage.getItem(KEY)||''}catch(_){}
 let launchLanguage='';
 try{launchLanguage=new URL(location.href).searchParams.get('lang')||''}catch(_){}
 let current=valid(launchLanguage)?launchLanguage:(valid(saved)?saved:/^en\b/i.test(navigator.language||'')?'en':'zh-TW');
 if(valid(launchLanguage)){try{localStorage.setItem(KEY,current)}catch(_){}}
 // Keep the language in the install handoff URL for iOS homescreen installation;
 // a Preferences change keeps the query up to date so it never pins a stale language.
 let ui={},cards={},mail={},files={},systemEn={},systemZh={},stableEn={},stableZh={},legacyMap={},readyResolved=false,languageRefresh=false;
 const common={
  '偏好設定':'Preferences','窗台可以換顏色，也可以有一點聲音。':'You can change the colors of this little windowsill, and add a touch of sound.',
  '喜歡安靜的時候，本喵也懂。':'When you prefer quiet, the cat understands.',
  '介面配色':'Color theme','月夜煙紫':'Moonlit Violet','奶油米白':'Cream Beige','純黑靜夜':'Midnight Black','森林墨綠':'Forest Green','大海微藍':'Ocean Blue',
  '✓ 目前使用':'✓ Selected','選擇主題':'Choose theme','互動音效':'Interaction sounds','已開啟':'On','已關閉':'Off','音量大小':'Volume',
  '切換配色約需 1 秒柔和過渡，期間會暫停操作避免閃爍。':'Colors change with a gentle transition. Controls pause briefly to prevent flickering.',
  '輕輕點選、洗牌、翻牌、風之呢喃...時，會聽到柔和的聲音。預設關閉，不會播放音樂。':'Gentle sounds accompany taps, shuffling, card flips and whispers of wind. Sounds start off; no music will play.',
  '貓咪信箱':'Cat Mailbox','有信的時候，本喵會悄悄放在這裡。':'When the cat has a letter, it will quietly appear here.',
  '開啟收件匣':'Open inbox','收件匣':'Inbox','寫信給開發者':'Write to the creator','未讀':'Unread','返回收件匣':'Back to inbox',
  '信箱目前是空的。':'Your inbox is empty for now.','本喵有了新消息，就會悄悄放在這裡。':'When I have news, I will leave it here quietly.',
  '返回首頁':'Back home','關閉信箱':'Close mailbox','選擇語言':'Choose language','語言':'Language','繁體中文':'Traditional Chinese',
  '英文翻譯尚未完成，顯示原始中文內容。':'English version pending · showing the original Chinese letter.',
  '寫封信給開發者':'Write to the creator','開發者電子信箱':'Developer email','複製電子信箱':'Copy email address','填寫回饋表單':'Feedback form',
  '或試著開啟郵件程式':'Or open your email app','謝謝你願意分享心意。每封來信我們都很珍惜，但不一定能逐一回覆，還請見諒喵。':'Thank you for writing. Every message matters, but an individual reply is not guaranteed.',
  '遊戲不會儲存寄信內容。':'The game does not save the message you write to the creator.',
  '✉ 寫封信給開發者':'✉ Write to the Creator',
  '有什麼想說的話嗎？聊聊天、分享遊戲心得、回報 BUG，或是許願新功能，都歡迎寄信給我們喵。':'Anything you would like to share? Say hello, tell us about the game, report a bug, or suggest something new. The cat would love to hear from you.',
  '已複製信箱，想寫信時再寄就好喵。':'Email address copied. Write whenever you feel like it.',
  '複製未成功，可以長按或選取上方的電子信箱。':'Could not copy. Please select and copy the address above.',
  '給挪威貓貓的一封信':'A Letter to the Norwegian Cat',
  '信箱暫時無法讀取：':'Could not load the mailbox: ',
  '正在整理備份…':'Preparing your backup…',
  '已準備下載':'Download prepared',
  '未讀信件':'Unread letters',
  '心情文字':'Your words',
  '來自：挪威貓貓':'From: Norwegian Cat',
  '沒有新信件':'No new letters',
  '今日尚未收到來信':'No letters today',
  '喵～':'Meow~',
  '再試一次':'Try again','返回':'Back','確定':'OK','確認':'Confirm','取消':'Cancel',
  '收藏備份':'Back up memories','開啟功能選單':'Open menu','關閉':'Close','上一張':'Previous card','下一張':'Next card',
  '心情罐頭收藏室':'Mood Jar','心情罐頭':'Mood Jar','儲存修改':'Save changes','刪除':'Delete','編輯':'Edit',
  '喵～謝謝你的心情罐頭！':'Meow! Thank you for sharing your thoughts.',
  '信件資料庫載入中':'Loading the letter library…',
  '♫ 試聽一陣微風':'♫ Preview a gentle breeze',
  '試聽按鈕 01':'Preview button sound 01',
  '音效只在你主動操作時播放，設定保存在本機。':'Sounds play only after your actions. Settings are saved on this device.',
  '音效準備狀態會在開啟後顯示。':'Audio status appears after sounds are enabled.',
  '音效已關閉，不會在背景下載音效。':'Sounds are off. Audio is not downloaded in the background.'
 };
 const originalText=new WeakMap(),originalAttrs=new WeakMap();
 const translateLiteral=(v)=>Object.prototype.hasOwnProperty.call(common,v)?common[v]:null;
 const esc=str=>String(str??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const sanitizeText=v=>typeof v==='string'&&v.length<=12000?v:null;
 async function getJSON(rel){
  try{
   if(location.protocol==='file:')return null;
   const ctr=new AbortController(),id=setTimeout(()=>ctr.abort(),9000);
   let result;
   try{result=await fetch(new URL(rel,document.baseURI),{credentials:'same-origin',cache:'no-store',signal:ctr.signal});}finally{clearTimeout(id)}
   if(!result.ok)throw Error('HTTP '+result.status);
   return await result.json();
  }catch(e){console.warn('[Cat i18n] Could not load '+rel,e?.message||e);return null}
 }
 const api={
  get current(){return current},get renderingLanguage(){return languageRefresh},valid,
  get ready(){return ready},
  get supported(){return ['zh-TW','en']},
  has(namespace,key,locale=current){return typeof (locale==='en'?systemEn:systemZh)[namespace]?.[key]==='string'},
  stableKey(section,legacyKey){return legacyMap[section]?.[legacyKey]||null},
  info(){return {language:current,loaded:readyResolved,uiFields:Object.values(ui).reduce((n,s)=>n+Object.keys(s).length,0),cards:Object.keys(cards).length,mailTemplates:Object.keys(mail).length,resources:files,stableUI:{zh:Object.keys(stableZh).length,en:Object.keys(stableEn).length}}},
  uiValue(section,key){
   if(current!=='en')return null;
   const stableId=legacyMap[section]?.[key];
   const val=(stableId&&Object.prototype.hasOwnProperty.call(stableEn,stableId))?stableEn[stableId]:ui[section]?.[key];
   return typeof val==='string'?val:Array.isArray(val)&&val.length?val:null;
  },
  uiText(stableId,zh='',params={}){
   const dict=current==='en'?stableEn:stableZh;
   const template=Object.prototype.hasOwnProperty.call(dict,stableId)?dict[stableId]:
    (Object.prototype.hasOwnProperty.call(stableZh,stableId)?stableZh[stableId]:zh);
   if(typeof template!=='string')return zh;
   return template.replace(/\{([A-Za-z0-9_]+)\}/g,(match,name)=>Object.prototype.hasOwnProperty.call(params,name)?String(params[name]):match);
  },
  card(id,field){
   if(current!=='en')return null;
   if(field==='keys'){
    const core=cards[String(id)]?.core;
    return typeof core==='string'?core.split(',').map(x=>x.trim()).filter(Boolean):null;
   }
   return sanitizeText(cards[String(id)]?.[field]);
  },
  groupName(zh){if(current!=='en')return zh;return ({'行動與姿態':'Actions & Postures','情緒與神態':'Feelings & Expressions','關係與互動':'Relationships & Connection','徵兆與日常物件':'Signs & Everyday Objects','直覺與命運轉折':'Intuition & Turning Points','時間、節奏與安定':'Time, Rhythm & Rest','秘境系列':'Secret Realm'})[zh]||zh},
  // Shared, stable display keys. Player records and IDs are never translated.
  t(namespace,key,zh='',params={}){
   const dictionary=(current==='en'?systemEn:systemZh)[namespace]||{};
   const value=dictionary[key];
   const backup=systemZh[namespace]?.[key];
   const template=typeof value==='string'?value:typeof backup==='string'?backup:String(zh??'');
   return template.replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/g,(whole,name)=>Object.prototype.hasOwnProperty.call(params,name)?String(params[name]):whole);
  },
  achievement(item){
   const fallback={title:item?.title||'',description:item?.description||''};
   const localized=(current==='en'?systemEn:systemZh).achievements?.[item?.id];
   return localized&&typeof localized.title==='string'&&typeof localized.description==='string'?localized:fallback;
  },
  error(error,kind='generic'){
   const reason=String(error?.message||error||'');
   if(current!=='en')return reason;
   const type=/儲存|資料庫|quota|storage|indexeddb/i.test(reason)?'storage':kind;
   return systemEn.errors?.[type]||systemEn.errors?.generic||'Could not complete this action.';
  },
  lookupMail(templateKey){const val=mail[templateKey];return val&&sanitizeText(val.title)&&sanitizeText(val.body)?{title:val.title,body:val.body}:null},
  snapshotMail(templateKey,title,body){
   const item={'zh-TW':{title:String(title),body:String(body)}};
   const en=api.lookupMail(templateKey);if(en)item.en={title:en.title,body:en.body};
   return item;
  },
  letter(record){
   const zh=record?.translations?.['zh-TW']||{title:record.title,body:record.body};
   if(current==='zh-TW')return {...zh,fallback:false};
   const en=record?.translations?.en||api.lookupMail(record.templateKey);
   return en?{...en,fallback:false}:{...zh,fallback:true};
  },
  tr(zh,en){return current==='en'?en:zh},
  // Single entry: Home menu > Preferences > Language. No picker in the top bar.
  control(){return `<div class="catprefs-language-control"><label for="cat-language-select">${current==='en'?'Display language':'顯示語言'}</label><select id="cat-language-select" data-cat-language name="language" aria-label="Language / 語言"><option value="zh-TW" ${current==='zh-TW'?'selected':''}>繁體中文 · Traditional Chinese</option><option value="en" ${current==='en'?'selected':''}>English · 英文</option></select></div>`},
  translateDOM(root){
   if(!root)return;
   // Nodes in the player's journal, letters and inputs are data, not UI strings.
   const excluded='.mood-content,[data-user-content],[contenteditable],textarea,input,select,option,.catmail-letter p,.catmail-preview';
   const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
   let n;while((n=walker.nextNode())){
    const parent=n.parentElement;
    if(!parent||parent.closest(excluded))continue;
    const original=originalText.has(n)?originalText.get(n):n.nodeValue;
    if(!originalText.has(n))originalText.set(n,original);
    if(current==='zh-TW'){
     if(n.nodeValue!==original)n.nodeValue=original;
     continue;
    }
    const match=/^(\s*)(.*?)(\s*)$/s.exec(original||'');
    if(!match)continue;
    const translation=translateLiteral(match[2]);
    if(translation!==null){const output=match[1]+translation+match[3];if(n.nodeValue!==output)n.nodeValue=output}
   }
   const candidates=root.querySelectorAll?root.querySelectorAll('[aria-label],[placeholder],[title]'):[];
   for(const el of candidates){
    if(el.matches('textarea,input')&&el.value)continue;
    let original=originalAttrs.get(el);if(!original){original={};originalAttrs.set(el,original)}
    for(const attr of ['aria-label','placeholder','title']){
     if(!el.hasAttribute(attr))continue;
     if(!Object.prototype.hasOwnProperty.call(original,attr))original[attr]=el.getAttribute(attr);
     const source=original[attr];const tr=translateLiteral(source);
     el.setAttribute(attr,current==='en'&&tr!==null?tr:source);
    }
   }
  },
  afterRender(){api.translateDOM(document.getElementById('app'))},
  set(next){
   if(!valid(next)||next===current)return false;
   current=next;
   try{localStorage.setItem(KEY,current)}catch(_){}
   try{const url=new URL(location.href);if(url.searchParams.has('lang')){url.searchParams.set('lang',current);history.replaceState(history.state,'',url.pathname+url.search+url.hash)}}catch(_){}
   document.documentElement.lang=current;
   try{window.ui56NewRound?.()}catch(_){}
   try{window.ui58ApplyPageInfo?.()}catch(_){}
   // Never reprocess user-written text. The mood journal persists and is not translated.
   const pickerHadFocus=!!document.activeElement?.matches?.('[data-cat-language]');
   try{languageRefresh=true;window.render?.()}catch(e){console.warn('[Cat i18n] Rerender failed',e)}finally{languageRefresh=false}
   // Rendering replaces the select node; restore keyboard focus inside Preferences.
   if(pickerHadFocus){try{document.querySelector('[data-cat-language]')?.focus({preventScroll:true})}catch(_){}}
   try{window.__catMailReceiveAPI?.rerender?.()}catch(_){}
   try{window.__catStars?.refreshView?.()}catch(_){}
   try{window.__catAudio?.refreshStatus?.()}catch(_){}
   for(const overlay of (document.querySelectorAll?.('.catcontact-overlay,.modal-overlay,.catmail-overlay,.catbackup-overlay')||[]))api.translateDOM(overlay);
   document.dispatchEvent(new CustomEvent('cat-language-changed',{detail:{language:current}}));
   return true;
  }
 };
 document.documentElement.lang=current;
 window.__catI18n=api;
 document.addEventListener('change',e=>{
  const select=e.target?.closest?.('[data-cat-language]');if(select)api.set(select.value);
 });
 // Parallel loading: failed translations never interrupt the canonical Chinese game.
 const ready=Promise.all([
  getJSON('locales/en/ui.json'),getJSON('locales/en/cards.json'),getJSON('locales/en/mail.json'),
  getJSON('locales/en/system.json'),getJSON('locales/zh-TW/system.json'),
  getJSON('locales/en/ui_stable.json'),getJSON('locales/zh-TW/ui_stable.json'),getJSON('locales/legacy_ui_map.json')
 ]).then(([a,b,c,d,e,f,g,h])=>{
  if(a?.locale==='en'&&a.sections&&typeof a.sections==='object')ui=a.sections;
  if(b?.locale==='en'&&b.cards&&typeof b.cards==='object')cards=b.cards;
  if(c?.locale==='en'&&c.templates&&typeof c.templates==='object')mail=c.templates;
  if(d?.locale==='en'&&d.namespaces&&typeof d.namespaces==='object')systemEn=d.namespaces;
  if(e?.locale==='zh-TW'&&e.namespaces&&typeof e.namespaces==='object')systemZh=e.namespaces;
  if(f?.locale==='en'&&f.entries&&typeof f.entries==='object')stableEn=f.entries;
  if(g?.locale==='zh-TW'&&g.entries&&typeof g.entries==='object')stableZh=g.entries;
  if(h?.map&&typeof h.map==='object')legacyMap=h.map;
  files={ui:!!a,cards:!!b,mail:!!c,systemEn:!!d,systemZh:!!e,stableEn:!!f,stableZh:!!g,legacyMap:!!h};readyResolved=true;
  if(current==='en'){
   try{languageRefresh=true;window.ui56NewRound?.();window.ui58ApplyPageInfo?.();window.render?.();window.__catMailReceiveAPI?.rerender?.();window.__catStars?.refreshView?.()}catch(e){console.warn('[Cat i18n] Could not refresh localized view',e)}finally{languageRefresh=false}
  }
  document.dispatchEvent(new CustomEvent('cat-i18n-resources-ready',{detail:{language:current}}));
 }).catch(e=>{console.warn('[Cat i18n] Language resources unavailable',e);readyResolved=true});
 const css=document.createElement('style');
 css.id='cat-language-style';
 css.textContent=`.cat-i18n-note{max-width:690px;margin:0 auto 14px;padding:10px 13px;border:1px solid #927b60;border-radius:10px;color:#e7d2b1;font:12px/1.65 system-ui;background:#302d32}.catprefs-language-control{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin:4px 0 14px}.catprefs-language-control label{font-size:13px;color:var(--text,#ddd);font-weight:600;flex:0 0 105px}.catprefs-language-control select{color:var(--text,#eee);background:var(--surface,#242a35);border:1px solid var(--gold,#9d8764);border-radius:10px;padding:12px 36px 12px 14px;min-width:0;max-width:100%;flex:1 1 230px;font:inherit;font-size:14px;cursor:pointer;min-height:44px}.catprefs-language-control select:focus-visible{outline:2px solid var(--gold,#c2aa84);outline-offset:3px}.catprefs-language-control select option{color:#1c2631;background:#f1eada}html[lang=en] .topbar .brand{min-width:0;flex:1}html[lang=en] .brand-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:clamp(10px,2.6vw,15px)}@media(max-width:450px){.catprefs-language-control{flex-direction:column;align-items:stretch;gap:7px}.catprefs-language-control label{flex:none}.catprefs-language-control select{width:100%;flex:none}}.catmail-translation-note{display:block;font-size:11px;color:#845c30;margin:0 0 12px}.catmail-translation-label{font-size:11px;color:#b5a894;margin:6px 0 8px}`;
 document.head.append(css);
 // Modals and async panels are often inserted after the main app renders.
 // Watch only added elements (not text edits) to avoid recursively retriggering the observer.
 if(typeof MutationObserver!=='undefined'){
  const observer=new MutationObserver(records=>{
   if(current!=='en')return;
   for(const record of records){for(const node of record.addedNodes){
    if(node.nodeType===1&&(node.matches('.modal-overlay,.catcontact-overlay,.catmail-overlay,.cat-backup-panel,.mood-list')||node.querySelector('.modal-overlay,.catcontact-overlay,.catmail-overlay,.cat-backup-panel,.mood-list'))){
      api.translateDOM(node);
    }else if(node.nodeType===1&&node.closest?.('.modal-overlay,.catcontact-overlay,.catmail-overlay,.mood-list'))api.translateDOM(node);
   }}
  });
  const init=()=>{if(document.body)observer.observe(document.body,{childList:true,subtree:true})};
  if(document.body)init();else document.addEventListener('DOMContentLoaded',init,{once:true});
 }

})();
