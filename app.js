(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const toast = (message) => {
    const node = $('#toast'); if (!node) return;
    node.textContent = message; node.classList.add('show');
    clearTimeout(toast.timer); toast.timer = setTimeout(() => node.classList.remove('show'), 3600);
  };
  // Keep the starter gallery limited to the distinct photographs currently in assets/.
  // Owners can add the full product catalogue and genuine photos from the secured panel.
  const defaultProducts = [
    {id:'cricket',name:'The Match Day Cake',category:'Celebration',detail:'A sporty surprise for the biggest fan.',image:'assets/cricket-cake.webp',tag:'Made for fans'},
    {id:'pokemon',name:'Character Wonderland',category:'Celebration',detail:'Bring their favourite characters to life.',image:'assets/pokemon-cake.webp',tag:'Kids favourite'},
    {id:'bossbaby',name:'Little Boss Celebration',category:'Celebration',detail:'A fun cake for a very special little one.',image:'assets/boss-baby-cake.webp',tag:'Custom theme'},
    {id:'floral',name:'Blush Garden Cake',category:'Premium',detail:'Soft florals and delicate finishing.',image:'assets/pink-floral-cake.webp',tag:'Floral finish'},
    {id:'creamdrip',name:'Choco Cream Drip',category:'Premium',detail:'Silky cream and rich chocolate drips.',image:'assets/choco-cream-drip.webp',tag:'Chocolate favourite'},
    {id:'brownies',name:'Chocolate Brownies',category:'Desserts & more',detail:'Rich chocolate treats for every little celebration.',image:'assets/brownies.webp',tag:'Chocolate lovers'},
    {id:'dryfruit',name:'Dry Fruit Delights',category:'Desserts & more',detail:'A thoughtful sweet bite to share or gift.',image:'assets/dry-fruit-bites.webp',tag:'Giftable bites'},
    {id:'hamper',name:'Celebration Hamper',category:'Desserts & more',detail:'A sweet little collection made for gifting.',image:'assets/celebration-hamper.webp',tag:'Thoughtful gifting'}
  ];
  const presets = [
    {id:'signature',label:'Signature / Everyday',eyebrow:'BAKED WITH LOVE · MADE FOR YOUR MOMENTS',title:'A little sweetness|goes a long way.',description:'Thoughtfully crafted cakes for the moments you’ll remember forever.',button:'Explore our cakes',image:'assets/pink-floral-cake.webp',background:'linear-gradient(110deg,#fff6eb,#ffedf1 55%,#f5d9e2)',accent:'#e92e83'},
    {id:'valentine',label:'Valentine Week',eyebrow:'A LITTLE LOVE, A LOT OF FROSTING',title:'Say it with|something sweet.',description:'Heart-led creations for love notes, date nights and all your favourite people.',button:'Explore love notes',image:'assets/heart-message-cake.webp',background:'linear-gradient(110deg,#fff0f2,#fad3df 55%,#f4b8ce)',accent:'#dd3477'},
    {id:'christmas',label:'Christmas',eyebrow:'A SEASON OF SPARKLE & SWEETNESS',title:'Make the season|merry & delicious.',description:'Bring everyone together with festive bakes, gifting boxes and celebration cakes.',button:'See festive treats',image:'assets/floral-name-cake.webp',background:'linear-gradient(110deg,#f7eee2,#f3d7d9 55%,#e9c8c7)',accent:'#8e2639'},
    {id:'newyear',label:'New Year',eyebrow:'A FRESH YEAR, A SWEET START',title:'Here’s to|beautiful beginnings.',description:'Celebrate the countdown, the new plans and every little win along the way.',button:'Celebrate with us',image:'assets/chocolate-fan-cake.webp',background:'linear-gradient(110deg,#f8f0e6,#f1e0df 55%,#dfc8d3)',accent:'#bd8f4a'},
    {id:'diwali',label:'Diwali',eyebrow:'LIGHT, LOVE & LITTLE SWEET MOMENTS',title:'Let every|celebration glow.',description:'Thoughtful festive cakes and sweet boxes made for sharing the joy.',button:'Explore festive collection',image:'assets/dry-fruit-bites.webp',background:'linear-gradient(110deg,#fff4db,#f6dfcb 55%,#e8c1b7)',accent:'#c28a35'},
    {id:'holi',label:'Holi',eyebrow:'A LITTLE COLOUR, A LOT OF JOY',title:'Let’s make|life colourful.',description:'Bright cakes, playful flavours and sweet memories for the festival of colours.',button:'See colourful bakes',image:'assets/pokemon-cake.webp',background:'linear-gradient(110deg,#fff4e8,#f8d8e5 50%,#d5e6e4)',accent:'#e14683'},
    {id:'rakhi',label:'Raksha Bandhan',eyebrow:'SIBLING LOVE, SERVED SWEET',title:'A bond worth|celebrating.',description:'A little sweetness for your favourite partner in crime.',button:'Make it special',image:'assets/heart-message-cake.webp',background:'linear-gradient(110deg,#fff6e8,#f5dfd3 55%,#ead1e2)',accent:'#ba6681'},
    {id:'eid',label:'Eid',eyebrow:'SWEET WISHES FOR A JOYFUL EID',title:'Gather, share|and savour.',description:'Beautiful bakes for warm gatherings and generous celebrations.',button:'Explore sweet boxes',image:'assets/dry-fruit-tea-cake.webp',background:'linear-gradient(110deg,#f6f1df,#e9e8d9 55%,#d9e5d9)',accent:'#8e9d79'},
    {id:'birthday',label:'Birthday',eyebrow:'MAKE A WISH · WE’LL BAKE THE MAGIC',title:'A birthday|made unforgettable.',description:'Big wishes deserve a cake that feels just as special.',button:'Design a birthday cake',image:'assets/boss-baby-cake.webp',background:'linear-gradient(110deg,#fff3e9,#f5d8e7 55%,#e8dcf1)',accent:'#de4e91'},
    {id:'anniversary',label:'Anniversary',eyebrow:'CELEBRATE THE LITTLE FOREVER',title:'Love looks|good in layers.',description:'Mark another beautiful year with a cake made just for two.',button:'Create an anniversary cake',image:'assets/floral-name-cake.webp',background:'linear-gradient(110deg,#fff3ed,#f4dfd9 55%,#eac8d4)',accent:'#b75a74'},
    {id:'wedding',label:'Wedding',eyebrow:'FOR THE DAY THAT BECOMES YOUR STORY',title:'A sweet start|to forever.',description:'Elegant centrepieces and thoughtful dessert tables for your special day.',button:'Plan your wedding cake',image:'assets/pink-floral-cake.webp',background:'linear-gradient(110deg,#fff8ed,#f6e7dc 55%,#ecd5df)',accent:'#b78b64'},
    {id:'baby',label:'Baby Shower',eyebrow:'A LITTLE ONE, A WHOLE LOT OF LOVE',title:'Tiny toes,|sweet beginnings.',description:'Soft colours and thoughtful details for a day full of happy tears.',button:'Explore baby shower cakes',image:'assets/boss-baby-cake.webp',background:'linear-gradient(110deg,#eef5f6,#f7e7ee 55%,#e5e3f2)',accent:'#91b8cb'},
    {id:'mothers',label:'Mother’s Day',eyebrow:'FOR THE ONE WHO MAKES IT ALL SWEETER',title:'A little thank you,|layered with love.',description:'A thoughtful cake for the person who makes every day feel like home.',button:'Make her day sweeter',image:'assets/pink-floral-cake.webp',background:'linear-gradient(110deg,#fff2ec,#f7dce6 55%,#ead5e4)',accent:'#df7e9d'},
    {id:'fathers',label:'Father’s Day',eyebrow:'FOR OUR EVERYDAY HEROES',title:'A big slice|of appreciation.',description:'Celebrate dad with a flavour and a design he’ll love.',button:'Find his favourite',image:'assets/chocolate-drip-tall.webp',background:'linear-gradient(110deg,#f3f1e9,#e6e0d7 55%,#d7dce3)',accent:'#988171'},
    {id:'teachers',label:'Teacher’s Day',eyebrow:'A SWEET THANK YOU TO THE ONES WHO GUIDE US',title:'For the ones|who inspire.',description:'A little appreciation, made extra special with cake.',button:'Send a sweet thank you',image:'assets/yellow-cream-cake.webp',background:'linear-gradient(110deg,#fff7e8,#f0e7d4 55%,#e7d9df)',accent:'#c89a4e'},
    {id:'friendship',label:'Friendship Day',eyebrow:'GOOD FRIENDS, BETTER DESSERTS',title:'Friendship is|always in season.',description:'Share a cake, share a laugh and make one more memory together.',button:'Share the sweetness',image:'assets/oreo-drip-cake.webp',background:'linear-gradient(110deg,#fff3e9,#f6d9d8 55%,#e6d6ed)',accent:'#d37f88'},
    {id:'babybirthday',label:'Kids’ Birthday',eyebrow:'BIG IMAGINATIONS DESERVE BIG CAKES',title:'Their favourite|world, in frosting.',description:'Characters, colours and playful details — made for little smiles.',button:'Create a theme cake',image:'assets/pokemon-cake.webp',background:'linear-gradient(110deg,#eff8fb,#fae5ee 50%,#f9edcf)',accent:'#e5a23e'},
    {id:'corporate',label:'Corporate & Events',eyebrow:'MAKE YOUR NEXT GATHERING MEMORABLE',title:'A little treat|for the whole team.',description:'Thoughtful cakes and dessert spreads for launches, milestones and office moments.',button:'Plan an event order',image:'assets/chocolate-fan-cake.webp',background:'linear-gradient(110deg,#f5f0e8,#e8e2df 55%,#d8d9e2)',accent:'#9b7d75'},
    {id:'thankyou',label:'Thank You',eyebrow:'SMALL GESTURE, BIG HEART',title:'Say thank you|the sweetest way.',description:'A delicious little reminder that someone is appreciated.',button:'Send a sweet surprise',image:'assets/white-cherry-cake.webp',background:'linear-gradient(110deg,#fff6ed,#f7e0dc 55%,#e9dbe5)',accent:'#cb7890'},
    {id:'engagement',label:'Engagement',eyebrow:'A NEW CHAPTER TO CELEBRATE',title:'The sweetest|“yes” ever.',description:'Celebrate the promise, the ring and the beginning of forever.',button:'Celebrate the yes',image:'assets/floral-name-cake.webp',background:'linear-gradient(110deg,#fff5ee,#f3dfe9 55%,#e6d8e8)',accent:'#c37b9a'},
    {id:'seasonal',label:'Seasonal Special',eyebrow:'LIMITED EDITION · FRESHLY MADE',title:'A little magic|in every season.',description:'Discover new flavours and limited-edition creations through the year.',button:'Explore this season',image:'assets/fresh-fruit-cake.webp',background:'linear-gradient(110deg,#fff7e7,#f5e5db 55%,#e5e6d7)',accent:'#bc9861'},
    {id:'gifting',label:'Gifting',eyebrow:'WRAPPED UP WITH A LITTLE LOVE',title:'Send someone|a sweet surprise.',description:'Thoughtful cakes and dessert boxes for the people who matter.',button:'Explore gifting',image:'assets/celebration-hamper.webp',background:'linear-gradient(110deg,#fff6ef,#f4dfe1 55%,#e7d8d1)',accent:'#c98a71'},
    {id:'justbecause',label:'Just Because',eyebrow:'NO BIG REASON NEEDED',title:'Make an ordinary|day delicious.',description:'A little treat just because you can. That’s reason enough.',button:'Pick a sweet treat',image:'assets/brownies.webp',background:'linear-gradient(110deg,#fff8ec,#f1e3dc 55%,#ead5e5)',accent:'#bd887c'}
  ];
  presets.push(...(window.BakeryThemeArt?.catalog || []));

  const evergreenBannerIds = ['anniversary','customcake','cakes','birthday','signature'];


  let products = [...defaultProducts];
  let activeFilter = 'all';
  let slideIndex = 0;
  let evergreenBanners = evergreenBannerIds.map(id => ({...presets.find(p => p.id === id)}));
  let specialBanner = null;
  let banners = [...evergreenBanners];
  let blogPosts = [];
  let seasonal = [{title:'Christmas',description:'Festive tables, thoughtful gifting and limited-edition flavours — our seasonal collection brings a little extra magic to every occasion.',image_url:'assets/floral-name-cake.webp',background:'linear-gradient(110deg,#f7eee2,#f3d7d9 55%,#e9c8c7)'},{title:'New Year'},{title:"Valentine's"},{title:'Diwali'},{title:'Just because'}];
  let selectedColour = null;
  let supabase = null;
  const configReady = Boolean(window.BAKERY_SUPABASE_URL && window.BAKERY_SUPABASE_ANON_KEY && window.supabase);
  if (configReady) supabase = window.supabase.createClient(window.BAKERY_SUPABASE_URL, window.BAKERY_SUPABASE_ANON_KEY);

  function dateStamp(date=new Date()) {
    return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
  }
  function slideFromPreset(id,saved={}) {
    const preset=presets.find(item=>item.id===id)||presets.find(item=>item.id==='signature');
    return {...preset,...saved,id,theme:id,label:saved.label||preset.label,image:saved.bannerImage||saved.image||saved.image_url||preset.image,
      button:saved.button||saved.button_text||preset.button,link:saved.link||saved.button_link||preset.link||'#cakes',
      background:saved.background||preset.background};
  }
  function rebuildHomepageSlides() {
    const today=dateStamp();
    const event=specialBanner && specialBanner.enabled!==false &&
      (!specialBanner.startDate || specialBanner.startDate<=today) &&
      (!specialBanner.endDate || specialBanner.endDate>=today)
      ? {...slideFromPreset(specialBanner.theme,specialBanner),isSpecial:true} : null;
    const permanent=evergreenBannerIds.map(id=>{
      const saved=evergreenBanners.find(item=>item.slotKey===id||item.theme===id)||{};
      return slideFromPreset(saved.theme||id,{...saved,slotKey:id});
    });
    banners=[...(event?[event]:[]),...permanent];
    if(slideIndex>=banners.length) slideIndex=0;
  }
  function renderProducts() {
    const filtered = activeFilter === 'all' ? products : products.filter(p => p.category === activeFilter);
    const grid = $('#productGrid'); if (!grid) return;
    grid.innerHTML = filtered.map(p => `
      <article class="product-card">
        <div class="product-photo"><img loading="lazy" src="${escapeAttr(p.image)}" alt="${escapeAttr(p.name)}"><span class="product-tag">${escapeHtml(p.tag || p.category)}</span></div>
        <div class="product-info"><div><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.detail || p.category)}</p></div><button class="product-plus" data-custom="${escapeAttr(p.name)}" aria-label="Customise ${escapeAttr(p.name)}">+</button></div>
      </article>`).join('');
    attachImageFallbacks(grid);
    $$('[data-custom]', grid).forEach(btn => btn.addEventListener('click', () => {
      $('#cakeNotes').value = `Inspired by: ${btn.dataset.custom}`;
      $('#customize').scrollIntoView({behavior:'smooth'}); toast(`${btn.dataset.custom} selected as your inspiration.`);
    }));
  }
  function renderBanners() {
    if (!banners.length) rebuildHomepageSlides();
    slideIndex = Math.min(slideIndex, banners.length - 1);
    const b = banners[slideIndex];
    const hero=$('.hero');
    if(hero){hero.classList.toggle('is-special-slide',Boolean(b.isSpecial));hero.classList.remove('slide-transition');void hero.offsetWidth;hero.classList.add('slide-transition');}
    $('#heroEyebrow').textContent = b.isSpecial ? `SPECIAL OCCASION · ${b.label||'FESTIVE EDITION'}` : (b.eyebrow || 'BAKED WITH LOVE');
    $('#heroTitle').innerHTML = (b.title || 'A little sweetness|goes a long way.').split('|').map((line, i) => i === 1 ? `<em>${escapeHtml(line)}</em>` : escapeHtml(line)).join('<br>');
    $('#heroDescription').textContent = b.description || '';
    $('#heroButton').textContent = b.button || 'Explore our cakes';
    $('#heroButton').href = b.link || '#cakes';
    $('#heroBackground').style.background = b.background || 'linear-gradient(110deg,#fff6eb,#ffedf1 55%,#f5d9e2)';
    const occasion=b.id||b.theme||'signature';
    // Permanent slides use the supplied bakery photographs; festival slides use Indian SVG art unless the owner uploads a custom image.
    const specialUpload=Boolean(b.bannerImage || (b.image_url && /^(https?:|data:)/.test(b.image_url)));
    const showPhoto=!b.isSpecial || specialUpload;
    const artwork=$('#heroArtwork');
    if(artwork){
      if(showPhoto){
        const mainPhoto=b.bannerImage||b.image_url||b.image||'assets/pink-floral-cake.webp';
        const safeAlt=escapeAttr(b.label||"Anuradha's Cakes");
        if(Array.isArray(b.gallery)&&b.gallery.length){
          const tiles=b.gallery.slice(0,2).map((src,i)=>{
            const alt=i===0?'Brownies and dessert selection':'Bakery gifting selection';
            return '<div class="hero-photo-tile"><img src="'+escapeAttr(src)+'" alt="'+alt+'"></div>';
          }).join('');
          artwork.innerHTML='<div class="hero-photo-collage"><div class="hero-photo-main"><img src="'+escapeAttr(mainPhoto)+'" alt="'+safeAlt+'" fetchpriority="high"></div><div class="hero-photo-stack">'+tiles+'</div><span class="hero-photo-signature">ANURADHA\'S CAKES <i>✦</i> MADE FRESH</span></div>';
        }else{
          artwork.innerHTML='<div class="hero-photo-card"><img src="'+escapeAttr(mainPhoto)+'" alt="'+safeAlt+'" fetchpriority="high"><span class="hero-photo-signature">ANURADHA\'S CAKES <i>✦</i> MADE FRESH</span></div>';
        }
      }else{
        artwork.innerHTML='<div class="occasion-poster theme-poster">'+(window.BakeryThemeArt?window.BakeryThemeArt.svg(occasion,'theme-art-svg hero-theme-svg'):'<div class="theme-art-fallback">ANURADHA\'S CAKES</div>')+'</div>';
      }
      attachImageFallbacks(artwork);
    }
    const controls = $('.hero-controls');
    if (controls) controls.hidden = banners.length < 2;
    $('#heroCounter').textContent = banners.length > 1
      ? `${String(slideIndex + 1).padStart(2,'0')} / ${String(banners.length).padStart(2,'0')}`
      : 'OWNER SELECTED THEME';
    const dots = $('#heroDots');
    dots.innerHTML = banners.length > 1 ? banners.map((_, i) => `<button class="${i===slideIndex?'active':''}" data-slide="${i}" aria-label="Show banner ${i+1}"></button>`).join('') : '';
    $$('[data-slide]', dots).forEach(d => d.addEventListener('click', () => { slideIndex = Number(d.dataset.slide); renderBanners(); resetSlideTimer(); }));
  }
  let slideTimer;
  function resetSlideTimer() {
    clearInterval(slideTimer);
    if (banners.length < 2) return;
    slideTimer = setInterval(() => {
      if (document.hidden) return;
      try {
        const oldLength=banners.length;
        rebuildHomepageSlides();
        if(oldLength!==banners.length) slideIndex=0;
        else slideIndex=(slideIndex+1)%banners.length;
        renderBanners();
      } catch(err) {
        console.error('Banner slide could not render:',err);
      }
    }, 5000);
  }
  function renderSeasonal() {
    $('#seasonalChips').innerHTML = seasonal.map(s => `<span>${escapeHtml(typeof s === 'string' ? s : s.title)}</span>`).join('');
    const featured = seasonal.find(s => typeof s === 'object' && s) || null;
    if (featured?.description) $('#seasonalDescription').textContent = featured.description;
    if (featured?.image_url) $('#seasonalImage').src = featured.image_url;
    if (featured?.background) $('#seasonal').style.background = featured.background;
  }
  function renderBlogs() {
    if (!blogPosts.length) return;
    $('#blogGrid').innerHTML = blogPosts.slice(0,6).map(post => `<article class="journal-card"><div class="journal-photo"><img loading="lazy" src="${escapeAttr(post.image || 'assets/pink-floral-cake.webp')}" alt="${escapeAttr(post.title)}"><span>${escapeHtml(post.category || 'FROM OUR KITCHEN')}</span></div><p class="journal-date">${escapeHtml(post.date_label || 'FROM THE BAKERY')}</p><h3>${escapeHtml(post.title)}</h3><p>${escapeHtml(post.excerpt || '')}</p>${post.body ? `<details class=\"journal-readmore\"><summary>Read the story ↗</summary><p>${escapeHtml(post.body).replace(/\n/g,'<br>')}</p></details>` : ''}</article>`).join('');
    attachImageFallbacks($('#blogGrid'));
  }
  function escapeHtml(s='') { return String(s).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
  function escapeAttr(s='') { return escapeHtml(s); }
  function attachImageFallbacks(root = document) {
    root.querySelectorAll('img').forEach(img => {
      if (img.dataset.fallbackBound) return;
      img.dataset.fallbackBound = 'true';
      img.addEventListener('error', () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = 'true';
        // Use a different known asset rather than retrying the failed source.
        img.src = 'assets/chocolate-fan-cake.webp';
      }, {once:true});
    });
  }

  async function loadRemoteContent() {
    if (!supabase) return;
    try {
      const [p,b,s,sl,settings] = await Promise.all([
        supabase.from('products').select('*').eq('is_active',true).order('sort_order'),
        supabase.from('blog_posts').select('*').eq('is_published',true).order('created_at',{ascending:false}).limit(6),
        supabase.from('seasonal_collections').select('*').eq('is_active',true).order('sort_order'),
        supabase.from('banners').select('*').eq('is_active',true).order('sort_order'),
        supabase.from('site_settings').select('*').eq('id','main').maybeSingle()
      ]);
      if (p.data?.length) products = p.data.map(x => ({...x, image:x.image_url || x.image || ''}));
      if (b.data?.length) blogPosts = b.data.map(x => ({...x, image:x.image_url || x.image || ''}));
      if (s.data?.length) seasonal = s.data.map(x => ({...x, image_url:x.image_url || 'assets/floral-name-cake.webp'}));
      if (sl.data?.length) {
        const rows=sl.data;
        const evergreenRows=rows.filter(row=>row.banner_group==='evergreen'||evergreenBannerIds.includes(row.slot_key)||evergreenBannerIds.includes(row.theme));
        evergreenBanners=evergreenBannerIds.map(id=>{
          const row=evergreenRows.find(item=>item.slot_key===id||item.theme===id);
          const preset=presets.find(item=>item.id===id);
          return row ? {...slideFromPreset(row.theme||id,{...row,label:row.label||preset.label,title:row.title||preset.title,description:row.description||preset.description,image:row.image_url||preset.image,button:row.button_text||preset.button,link:row.button_link||'#cakes'}),slotKey:id} : {...preset,slotKey:id};
        });
        const eventRow=rows.find(row=>(row.banner_group==='special'||(!evergreenBannerIds.includes(row.theme)&&row.theme!=='birthday'&&row.slot_key!=='birthday'))&&row.is_active!==false);
        specialBanner=eventRow ? {
          ...slideFromPreset(eventRow.theme,{...eventRow,label:eventRow.label||eventRow.title,image:eventRow.image_url||'',button:eventRow.button_text,link:eventRow.button_link}),
          enabled:true,startDate:eventRow.starts_on||'',endDate:eventRow.ends_on||''
        } : null;
        slideIndex=0;rebuildHomepageSlides();renderBanners();resetSlideTimer();
      }
      if (settings.data) {
        const cfg = settings.data;
        if (cfg.tagline) { $('#brandTagline').textContent = cfg.tagline; $('#footerTagline').textContent = cfg.tagline; }
        if (cfg.jabalpur_address) $('#jabalpurAddress').textContent = cfg.jabalpur_address;
        if (cfg.indore_address) $('#indoreAddress').textContent = cfg.indore_address;
        if (cfg.offer_text) $('#announcementText').textContent = cfg.offer_text;
        if (cfg.whatsapp_number) window.BAKERY_WHATSAPP_NUMBER = cfg.whatsapp_number;
      }
      renderProducts(); renderBlogs(); renderSeasonal(); attachImageFallbacks();
    } catch (err) { console.warn('Could not load live bakery content:', err.message); }
  }

  function roundedRect(ctx,x,y,w,h,r){ctx.beginPath();if(typeof ctx.roundRect==='function')ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h);ctx.fill();}
  function cakeDraw2D() {
    const canvas = $('#cakeCanvas');
    if (!canvas) return false;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    const W=900,H=700,cx=450;
    ctx.clearRect(0,0,W,H);
    const flavour=$('#cakeFlavour').value;
    const size=$('#cakeSize').value;
    const shape=$('#cakeShape').value;
    const finish=$('#cakeFinish').value;
    const message=$('#cakeMessage').value.trim()||'Made with love';
    const shapeText=($('#cakeShapeText')?.value||'18').trim().slice(0,2);
    const palette=getFlavourPalette(flavour);
    const icing=(selectedColour||$('#cakeCustomColour')?.value||palette.buttercream);
    const filling=$('#cakeFilling')?.value||'Chocolate ganache';
    const topper=$('#cakeTopper')?.value||'None';
    const decorations=$$('#cakeDecorations [data-decoration].is-selected').map(el=>el.dataset.decoration);
    const tiers=$('#cakeTiers').value.startsWith('3')?3:$('#cakeTiers').value.startsWith('2')?2:1;
    const scale={'0.5 kg':.82,'1 kg':.94,'1.5 kg':1,'2 kg':1.04,'3 kg':1.10,'4 kg+':1.16}[size]||1;
    const radii=tiers===3?[170,126,91]:tiers===2?[190,137]:[205];
    const heights=tiers===3?[145,105,78]:tiers===2?[175,112]:[220];
    const positions=tiers===3?[390,290,220]:tiers===2?[365,270]:[320];
    const boardR=225*scale;
    const fillingColours={
      'Chocolate ganache':'#4a241d','Vanilla cream':'#fff0d7','Strawberry cream':'#efb5c2',
      'Butterscotch crunch':'#d49a51','Fresh fruit':'#edc58d','Cream cheese':'#f5e8d9'
    };
    const fillingColour=fillingColours[filling]||palette.filling;
    const icingColour=finish==='Chocolate ganache'?palette.ganache:
      finish==='Whipped cream'?'#fffaf4':icing;
    const sideColour=shade(icingColour,-19);
    const highlight=shade(icingColour,20);
    const selectedShape=shape==='Heart'?'heart':shape==='Square'?'square':shape==='Number / Letter'?'number':'round';

    function ellipse(x,y,rx,ry,fill) {
      ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();
    }
    function roundedPath(x,y,w,h,r) {
      ctx.beginPath();
      if(ctx.roundRect) ctx.roundRect(x,y,w,h,r);
      else ctx.rect(x,y,w,h);
    }
    function heartPath(x,y,w,h) {
      ctx.beginPath();
      ctx.moveTo(x,y+h*.91);
      ctx.bezierCurveTo(x-w*.12,y+h*.75,x-w*.50,y+h*.49,x-w*.50,y+h*.25);
      ctx.bezierCurveTo(x-w*.50,y+h*.02,x-w*.18,y-h*.08,x,y+h*.18);
      ctx.bezierCurveTo(x+w*.18,y-h*.08,x+w*.50,y+h*.02,x+w*.50,y+h*.25);
      ctx.bezierCurveTo(x+w*.50,y+h*.49,x+w*.12,y+h*.75,x,y+h*.91);
      ctx.closePath();
    }
    function roundedTop(x,y,r) {
      roundedPath(x-r,y-r*.68,r*2,r*1.36,Math.min(32,r*.16));
    }
    function shapeTop(x,y,r) {
      if(selectedShape==='heart') heartPath(x,y-r*.58,r*1.9,r*1.28);
      else if(selectedShape==='square') roundedTop(x,y,r*.92);
      else ellipse(x,y,r,r*.22,'');
    }
    function pipedFlower(x,y,r,petal='#fff9f2',center='#d4a65c') {
      for(let p=0;p<6;p++){
        const a=p*Math.PI/3;
        const px=x+Math.cos(a)*r*.60,py=y+Math.sin(a)*r*.34;
        const g=ctx.createRadialGradient(px-r*.10,py-r*.10,1,px,py,r*.58);
        g.addColorStop(0,'#ffffff');g.addColorStop(.55,petal);g.addColorStop(1,shade(petal,-12));
        ellipse(px,py,r*.48,r*.35,g);
      }
      const g=ctx.createRadialGradient(x-r*.04,y-r*.05,1,x,y,r*.25);
      g.addColorStop(0,'#fff0bd');g.addColorStop(1,center);ellipse(x,y,r*.25,r*.18,g);
    }
    function strawberry(x,y,s) {
      ctx.save();ctx.translate(x,y);
      const g=ctx.createLinearGradient(-s,-s,s,s);
      g.addColorStop(0,'#ff8b88');g.addColorStop(.45,'#e53c50');g.addColorStop(1,'#a91637');
      ctx.beginPath();ctx.moveTo(0,-s*.58);ctx.bezierCurveTo(s*.95,-s*.48,s*.78,s*.54,0,s);
      ctx.bezierCurveTo(-s*.78,s*.54,-s*.95,-s*.48,0,-s*.58);ctx.fillStyle=g;ctx.fill();
      ctx.fillStyle='#547e4c';
      for(let k=0;k<5;k++){const a=k*Math.PI*2/5;ctx.beginPath();ctx.ellipse(Math.cos(a)*s*.17,-s*.55+Math.sin(a)*s*.12,s*.28,s*.10,a,0,Math.PI*2);ctx.fill();}
      ctx.fillStyle='#ffe9a6';
      for(let k=0;k<7;k++){const yy=-s*.25+k*s*.16;const xx=(k%2?-.22:.22)*s;ellipse(xx,yy,s*.035,s*.07,'#ffe9a6');}
      ctx.restore();
    }
    function macaron(x,y,s,colour) {
      ctx.save();ctx.translate(x,y);
      const shadow=ctx.createRadialGradient(0,s*.18,1,0,s*.18,s*1.2);
      shadow.addColorStop(0,'rgba(74,35,40,.22)');shadow.addColorStop(1,'rgba(74,35,40,0)');
      ellipse(0,s*.55,s*1.1,s*.52,shadow);
      const g=ctx.createLinearGradient(-s,-s,s,s);g.addColorStop(0,shade(colour,19));g.addColorStop(.5,colour);g.addColorStop(1,shade(colour,-18));
      ellipse(0,0,s,s*.55,g);ellipse(0,s*.17,s*.92,s*.22,'#fff5e8');ellipse(0,s*.30,s,s*.48,shade(colour,-8));
      ctx.restore();
    }
    function drawSide(topY,height,r) {
      const rx=r*scale, ry=rx*.205, bottom=topY+height;
      const g=ctx.createLinearGradient(cx-rx,topY,cx+rx,bottom);
      g.addColorStop(0,shade(icingColour,15));g.addColorStop(.18,icingColour);g.addColorStop(.65,sideColour);g.addColorStop(1,shade(sideColour,-10));
      ctx.beginPath();ctx.moveTo(cx-rx,topY);ctx.lineTo(cx-rx,bottom);
      ctx.quadraticCurveTo(cx,bottom+ry*.95,cx+rx,bottom);
      ctx.lineTo(cx+rx,topY);ctx.closePath();ctx.fillStyle=g;ctx.fill();

      // Delicate buttercream texture, clipped to the cake wall.
      ctx.save();
      ctx.beginPath();ctx.moveTo(cx-rx,topY);ctx.lineTo(cx-rx,bottom);
      ctx.quadraticCurveTo(cx,bottom+ry*.95,cx+rx,bottom);ctx.lineTo(cx+rx,topY);ctx.closePath();ctx.clip();
      for(let i=0;i<15;i++){
        const xx=cx-rx+14+i*(2*rx-28)/14;
        ctx.strokeStyle=i%2?'rgba(255,255,255,.10)':'rgba(74,33,38,.045)';
        ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(xx,topY+14);ctx.bezierCurveTo(xx-5,topY+height*.35,xx+5,topY+height*.68,xx,height+topY-5);ctx.stroke();
      }
      // Filling seams peek through like a real layered cake.
      if(height>95){
        [topY+height*.37,topY+height*.70].forEach(y=>{
          ctx.beginPath();ctx.moveTo(cx-rx+2,y);ctx.bezierCurveTo(cx-rx*.35,y+7,cx+rx*.35,y+7,cx+rx-2,y);
          ctx.strokeStyle=fillingColour;ctx.lineWidth=Math.max(7,rx*.055);ctx.stroke();
          ctx.strokeStyle='rgba(255,255,255,.38)';ctx.lineWidth=2;ctx.stroke();
        });
      }
      ctx.restore();

      // Keep the round top elliptical; shaped cakes get their own silhouette below.
      if(selectedShape==='round'){
        const top=ctx.createRadialGradient(cx-rx*.26,topY-ry*.30,8,cx,topY,rx*1.2);
        top.addColorStop(0,highlight);top.addColorStop(.64,icingColour);top.addColorStop(1,sideColour);
        ellipse(cx,topY,rx,ry,top);
        ctx.beginPath();ctx.ellipse(cx,topY,rx*.965,ry*.90,0,Math.PI,Math.PI*2);
        ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=3;ctx.stroke();
      }
      ctx.beginPath();ctx.ellipse(cx,bottom,rx,ry,0,0,Math.PI);
      ctx.strokeStyle='rgba(70,31,38,.16)';ctx.lineWidth=2;ctx.stroke();

      if(finish==='Chocolate ganache'){
        for(let k=0;k<11;k++){
          const px=cx-rx+rx*.15+k*(rx*1.7/10),len=13+(k%4)*12;
          ctx.beginPath();ctx.moveTo(px-7,topY+4);ctx.bezierCurveTo(px-7,topY+len*.25,px+7,topY+len*.72,px+5,topY+len);
          ctx.strokeStyle=shade(icingColour,-18);ctx.lineWidth=10;ctx.lineCap='round';ctx.stroke();
        }
      }
      if(finish==='Whipped cream'){
        for(let k=0;k<17;k++){
          const px=cx-rx+rx*.1+k*(rx*1.8/16);
          pipedFlower(px,topY+5,9,'#fffdf8','#fff0d5');
        }
      }
    }
    function drawTopShape(y,r) {
      const rx=r*scale,ry=rx*.205;
      if(selectedShape==='round'){
        const g=ctx.createRadialGradient(cx-rx*.28,y-ry*.35,3,cx,y,rx);
        g.addColorStop(0,highlight);g.addColorStop(.72,icingColour);g.addColorStop(1,sideColour);
        ellipse(cx,y,rx,ry,g);
        ctx.beginPath();ctx.ellipse(cx,y,rx*.94,ry*.78,0,0,Math.PI*2);ctx.strokeStyle='rgba(255,255,255,.20)';ctx.lineWidth=3;ctx.stroke();
      } else if(selectedShape==='square'){
        const topG=ctx.createLinearGradient(cx-rx,y-ry,cx+rx,y+ry);
        topG.addColorStop(0,highlight);topG.addColorStop(1,sideColour);
        roundedTop(cx,y,rx);ctx.fillStyle=topG;ctx.fill();
        roundedTop(cx,y,rx*.90);ctx.strokeStyle='rgba(255,255,255,.32)';ctx.lineWidth=3;ctx.stroke();
      } else if(selectedShape==='heart'){
        heartPath(cx,y-rx*.49,rx*1.9,rx*1.15);
        const hg=ctx.createLinearGradient(cx-rx,y-rx,cx+rx,y+rx);
        hg.addColorStop(0,highlight);hg.addColorStop(.58,icingColour);hg.addColorStop(1,sideColour);
        ctx.fillStyle=hg;ctx.fill();ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=4;ctx.stroke();
      } else {
        ctx.save();ctx.font='bold 250px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.lineJoin='round';ctx.lineWidth=52;ctx.strokeStyle=sideColour;ctx.strokeText(shapeText||'18',cx,y-5,rx*1.85);
        const ng=ctx.createLinearGradient(cx-rx,y-rx,cx+rx,y+rx);ng.addColorStop(0,highlight);ng.addColorStop(1,icingColour);
        ctx.fillStyle=ng;ctx.fillText(shapeText||'18',cx,y-5,rx*1.85);
        ctx.restore();
      }
    }

    // Warm studio shadow and a premium gold presentation board.
    const shadow=ctx.createRadialGradient(cx,570,30,cx,570,260);
    shadow.addColorStop(0,'rgba(82,35,45,.22)');shadow.addColorStop(1,'rgba(82,35,45,0)');
    ellipse(cx,568,270,65,shadow);
    const boardG=ctx.createLinearGradient(220,0,680,0);
    boardG.addColorStop(0,'#956331');boardG.addColorStop(.20,'#d7b375');boardG.addColorStop(.52,'#fff0c9');boardG.addColorStop(.82,'#c99b5b');boardG.addColorStop(1,'#81552f');
    ellipse(cx,568,boardR,38,boardG);
    ellipse(cx,558,boardR*.93,29,'#f8e9cc');
    ctx.beginPath();ctx.ellipse(cx,558,boardR*.89,25,0,0,Math.PI*2);ctx.strokeStyle='rgba(153,104,53,.30)';ctx.lineWidth=2;ctx.stroke();

    // Build tiers from bottom upwards.
    const tierData=[];
    for(let i=0;i<tiers;i++) tierData.push({r:radii[i]*scale,h:heights[i],y:positions[i]});
    for(let i=0;i<tierData.length;i++){
      const t=tierData[i];
      drawSide(t.y,t.h,t.r);
      // Fill a little top surface behind upper tiers; visible on the finished cake.
      if(i===tierData.length-1 || selectedShape!=='round') drawTopShape(t.y,t.r);
      else drawTopShape(t.y,t.r);
      // Gold piping on the front edge.
      ctx.beginPath();ctx.ellipse(cx,t.y,t.r*scale,t.r*scale*.205,0,0,Math.PI*2);
      ctx.strokeStyle='rgba(255,255,255,.32)';ctx.lineWidth=3;ctx.stroke();
    }

    const topTier=tierData[tierData.length-1];
    const topY=topTier.y;
    const topR=topTier.r;
    const topRY=topR*.205;

    // Surface decorations, placed in a balanced bakery-style arrangement.
    if(decorations.includes('pearls')){
      for(let k=0;k<24;k++){
        const a=(k/24)*Math.PI*2;
        const x=cx+Math.cos(a)*topR*.76,y=topY+Math.sin(a)*topRY*.72;
        const g=ctx.createRadialGradient(x-2,y-3,1,x,y,7);
        g.addColorStop(0,'#fff9dd');g.addColorStop(.5,'#e5c27f');g.addColorStop(1,'#a77a3f');
        ellipse(x,y,5,4,g);
      }
    }
    if(decorations.includes('flowers')){
      [[-.45,-.06],[.42,-.04],[0,.36]].forEach(([px,py],i)=>pipedFlower(cx+topR*px,topY+topRY*py,17,i===1?'#f4c5d3':'#fff7ef','#d6a45a'));
    }
    if(decorations.includes('berries')){
      strawberry(cx-topR*.35,topY+topRY*.05,18);
      strawberry(cx+topR*.30,topY+topRY*.12,16);
      if(topR>130) strawberry(cx,topY-topRY*.32,14);
      ['#79a36b','#557f55'].forEach((col,i)=>ellipse(cx+(i?22:-20),topY+topRY*.18,7,3,col));
    }
    if(decorations.includes('macarons')){
      macaron(cx-topR*.38,topY+topRY*.10,17,'#d9a5b8');
      macaron(cx+topR*.38,topY+topRY*.12,17,'#d7b46e');
    }
    if(decorations.includes('sprinkles')){
      const sprinkleCols=['#d84b71','#d4aa58','#709d82','#8b6bad','#f2c56e'];
      for(let k=0;k<38;k++){
        const a=k*2.399,r=topR*(.14+(k%4)*.13);
        const x=cx+Math.cos(a)*r,y=topY+Math.sin(a)*r*.20;
        ctx.save();ctx.translate(x,y);ctx.rotate(a*.7);
        ctx.fillStyle=sprinkleCols[k%sprinkleCols.length];roundedPath(-4,-1.5,9,3,2);ctx.fill();ctx.restore();
      }
    }
    if(decorations.includes('chocolate')){
      for(let k=0;k<3;k++){
        const x=cx+(k-1)*27,y=topY-topRY*.35;
        ctx.beginPath();ctx.moveTo(x-10,y+3);ctx.lineTo(x-6,y-34-(k%2)*12);ctx.lineTo(x+10,y-22);ctx.lineTo(x+12,y+4);ctx.closePath();
        const shard=ctx.createLinearGradient(x-10,y-30,x+12,y+5);shard.addColorStop(0,'#9b5e3d');shard.addColorStop(1,'#48271e');
        ctx.fillStyle=shard;ctx.fill();ctx.strokeStyle='rgba(255,229,194,.4)';ctx.lineWidth=1;ctx.stroke();
      }
    }

    // Topper sits above the cake on two fine gold stems.
    if(topper!=='None'){
      const topperText=topper==='Custom topper'?'YOUR TEXT':topper;
      const topperY=Math.max(58,topY-topR*.40-68);
      ctx.strokeStyle='#a47a42';ctx.lineWidth=3;
      ctx.beginPath();ctx.moveTo(cx-28,topperY+18);ctx.lineTo(cx-18,topY-8);ctx.moveTo(cx+28,topperY+18);ctx.lineTo(cx+18,topY-8);ctx.stroke();
      ctx.font='600 23px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';
      const plaque=ctx.measureText(topperText).width+35;
      roundedPath(cx-plaque/2,topperY-17,plaque,40,9);
      const pg=ctx.createLinearGradient(cx-plaque/2,topperY-17,cx+plaque/2,topperY+22);
      pg.addColorStop(0,'#f7e3b3');pg.addColorStop(1,'#bb8b4a');ctx.fillStyle=pg;ctx.fill();
      ctx.fillStyle='#633b2b';ctx.fillText(topperText,cx,topperY+2,plaque-12);
    }

    // A discreet edible plaque on the front makes the customer's message readable.
    if(selectedShape!=='number'){
      const plaqueY=(tierData[0].y+tierData[0].h*.58);
      const plaqueW=Math.min(300,topTier.r*1.35);
      const plaqueH=45;
      ctx.save();ctx.shadowColor='rgba(49,21,29,.20)';ctx.shadowBlur=10;ctx.shadowOffsetY=5;
      roundedPath(cx-plaqueW/2,plaqueY-plaqueH/2,plaqueW,plaqueH,10);
      const plaque=ctx.createLinearGradient(cx-plaqueW/2,plaqueY-plaqueH/2,cx+plaqueW/2,plaqueY+plaqueH/2);
      plaque.addColorStop(0,'#fff8ed');plaque.addColorStop(.55,'#f0ddc1');plaque.addColorStop(1,'#fff8ed');
      ctx.fillStyle=plaque;ctx.fill();ctx.restore();
      ctx.strokeStyle='rgba(157,115,70,.42)';ctx.lineWidth=1.5;
      roundedPath(cx-plaqueW/2+4,plaqueY-plaqueH/2+4,plaqueW-8,plaqueH-8,7);ctx.stroke();
      ctx.fillStyle='#682c39';ctx.font=message.length>22?'italic 17px Georgia':'italic 21px Georgia';
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(message.slice(0,30),cx,plaqueY,plaqueW-22);
    }

    // Soft top highlight and stage accents.
    ctx.save();ctx.globalAlpha=.35;ctx.strokeStyle='#fff';ctx.lineWidth=3;
    ctx.beginPath();ctx.ellipse(cx-topR*.16,topY-topRY*.33,topR*.42,topRY*.35,-.16,Math.PI*1.12,Math.PI*1.78);ctx.stroke();ctx.restore();
    ctx.fillStyle='#c79b61';ctx.font='600 12px Arial';ctx.textAlign='center';ctx.letterSpacing='3px';
    ctx.fillText("ANURADHA'S CAKES  ·  MADE WITH LOVE",cx,645);

    $('#previewFlavour').textContent=flavour+' · '+size;
    $('#previewOccasion').textContent=$('#cakeOccasion').value+' cake · '+shape;
    $('#previewSponge').textContent=flavour;
    $('#previewFilling').textContent=filling;
    $('#previewFinish').textContent=finish;
    $('#previewLayers').textContent=tiers+' '+(tiers===1?'tier':'tiers');
    const shapeTextWrap=$('#cakeShapeTextWrap');
    if(shapeTextWrap) shapeTextWrap.hidden=selectedShape!=='number';
    return true;
  }

  function getFlavourPalette(flavour) {
    const palettes = {
      'Chocolate': {sponge:'#4b2b23', filling:'#3a211c', buttercream:'#684333', ganache:'#3b211c', accent:'#d5a06b'},
      'Vanilla': {sponge:'#ead8b8', filling:'#fff3dc', buttercream:'#fff0d8', ganache:'#754832', accent:'#d5b47d'},
      'Butterscotch': {sponge:'#b87a3e', filling:'#f1d19a', buttercream:'#d49a52', ganache:'#70402b', accent:'#c88942'},
      'Red velvet': {sponge:'#8d3540', filling:'#fff2e9', buttercream:'#fff1e9', ganache:'#52242b', accent:'#b62f46'},
      'Black forest': {sponge:'#482823', filling:'#f5e8dc', buttercream:'#f5e9df', ganache:'#3b211d', accent:'#bd3047'},
      'Fresh fruit': {sponge:'#efd7b3', filling:'#fff2dd', buttercream:'#fff0dc', ganache:'#80513b', accent:'#c83e4e'},
      'Custom flavour': {sponge:'#ead8b8', filling:'#fff3dc', buttercream:'#fff0d8', ganache:'#754832', accent:'#d5b47d'}
    };
    return palettes[flavour] || palettes['Vanilla'];
  }

  function makeCakeTexture(base, type, THREE) {
    const c=document.createElement('canvas'); c.width=512; c.height=512;
    const ctx=c.getContext('2d'); ctx.fillStyle=base; ctx.fillRect(0,0,512,512);
    if(type==='sponge') {
      for(let i=0;i<1800;i++) {
        const x=Math.random()*512,y=Math.random()*512,r=.35+Math.random()*1.9;
        ctx.fillStyle=Math.random()>.5?'rgba(65,36,25,.10)':'rgba(255,245,220,.20)';
        ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
      }
      for(let i=0;i<20;i++) {
        const y=Math.random()*512;ctx.strokeStyle='rgba(255,245,225,.10)';ctx.lineWidth=1+Math.random()*2;
        ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(512,y+(Math.random()-.5)*5);ctx.stroke();
      }
    } else {
      for(let i=0;i<115;i++) {
        const y=Math.random()*512;
        ctx.strokeStyle=Math.random()>.5?'rgba(255,255,255,.095)':'rgba(74,37,31,.035)';
        ctx.lineWidth=1+Math.random()*4;
        ctx.beginPath();ctx.moveTo(Math.random()*40,y);ctx.bezierCurveTo(120,y-10,350,y+12,512,y+(Math.random()-.5)*8);ctx.stroke();
      }
      for(let i=0;i<180;i++) {
        const x=Math.random()*512,y=Math.random()*512;
        ctx.fillStyle='rgba(255,255,255,.06)';ctx.beginPath();ctx.arc(x,y,Math.random()*1.6,0,Math.PI*2);ctx.fill();
      }
    }
    const texture=new THREE.CanvasTexture(c);
    texture.wrapS=THREE.RepeatWrapping;texture.wrapT=THREE.RepeatWrapping;texture.repeat.set(2,1);
    if(THREE.SRGBColorSpace) texture.colorSpace=THREE.SRGBColorSpace;
    return texture;
  }

  function cakeFoodMaterial(base, type, THREE) {
    const texture=makeCakeTexture(base,type,THREE);
    return new THREE.MeshStandardMaterial({
      color:0xffffff,map:texture,bumpMap:texture,
      bumpScale:type==='sponge'?.026:.012,
      roughness:type==='sponge'?.88:.72,metalness:0
    });
  }

  function renderCake3D() {
    if (!cake3D) return false;
    const {THREE,renderer,camera,group} = cake3D;
    disposeCakeGroup(group);
    const flavour = $('#cakeFlavour').value;
    const size = $('#cakeSize').value;
    const tiers = $('#cakeTiers').value;
    const shape = $('#cakeShape').value;
    const finish = $('#cakeFinish').value;
    const message = $('#cakeMessage').value.trim() || 'Made with love';
    const shapeText = ($('#cakeShapeText')?.value || '18').trim().slice(0,2);
    const tierCount = tiers.startsWith('3') ? 3 : tiers.startsWith('2') ? 2 : 1;
    const scale = {'0.5 kg':.84,'1 kg':1,'1.5 kg':1.06,'2 kg':1.12,'3 kg':1.18,'4 kg+':1.22}[size] || 1;
    const radiusBase = 1.53 * scale;
    const radii = tierCount===3 ? [radiusBase, radiusBase*.73, radiusBase*.52]
      : tierCount===2 ? [radiusBase, radiusBase*.72] : [radiusBase];
    const heights = tierCount===3 ? [.88,.73,.62] : tierCount===2 ? [.98,.79] : [1.12];
    const flavourPalette=getFlavourPalette(flavour);
    const isGanache=finish==='Chocolate ganache';
    const icingColour=isGanache?flavourPalette.ganache
      : finish==='Whipped cream'?'#fff8f1'
      : selectedColour || flavourPalette.buttercream;
    const bodyColour=flavourPalette.sponge;
    const fillingColour=flavourPalette.filling;
    const boardRadius = radiusBase + .28;
    const board = new THREE.Mesh(new THREE.CylinderGeometry(boardRadius,boardRadius,.13,96), cakeMaterial('#c79b60',THREE,.25,.28));
    board.position.y=.08; board.castShadow=true; board.receiveShadow=true; group.add(board);
    const boardTop = new THREE.Mesh(new THREE.CylinderGeometry(boardRadius*.97,boardRadius*.97,.025,96), cakeMaterial('#f3d9a5',THREE,.28,.16));
    boardTop.position.y=.155; group.add(boardTop);
    const shadow = new THREE.Mesh(new THREE.CircleGeometry(boardRadius*1.08,64), new THREE.MeshBasicMaterial({color:0x5f3940,transparent:true,opacity:.10,depthWrite:false}));
    shadow.rotation.x=-Math.PI/2; shadow.position.y=.008; group.add(shadow);

    let base=.17, topY=base, topRadius=radiusBase;
    for (let i=0;i<tierCount;i++) {
      const radius=radii[i], h=heights[i];
      const geometry=cakeShapeGeometry(shape,radius,h,THREE);
      const body = new THREE.Mesh(geometry,cakeFoodMaterial(bodyColour,'sponge',THREE));
      body.position.y=base+h/2; body.castShadow=true; body.receiveShadow=true; group.add(body);
      const icingGeo=cakeShapeGeometry(shape,radius*1.012,.075,THREE);
      const icing=new THREE.Mesh(icingGeo,cakeFoodMaterial(icingColour,'icing',THREE));
      icing.position.y=base+h+.035; icing.castShadow=true; group.add(icing);

      if (shape==='Round') {
        const lowerBand = new THREE.Mesh(new THREE.TorusGeometry(radius*1.012,.052,12,96),cakeMaterial(fillingColour,THREE,.42));
        lowerBand.rotation.x=Math.PI/2; lowerBand.position.y=base+h*.32; group.add(lowerBand);
        const upperBand = new THREE.Mesh(new THREE.TorusGeometry(radius*1.012,.052,12,96),cakeMaterial(fillingColour,THREE,.42));
        upperBand.rotation.x=Math.PI/2; upperBand.position.y=base+h*.68; group.add(upperBand);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(radius*.965,.055,14,96),cakeFoodMaterial(icingColour,'icing',THREE));
        rim.rotation.x=Math.PI/2; rim.position.y=base+h+.045; group.add(rim);
      }

      if (isGanache) {
        const dripMat=cakeMaterial('#3a201d',THREE,.22);
        for(let k=0;k<14;k++){
          const angle=(k/14)*Math.PI*2;
          const len=.16+(k%4)*.055;
          const drip=new THREE.Mesh(new THREE.SphereGeometry(.065,16,12),dripMat);
          drip.scale.set(.78,1.75+len,.78);
          drip.position.set(Math.cos(angle)*radius*1.012,base+h-.045-len*.30,Math.sin(angle)*radius*1.012);
          group.add(drip);
        }
      } else if (finish==='Whipped cream') {
        const pipingMat=cakeMaterial('#fffaf5',THREE,.28);
        for(let k=0;k<16;k++){
          const a=k*Math.PI*2/16;
          const pearl=new THREE.Mesh(new THREE.SphereGeometry(.075,16,12),pipingMat);
          pearl.position.set(Math.cos(a)*radius*.93,base+h+.11,Math.sin(a)*radius*.93);
          group.add(pearl);
        }
      } else {
        const seam = new THREE.Mesh(new THREE.TorusGeometry(radius*.99,.018,8,96),cakeMaterial('#ffffff',THREE,.42));
        seam.rotation.x=Math.PI/2; seam.position.y=base+h*.18; group.add(seam);
      }

      const rosetteCount = Math.max(6, Math.round(radius*7));
      for(let k=0;k<rosetteCount;k++){
        const a=k*Math.PI*2/rosetteCount;
        addRosette(group,Math.cos(a)*radius*.79,base+h+.115,Math.sin(a)*radius*.79,.105,THREE,
          finish==='Chocolate ganache'?'#f6dfd0':'#fff8f2');
      }
      topY=base+h; topRadius=radius;
      base=topY-.015;
    }

    const accentMat=cakeMaterial(flavour==='Fresh fruit'?'#c84a52':'#bb3150',THREE,.26);
    const fruitCount=flavour==='Fresh fruit'?7:3;
    for(let i=0;i<fruitCount;i++){
      const a=i*Math.PI*2/fruitCount;
      const r=topRadius*.36;
      const fruit=new THREE.Mesh(new THREE.SphereGeometry(flavour==='Fresh fruit'?.105:.13,20,16),accentMat);
      fruit.scale.set(1,1.18,1); fruit.position.set(Math.cos(a)*r,topY+.19,Math.sin(a)*r); group.add(fruit);
    }
    const goldMat=cakeMaterial('#d5ae70',THREE,.23,.25);
    for(let i=0;i<20;i++){
      const a=i*Math.PI*2/20;
      const pearl=new THREE.Mesh(new THREE.SphereGeometry(.027,10,8),goldMat);
      pearl.position.set(Math.cos(a)*topRadius*.57,topY+.105,Math.sin(a)*topRadius*.57); group.add(pearl);
    }
    addRosette(group,0,topY+.18,0,.19,THREE,finish==='Chocolate ganache'?'#fff0e6':'#fff8f2');
    const label = shape==='Number / Letter' ? (shapeText||'18') : message;
    addCakeMessage(group,label,.17+heights[0]*.54,radiusBase*1.015,THREE);

    $('#cakeCanvas').style.display='none';
    $('#cakeCanvas3d').style.display='block';
    $('#previewFlavour').textContent=flavour+' · '+size;
    $('#previewOccasion').textContent='A '+$('#cakeOccasion').value.toLowerCase()+' made special';
    const shapeTextWrap=$('#cakeShapeTextWrap');
    if(shapeTextWrap) shapeTextWrap.hidden=shape!=='Number / Letter';
    if(cake3D.resize) cake3D.resize();
    renderer.render(scene,camera);
    return true;
  }

  function cakeDraw() {
    const webglCanvas=$('#cakeCanvas3d');
    if(webglCanvas) webglCanvas.style.display='none';
    const canvas=$('#cakeCanvas');
    const fallback=$('#cakePreviewFallback');
    if(canvas) canvas.style.display='block';
    try {
      const drawn=cakeDraw2D();
      if(fallback) fallback.style.display=drawn?'none':'block';
      if(!drawn && canvas) canvas.style.display='none';
    } catch(err) {
      console.error('Cake preview could not be drawn:',err);
      if(canvas) canvas.style.display='none';
      if(fallback) fallback.style.display='block';
    }
  }

  function shade(hex,percent){const n=parseInt(hex.replace('#',''),16);let r=(n>>16)&255,g=(n>>8)&255,b=n&255;const t=percent<0?0:255,p=Math.abs(percent)/100;r=Math.round((t-r)*p+r);g=Math.round((t-g)*p+g);b=Math.round((t-b)*p+b);return `rgb(${r},${g},${b})`;}
  function resetCakeDesign() {
    $('#cakeFlavour').value='Chocolate';
    $('#cakeSize').value='1 kg';
    $('#cakeShape').value='Round';
    $('#cakeTiers').value='Single tier';
    $('#cakeFilling').value='Chocolate ganache';
    $('#cakeFinish').value='Buttercream';
    $('#cakeOccasion').value='Birthday';
    $('#cakeTopper').value='None';
    $('#cakeMessage').value='Happy Birthday!';
    selectedColour=null;
    const picker=$('#cakeCustomColour');if(picker)picker.value='#684333';
    $$('#colourSwatches .swatch').forEach(x=>x.classList.remove('active'));
    $$('#cakeDecorations [data-decoration]').forEach(btn=>{
      btn.classList.toggle('is-selected',btn.dataset.decoration==='pearls');
      btn.setAttribute('aria-pressed',String(btn.classList.contains('is-selected')));
    });
    cakeDraw();
  }

  function selectedCakeDecorations() {
    return $$('#cakeDecorations [data-decoration].is-selected').map(el=>el.dataset.decoration);
  }
  function cakeSummary() {
    const flavour=$('#cakeFlavour').value;
    const palette=getFlavourPalette(flavour);
    return {
      flavour,size:$('#cakeSize').value,shape:$('#cakeShape').value,
      shapeText:$('#cakeShapeText')?.value.trim()||'',tiers:$('#cakeTiers').value,
      filling:$('#cakeFilling').value,finish:$('#cakeFinish').value,
      occasion:$('#cakeOccasion').value,topper:$('#cakeTopper').value,
      colour:selectedColour||$('#cakeCustomColour')?.value||palette.buttercream,
      decorations:selectedCakeDecorations(),message:$('#cakeMessage').value.trim(),
      name:$('#customerName').value.trim(),phone:$('#customerPhone').value.trim(),
      branch:$('#cakeBranch').value,date:$('#cakeDate').value,notes:$('#cakeNotes').value.trim()
    };
  }
  function summaryText(s) {
    return "Hello Anuradha's Cakes! I would like to order a customised cake.\n\n"+
      "MY CAKE DESIGN\n"+
      "• Sponge flavour: "+s.flavour+"\n"+
      "• Weight: "+s.size+"\n"+
      "• Shape: "+s.shape+(s.shape==='Number / Letter'?' ('+(s.shapeText||'18')+')':'')+"\n"+
      "• Tiers: "+s.tiers+"\n"+
      "• Filling: "+s.filling+"\n"+
      "• Frosting: "+s.finish+"\n"+
      "• Icing colour: "+s.colour+"\n"+
      "• Decorations: "+(s.decorations.length?s.decorations.join(', '):'None')+"\n"+
      "• Topper: "+s.topper+"\n"+
      "• Occasion: "+s.occasion+"\n"+
      "• Cake message: "+(s.message||'Not specified')+"\n\n"+
      "CUSTOMER DETAILS\n"+
      "• Name: "+s.name+"\n• Phone: "+s.phone+"\n"+
      "• Branch: "+s.branch+"\n• Required date: "+(s.date||'To be discussed')+"\n"+
      "• Notes: "+(s.notes||'None')+"\n\n"+
      "I am sharing my cake design preview. Please confirm availability, final design and price.";
  }
  function activePreviewDataUrl() {
    cakeDraw();
    const canvas = cake3D ? cake3D.renderer.domElement : $('#cakeCanvas');
    return canvas.toDataURL('image/png');
  }
  function imageFileFromDataUrl(dataUrl) {
    const base64=dataUrl.split(',')[1]||'';
    const binary=atob(base64);
    const bytes=new Uint8Array(binary.length);
    for(let i=0;i<binary.length;i++) bytes[i]=binary.charCodeAt(i);
    return new File([bytes],'anuradhas-cakes-custom-design.png',{type:'image/png'});
  }
  function downloadPreview() {
    try {
      const dataUrl=activePreviewDataUrl();
      const a=document.createElement('a');
      a.href=dataUrl; a.download='anuradhas-cakes-custom-design.png';
      document.body.appendChild(a); a.click(); a.remove();
      toast('Your cake preview has been downloaded.');
    } catch(err) { toast('Preview could not be downloaded in this browser.'); }
  }
  function sendOrder() {
    const s=cakeSummary();
    if(!s.name){toast('Please enter your name first.');$('#customerName').focus();return;}
    if(!s.phone || s.phone.replace(/\D/g,'').length<10){toast('Please enter a valid 10-digit phone number.');$('#customerPhone').focus();return;}
    if(s.date && new Date(s.date+'T00:00:00') < new Date(new Date().toDateString())){toast('Please choose today or a future date.');$('#cakeDate').focus();return;}
    const number=(window.BAKERY_WHATSAPP_NUMBER||'').replace(/\D/g,'');
    const url=(number ? 'https://wa.me/'+number : 'https://wa.me/')+'?text='+encodeURIComponent(summaryText(s));
    try {
      const file=imageFileFromDataUrl(activePreviewDataUrl());
      if (navigator.share && navigator.canShare && navigator.canShare({files:[file]})) {
        navigator.share({files:[file],title:"Anuradha's Cakes · Custom cake design",text:summaryText(s)})
          .then(()=>toast('Cake image and order details are ready to share. Select WhatsApp.'))
          .catch(err=>{if(err.name!=='AbortError'){downloadPreview();window.open(url,'_blank','noopener,noreferrer');toast('Sharing was unavailable. The preview was downloaded; attach it in WhatsApp.');}});
        return;
      }
      downloadPreview();
      window.open(url,'_blank','noopener,noreferrer');
      toast('Preview downloaded. Attach the image in WhatsApp with your order details.');
    } catch(err) {
      downloadPreview();
      window.open(url,'_blank','noopener,noreferrer');
      toast('WhatsApp is opening. Attach the downloaded cake preview.');
    }
  }

  function init() {
    try {
      const demo=JSON.parse(localStorage.getItem('anuradha_bakery_demo_v1')||'{}');
      if(demo.tagline){$('#brandTagline').textContent=demo.tagline;$('#footerTagline').textContent=demo.tagline;}
      if(demo.offer){$('#announcementText').textContent=demo.offer;}
      const legacy=Array.isArray(demo.banners)?demo.banners.filter(slide=>slide&&slide.theme):[];
      if(!legacy.length&&demo.theme) legacy.push({theme:demo.theme,title:demo.title,description:demo.description,bannerImage:demo.bannerImage});
      const legacyByTheme=new Map(legacy.map(slide=>[slide.theme,slide]));
      evergreenBanners=evergreenBannerIds.map(id=>{
        const saved=(demo.evergreenBanners||[]).find(slide=>slide.theme===id)||legacyByTheme.get(id)||{};
        return slideFromPreset(id,saved);
      });
      specialBanner=demo.specialBanner ? {...demo.specialBanner} : null;
      if(!specialBanner){
        const chosen=legacy.find(slide=>!evergreenBannerIds.includes(slide.theme)&&slide.theme===(demo.selectedTheme||demo.theme));
        if(chosen) specialBanner={...chosen,enabled:true,startDate:'',endDate:''};
      }
      rebuildHomepageSlides();
      slideIndex=0;
    } catch(e) { console.warn('Demo preview could not be read',e); }
    $('#year').textContent=new Date().getFullYear();
    $$('#colourSwatches .swatch').forEach(x=>x.classList.remove('active'));
    const menu=$('#menuToggle');menu.addEventListener('click',()=>{const isOpen=$('#mainNav').classList.toggle('open');menu.setAttribute('aria-expanded',String(isOpen));});
    $$('#mainNav a').forEach(a=>a.addEventListener('click',()=>{$('#mainNav').classList.remove('open');menu.setAttribute('aria-expanded','false');}));
    $$('#productFilters button').forEach(btn=>btn.addEventListener('click',()=>{$$('#productFilters button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');activeFilter=btn.dataset.filter;renderProducts();}));
    $('#heroPrev').addEventListener('click',()=>{slideIndex=(slideIndex-1+banners.length)%banners.length;renderBanners();resetSlideTimer();});
    $('#heroNext').addEventListener('click',()=>{slideIndex=(slideIndex+1)%banners.length;renderBanners();resetSlideTimer();});
    $$('#customize select,#customize input,#customize textarea').forEach(el=>{el.addEventListener('input',cakeDraw);el.addEventListener('change',cakeDraw);});
    $$('#colourSwatches .swatch').forEach(btn=>btn.addEventListener('click',()=>{
      $$('#colourSwatches .swatch').forEach(x=>x.classList.remove('active'));
      btn.classList.add('active');selectedColour=btn.dataset.colour;
      const picker=$('#cakeCustomColour');if(picker)picker.value=selectedColour;
      cakeDraw();
    }));
    $('#cakeCustomColour').addEventListener('input',()=>{
      selectedColour=$('#cakeCustomColour').value;
      $$('#colourSwatches .swatch').forEach(x=>x.classList.toggle('active',x.dataset.colour===selectedColour));
      cakeDraw();
    });
    $$('#cakeDecorations [data-decoration]').forEach(btn=>{
      btn.setAttribute('aria-pressed',String(btn.classList.contains('is-selected')));
      btn.addEventListener('click',()=>{
        btn.classList.toggle('is-selected');
        btn.setAttribute('aria-pressed',String(btn.classList.contains('is-selected')));
        cakeDraw();
      });
    });
    $('#resetCake').addEventListener('click',resetCakeDesign);
    $('#cakeFlavour').addEventListener('change',()=>{
      selectedColour=null;$$('#colourSwatches .swatch').forEach(x=>x.classList.remove('active'));
      const picker=$('#cakeCustomColour');if(picker)picker.value=getFlavourPalette($('#cakeFlavour').value).buttercream;
      cakeDraw();
    });
    $('#downloadCake').addEventListener('click',downloadPreview);
    $('#sendCustomOrder').addEventListener('click',sendOrder);
    $('#cakeDate').min=new Date().toISOString().slice(0,10);
    attachImageFallbacks();
    try { renderProducts(); } catch(err) { console.error('Product gallery could not render:',err); }
    try { renderBanners(); } catch(err) { console.error('Homepage banner could not render:',err); }
    try { renderSeasonal(); } catch(err) { console.error('Seasonal section could not render:',err); }
    cakeDraw();
    resetSlideTimer();
    loadRemoteContent();
  }
  document.addEventListener('DOMContentLoaded',init);
})();
