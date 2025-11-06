// script.js — تحميل وعرض البيانات في index.html

let SITE_DATA = {
  name: "الدكتور مصطفى محمود اليمن",
  title: "كاتب وباحث يمني مهتم بالشؤون الفكرية والسياسية",
  bio: "وله العديد من المقالات والمقابلات المنشورة في الصحف والمواقع العربية",
  email: "a75478286@gmail.com",
  articles: [],
  archive: []
};

function initSite(){
  // 1) حاول جلب من localStorage (أفضل للعمل بدون خادم)
  const ls = localStorage.getItem('dm_data');
  if(ls){
    SITE_DATA = JSON.parse(ls);
    applySiteData();
    return;
  }
  // 2) محاولة جلب data.json (عند تشغيل من ملف قد يفشل بسبب قيود المتصفح)
  fetch('data.json').then(r => r.json()).then(json => {
    SITE_DATA = json;
    applySiteData();
  }).catch(err => {
    // استخدم القيم الافتراضية
    applySiteData();
  });
}

function applySiteData(){
  document.getElementById('name').textContent = SITE_DATA.name || '';
  document.getElementById('title').textContent = SITE_DATA.title || '';
  document.getElementById('bio').textContent = SITE_DATA.bio || '';
  document.getElementById('email').textContent = SITE_DATA.email || '';
  document.getElementById('email').href = 'mailto:' + (SITE_DATA.email || '');

  // articles
  const aDiv = document.getElementById('articlesList');
  aDiv.innerHTML = '';
  if(SITE_DATA.articles && SITE_DATA.articles.length){
    SITE_DATA.articles.forEach(a=>{
      const el = document.createElement('div');
      el.className = 'article';
      const link = document.createElement('a');
      link.href = a.link;
      link.target = '_blank';
      link.textContent = a.title;
      el.appendChild(link);
      aDiv.appendChild(el);
    });
  } else {
    aDiv.textContent = 'لا توجد مقالات مضافة.';
  }

  // archive
  const ar = document.getElementById('archiveList');
  ar.innerHTML = '';
  if(SITE_DATA.archive && SITE_DATA.archive.length){
    SITE_DATA.archive.forEach(it=>{
      const el = document.createElement('div');
      el.className = 'archiveItem';
      const link = document.createElement('a');
      link.href = it.link;
      link.target = '_blank';
      link.textContent = it.title;
      el.appendChild(link);
      ar.appendChild(el);
    });
  } else {
    ar.textContent = 'لا يوجد أرشيف حالياً.';
  }
}

// UI helpers
function toggleSection(id){
  const el = document.getElementById(id);
  if(!el) return;
  el.classList.toggle('hidden');
  el.scrollIntoView({behavior:'smooth', block:'center'});
}

function downloadCV(){
  // فتح cv.pdf في نافذة جديدة
  window.open('cv.pdf', '_blank');
}

function openAdmin(){
  // توجه إلى admin.html
  window.location.href = 'admin.html';
}

function sharePage(){
  // افتح خدمة AddToAny (اختيار المنصة)
  const url = window.location.href;
  const text = encodeURIComponent("تعرف على الدكتور مصطفى محمود اليمن");
  const shareUrl = `https://www.addtoany.com/share_save?linkurl=${encodeURIComponent(url)}&linkname=${text}`;
  window.open(shareUrl, '_blank');
}

// المفكرة — النشر
function publish(){
  const text = document.getElementById('postText').value.trim();
  const target = document.getElementById('shareTarget').value;
  const ext = document.getElementById('externalLink').value.trim();
  if(!text && target !== 'link' && !ext){ alert('اكتب محتوى النشر أو ضع رابط خارجي'); return; }

  if(target === 'facebook'){
    const u = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(text)}`;
    window.open(u,'_blank');
  } else if(target === 'twitter'){
    const u = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(u,'_blank');
  } else if(target === 'whatsapp'){
    const u = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(u,'_blank');
  } else if(target === 'telegram'){
    const u = `https://t.me/share/url?url=${encodeURIComponent(ext||text)}&text=${encodeURIComponent(text)}`;
    window.open(u,'_blank');
  } else if(target === 'link'){
    const url = ext;
    if(!url) { alert('ضع رابطاً خارجيًا'); return; }
    window.open(url,'_blank');
  }
}

function clearPost(){ document.getElementById('postText').value=''; document.getElementById('externalLink').value=''; }

// استيراد ملف data.json (من واجهة index)
function importData(e){
  const f = e.target.files[0];
  if(!f) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      localStorage.setItem('dm_data', JSON.stringify(parsed));
      SITE_DATA = parsed;
      applySiteData();
      alert('تم استيراد البيانات وتطبيقها محلياً');
    } catch(err) { alert('خطأ في ملف JSON'); }
  };
  reader.readAsText(f);
}

// تصدير نسخة احتياطية من المتصفح
function exportData(){
  const d = JSON.stringify(SITE_DATA, null, 2);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([d], {type:'application/json'}));
  a.download = 'data.json';
  a.click();
}

window.addEventListener('load', initSite);
