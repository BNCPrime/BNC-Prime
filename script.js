// script.js - controls for transitions, language, contract, sound
document.addEventListener('DOMContentLoaded', function(){
  const joinBtn = document.getElementById('joinBtn');
  const transition = document.getElementById('transition');
  const landing1 = document.getElementById('landing1');
  const landing2 = document.getElementById('landing2');
  const exploreBtn = document.getElementById('exploreBtn');
  const soundToggle = document.getElementById('soundToggle');
  const heroTitle = document.getElementById('heroTitle');
  const heroSubtitle = document.getElementById('heroSubtitle');
  const contractBadge = document.getElementById('contractBadge');
  const contractDetails = document.getElementById('contractDetails');
  const contractAddress = document.getElementById('contractAddress');
  const contractExplorer = document.getElementById('contractExplorer');

  // Sound (optional) - no source by default; user may add audio file to /audio/
  let audio = new Audio();
  audio.loop = false;
  audio.volume = 0.25;
  let soundOn = false;

  const setSoundIcon = ()=> document.getElementById('soundToggle').textContent = soundOn ? '🔊' : '🔈';

  document.getElementById('soundToggle').addEventListener('click', ()=>{
    soundOn = !soundOn;
    setSoundIcon();
    if(soundOn){ try{ audio.play(); }catch(e){} }
  });

  // Join button -> transition -> show landing2
  joinBtn.addEventListener('click', ()=>{
    transition.classList.remove('hidden');
    // play optional sound if provided
    if(soundOn) try{ audio.play(); }catch(e){}
    setTimeout(()=>{
      landing1.classList.add('hidden');
      transition.classList.add('hidden');
      landing2.classList.remove('hidden');
      document.body.classList.remove('loading');
      window.scrollTo({top:0,behavior:'smooth'});
    }, 900);
  });

  exploreBtn.addEventListener('click', ()=>{
    document.getElementById('about').scrollIntoView({behavior:'smooth'});
  });

  // language toggle - both switches
  function setLang(lang){
    // panels translation driven from data attributes
    document.querySelectorAll('[data-en]').forEach(el=>{
      const en = el.getAttribute('data-en');
      const cn = el.getAttribute('data-cn');
      if(lang==='cn' && cn) el.textContent = cn;
      else if(en) el.textContent = en;
    });
    // update active states
    document.querySelectorAll('.lang').forEach(b=> b.classList.toggle('active', b.dataset.lang===lang));
    localStorage.setItem('bnc_lang', lang);
  }

  // attach to top and main switches
  document.querySelectorAll('.lang-switch').forEach(wrapper=>{
    wrapper.querySelectorAll('.lang').forEach(b=>{
      b.addEventListener('click', ()=> setLang(b.dataset.lang));
    });
  });

  // load saved language
  const saved = localStorage.getItem('bnc_lang') || 'en';
  setLang(saved);

  // Contract loader (reads /contract.json)
  async function loadContract(){
    try{
      const r = await fetch('/contract.json',{cache:'no-store'});
      if(!r.ok) throw new Error('no contract file');
      const data = await r.json();
      if(data.deployed && data.address){
        contractBadge.classList.remove('coming'); contractBadge.classList.add('live');
        contractBadge.textContent = 'Contract: LIVE';
        contractDetails.classList.remove('hidden');
        contractAddress.textContent = data.address;
        contractExplorer.href = (data.explorer || 'https://bscscan.com/token/') + data.address;
      }else{
        contractBadge.classList.add('coming');
        contractBadge.textContent = 'Smart contract coming soon — deployed by the community.';
      }
    }catch(e){
      console.log('contract.json not found: showing coming soon');
    }
  }
  loadContract();
});
