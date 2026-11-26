<script lang="ts">
 import { getI18n } from '#lib/i18n/context.svelte.js';
 import { pageMessages } from '#lib/i18n/page-messages.js';
 import Icon from '#lib/components/ui/Icon.svelte';
 const i18n = getI18n();
 const t = $derived(pageMessages[i18n.locale].android);
 let { onDownload }: { onDownload: () => void } = $props();
 const puntos = [{ key: 'voice', icon: 'headphones' }, { key: 'camera', icon: 'video' }, { key: 'chat', icon: 'hash' }] as const;
</script>
<section class="android-section" id="android" aria-labelledby="android-title">
 <div class="container android-layout">
  <div class="android-copy">
   <span class="eyebrow"><Icon name="android" size={16} />{t.eyebrow}</span>
   <h2 id="android-title">{t.title}</h2>
   <p class="section-description">{t.description}</p>
   <button class="button button-primary" disabled={!i18n.ready} onclick={onDownload}><Icon name="android" />{t.button}<Icon name="down" size={18}/></button>
   <p class="release-status"><span></span>{t.status}</p>
  </div>
  <div class="android-card">
   <ul>{#each puntos as p}<li><span><Icon name={p.icon} size={22}/></span>{t.points[p.key]}</li>{/each}</ul>
   <p class="nota">{t.note}</p>
  </div>
 </div>
</section>
<style>
 .android-section{position:relative;isolation:isolate;overflow:clip;border-bottom:1px solid #7955d34a;background:radial-gradient(ellipse at 20% 50%,#2a5fa833,transparent 55%),linear-gradient(110deg,#080d23,#11112b);padding-block:56px}
 .android-layout{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);align-items:center;gap:24px 50px}
 .android-copy{min-width:0}.android-copy h2{max-width:20ch}
 .eyebrow{display:inline-flex;align-items:center;gap:8px;color:#9fd4a9;font-size:13px;font-weight:650}
 .android-copy .button{margin-top:8px}
 .release-status{display:flex;align-items:center;gap:8px;font-size:11px;color:#aaa7c3;margin:17px 0 0}
 .release-status span{width:5px;height:5px;background:#7fd38d;border-radius:50%}
 .android-card{min-width:0;padding:22px;border:1px solid #7a62c744;border-radius:18px;background:#0d0e2299;box-shadow:0 18px 40px #05061455}
 ul{list-style:none;margin:0;padding:0;display:grid;gap:14px}
 li{display:flex;align-items:center;gap:14px;font-size:15px;line-height:1.4;color:#e6e3f5}
 li>span{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:12px;background:#7955d32a;color:#9c90ff}
 .nota{margin:18px 0 0;padding-top:14px;border-top:1px solid #7a62c733;font-size:12.5px;color:#a2a2bf}
 @media(max-width:800px){.android-layout{grid-template-columns:minmax(0,1fr)}}
 @media(max-width:560px){.android-section{padding-block:40px}.android-copy .button{width:100%;font-size:14px}.android-card{padding:18px}}
</style>
