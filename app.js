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

  const evergreenBannerIds = ['anniversary','customcake','cakes','signature'];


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
    const W = 700, H = 620;
    ctx.clearRect(0, 0, W, H);
    const flavour = $('#cakeFlavour').value;
    const size = $('#cakeSize').value;
    const tiers = $('#cakeTiers').value;
    const shape = $('#cakeShape').value;
    const finish = $('#cakeFinish').value;
    const message = $('#cakeMessage').value.trim() || 'Made with love';
    const shapeText = ($('#cakeShapeText')?.value || '18').trim().slice(0, 2);
    const tierCount = tiers.startsWith('3') ? 3 : tiers.startsWith('2') ? 2 : 1;
    const sizeScale = {'0.5 kg':0.84,'1 kg':1,'1.5 kg':1.06,'2 kg':1.12,'3 kg':1.18,'4 kg+':1.22}[size] || 1;
    const layouts = {
      1: {widths:[385], heights:[155]},
      2: {widths:[375,285], heights:[132,108]},
      3: {widths:[365,285,215], heights:[112,100,88]}
    };
    const widths = layouts[tierCount].widths.map(v => v * sizeScale);
    const heights = layouts[tierCount].heights.map(v => v * sizeScale);
    const flavourPalette = getFlavourPalette(flavour);
    const baseColor = selectedColour || flavourPalette.buttercream;
    const sideColor = shade(baseColor, -14);
    const isHeart = shape === 'Heart';
    const isSquare = shape === 'Square';
    const isNumberCake = shape === 'Number / Letter';
    const baseX = 350, baseY = 470;

    ctx.save();
    ctx.fillStyle = 'rgba(86,39,48,.13)';
    ctx.beginPath(); ctx.ellipse(baseX, 510, 226, 31, 0, 0, Math.PI * 2); ctx.fill();
    const board = ctx.createLinearGradient(150, 0, 550, 0);
    board.addColorStop(0, '#c99d62'); board.addColorStop(.5, '#f4d89e'); board.addColorStop(1, '#b9854d');
    ctx.fillStyle = board; ctx.beginPath(); ctx.ellipse(baseX, 493, 226, 30, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f9e8ca'; ctx.beginPath(); ctx.ellipse(baseX, 487, 206, 22, 0, 0, Math.PI * 2); ctx.fill();

    const traceHeart = (x, top, width, height) => {
      ctx.beginPath();
      ctx.moveTo(x, top + height * .94);
      ctx.bezierCurveTo(x - width * .16, top + height * .78, x - width * .50, top + height * .50, x - width * .50, top + height * .27);
      ctx.bezierCurveTo(x - width * .50, top + height * .045, x - width * .20, top - height * .015, x, top + height * .19);
      ctx.bezierCurveTo(x + width * .20, top - height * .015, x + width * .50, top + height * .045, x + width * .50, top + height * .27);
      ctx.bezierCurveTo(x + width * .50, top + height * .50, x + width * .16, top + height * .78, x, top + height * .94);
      ctx.closePath();
    };

    const drawTier = (w, h, y) => {
      const x = baseX - w / 2;
      const body = ctx.createLinearGradient(x, y, x + w, y + h);
      body.addColorStop(0, shade(baseColor, 15));
      body.addColorStop(.48, baseColor);
      body.addColorStop(1, sideColor);

      if (isHeart) {
        // Heart cake footprint is taller than its side-wall depth: this keeps the
        // two lobes and pointed base recognisable instead of drawing a flat blob.
        const heartHeight = Math.min(w * .68, 265);
        const heartTop = y + h * .5 - 25 - heartHeight * .5;

        traceHeart(baseX, heartTop + 12, w, heartHeight);
        ctx.fillStyle = shade(baseColor, -24);
        ctx.fill();

        traceHeart(baseX, heartTop, w, heartHeight);
        ctx.fillStyle = body;
        ctx.fill();
        ctx.lineJoin = 'round';
        ctx.lineWidth = 5;
        ctx.strokeStyle = 'rgba(255,250,245,.92)';
        ctx.stroke();

        if (finish === 'Fondant finish') {
          traceHeart(baseX, heartTop + 13, w * .83, heartHeight * .74);
          ctx.strokeStyle = 'rgba(255,255,255,.78)';
          ctx.lineWidth = 3;
          ctx.stroke();
        } else if (finish === 'Whipped cream') {
          ctx.fillStyle = '#fffaf5';
          const pearls = [[-.32,.23],[-.23,.12],[-.12,.075],[0,.12],[.12,.075],[.23,.12],[.32,.23],[-.34,.43],[-.25,.57],[.25,.57],[.34,.43]];
          pearls.forEach(([px,py]) => {
            ctx.beginPath();
            ctx.arc(baseX + w * px, heartTop + heartHeight * py, 5, 0, Math.PI * 2);
            ctx.fill();
          });
        } else if (finish === 'Chocolate ganache') {
          ctx.fillStyle = '#4b2a27';
          [[-.34,.23],[-.22,.13],[.22,.13],[.34,.23]].forEach(([px,py],i) => {
            const drip = 15 + (i % 2) * 10;
            const dx = baseX + w * px, dy = heartTop + heartHeight * py;
            ctx.beginPath();
            ctx.moveTo(dx - 7, dy - 3);
            ctx.quadraticCurveTo(dx, dy + drip, dx + 7, dy - 3);
            ctx.closePath();
            ctx.fill();
          });
        } else {
          ctx.strokeStyle = 'rgba(255,255,255,.35)';
          ctx.lineWidth = 2;
          traceHeart(baseX, heartTop + 7, w * .90, heartHeight * .86);
          ctx.stroke();
        }

        ctx.fillStyle = finish === 'Chocolate ganache' ? '#f9e3d4' : '#fff8f0';
        [[-.36,.30],[-.40,.42],[-.30,.58],[-.15,.75],[0,.84],[.15,.75],[.30,.58],[.40,.42],[.36,.30]]
          .forEach(([px,py]) => {
            ctx.beginPath();
            ctx.arc(baseX + w * px, heartTop + heartHeight * py, 3.2, 0, Math.PI * 2);
            ctx.fill();
          });
      } else {
        ctx.fillStyle = body;
        roundedRect(ctx, x, y, w, h, isSquare ? 10 : Math.min(24, h / 4));

        if (finish === 'Fondant finish') {
          ctx.strokeStyle = 'rgba(255,255,255,.7)';
          ctx.lineWidth = 2;
          ctx.strokeRect(x + 12, y + 13, w - 24, h - 25);
        } else if (finish === 'Whipped cream') {
          ctx.fillStyle = 'rgba(255,250,245,.9)';
          for (let k = 0; k < 9; k++) {
            const px = x + 16 + k * (w - 32) / 8;
            ctx.beginPath(); ctx.arc(px, y + 13, 6, 0, Math.PI * 2); ctx.fill();
          }
        } else if (finish === 'Chocolate ganache') {
          ctx.fillStyle = '#4b2a27';
          for (let k = 0; k < 8; k++) {
            const px = x + 22 + k * (w - 44) / 7;
            const len = 18 + (k % 3) * 8;
            ctx.beginPath(); ctx.moveTo(px - 8, y + 3);
            ctx.quadraticCurveTo(px, y + len, px + 8, y + 3);
            ctx.closePath(); ctx.fill();
          }
        } else {
          ctx.strokeStyle = 'rgba(255,255,255,.30)';
          ctx.lineWidth = 3;
          for (let k = 0; k < 4; k++) {
            ctx.beginPath(); ctx.moveTo(x + 9, y + 34 + k * 15);
            ctx.bezierCurveTo(x + w * .25, y + 40 + k * 15, x + w * .65, y + 29 + k * 15, x + w - 9, y + 34 + k * 15);
            ctx.stroke();
          }
        }

        ctx.fillStyle = shade(baseColor, 24);
        ctx.beginPath();
        ctx.ellipse(baseX, y + 3, w / 2, Math.max(22, h * .20), 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = finish === 'Chocolate ganache' ? '#4b2a27' : '#fff9f4';
        for (let k = 0; k < 13; k++) {
          const a = Math.PI * (1 + k / 13);
          const px = baseX + Math.cos(a) * (w / 2 - 14);
          const py = y + Math.sin(a) * Math.max(18, h * .18);
          ctx.beginPath(); ctx.arc(px, py, finish === 'Whipped cream' ? 4.5 : 3.1, 0, Math.PI * 2); ctx.fill();
        }
      }

      if (flavour.toLowerCase().includes('chocolate') || flavour === 'Black forest') {
        ctx.fillStyle = 'rgba(74,38,31,.42)';
        for (let k = 0; k < 7; k++) {
          const px = x + 25 + k * (w - 50) / 6;
          ctx.beginPath(); ctx.arc(px, y + h * .62, 2.5, 0, Math.PI * 2); ctx.fill();
        }
      }
    };
    let tierY = baseY;
    for (let i = 0; i < tierCount; i++) {
      tierY -= heights[i];
      drawTier(widths[i], heights[i], tierY);
    }
    const topY = tierY;
    const plaqueY = baseY - heights[0] * .54;
    if (isNumberCake) {
      ctx.fillStyle = 'rgba(255,249,241,.76)'; roundedRect(ctx, 250, plaqueY - 54, 200, 112, 18);
      ctx.fillStyle = '#692032'; ctx.font = 'bold 92px Georgia'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(shapeText || '18', 350, plaqueY + 2, 180);
    } else {
      ctx.fillStyle = 'rgba(255,249,241,.92)'; roundedRect(ctx, 245, plaqueY - 18, 210, 37, 9);
      ctx.fillStyle = '#692032'; ctx.font = message.length > 21 ? '13px Georgia' : '600 16px Georgia';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(message.slice(0, 28), 350, plaqueY, 194);
    }
    ctx.fillStyle = '#b92e4d'; ctx.beginPath(); ctx.arc(350, topY - 9, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#537a49'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(350, topY - 17); ctx.quadraticCurveTo(359, topY - 34, 365, topY - 27); ctx.stroke();
    ctx.fillStyle = '#d4ad71';
    for (let i = 0; i < 25; i++) {
      const a = i * 2.399, r = 18 + (i % 5) * 12;
      ctx.beginPath(); ctx.arc(350 + Math.cos(a) * r, topY + Math.sin(a) * r * .42, 2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = 'rgba(66,35,40,.72)'; ctx.font = '12px Arial'; ctx.textAlign = 'center'; ctx.fillText(finish.toUpperCase(), 350, 560);
    ctx.restore();
    $('#previewFlavour').textContent = `${flavour} · ${size}`;
    $('#previewOccasion').textContent = `A ${$('#cakeOccasion').value.toLowerCase()} made special`;
    const shapeTextWrap = $('#cakeShapeTextWrap');
    if (shapeTextWrap) shapeTextWrap.hidden = !isNumberCake;
    return true;
  }

  // Premium live 3D cake preview with a 2D fallback for browsers without WebGL.
  let cake3D = null;
  let cake3DAttempted = false;
  function initCake3D() {
    if (cake3D) return true;
    if (cake3DAttempted) return false;
    cake3DAttempted = true;
    if (!window.THREE) return false;
    try {
      const THREE = window.THREE;
      const stage = $('.cake-stage');
      const canvas = $('#cakeCanvas3d');
      if (!stage || !canvas) return false;
      const renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true, preserveDrawingBuffer:true});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setClearColor(0x000000, 0);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.18;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      if (THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(31, 1, .1, 100);
      camera.position.set(5.25, 4.05, 8.15);
      camera.lookAt(0, 1.35, 0);
      scene.add(new THREE.HemisphereLight(0xfff4ee, 0x76535a, 2.05));
      const key = new THREE.DirectionalLight(0xfff1df, 3.0);
      key.position.set(-4.5, 8, 5.5); key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.camera.left = -5; key.shadow.camera.right = 5;
      key.shadow.camera.top = 7; key.shadow.camera.bottom = -5;
      scene.add(key);
      const fill = new THREE.DirectionalLight(0xffc7d5, 1.25);
      fill.position.set(5, 3.5, -4); scene.add(fill);
      const rim = new THREE.PointLight(0xffdfbd, 1.1, 18);
      rim.position.set(0, 5, -5); scene.add(rim);
      const group = new THREE.Group();
      group.rotation.y = -.32;
      scene.add(group);
      cake3D = {THREE,renderer,scene,camera,group,stage};
      const resize = () => {
        if (!cake3D) return;
        const w = Math.max(1, stage.clientWidth);
        const h = Math.max(1, stage.clientHeight);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.render(scene, camera);
      };
      cake3D.resize = resize;
      window.addEventListener('resize', resize, {passive:true});
      if (window.ResizeObserver) {
        cake3D.observer = new ResizeObserver(resize);
        cake3D.observer.observe(stage);
      }
      resize();
      canvas.style.display = 'block';
      $('#cakeCanvas').style.display = 'none';
      return true;
    } catch (err) {
      console.warn('3D cake preview unavailable; using the illustration preview.', err);
      cake3D = null;
      return false;
    }
  }

  function cakeShapeGeometry(shape, radius, height, THREE) {
    if (shape === 'Round') return new THREE.CylinderGeometry(radius, radius, height, 96, 1, false);
    const s = new THREE.Shape();
    if (shape === 'Heart') {
      s.moveTo(0, -radius * .86);
      s.bezierCurveTo(-radius * .32, -radius * .58, -radius * 1.02, -radius * .12, -radius * .82, radius * .43);
      s.bezierCurveTo(-radius * .66, radius * .84, -radius * .17, radius * .94, 0, radius * .52);
      s.bezierCurveTo(radius * .17, radius * .94, radius * .66, radius * .84, radius * .82, radius * .43);
      s.bezierCurveTo(radius * 1.02, -radius * .12, radius * .32, -radius * .58, 0, -radius * .86);
    } else {
      const half = radius * .86, c = radius * .19;
      s.moveTo(-half + c, -half); s.lineTo(half - c, -half); s.quadraticCurveTo(half, -half, half, -half + c);
      s.lineTo(half, half - c); s.quadraticCurveTo(half, half, half - c, half);
      s.lineTo(-half + c, half); s.quadraticCurveTo(-half, half, -half, half - c);
      s.lineTo(-half, -half + c); s.quadraticCurveTo(-half, -half, -half + c, -half);
      s.closePath();
    }
    const geometry = new THREE.ExtrudeGeometry(s, {
      depth:height, bevelEnabled:true, bevelSegments:3, steps:1,
      bevelSize:.025, bevelThickness:.025, curveSegments:28
    });
    geometry.translate(0, 0, -height / 2);
    geometry.rotateX(-Math.PI / 2);
    return geometry;
  }

  function cakeMaterial(color, THREE, roughness=.42, metalness=0) {
    return new THREE.MeshStandardMaterial({color, roughness, metalness});
  }

  function disposeCakeGroup(group) {
    while (group.children.length) {
      const child = group.children[0];
      group.remove(child);
      child.traverse(node => {
        if (node.geometry) node.geometry.dispose();
        if (node.material) {
          const materials = Array.isArray(node.material) ? node.material : [node.material];
          materials.forEach(m => { if (m.map) m.map.dispose(); m.dispose(); });
        }
      });
    }
  }

  function addCakeMessage(group, text, y, radius, THREE) {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 256;
    const x = c.getContext('2d');
    x.fillStyle = '#fff8ef'; x.strokeStyle = '#d5b18a'; x.lineWidth = 9;
    x.beginPath(); x.roundRect(12, 12, 1000, 232, 42); x.fill(); x.stroke();
    x.fillStyle = '#702337'; x.textAlign = 'center'; x.textBaseline = 'middle';
    let fontSize = text.length > 22 ? 68 : text.length > 14 ? 82 : 100;
    x.font = '600 ' + fontSize + 'px Georgia, serif';
    x.fillText(text.slice(0, 28), 512, 130, 920);
    const texture = new THREE.CanvasTexture(c);
    if (THREE.SRGBColorSpace) texture.colorSpace = THREE.SRGBColorSpace;
    const material = new THREE.MeshBasicMaterial({map:texture, transparent:true, side:THREE.DoubleSide});
    const plaque = new THREE.Mesh(new THREE.PlaneGeometry(1.42, .36), material);
    plaque.position.set(0, y, radius * .965);
    group.add(plaque);
  }

  function addRosette(group, x, y, z, size, THREE, colour='#fff7f0') {
    const mat=cakeMaterial(colour,THREE,.31),points=[];
    for(let i=0;i<=36;i++){
      const t=i/36,angle=t*Math.PI*2*1.55,radius=size*(.72-.53*t);
      points.push(new THREE.Vector3(x+Math.cos(angle)*radius,y+t*size*.72,z+Math.sin(angle)*radius));
    }
    const curve=new THREE.CatmullRomCurve3(points);
    const piping=new THREE.Mesh(new THREE.TubeGeometry(curve,48,size*.135,7,false),mat);
    piping.castShadow=true;group.add(piping);
    const centre=new THREE.Mesh(new THREE.SphereGeometry(size*.13,16,12),mat);
    centre.position.set(x,y+size*.73,z);group.add(centre);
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
    // Canvas preview is the reliable renderer on Android, iOS and desktop.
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
  function cakeSummary() {
    return {
      flavour:$('#cakeFlavour').value,size:$('#cakeSize').value,shape:$('#cakeShape').value,shapeText:$('#cakeShapeText')?.value.trim()||'',tiers:$('#cakeTiers').value,
      finish:$('#cakeFinish').value,occasion:$('#cakeOccasion').value,colour:selectedColour||getFlavourPalette($('#cakeFlavour').value).buttercream,message:$('#cakeMessage').value.trim(),
      name:$('#customerName').value.trim(),phone:$('#customerPhone').value.trim(),branch:$('#cakeBranch').value,date:$('#cakeDate').value,notes:$('#cakeNotes').value.trim()
    };
  }
  function summaryText(s) {
    return `Hello Anuradha's Cakes! I'd like to enquire about a customised cake.\n\nCUSTOM CAKE DETAILS\n• Flavour: ${s.flavour}\n• Size: ${s.size}\n• Shape: ${s.shape}${s.shape==='Number / Letter' ? ' ('+(s.shapeText||'18')+')' : ''}\n• Tiers: ${s.tiers}\n• Finish: ${s.finish}\n• Occasion: ${s.occasion}\n• Main colour: ${s.colour}\n• Cake message: ${s.message || 'Not specified'}\n\nCUSTOMER DETAILS\n• Name: ${s.name}\n• Phone: ${s.phone}\n• Branch: ${s.branch}\n• Required date: ${s.date || 'To be discussed'}\n• Extra details: ${s.notes || 'None'}\n\nPlease review the cake preview image. If WhatsApp opened separately, attach the downloaded PNG before sending. Kindly confirm availability, final design and price.`;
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
    $$('#colourSwatches .swatch').forEach(btn=>btn.addEventListener('click',()=>{$$('#colourSwatches .swatch').forEach(x=>x.classList.remove('active'));btn.classList.add('active');selectedColour=btn.dataset.colour;cakeDraw();}));
    $('#cakeFlavour').addEventListener('change',()=>{selectedColour=null;$$('#colourSwatches .swatch').forEach(x=>x.classList.remove('active'));cakeDraw();});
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
