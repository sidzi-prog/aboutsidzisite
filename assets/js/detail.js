(function () {
  'use strict';
  var items = {
    book: [
      {en:'Book title 1',fa:'عنوان کتاب اول',meta:'AUTHOR · ★★★★★',intro:'A book worth keeping close.',introFa:'کتابی برای خواندن، یادداشت‌برداری و بازگشت دوباره.',description:'Add your review, the main ideas, memorable passages and why you recommend this book.',descriptionFa:'اینجا نقد و بررسی کتاب، ایده‌های اصلی، نکات ماندگار و دلیل پیشنهاد آن را بنویس.',outline:['Main ideas','What I learned','Who should read it']},
      {en:'Book title 2',fa:'عنوان کتاب دوم',meta:'AUTHOR · ★★★★☆'},
      {en:'Book title 3',fa:'عنوان کتاب سوم',meta:'AUTHOR · ★★★★★'},
      {en:'Book title 4',fa:'عنوان کتاب چهارم',meta:'AUTHOR · ★★★★☆'},
      {en:'Book title 5',fa:'عنوان کتاب پنجم',meta:'AUTHOR · ★★★★★'},
      {en:'Book title 6',fa:'عنوان کتاب ششم',meta:'AUTHOR · ★★★★☆'}
    ],
    podcast: [
      {en:'Episode 4 title',fa:'عنوان قسمت چهارم',meta:'42 MIN · 2026',intro:'A conversation about ideas, technology and building things that last.',introFa:'گفت‌وگویی درباره‌ی ایده‌ها، فناوری و ساختن چیزهایی ماندگار.',description:'Write the episode summary, introduce the guest and list the key topics discussed.',descriptionFa:'خلاصه‌ی این قسمت، معرفی مهمان و موضوعات اصلی گفت‌وگو را اینجا قرار بده.',outline:['Introduction','Main conversation','Final thoughts']},
      {en:'Episode 3 title',fa:'عنوان قسمت سوم',meta:'38 MIN · 2026'},
      {en:'Episode 2 title',fa:'عنوان قسمت دوم',meta:'51 MIN · 2025'},
      {en:'Episode 1 title',fa:'عنوان قسمت اول',meta:'29 MIN · 2025'}
    ],
    course: [
      {en:'Course 1',fa:'دوره‌ی اول',meta:'BEGINNER · 12 LESSONS · 4H',intro:'A practical learning path from the fundamentals to a working result.',introFa:'یک مسیر آموزشی کاربردی از مفاهیم پایه تا رسیدن به یک نتیجه‌ی عملی.',description:'Describe the course goals, prerequisites, teaching method and final project.',descriptionFa:'هدف دوره، پیش‌نیازها، روش تدریس و پروژه‌ی پایانی را توضیح بده.',outline:['Getting started','Core concepts','Guided practice','Final project']},
      {en:'Course 2',fa:'دوره‌ی دوم',meta:'INTERMEDIATE · 18 LESSONS · 7H'},
      {en:'Course 3',fa:'دوره‌ی سوم',meta:'ADVANCED · 24 LESSONS · 11H'}
    ],
    video: [
      {en:'Video title 1',fa:'عنوان ویدئوی اول',meta:'12:40 · 2026',intro:'Watch the video and explore the notes below.',introFa:'ویدئو را تماشا کن و توضیحات و نکات آن را در ادامه بخوان.',description:'Add a description, useful links and any code or resources mentioned in this video.',descriptionFa:'توضیحات ویدئو، لینک‌های مفید و کدها یا منابع معرفی‌شده را اضافه کن.',outline:['What you will see','Important notes','Related resources']},
      {en:'Video title 2',fa:'عنوان ویدئوی دوم',meta:'08:15 · 2026'},
      {en:'Video title 3',fa:'عنوان ویدئوی سوم',meta:'21:02 · 2025'}
    ]
  };
  var params = new URLSearchParams(location.search);
  var type = params.get('type') || 'book';
  var index = Number.parseInt(params.get('id') || '0', 10);
  var collection = items[type];
  var item = collection && collection[index];
  var labels = {book:['BOOK','کتاب'],podcast:['PODCAST EPISODE','قسمت پادکست'],course:['COURSE','دوره‌ی آموزشی'],video:['VIDEO','ویدئو']};
  var backPages = {book:'books.html',podcast:'podcast.html',course:'courses.html',video:'videos.html'};
  var lang = document.documentElement.lang === 'fa' ? 'fa' : 'en';
  var $ = function (id) { return document.getElementById(id); };
  function render() {
    if (!item) {
      $('detail-type').textContent = 'NOT FOUND'; $('detail-title').textContent = lang === 'fa' ? 'محتوا پیدا نشد' : 'Content not found';
      $('detail-intro').textContent = lang === 'fa' ? 'این آیتم وجود ندارد یا شناسه‌ی آن معتبر نیست.' : 'This item does not exist or its ID is invalid.';
      $('detail-description').textContent = '';
      $('detail-outline-wrap').hidden = true;
      $('back-link').href = backPages[type] || 'index.html';
      return;
    }
    $('detail-type').textContent = labels[type][lang === 'fa' ? 1 : 0];
    $('detail-title').textContent = item[lang] || item.en;
    $('detail-meta').textContent = item.meta || '';
    $('detail-intro').textContent = item[lang === 'fa' ? 'introFa' : 'intro'] || (lang === 'fa' ? 'اطلاعات این بخش را می‌توانی در فایل assets/js/detail.js ویرایش کنی.' : 'You can edit this content in assets/js/detail.js.');
    $('detail-description').textContent = item[lang === 'fa' ? 'descriptionFa' : 'description'] || (lang === 'fa' ? 'توضیحات این آیتم هنوز تکمیل نشده است.' : 'The description for this item has not been added yet.');
    $('outline-title').textContent = lang === 'fa' ? (type === 'course' ? 'سرفصل‌های دوره' : type === 'book' ? 'نکات و یادداشت‌ها' : 'جزئیات بیشتر') : (type === 'course' ? 'Course outline' : type === 'book' ? 'Notes & takeaways' : 'More details');
    var outline = $('detail-outline'); outline.innerHTML = '';
    (item.outline || []).forEach(function (line, i) { var li = document.createElement('li'); li.textContent = lang === 'fa' ? ['مقدمه و آشنایی','مباحث اصلی','تمرین و جمع‌بندی'][i % 3] : line; var ul = outline.querySelector('ul'); if (!ul) { ul = document.createElement('ul'); outline.appendChild(ul); } ul.appendChild(li); });
    $('back-link').href = backPages[type];
    $('back-link').lastElementChild.textContent = lang === 'fa' ? 'بازگشت به فهرست' : 'Back to list';
    $('detail-cover').className = 'cover cover-' + type + '-' + index;
    var player = $('detail-player'); player.innerHTML = '';
    if (item.mediaUrl) {
      var media = document.createElement(type === 'podcast' ? 'audio' : 'video');
      media.controls = true; media.preload = 'none'; media.src = item.mediaUrl;
      if (type !== 'podcast') media.playsInline = true;
      player.appendChild(media);
    } else if (item.embedUrl && type === 'video') {
      var frame = document.createElement('iframe'); frame.src = item.embedUrl; frame.title = item[lang] || item.en; frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'; frame.allowFullscreen = true; player.appendChild(frame);
    }
    document.title = (item[lang] || item.en) + ' | aboutsidzi';
  }
  function attachLinks(selector, kind) {
    document.querySelectorAll(selector).forEach(function (node, i) {
      var a = node.matches('a') ? node : node.querySelector('a');
      var url = 'detail.html?type=' + kind + '&id=' + i;
      if (a) { a.href = url; a.removeAttribute('target'); }
      node.setAttribute('role','link'); node.tabIndex = 0;
      node.addEventListener('click', function (e) { if (e.target.closest('a')) return; location.href = url; });
      node.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); location.href = url; } });
      node.style.cursor = 'pointer';
    });
  }
  attachLinks('.bgrid .bi', 'book');
  attachLinks('.eps .ep', 'podcast');
  attachLinks('.cgrid .cc', 'course');
  attachLinks('.vgrid .vc', 'video');
  var featured = document.querySelector('.glass.now'); if (featured) { featured.style.cursor = 'pointer'; featured.addEventListener('click', function () { location.href = 'detail.html?type=book&id=0'; }); }
  var featuredPodcast = document.querySelector('.glass.pod'); if (featuredPodcast) { featuredPodcast.style.cursor = 'pointer'; featuredPodcast.addEventListener('click', function (e) { if (!e.target.closest('a')) location.href = 'detail.html?type=podcast&id=0'; }); }
  var featuredVideo = document.querySelector('.ph.feat'); if (featuredVideo) { featuredVideo.style.cursor = 'pointer'; featuredVideo.addEventListener('click', function () { location.href = 'detail.html?type=video&id=0'; }); }
  $('year').textContent = new Date().getFullYear();
  render();
  window.addEventListener('sidzi:lang', function () { lang = document.documentElement.lang === 'fa' ? 'fa' : 'en'; render(); });
})();
