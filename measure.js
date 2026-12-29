(()=>{
if(location.hostname!=='hoony8355.github.io'||!location.pathname.startsWith('/ai-ads/')||navigator.globalPrivacyControl||navigator.doNotTrack==='1')return;
try{if(localStorage.getItem('kh_analytics')==='off')return}catch{}
const id='G-3HG0VZ0EWR', allowed=['calculator_use','diagnosis_start','diagnosis_complete','lead_start','generate_lead','chat_open','consult_click','lead_error','guide_open','trial_consult_click','trial_lead','case_interaction'];
const host=()=>{try{return new URL(document.referrer).origin+'/'}catch{return ''}};
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
gtag('js',new Date());gtag('config',id,{page_location:location.origin+location.pathname,page_referrer:host(),allow_google_signals:false,allow_ad_personalization_signals:false,cookie_path:'/ai-ads/',cookie_prefix:'khads'});
window.measure=(event)=>{if(allowed.includes(event))gtag('event',event,{send_to:id})};
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;if(a.hash==='#contact'){measure('consult_click');measure('trial_consult_click');}else if(/(fee|roas|cpl)\.html$/.test(a.pathname))measure('guide_open')});
const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.appendChild(s);
})();