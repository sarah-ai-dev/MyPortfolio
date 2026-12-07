(() => {
  'use strict';
  const data = window.PORTFOLIO_DATA || { projects: [], certificates: [] };
  const translations = {
    en: {
      skip:'Skip to content',navAbout:'About',navProjects:'Projects',navSkills:'Skills',navJourney:'Education',navContact:'Contact',theme:'Theme',
      heroEyebrow:'ARTIFICIAL INTELLIGENCE GRADUATE · 2026',heroAlt:'Abstract neural network artwork in a navy and lavender palette',location:'Bisha, Asir, Saudi Arabia',locationShort:'Bisha, Saudi Arabia',graduationMonth:'JUNE 2026',university:'University of Bisha',schoolName:'Fourteenth Primary School',heroHello:"Hello, I'm",heroRole:'Aspiring AI Engineer <span class="role-divider">/</span> Machine Learning Enthusiast',heroDescription:'I build practical, thoughtful AI solutions and explore how machine learning and computer vision can help solve real-world problems.',exploreProjects:'Explore projects',getInTouch:'Get in touch',honors:'First Class Honors',scrollExplore:'Scroll to explore',
      aboutEyebrow:'A LITTLE ABOUT ME',aboutTitle:'Curious by nature.<br><span class="serif-accent">Driven by possibility.</span>',aboutParagraph1:'I am an Artificial Intelligence graduate from the College of Computing and Information Technology at the University of Bisha. I enjoy bringing analytical thinking and creativity together to build useful, intelligent applications.',aboutParagraph2:'My interests span machine learning, deep learning, computer vision, AI research, and digital transformation. I value careful experimentation, clear documentation, and learning through building.',native:'Native',proficient:'Advanced / Proficient',statGpa:'Graduation GPA',statGraduate:'AI Graduate',statDefense:'Graduation project defense',statDegree:"Bachelor's degree in AI",
      projectsEyebrow:'SELECTED WORK',projectsTitle:'Projects with a purpose.',projectsNote:'A selection of academic and personal projects. Open a card to learn more.',projectNote:'Project details use the information provided. Visuals are conceptual illustrations, not project screenshots; code links are added only when verified.',viewDetails:'View project details',technologies:'Technologies',projectDetails:'PROJECT DETAILS',
      skillsEyebrow:'TOOLS & KNOWLEDGE',skillsTitle:'A growing toolkit.',skillsIntro:'Skills built through coursework, experimentation, and project work. Proficiency is not implied unless stated.',skillProgramming:'Programming & Data',skillAi:'AI & Machine Learning',skillTools:'Frameworks & Tools',skillProfessional:'Professional Skills',
      journeyEyebrow:'LEARNING & EXPERIENCE',journeyTitle:"The foundations, and what's next.",educationTitle:'Education',trainingTitle:'Practical Training',degree:"Bachelor's Degree in Artificial Intelligence",college:'College of Computing and Information Technology',firstHonors:'First Class Honors',trainingTag:'PRACTICAL TRAINING · NOT PAID EMPLOYMENT',traineeTitle:'AI and Digital Transformation Trainee',
      certEyebrow:'CONTINUOUS LEARNING',certTitle:'Certifications & courses',certNote:'Dates and credential URLs are omitted because they were not provided.',creativeEyebrow:'BEYOND AI',creativeTitle:'Creative learning experiences.',creativeNote:'A separate space for educational storytelling and digital creativity.',souzDesc:'A creative digital initiative for educational products and interactive learning experiences.',interactiveGames:'Interactive educational games',learningWebsites:'Learning websites',digitalContent:'Creative digital content',spongeDesc:'An interactive educational website about sponges, featuring an AR-style video experience, 360-degree visuals, and three learning terms.',visitExperience:'Visit experience',vaultDesc:'An interactive educational escape-room presentation with five opening questions, team challenges, and adaptable content.',slides42:'42-slide interactive presentation',adaptable:'Adaptable to subjects and languages',contactEyebrow:"LET'S CONNECT",contactTitle:'Curious about working together?',contactText:'I am open to connecting about AI opportunities, graduate roles, internships, and thoughtful collaborations.',existingPortfolio:'Existing portfolio',contactHint:'Email and CV links can be added when available.',footerText:'Designed with curiosity and intention.',backTop:'Back to top ↑',close:'Close',githubUnavailable:'A verified project repository link has not been provided.',externalUnavailable:'An external project link has not been provided.'
    },
    ar: {
      skip:'تجاوز إلى المحتوى',navAbout:'نبذة',navProjects:'المشاريع',navSkills:'المهارات',navJourney:'التعليم',navContact:'تواصل',theme:'السمة',
      heroEyebrow:'خريجة ذكاء اصطناعي · 2026',heroAlt:'رسم توضيحي تجريدي لشبكة عصبية بألوان كحلية ولافندر',location:'بيشة، منطقة عسير، المملكة العربية السعودية',locationShort:'بيشة، المملكة العربية السعودية',graduationMonth:'يونيو 2026',university:'جامعة بيشة',schoolName:'المدرسة الابتدائية الرابعة عشرة',heroHello:'مرحباً، أنا',heroRole:'مهندسة ذكاء اصطناعي طموحة <span class="role-divider">/</span> مهتمة بتعلم الآلة',heroDescription:'أعمل على بناء حلول ذكاء اصطناعي عملية ومدروسة، وأستكشف كيف يمكن لتعلم الآلة والرؤية الحاسوبية المساهمة في حل مشكلات واقعية.',exploreProjects:'استكشفي المشاريع',getInTouch:'تواصلي معي',honors:'مرتبة الشرف الأولى',scrollExplore:'تابعي الاستكشاف',
      aboutEyebrow:'نبذة عني',aboutTitle:'فضول يقودني.<br><span class="serif-accent">وإمكانات تلهمني.</span>',aboutParagraph1:'أنا خريجة ذكاء اصطناعي من كلية الحوسبة وتقنية المعلومات بجامعة بيشة. أستمتع بالجمع بين التفكير التحليلي والإبداع لبناء تطبيقات ذكية ومفيدة.',aboutParagraph2:'تشمل اهتماماتي تعلم الآلة والتعلم العميق والرؤية الحاسوبية وأبحاث الذكاء الاصطناعي والتحول الرقمي. أقدّر التجريب المتأني والتوثيق الواضح والتعلم من خلال البناء.',native:'اللغة الأم',proficient:'متقدم / متمكن',statGpa:'المعدل التراكمي',statGraduate:'خريجة ذكاء اصطناعي',statDefense:'مناقشة مشروع التخرج',statDegree:'بكالوريوس ذكاء اصطناعي',
      projectsEyebrow:'أعمال مختارة',projectsTitle:'مشاريع لها غاية.',projectsNote:'مجموعة من المشاريع الأكاديمية والشخصية. افتحي البطاقة للتفاصيل.',projectNote:'تستخدم تفاصيل المشاريع المعلومات المقدمة. الصور رسومات توضيحية وليست لقطات للمشاريع؛ ولا تضاف روابط الشيفرة إلا بعد التحقق.',viewDetails:'عرض تفاصيل المشروع',technologies:'التقنيات',projectDetails:'تفاصيل المشروع',
      skillsEyebrow:'أدوات ومعرفة',skillsTitle:'مجموعة مهارات في تطور.',skillsIntro:'مهارات اكتُسبت عبر الدراسة والتجربة والعمل على المشاريع. لا يعني ذكر المهارة مستوى إتقان محدداً ما لم يُذكر ذلك.',skillProgramming:'البرمجة والبيانات',skillAi:'الذكاء الاصطناعي وتعلم الآلة',skillTools:'الأطر والأدوات',skillProfessional:'المهارات المهنية',
      journeyEyebrow:'التعلم والخبرة',journeyTitle:'أسس راسخة وخطوات قادمة.',educationTitle:'التعليم',trainingTitle:'التدريب العملي',degree:'بكالوريوس الذكاء الاصطناعي',college:'كلية الحوسبة وتقنية المعلومات',firstHonors:'مرتبة الشرف الأولى',trainingTag:'تدريب عملي · ليس عملاً مدفوع الأجر',traineeTitle:'متدربة ذكاء اصطناعي وتحول رقمي',
      certEyebrow:'تعلم مستمر',certTitle:'الشهادات والدورات',certNote:'لم تُذكر تواريخ أو روابط للتحقق من بيانات الاعتماد.',creativeEyebrow:'ما وراء الذكاء الاصطناعي',creativeTitle:'تجارب تعلم إبداعية.',creativeNote:'مساحة مستقلة للسرد التعليمي والإبداع الرقمي.',souzDesc:'مبادرة رقمية إبداعية للمنتجات التعليمية وتجارب التعلم التفاعلية.',interactiveGames:'ألعاب تعليمية تفاعلية',learningWebsites:'مواقع تعلم',digitalContent:'محتوى رقمي إبداعي',spongeDesc:'موقع تعليمي تفاعلي عن الإسفنج، يتضمن تجربة فيديو بأسلوب الواقع المعزز ومرئيات 360 درجة وثلاثة مصطلحات تعليمية.',visitExperience:'زيارة التجربة',vaultDesc:'عرض تفاعلي على هيئة غرفة هروب تعليمية، بأسئلة افتتاحية وتحديات جماعية ومحتوى قابل للتكييف.',slides42:'عرض تفاعلي من 42 شريحة',adaptable:'قابل للتكييف مع المواد واللغات',contactEyebrow:'لنتواصل',contactTitle:'هل ترغبين بالتعاون؟',contactText:'يسعدني التواصل حول فرص الذكاء الاصطناعي وبرامج الخريجين والتدريب والتعاون الهادف.',existingPortfolio:'معرض الأعمال الحالي',contactHint:'يمكن إضافة البريد والسيرة الذاتية عند توفرهما.',footerText:'صُمم بفضول واهتمام.',backTop:'العودة للأعلى ↑',close:'إغلاق',githubUnavailable:'لم يُقدّم رابط مؤكد لمستودع المشروع.',externalUnavailable:'لم يُقدّم رابط خارجي للمشروع.'
    }
  };
  let lang = localStorage.getItem('sarah-portfolio-lang') || 'en';
  let toastTimer;
  const $ = (id) => document.getElementById(id);
  const safe = (text) => String(text ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const localized = (value) => typeof value === 'string' ? value : (value?.[lang] ?? value?.en ?? '');

  function renderProjects() {
    const grid = $('project-grid');
    grid.innerHTML = data.projects.map((p, index) => `<article class="project-card" tabindex="0" role="button" data-project="${safe(p.id)}" aria-label="${safe(localized(p.title))}">
      <div class="project-thumb"><img src="${safe(p.image)}" alt="${safe(localized(p.imageAlt))}" loading="lazy"><span class="project-index">${String(index + 1).padStart(2,'0')}</span></div>
      <div class="project-body"><span class="project-category">${safe(localized(p.category))}</span><h3>${safe(localized(p.title))}</h3><p>${safe(localized(p.description))}</p><div class="project-tech">${(p.technologies || []).slice(0,4).map(t=>`<span>${safe(t)}</span>`).join('')}</div><div class="project-open"><span>${safe(translations[lang].viewDetails)}</span><span aria-hidden="true">↗</span></div></div></article>`).join('');
    grid.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('click', () => openProject(card.dataset.project));
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProject(card.dataset.project); } });
    });
  }
  function renderCertificates() {
    $('cert-grid').innerHTML = data.certificates.map(group => `<article class="cert-card"><h4>${safe(localized(group.group))}</h4><ul>${group.items.map(item=>`<li>${safe(localized(item))}</li>`).join('')}</ul></article>`).join('');
  }
  function openProject(id) {
    const p = data.projects.find(item => item.id === id);
    if (!p) return;
    $('modal-title').textContent = localized(p.title);
    $('modal-category').textContent = localized(p.category);
    $('modal-description').textContent = localized(p.description);
    $('modal-image').src = p.image;
    $('modal-image').alt = localized(p.imageAlt);
    $('modal-metadata').innerHTML = (p.details?.[lang] || p.details?.en || []).map(item=>`<p>${safe(item)}</p>`).join('');
    $('modal-tech-list').innerHTML = (p.technologies || []).length ? p.technologies.map(t=>`<span>${safe(t)}</span>`).join('') : `<span>${lang==='ar'?'لم تحدد':'Not specified'}</span>`;
    const actions = [];
    if (p.repo) actions.push(`<a class="button button-primary" href="${safe(p.repo)}" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>`);
    if (p.external) actions.push(`<a class="button button-secondary" href="${safe(p.external)}" target="_blank" rel="noopener noreferrer">${lang==='ar'?'فتح الرابط':'Open link'} <span aria-hidden="true">↗</span></a>`);
    $('modal-actions').innerHTML = actions.join('');
    const modal = $('project-modal');
    history.replaceState(null, '', '#project-' + encodeURIComponent(id));
    if (!modal.open) { if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open',''); }
    document.body.style.overflow = 'hidden';
  }
  function closeModal() { const modal=$('project-modal'); if(modal.open) modal.close(); document.body.style.overflow=''; if(location.hash.startsWith('#project-')) history.replaceState(null, '', '#projects'); }
  function setLanguage(next) {
    lang = next; localStorage.setItem('sarah-portfolio-lang',lang);
    document.documentElement.lang=lang; document.documentElement.dir=lang==='ar'?'rtl':'ltr';
    $('language-label').textContent=lang==='en'?'العربية':'English';
    $('language-toggle').setAttribute('aria-label',lang==='en'?'Switch to Arabic':'التبديل إلى الإنجليزية');
    $('language-toggle').setAttribute('title',lang==='en'?'عرض الموقع بالعربية':'Switch website to English');
    document.querySelectorAll('[data-i18n]').forEach(el=>{ const value=translations[lang][el.dataset.i18n]; if(value!==undefined) el.innerHTML=value; });
    document.querySelectorAll('[data-i18n-alt]').forEach(el=>{ const value=translations[lang][el.dataset.i18nAlt]; if(value!==undefined) el.alt=value; });
    const trainingItems = document.querySelector('[data-i18n-list="trainingItems"]');
    const list = lang==='ar' ? ['استكشاف تطبيقات الذكاء الاصطناعي في التعليم.','دعم التحول الرقمي والمنصات التعليمية.','استكشاف بايثون وتطبيقات الذكاء الاصطناعي التعليمية.','إعداد الوثائق والتقارير الرقمية.'] : ['Explored AI applications in education.','Supported digital transformation and educational platforms.','Explored Python and educational AI applications.','Prepared digital documentation and reports.'];
    trainingItems.innerHTML=list.map(x=>`<li>${safe(x)}</li>`).join('');
    document.querySelector('.theme-toggle').setAttribute('aria-label',lang==='ar'?'تبديل السمة':'Switch color theme');
    renderProjects(); renderCertificates();
    if ($('project-modal').open && location.hash.startsWith('#project-')) { const currentId=decodeURIComponent(location.hash.slice('#project-'.length)); openProject(currentId); }
  }
  function showToast(text){const t=$('toast');t.textContent=text;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2400);}
  function setTheme(dark){document.body.classList.toggle('dark',dark);localStorage.setItem('sarah-portfolio-theme',dark?'dark':'light');document.querySelector('.theme-symbol').textContent=dark?'☼':'◐';}

  $('language-toggle').addEventListener('click',()=>setLanguage(lang==='en'?'ar':'en'));
  $('theme-toggle').addEventListener('click',()=>setTheme(!document.body.classList.contains('dark')));
  $('modal-close').addEventListener('click',closeModal);
  $('project-modal').addEventListener('click',e=>{if(e.target===$('project-modal'))closeModal();});
  $('project-modal').addEventListener('close',()=>document.body.style.overflow='');
  $('menu-toggle').addEventListener('click',()=>{const nav=$('nav-links'),open=nav.classList.toggle('open');$('menu-toggle').setAttribute('aria-expanded',String(open));});
  $('nav-links').addEventListener('click',e=>{if(e.target.closest('a')){$('nav-links').classList.remove('open');$('menu-toggle').setAttribute('aria-expanded','false');}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});
  $('year').textContent=new Date().getFullYear();
  setTheme(localStorage.getItem('sarah-portfolio-theme')==='dark');
  setLanguage(lang);
  if (location.hash.startsWith('#project-')) { const linkedId = decodeURIComponent(location.hash.slice('#project-'.length)); if (data.projects.some(p => p.id === linkedId)) openProject(linkedId); }
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.1});
    document.querySelectorAll('.section-heading,.project-card,.skill-group,.timeline-card,.creative-card,.cert-card').forEach(el=>{el.classList.add('reveal');observer.observe(el);});
  }
})();
