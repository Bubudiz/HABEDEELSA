const audioFiles = [
  "audio/ENHYPEN  Polaroid Love (Live Performance)  Open Mic.mp3",
  "audio/ENHYPEN (엔하이픈) 'Bad Desire (With or Without You)' Official MV.mp3",
  "audio/ENHYPEN (엔하이픈) 'Moonstruck' Official MV.mp3",
  "audio/HIVI! - Teman Sejati (Official Lyric Video).mp3",
  "audio/HIVI! - Tersenyum, Untuk Siapa_ (Official Lyric Video).mp3",
  "audio/NAYEON - 'Happy Birthday To You' Lyrics Color Coded (HanRomEng)  @HansaGame.mp3"
];

const imageFiles = [
  "img/aib (1).jpeg",
  "img/aib (10).jpeg",
  "img/aib (11).jpeg",
  "img/aib (12).jpeg",
  "img/aib (13).jpeg",
  "img/aib (14).jpeg",
  "img/aib (15).jpeg",
  "img/aib (16).jpeg",
  "img/aib (17).jpeg",
  "img/aib (18).jpeg",
  "img/aib (19).jpeg",
  "img/aib (2).jpeg",
  "img/aib (20).jpeg",
  "img/aib (21).jpeg",
  "img/aib (22).jpeg",
  "img/aib (3).jpeg",
  "img/aib (4).jpeg",
  "img/aib (5).jpeg",
  "img/aib (6).jpeg",
  "img/aib (7).jpeg",
  "img/aib (8).jpeg",
  "img/aib (9).jpeg",
];

const translations = {
  id: {
    navHome: 'Home', navUcapan: 'Ucapan', navGallery: 'Gallery',
    heroTitle: 'Selamat Ulang Tahun, Elsa!',
    heroSub: 'Semoga bahagia selalu',
    btnUcapan: 'Lihat Ucapan',
    ucapanTitle: 'Untuk Elsa',
    wishText: `Elsa, happy 18th ya. Gila sih, udah 18 aja lu sekarang.<br><br>

Maaf banget gw telat ngasih kado, asli bukan nggak niat ya, cuma timing gw aja yang ngaco. Tapi doa mah tetep on time.<br><br>

Semoga lu sehat terus sumpah. Lu tuh kadang terlalu workaholic jir saking "independen"-nya kata lu sendiri. Semua mau lu kerjain sendiri. Boleh sih ambis, boleh semangat nugas, tapi istirahat juga napa. Lu nggak harus jadi strong terus, masih banyak orang yang bisa bantu lu kok.<br><br>

Terus ya, jan nonton BL mulu gila, gw tau itu udah jadi hiburan wajib lu. Tapi jangan sampe kebablasan sampe halu sendiri. Tetep fokus sama hidup asli juga, jangan ampe belok lu...<br><br>

Trust issue lu juga tolong dikurangin. Percaya aja sama orang, tapi jangan bego-bego amat. Pinter jaga diri, tapi jangan nutup diri.<br><br>

Udah 18 nih, semoga makin dewasa dikit lah ya. Sehat-sehat, panjang umur, cepet dapet jodoh yang bener, dan semoga semua yang lu kejar pelan-pelan dapet.<br><br>

Udah itu aja. Happy birthday, Sa.`,
    prev: 'Previous', playStart: 'Start', playPause: 'Pause', stop: 'Stop', next: 'Next', loop: 'Loop',
    ageQuestion: 'Apakah kamu sudah berumur 18 tahun?', ageYes: 'Yes', ageNo: 'No', confirmQuestion: 'Yakin nih?',
    footer: 'Made with love, a little pink, and a dash of Korea.', gallery: 'Gallery'
  },
  en: {
    navHome: 'Home', navUcapan: 'Wishes', navGallery: 'Gallery',
    heroTitle: 'Happy Birthday, Elsa!',
    heroSub: 'Wishing you sweetness, laughter, and Hallyu vibes 💖',
    btnUcapan: 'View Wishes',
    ucapanTitle: 'For Elsa',
    wishText: `Elsa, happy 18th. Damn, you're already 18.<br><br>

Sorry I'm late with the gift — it's not that I didn't mean to, just bad timing. But my wishes are on time.<br><br>

Hope you stay healthy, seriously. You're sometimes too much of a workaholic, so "independent" like you said — wanting to do everything yourself. Ambition and hard work is fine, but please rest. You don't have to be strong all the time; there are many people who can help you.<br><br>

  Also, stop binging BL all the time — I know it's your go-to entertainment. But don't let it go too far and start imagining things. Keep your focus on real life too, and don't take strange detours.<br><br>

Please work on your trust issues too. Trust people, but don't be totally naive. Be smart and protect yourself, but don't close off.<br><br>

You're 18 now — hope you grow a little more mature. Stay healthy, live long, find a good partner soon, and may you slowly achieve what you chase.<br><br>

That's it. Happy birthday, Sa.`,
    prev: 'Previous', playStart: 'Start', playPause: 'Pause', stop: 'Stop', next: 'Next', loop: 'Loop',
    ageQuestion: 'Are you 18 years old?', ageYes: 'Yes', ageNo: 'No', confirmQuestion: 'Are you sure?',
    footer: 'Made with love, a little pink, and a dash of Korea.', gallery: 'Gallery'
  },
  ko: {
    navHome: '홈', navUcapan: '축하 메시지', navGallery: '갤러리',
    heroTitle: '생일 축하해, Elsa!',
    heroSub: '달콤하고 귀엽고 한류 느낌 가득하길 💖',
    btnUcapan: '메시지 보기',
    ucapanTitle: '엘사를 위해',
    wishText: `엘사, 18번째 생일 축하해. 진짜 벌써 18이네.<br><br>

선물 늦어서 미안해, 정말 일부러 그런 건 아니고 타이밍이 안 맞았어. 근데 축하(응원)는 제시간에 왔어.<br><br>

항상 건강하길 바래, 진짜로. 너는 가끔 너무 워커홀릭이야, 네가 말한 대로 '독립적'인 건 좋은데 다 혼자 하려 하지 마. 야망 있고 열심히 하는 건 괜찮지만 쉬어야지. 항상 강할 필요 없어, 도와줄 사람들이 많아.<br><br>

  BL 보는 거야 괜찮아, 네 필수 취미인 거 알지. 하지만 계속 몰아서 보지 말고, 너무 빠져서 현실을 놓치지 마. 현실에도 집중하고 이상한 길로 빠지지 않도록 해.<br><br>

트러스트 이슈 좀 줄여. 사람을 믿어봐, 그렇다고 바보처럼 굴진 말고. 자기 보호 잘하되 마음 닫진 마.<br><br>

이제 18이니까 좀 더 어른스러워지길. 건강하고 오래 살아, 좋은 짝 빠르게 만나고, 네가 쫓는 것들이 천천히 이루어지길.<br><br>

이 정도면 됐어. 생일 축하해, Sa.`,
    prev: '이전', playStart: '재생', playPause: '일시정지', stop: '정지', next: '다음', loop: '반복',
    ageQuestion: '만 18세 이상인가요?', ageYes: '예', ageNo: '아니요', confirmQuestion: '정말인가요?',
    footer: '사랑을 담아, 핑크빛과 약간의 한국 감성으로.', gallery: '갤러리'
  },
  th: {
    navHome: 'หน้าแรก', navUcapan: 'คำอวยพร', navGallery: 'แกลเลอรี่',
    heroTitle: 'สุขสันต์วันเกิด, Elsa!',
    heroSub: 'ขอให้มีความสุข หวานนิดๆ น่ารัก และกลิ่นอายเกาหลี 💖',
    btnUcapan: 'ดูคำอวยพร',
    ucapanTitle: 'สำหรับ Elsa',
    wishText: `Elsa, สุขสันต์วันเกิด 18 ปีนะ — เอาจริงๆ ก็ 18 แล้วเหรอเนี่ย<br><br>

ขอโทษที่ให้ของช้าจริงๆ ไม่ใช่อะไรไม่ตั้งใจ แค่จังหวะมันพัง แต่คำอวยพรยังทันนะ<br><br>

ขอให้สุขภาพดีตลอดนะ จริงๆ เธอบางทีก็ทำงานหนักเกินไป ชอบเป็นคน 'พึ่งตัวเอง' แบบที่เธอพูด อยากทำทุกอย่างเองก็ได้ แต่พักบ้างนะ ไม่ต้องเป็นคนเข้มแข็งตลอด ยังมีคนที่ช่วยได้เยอะ<br><br>

  แล้วก็ อย่าดู BL ตลอดเวลาเลยนะ เรารู้ว่ามันคือความบันเทิงที่เธอชอบ แต่ก็อย่าอินจนหลุดจากความจริง จงโฟกัสกับชีวิตจริงด้วย อย่าไปทางแปลกๆ<br><br>

ลด trust issue ลงหน่อยนะ เชื่อคนบ้างแต่ไม่โง่ไป คิดให้ดี รักษาตัวเอง แต่ก็อย่าปิดกั้นตัวเอง<br><br>

ตอนนี้ 18 หวังว่าจะโตขึ้นอีกนิด สุขภาพแข็งแรง อายุยืน เจอคนที่จริงใจไวๆ และขอให้เป้าหมายที่เธอตามหาค่อยๆสำเร็จ<br><br>

แค่นี้แหละ สุขสันต์วันเกิด Sa.`,
    prev: 'ก่อนหน้า', playStart: 'เล่น', playPause: 'หยุดชั่วคราว', stop: 'หยุด', next: 'ถัดไป', loop: 'วนซ้ำ',
    ageQuestion: 'คุณอายุ 18 ปีหรือไม่?', ageYes: 'ใช่', ageNo: 'ไม่ใช่', confirmQuestion: 'แน่ใจไหม?',
    footer: 'ทำด้วยความรัก เติมความชมพูเล็กน้อย และกลิ่นอายเกาหลี', gallery: 'แกลเลอรี่'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const langSelect = document.getElementById('lang-select');
  let lang = localStorage.getItem('lang') || 'id';
  if(langSelect) langSelect.value = lang;

  function applyLang(l){
    const t = translations[l] || translations['id'];
    const set = (id, txt) => { const el = document.getElementById(id); if(el) el.textContent = txt; };
    set('nav-home', t.navHome);
    set('nav-ucapan', t.navUcapan);
    set('nav-gallery', t.navGallery);
    set('hero-title', t.heroTitle);
    set('hero-sub', t.heroSub);
    set('btn-ucapan', t.btnUcapan);
    set('ucapan-title', t.ucapanTitle);
    const wish = document.getElementById('wish-text'); if(wish) wish.innerHTML = t.wishText;
    set('prev', t.prev);
    // set play button to the localized 'start' label (state will update on play/pause)
    set('play', t.playStart);
    set('stop', t.stop);
    set('next', t.next);
    set('loop-label', t.loop);
    set('age-question', t.ageQuestion);
    const ageYesBtn = document.getElementById('age-yes'); const ageNoBtn = document.getElementById('age-no');
    if(ageYesBtn) ageYesBtn.textContent = t.ageYes; if(ageNoBtn) ageNoBtn.textContent = t.ageNo;
    document.querySelectorAll('.confirm-yes').forEach(b=>b.textContent = t.ageYes);
    set('confirm-question', t.confirmQuestion);
    set('footer-text', t.footer);
    set('gallery-title', t.gallery);
  }
  applyLang(lang);
  if(langSelect) langSelect.addEventListener('change', (e)=>{ lang = e.target.value; localStorage.setItem('lang', lang); applyLang(lang); });

  const page = document.getElementById('page');
  const ageModal = document.getElementById('age-modal');
  const confirmModal = document.getElementById('confirm-modal');
  const ageYes = document.getElementById('age-yes');
  const ageNo = document.getElementById('age-no');
  const confYesBtns = document.querySelectorAll('.confirm-yes');
  const birthModal = document.getElementById('birth-modal');
  const birthInput = document.getElementById('birth-input');
  const birthSubmit = document.getElementById('birth-submit');
  const birthCancel = document.getElementById('birth-cancel');
  const birthError = document.getElementById('birth-error');
  // Ensure body has modal-open when initial age modal is visible
  if(ageModal && !ageModal.classList.contains('hidden')) document.body.classList.add('modal-open');

  function showModal(m){ if(!m) return; m.classList.remove('hidden'); m.classList.add('open'); document.body.classList.add('modal-open'); }
  function hideModal(m){ if(!m) return; m.classList.add('hidden'); m.classList.remove('open'); }

  function startApp() {
    hideModal(ageModal);
    hideModal(confirmModal);
    document.body.classList.remove('modal-open');
    
    // Find Happy Birthday track index
    const bdayIndex = audioFiles.findIndex(p => /happy birthday/i.test(p));
    if (bdayIndex !== -1) {
      current = bdayIndex;
      loadTrack(current);
    }
    audio.play();
    if (playBtn) playBtn.textContent = 'Pause';
  }

  ageYes.addEventListener('click', () => {
    // show birthdate verification modal before starting the app
    hideModal(ageModal);
    showModal(birthModal);
    if(birthInput) birthInput.value = '';
    if(birthError) birthError.style.display = 'none';
  });
  ageNo.addEventListener('click', () => {
    hideModal(ageModal);
    showModal(confirmModal);
  });
  confYesBtns.forEach(b => b.addEventListener('click', () => {
    // instead of starting app directly, ask for birthdate verification
    hideModal(confirmModal);
    showModal(birthModal);
    if(birthInput) birthInput.value = '';
    if(birthError) birthError.style.display = 'none';
  }));

  // Birthdate verification logic
  // expected ISO format date
  const expectedBirth = '2008-01-15';
  if(birthSubmit) birthSubmit.addEventListener('click', ()=>{
    const v = birthInput ? birthInput.value : '';
      if(v === expectedBirth){
      // verified
      if(birthError) birthError.style.display = 'none';
      hideModal(birthModal);
      document.body.classList.remove('modal-open');
      startApp();
    } else {
      if(birthError){ birthError.textContent = 'Tanggal salah — coba lagi.'; birthError.style.display = 'block'; }
      if(birthInput) birthInput.focus();
    }
  });
  if(birthCancel) birthCancel.addEventListener('click', ()=>{
    hideModal(birthModal);
    // return to initial age modal so user can choose again
    showModal(ageModal);
  });

  // Do not persist verification — require age check on each page load

  // Ucapan text (pre-filled in code)
  const wishText = document.getElementById('wish-text');
  wishText.innerHTML = `Elsa, happy 18th ya. Gila sih, udah 18 aja lu sekarang.<br><br>

Maaf banget gw telat ngasih kado, asli bukan nggak niat ya, cuma timing gw aja yang ngaco. Tapi doa mah tetep on time.<br><br>

Semoga lu sehat terus sumpah. Lu tuh kadang terlalu workaholic jir saking "independen"-nya kata lu sendiri. Semua mau lu kerjain sendiri. Boleh sih ambis, boleh semangat nugas, tapi istirahat juga napa. Lu nggak harus jadi strong terus, masih banyak orang yang bisa bantu lu kok.<br><br>

Terus ya, jan nonton BL mulu gila, gw tau itu udah jadi hiburan wajib lu. Tapi jangan sampe kebablasan sampe halu sendiri. Tetep fokus sama hidup asli juga, jangan ampe belok lu...<br><br>

Trust issue lu juga tolong dikurangin. Percaya aja sama orang, tapi jangan bego-bego amat. Pinter jaga diri, tapi jangan nutup diri.<br><br>

Udah 18 nih, semoga makin dewasa dikit lah ya. 
Sehat-sehat, panjang umur, cepet dapet jodoh yang bener, dan semoga semua yang lu kejar pelan-pelan dapet.<br><br>

Udah itu aja. Happy birthday, Sa.<span style="font-family: 'Nanum Pen Script'">💖</span>`;

  // Sunoo photo: set explicitly (avoid automatic lookup)
  const sunooImg = document.getElementById('sunoo-photo');
  if (sunooImg) {
    // explicit filename from project images
    sunooImg.src = 'suno-removebg-preview.png';
  }

  // Audio player
  let current = 0;
  const audio = new Audio();
  const playBtn = document.getElementById('play');
  const stopBtn = document.getElementById('stop');
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  const loopCheck = document.getElementById('loop');
  const trackList = document.getElementById('track-list');

  function loadTrack(i){
    if(!audioFiles[i]) return;
    audio.src = audioFiles[i];
    audio.load();
    selectTrackInUI(i);
  }
  function selectTrackInUI(i){
    trackList.selectedIndex = i;
  }

  audio.addEventListener('ended', () => {
    if(loopCheck.checked){ audio.currentTime = 0; audio.play(); return; }
    nextTrack();
  });

  playBtn.addEventListener('click', () => {
    if(!audio.src) loadTrack(current);
    if(audio.paused){ audio.play(); playBtn.textContent = 'Pause'; }
    else { audio.pause(); playBtn.textContent = 'Start'; }
  });
  stopBtn.addEventListener('click', () => { audio.pause(); audio.currentTime = 0; playBtn.textContent = 'Start'; });
  nextBtn.addEventListener('click', nextTrack);
  prevBtn.addEventListener('click', () => { current = (current - 1 + audioFiles.length) % audioFiles.length; loadTrack(current); audio.play(); playBtn.textContent='Pause'; });
  loopCheck.addEventListener('change', () => { audio.loop = loopCheck.checked; });

  function nextTrack(){
    current = (current + 1) % audioFiles.length;
    loadTrack(current);
    audio.play();
    playBtn.textContent='Pause';
  }

  // Populate playlist select
  audioFiles.forEach((p, idx) => {
    const opt = document.createElement('option');
    opt.value = idx;
    // show only filename
    opt.textContent = p.split('/').pop();
    trackList.appendChild(opt);
  });
  trackList.addEventListener('change', (e) => {
    current = parseInt(e.target.value,10);
    loadTrack(current);
    audio.play();
    playBtn.textContent='Pause';
  });

  // Load initial
  if(audioFiles.length) loadTrack(0);

  // Gallery
  const grid = document.getElementById('gallery-grid');
  const imgModal = document.getElementById('img-modal');
  const imgViewer = document.getElementById('img-viewer');
  const imgClose = document.getElementById('img-close');
  const imgPrev = document.getElementById('img-prev');
  const imgNext = document.getElementById('img-next');

  // Build gallery list (accept jpg, jpeg, png, gif)
  const galleryImages = imageFiles.filter(p => /\.(jpe?g|png|gif)$/i.test(p));
  let currentImgIndex = -1;

  galleryImages.forEach((p, idx) => {
    const thumb = document.createElement('img');
    thumb.src = p;
    thumb.alt = '';
    thumb.dataset.index = idx;
    thumb.addEventListener('click', (e)=>{
      currentImgIndex = idx;
      imgViewer.src = p;
      showModal(imgModal);
    });
    grid.appendChild(thumb);
  });

  function showImageAt(index){
    if(index < 0 || index >= galleryImages.length) return;
    currentImgIndex = index;
    imgViewer.src = galleryImages[currentImgIndex];
  }
  function nextImage(){ if(galleryImages.length === 0) return; showImageAt((currentImgIndex + 1) % galleryImages.length); }
  function prevImage(){ if(galleryImages.length === 0) return; showImageAt((currentImgIndex - 1 + galleryImages.length) % galleryImages.length); }

  if(imgNext) imgNext.addEventListener('click', (e)=>{ e.stopPropagation(); nextImage(); });
  if(imgPrev) imgPrev.addEventListener('click', (e)=>{ e.stopPropagation(); prevImage(); });

  imgClose.addEventListener('click', ()=>{ hideModal(imgModal); imgViewer.src=''; document.body.classList.remove('modal-open'); currentImgIndex = -1; });

  // Keyboard support when modal open
  document.addEventListener('keydown', (e)=>{
    if(!imgModal || imgModal.classList.contains('hidden')) return;
    if(e.key === 'ArrowRight') nextImage();
    else if(e.key === 'ArrowLeft') prevImage();
    else if(e.key === 'Escape') { hideModal(imgModal); imgViewer.src=''; document.body.classList.remove('modal-open'); currentImgIndex = -1; }
  });

  // Custom cursor behavior: switch between two cursor images when mouse enters website
  (function(){
    const bodyEl = document.body;
    let cursorTimer = null;
    let manualToggle = false;

    function setCursor1(){ bodyEl.classList.add('custom-cursor'); bodyEl.classList.remove('cursor-alt'); }
    function setCursor2(){ bodyEl.classList.add('cursor-alt'); bodyEl.classList.remove('custom-cursor'); }
    function clearCursor(){ bodyEl.classList.remove('custom-cursor','cursor-alt'); }

    function activateCursorSequence(){
      if(manualToggle) return; // if user toggled manually, don't auto-change
      setCursor1();
      if(cursorTimer) clearTimeout(cursorTimer);
      cursorTimer = setTimeout(()=> setCursor2(), 2000);
    }

    // Try multiple events so it works whether the pointer starts inside or enters later
    bodyEl.addEventListener('mouseenter', activateCursorSequence);
    // Some browsers may not fire mouseenter on body if pointer already inside; use one-time mousemove
    const onFirstMove = (e)=>{ activateCursorSequence(); window.removeEventListener('mousemove', onFirstMove); };
    window.addEventListener('mousemove', onFirstMove, { passive: true });
    bodyEl.addEventListener('mouseleave', ()=>{ if(cursorTimer) clearTimeout(cursorTimer); clearCursor(); });

    // Press 'c' to toggle manual cursor on/off
    document.addEventListener('keydown', (e)=>{
      if(e.key === 'c' || e.key === 'C'){
        manualToggle = !manualToggle;
        if(!manualToggle) { clearCursor(); }
        else { setCursor1(); }
      }
    });
  })();

  // Click interaction: Spawn hearts
  document.addEventListener('click', (e) => {
    // Don't spawn if clicking buttons or links to avoid clutter
    if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A' || e.target.tagName === 'SELECT') return;
    
    const heart = document.createElement('div');
    heart.className = 'click-heart';
    heart.textContent = ['💖', '✨', '🌸', '💕'][Math.floor(Math.random() * 4)];
    heart.style.left = (e.clientX - 10) + 'px';
    heart.style.top = (e.clientY - 10) + 'px';
    document.body.appendChild(heart);
    
    setTimeout(() => heart.remove(), 1000);
  });

});
