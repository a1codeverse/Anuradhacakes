(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const toast = (msg) => { const el=$('#adminToast');el.textContent=msg;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),3200); };
  const escape = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const themes = [
    ['signature','Signature / Everyday','#fff1f1'],
    ['valentine','Valentine Week','#fbd3e2'],
    ['christmas','Christmas','#e7d1cb'],
    ['newyear','New Year','#e9d9df'],
    ['diwali','Diwali','#f2d4a4'],
    ['holi','Holi','#f8d5e7'],
    ['rakhi','Raksha Bandhan','#f1d8dc'],
    ['eid','Eid','#dfe9dd'],
    ['birthday','Birthday','#f4d7e7'],
    ['anniversary','Anniversary','#f1dadd'],
    ['wedding','Wedding','#f4e5d9'],
    ['baby','Baby Shower','#e1eef3'],
    ['mothers','Mother’s Day','#f4d9e4'],
    ['fathers','Father’s Day','#dedbd2'],
    ['teachers','Teacher’s Day','#eee4ca'],
    ['friendship','Friendship Day','#f2dfdf'],
    ['babybirthday','Kids’ Birthday','#e6e5f4'],
    ['corporate','Corporate & Events','#e0e1e8'],
    ['thankyou','Thank You','#f5e2df'],
    ['engagement','Engagement','#f2e0eb'],
    ['seasonal','Seasonal Special','#eee7d3'],
    ['gifting','Gifting','#f2e1d8'],
    ['justbecause','Just Because','#f3e5dd']
  ];
  themes.push(...(window.BakeryThemeArt?.catalog||[]).map(p=>[p.id,p.label,p.background]));
  const presetData = [
    ['signature','Signature / Everyday','BAKED WITH LOVE · MADE FOR YOUR MOMENTS','A little sweetness|goes a long way.','Thoughtfully crafted cakes for the moments you’ll remember forever.','Explore our cakes','assets/pink-floral-cake.webp'],
    ['valentine','Valentine Week','A LITTLE LOVE, A LOT OF FROSTING','Say it with|something sweet.','Heart-led creations for love notes, date nights and all your favourite people.','Explore love notes','assets/heart-message-cake.webp'],
    ['christmas','Christmas','A SEASON OF SPARKLE & SWEETNESS','Make the season|merry & delicious.','Bring everyone together with festive bakes, gifting boxes and celebration cakes.','See festive treats','assets/floral-name-cake.webp'],
    ['newyear','New Year','A FRESH YEAR, A SWEET START','Here’s to|beautiful beginnings.','Celebrate the countdown, the new plans and every little win along the way.','Celebrate with us','assets/chocolate-fan-cake.webp'],
    ['diwali','Diwali','LIGHT, LOVE & LITTLE SWEET MOMENTS','Let every|celebration glow.','Thoughtful festive cakes and sweet boxes made for sharing the joy.','Explore festive collection','assets/dry-fruit-bites.webp'],
    ['holi','Holi','A LITTLE COLOUR, A LOT OF JOY','Let’s make|life colourful.','Bright cakes, playful flavours and sweet memories for the festival of colours.','See colourful bakes','assets/pokemon-cake.webp'],
    ['rakhi','Raksha Bandhan','SIBLING LOVE, SERVED SWEET','A bond worth|celebrating.','A little sweetness for your favourite partner in crime.','Make it special','assets/heart-message-cake.webp'],
    ['eid','Eid','SWEET WISHES FOR A JOYFUL EID','Gather, share|and savour.','Beautiful bakes for warm gatherings and generous celebrations.','Explore sweet boxes','assets/dry-fruit-tea-cake.webp'],
    ['birthday','Birthday','MAKE A WISH · WE’LL BAKE THE MAGIC','A birthday|made unforgettable.','Big wishes deserve a cake that feels just as special.','Design a birthday cake','assets/boss-baby-cake.webp'],
    ['anniversary','Anniversary','CELEBRATE THE LITTLE FOREVER','Love looks|good in layers.','Mark another beautiful year with a cake made just for two.','Create an anniversary cake','assets/floral-name-cake.webp'],
    ['wedding','Wedding','FOR THE DAY THAT BECOMES YOUR STORY','A sweet start|to forever.','Elegant centrepieces and thoughtful dessert tables for your special day.','Plan your wedding cake','assets/pink-floral-cake.webp'],
    ['baby','Baby Shower','A LITTLE ONE, A WHOLE LOT OF LOVE','Tiny toes,|sweet beginnings.','Soft colours and thoughtful details for a day full of happy tears.','Explore baby shower cakes','assets/boss-baby-cake.webp'],
    ['mothers','Mother’s Day','FOR THE ONE WHO MAKES IT ALL SWEETER','A little thank you,|layered with love.','A thoughtful cake for the person who makes every day feel like home.','Make her day sweeter','assets/pink-floral-cake.webp'],
    ['fathers','Father’s Day','FOR OUR EVERYDAY HEROES','A big slice|of appreciation.','Celebrate dad with a flavour and a design he’ll love.','Find his favourite','assets/chocolate-drip-tall.webp'],
    ['teachers','Teacher’s Day','A SWEET THANK YOU TO THE ONES WHO GUIDE US','For the ones|who inspire.','A little appreciation, made extra special with cake.','Send a sweet thank you','assets/yellow-cream-cake.webp'],
    ['friendship','Friendship Day','GOOD FRIENDS, BETTER DESSERTS','Friendship is|always in season.','Share a cake, share a laugh and make one more memory together.','Share the sweetness','assets/oreo-drip-cake.webp'],
    ['babybirthday','Kids’ Birthday','BIG IMAGINATIONS DESERVE BIG CAKES','Their favourite|world, in frosting.','Characters, colours and playful details — made for little smiles.','Create a theme cake','assets/pokemon-cake.webp'],
    ['corporate','Corporate & Events','MAKE YOUR NEXT GATHERING MEMORABLE','A little treat|for the whole team.','Thoughtful cakes and dessert spreads for launches, milestones and office moments.','Plan an event order','assets/chocolate-fan-cake.webp'],
    ['thankyou','Thank You','SMALL GESTURE, BIG HEART','Say thank you|the sweetest way.','A delicious little reminder that someone is appreciated.','Send a sweet surprise','assets/white-cherry-cake.webp'],
    ['engagement','Engagement','A NEW CHAPTER TO CELEBRATE','The sweetest|“yes” ever.','Celebrate the promise, the ring and the beginning of forever.','Celebrate the yes','assets/floral-name-cake.webp'],
    ['seasonal','Seasonal Special','LIMITED EDITION · FRESHLY MADE','A little magic|in every season.','Discover new flavours and limited-edition creations through the year.','Explore this season','assets/fresh-fruit-cake.webp'],
    ['gifting','Gifting','WRAPPED UP WITH A LITTLE LOVE','Send someone|a sweet surprise.','Thoughtful cakes and dessert boxes for the people who matter.','Explore gifting','assets/celebration-hamper.webp'],
    ['justbecause','Just Because','NO BIG REASON NEEDED','Make an ordinary|day delicious.','A little treat just because you can. That’s reason enough.','Pick a sweet treat','assets/brownies.webp']
  ];
  presetData.push(...(window.BakeryThemeArt?.catalog||[]).map(p=>[p.id,p.label,p.eyebrow,p.title,p.description,p.button,p.image]));

  const themeArt = {
    signature:'✧',valentine:'♥',christmas:'❄',newyear:'✦',diwali:'🪔',holi:'✿',rakhi:'∞',eid:'☾',
    birthday:'✺',anniversary:'♡',wedding:'❀',baby:'☁',mothers:'🌷',fathers:'★',teachers:'✎',
    friendship:'✿',babybirthday:'☆',corporate:'◈',thankyou:'✉',engagement:'◇',seasonal:'❋',gifting:'♧',justbecause:'☼'
  };
  let db=null, currentUser=null, cache={products:[],banners:[],seasonal:[],blogs:[],settings:null};
  const ready=Boolean(window.BAKERY_SUPABASE_URL&&window.BAKERY_SUPABASE_ANON_KEY&&window.supabase);
  if(ready) db=window.supabase.createClient(window.BAKERY_SUPABASE_URL,window.BAKERY_SUPABASE_ANON_KEY);

  function showSetup(){ $('#setupCard').classList.remove('hidden');$('#loginCard').classList.add('hidden'); }
  const DEMO_KEY='anuradha_bakery_demo_v1';
  function readDemo(){try{return JSON.parse(localStorage.getItem(DEMO_KEY)||'{}')}catch{return {}}}
  function saveDemo(d){localStorage.setItem(DEMO_KEY,JSON.stringify(d));}
  function showDemoPanel(){
    $('#setupCard').classList.add('hidden');$('#loginCard').classList.add('hidden');$('#dashboard').classList.remove('hidden');
    const CORE_IDS=['anniversary','customcake','cakes','signature'];
    const getPreset=id=>presetData.find(p=>p[0]===id);
    const makeSlide=(id,saved={})=>{
      const p=getPreset(id);
      return {theme:id,title:saved.title||p?.[3]||'',description:saved.description||p?.[4]||'',button:saved.button||p?.[5]||'Explore our cakes',link:saved.link||'#cakes',bannerImage:saved.bannerImage||''};
    };
    let state=readDemo();
    const legacy=Array.isArray(state.banners)?state.banners.filter(x=>x&&x.theme):[];
    if(!legacy.length&&state.theme) legacy.push({theme:state.theme,title:state.title,description:state.description,bannerImage:state.bannerImage});
    const legacyMap=new Map(legacy.map(x=>[x.theme,x]));
    if(!Array.isArray(state.evergreenBanners)){
      state.evergreenBanners=CORE_IDS.map(id=>makeSlide(id,legacyMap.get(id)||{}));
    }else{
      state.evergreenBanners=CORE_IDS.map(id=>makeSlide(id,state.evergreenBanners.find(x=>x.theme===id)||legacyMap.get(id)||{}));
    }
    if(!state.specialBanner){
      const chosen=legacy.find(x=>!CORE_IDS.includes(x.theme)&&x.theme===(state.selectedTheme||state.theme)&&!['graduation','getwell'].includes(x.theme));
      state.specialBanner=chosen?{...makeSlide(chosen.theme,chosen),enabled:true,startDate:'',endDate:''}:{theme:'newyear',enabled:false,startDate:'',endDate:''};
    }else{
      const chosenTheme=['graduation','getwell'].includes(state.specialBanner.theme)?'newyear':(state.specialBanner.theme||'newyear');
      state.specialBanner={...makeSlide(chosenTheme,state.specialBanner),...state.specialBanner,theme:chosenTheme,enabled:['graduation','getwell'].includes(state.specialBanner.theme)?false:state.specialBanner.enabled};
    }
    state.bannerSystemVersion=1;
    saveDemo(state);
    let selectedCore='anniversary';
    const specialOptions=presetData.filter(p=>!CORE_IDS.includes(p[0]));
    const isSpecialActive=sp=>{
      if(!sp||!sp.enabled)return false;
      const d=new Date(),today=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
      return (!sp.startDate||sp.startDate<=today)&&(!sp.endDate||sp.endDate>=today);
    };
    const imagePreview=(theme,image,cls='theme-art-large',photoMode=false)=>{
      const fallback=getPreset(theme)?.[6]||'';
      const source=image||(photoMode?fallback:'');
      if(source) return '<div class="'+cls+'"><img src="'+escape(source)+'" alt="'+escape(getPreset(theme)?.[1]||'Bakery banner')+' photo"></div>';
      return '<div class="'+cls+'">'+(window.BakeryThemeArt?window.BakeryThemeArt.svg(theme,'theme-art-large-svg'):'<span>'+(themeArt[theme]||'✧')+'</span>')+'</div>';
    };
    const readImage=file=>new Promise((resolve,reject)=>{
      if(!file){resolve(null);return;}
      if(!file.type.startsWith('image/')){reject(new Error('Please choose an image file.'));return;}
      if(file.size>650000){reject(new Error('For this browser-only demo, please use an image under 650 KB.'));return;}
      const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(new Error('Could not read the selected image.'));reader.readAsDataURL(file);
    });
    const draw=()=>{
      state=readDemo();
      const core=state.evergreenBanners.find(x=>x.theme===selectedCore)||makeSlide(selectedCore);
      const cp=getPreset(selectedCore);
      const sp=state.specialBanner||{theme:'newyear',enabled:false};
      const activeCount=4+(isSpecialActive(sp)?1:0);
      $('#signedInAs').textContent='DEMO PREVIEW · Same browser only · Not connected to live database';
      $('#dashboard').innerHTML=`
        <div class="demo-top"><div><p class="eyebrow">ANURADHA'S CAKES · OWNER STUDIO</p><h1>Make your website <em>beautiful.</em></h1><p class="muted">Four always-on homepage slides, plus one seasonal feature that takes the first position.</p></div><button id="demoReset" class="ghost-btn">Reset demo</button></div>
        <div class="demo-warning"><strong>Demo mode</strong><span>Changes save in this browser only. This is for the client preview; connect Supabase later for shared live updates.</span></div>
        <section class="demo-section">
          <div class="demo-section-head"><div><p class="eyebrow">ALWAYS-ON HOMEPAGE ROTATION</p><h2>Four permanent banners</h2><p class="muted">These four slides stay in the rotation all year. Choose a card to edit its message and optional artwork.</p></div><span class="demo-count">04 PERMANENT SLIDES</span></div>
          <div class="demo-core-grid">${CORE_IDS.map(id=>{
            const p=getPreset(id),selected=selectedCore===id;
            return `<button type="button" class="demo-core-card ${selected?'is-selected':''}" data-core-theme="${id}">
              ${imagePreview(id,state.evergreenBanners.find(item=>item.theme===id)?.bannerImage,'demo-core-art',true)}
              <b>${escape(p?.[1]||id)}</b><small>${selected?'EDITING THIS SLIDE':'ALWAYS IN ROTATION'}</small>
            </button>`;
          }).join('')}</div>
          <div class="demo-editor">
            <div class="demo-editor-head"><div><p class="eyebrow">PERMANENT SLIDE EDITOR</p><h3>${escape(cp?.[1]||'Banner')}</h3></div><span class="demo-count">FIXED SLOT · CANNOT BE REMOVED</span></div>
            <div class="demo-editor-grid">
              <label>Banner heading<input id="demoCoreTitle" value="${escape(core.title)}"></label>
              <label>Button text<input id="demoCoreButton" value="${escape(core.button)}"></label>
              <label>Banner description<textarea id="demoCoreDescription" rows="3">${escape(core.description)}</textarea></label>
              <label>Button link<input id="demoCoreLink" value="${escape(core.link||'#cakes')}"></label>
              <label>Optional custom artwork<input id="demoCoreImage" type="file" accept="image/*"></label>
              <div class="demo-image-preview">${imagePreview(selectedCore,core.bannerImage,'theme-art-large',true)}<span>Original Indian-inspired theme artwork is used when no custom image is uploaded</span></div>
            </div>
            <button class="primary-btn" id="demoSaveCore">Save permanent banner</button>
          </div>
        </section>
        <section class="demo-section special-banner-section">
          <div class="demo-section-head"><div><p class="eyebrow">FESTIVAL & LIMITED-TIME FEATURE</p><h2>Special occasion banner</h2><p class="muted">Only one special banner is featured at a time. When enabled and within its date range, it appears before all four permanent slides.</p></div><span class="demo-count">${isSpecialActive(sp)?'01 · FIRST IN SLIDER':'READY TO SCHEDULE'}</span></div>
          <div class="special-banner-layout">
            <div class="special-banner-fields">
              <label>Choose festival or occasion<select id="demoSpecialTheme">${specialOptions.map(p=>`<option value="${p[0]}" ${sp.theme===p[0]?'selected':''}>${escape(p[1])}</option>`).join('')}</select></label>
              <div class="demo-editor-grid">
                <label>Banner heading<input id="demoSpecialTitle" value="${escape(sp.title||getPreset(sp.theme)?.[3]||'')}"></label>
                <label>Button text<input id="demoSpecialButton" value="${escape(sp.button||getPreset(sp.theme)?.[5]||'Explore festive treats')}"></label>
                <label>Banner description<textarea id="demoSpecialDescription" rows="3">${escape(sp.description||getPreset(sp.theme)?.[4]||'')}</textarea></label>
                <label>Button link<input id="demoSpecialLink" value="${escape(sp.link||'#cakes')}"></label>
                <label>Start showing from<input id="demoSpecialStart" type="date" value="${escape(sp.startDate||'')}"></label>
                <label>Hide after<input id="demoSpecialEnd" type="date" value="${escape(sp.endDate||'')}"></label>
                <label>Optional custom artwork<input id="demoSpecialImage" type="file" accept="image/*"></label>
                <label class="demo-check-label"><input id="demoSpecialEnabled" type="checkbox" ${sp.enabled?'checked':''}> Enable special banner</label>
              </div>
              <button class="primary-btn" id="demoSaveSpecial">Save special occasion banner</button>
            </div>
            <div class="special-banner-preview">
              ${imagePreview(sp.theme||'newyear',sp.bannerImage,'special-art-preview')}
              <span>Festival artwork preview</span>
              <strong>${isSpecialActive(sp)?'This banner is first in the homepage slider':'This banner is saved but not currently showing'}</strong>
            </div>
          </div>
          <div class="demo-footer-actions"><a class="primary-btn" href="index.html" target="_blank" rel="noopener">Preview website ↗</a><span>${activeCount} slides in rotation · Changes apply after refreshing the homepage</span></div>
        </section>
        <section class="demo-section"><div class="demo-section-head"><div><p class="eyebrow">BRAND IDENTITY</p><h2>Website details</h2></div></div><div class="demo-brand-grid"><label>Website tagline<input id="demoTagline" value="${escape(state.tagline||'A celebration of flavours')}"></label><label>Announcement / offer<input id="demoOffer" value="${escape(state.offer||'')}" placeholder="Festive orders are now open"></label><button class="primary-btn" id="demoSaveBrand">Save details</button></div></section>
      `;
      $$('[data-core-theme]').forEach(btn=>btn.onclick=()=>{selectedCore=btn.dataset.coreTheme;draw();});
      $('#demoSaveCore').onclick=async()=>{
        try{
          const x=readDemo(),slide=x.evergreenBanners.find(item=>item.theme===selectedCore)||makeSlide(selectedCore);
          slide.title=$('#demoCoreTitle').value.trim();slide.description=$('#demoCoreDescription').value.trim();
          slide.button=$('#demoCoreButton').value.trim();slide.link=$('#demoCoreLink').value.trim()||'#cakes';
          const image=await readImage($('#demoCoreImage').files[0]);if(image)slide.bannerImage=image;
          x.evergreenBanners=CORE_IDS.map(id=>id===selectedCore?slide:(x.evergreenBanners.find(item=>item.theme===id)||makeSlide(id)));
          saveDemo(x);draw();toast('Permanent banner saved for this browser.');
        }catch(err){toast(err.message);}
      };
      $('#demoSpecialTheme').onchange=()=>{
        const x=readDemo(),id=$('#demoSpecialTheme').value,p=getPreset(id),old=x.specialBanner||{};
        x.specialBanner={...makeSlide(id),...old,theme:id,title:p[3],description:p[4],button:p[5],bannerImage:''};
        saveDemo(x);draw();
      };
      $('#demoSaveSpecial').onclick=async()=>{
        try{
          const x=readDemo(),id=$('#demoSpecialTheme').value,p=getPreset(id),old=x.specialBanner||{};
          const image=await readImage($('#demoSpecialImage').files[0]);
          x.specialBanner={theme:id,title:$('#demoSpecialTitle').value.trim(),description:$('#demoSpecialDescription').value.trim(),button:$('#demoSpecialButton').value.trim(),link:$('#demoSpecialLink').value.trim()||'#cakes',startDate:$('#demoSpecialStart').value,endDate:$('#demoSpecialEnd').value,enabled:$('#demoSpecialEnabled').checked,bannerImage:image||old.bannerImage||''};
          if(x.specialBanner.startDate&&x.specialBanner.endDate&&x.specialBanner.endDate<x.specialBanner.startDate){toast('Hide-after date must be on or after the start date.');return;}
          saveDemo(x);draw();toast(x.specialBanner.enabled?'Special banner saved. It takes the first slide during its date range.':'Special banner saved and kept hidden.');
        }catch(err){toast(err.message);}
      };
      $('#demoSaveBrand').onclick=()=>{const x=readDemo();x.tagline=$('#demoTagline').value;x.offer=$('#demoOffer').value;saveDemo(x);toast('Brand details saved for this browser. Refresh website preview.');};
      $('#demoReset').onclick=()=>{localStorage.removeItem(DEMO_KEY);state={};selectedCore='anniversary';draw();toast('Banner demo restored to the four permanent slides.');};
    };
    draw();
  }
  function showLogin(){ $('#setupCard').classList.add('hidden');$('#loginCard').classList.remove('hidden');$('#dashboard').classList.add('hidden'); }
  function showDashboard(){ $('#setupCard').classList.add('hidden');$('#loginCard').classList.add('hidden');$('#dashboard').classList.remove('hidden');$('#signedInAs').textContent=`Signed in as ${currentUser?.email||'authorised owner'}`; }
  function checkError(error){if(error)throw error;}
  async function ownerCheck(user){const {data,error}=await db.from('site_admins').select('user_id').eq('user_id',user.id).maybeSingle();checkError(error);if(!data)throw new Error('This account is not authorised as the bakery owner. Please sign in using the owner account.');}
  async function uploadImage(file,folder){if(!file)return null;if(!file.type.startsWith('image/'))throw new Error('Please choose an image file.');if(file.size>8*1024*1024)throw new Error('Please use an image smaller than 8 MB.');const safe=file.name.toLowerCase().replace(/[^a-z0-9._-]/g,'-');const path=`${folder}/${Date.now()}-${crypto.randomUUID()}-${safe}`;const {error}=await db.storage.from('bakery-media').upload(path,file,{cacheControl:'3600',upsert:false});checkError(error);return db.storage.from('bakery-media').getPublicUrl(path).data.publicUrl;}
  async function fetchAll(){
    const specs=[['products','products','sort_order'],['banners','banners','sort_order'],['seasonal','seasonal_collections','sort_order'],['blogs','blog_posts','created_at']];
    for(const [key,table,order] of specs){const {data,error}=await db.from(table).select('*').order(order,{ascending:key!=='blogs'});checkError(error);cache[key]=data||[];}
    const {data:settings,error}=await db.from('site_settings').select('*').eq('id','main').maybeSingle();checkError(error);cache.settings=settings;
    renderAll();
  }
  function renderStats(){$('#statProducts').textContent=cache.products.length;$('#statBlogs').textContent=cache.blogs.length;$('#statBanners').textContent=cache.banners.length;$('#statSeasonal').textContent=cache.seasonal.length;}
  function itemHTML(item,type){
    const image=item.image_url||'assets/logo.webp';
    const active=type==='products'?(item.is_active?'Live':'Hidden'):type==='blogs'?(item.is_published?'Published':'Draft'):type==='banners'?(item.is_active?'LIVE · SELECTED':'Saved option'):item.is_active===false?'Paused':'Live';
    const title=item.name||item.title||item.label||'Untitled';
    const permanentSlot=['anniversary','customcake','cakes','signature'].includes(item.slot_key||item.theme);
    const locked=type==='banners'&&(permanentSlot||(item.banner_group==='evergreen'&&item.slot_key!=='birthday'&&item.theme!=='birthday'));
    const isPermanent=type==='banners'&&(permanentSlot||(item.banner_group==='evergreen'&&item.slot_key!=='birthday'&&item.theme!=='birthday'));
    const sub=type==='products'?`${item.category||''} · ${active}`:type==='blogs'?`${item.category||'Blog'} · ${active}`:type==='banners'?`${isPermanent?'PERMANENT · '+(item.slot_key||item.theme):'SPECIAL OCCASION'} · ${active}`:`${item.theme||item.description||''} · ${active}`;
    return `<article class="content-item"><img src="${escape(image)}" alt=""><div class="item-info"><b>${escape(title)}</b><small>${escape(sub)}</small></div><div class="item-actions"><button data-edit="${type}" data-id="${item.id}">Edit</button>${locked?'<small class="fixed-slot-note">Fixed slot</small>':`<button class="danger" data-delete="${type}" data-id="${item.id}">Delete</button>`}</div></article>`;
  }
  function renderAll(){
    renderStats();
    $('#productsList').innerHTML=cache.products.length?cache.products.map(p=>itemHTML(p,'products')).join(''):'<div class="empty-state">No products yet. Add your first cake or dessert above.</div>';
    $('#bannersList').innerHTML=cache.banners.length?cache.banners.map(b=>itemHTML(b,'banners')).join(''):'<div class="empty-state">No custom slides yet. Choose a theme above to start.</div>';
    $('#seasonalList').innerHTML=cache.seasonal.length?cache.seasonal.map(s=>itemHTML(s,'seasonal')).join(''):'<div class="empty-state">No seasonal collections yet.</div>';
    $('#blogsList').innerHTML=cache.blogs.length?cache.blogs.map(b=>itemHTML(b,'blogs')).join(''):'<div class="empty-state">No blog posts yet. Publish your first bakery story above.</div>';
    bindListActions();
    if(cache.settings){$('#settingTagline').value=cache.settings.tagline||'';$('#settingJabalpur').value=cache.settings.jabalpur_address||'1880, Prem Nagar, Near Madan Mahal, Shakti Nagar, Jabalpur, Madhya Pradesh';$('#settingIndore').value=cache.settings.indore_address||'';$('#settingWhatsapp').value=cache.settings.whatsapp_number||'';$('#settingEmail').value=cache.settings.contact_email||'';$('#settingOffer').value=cache.settings.offer_text||'';}
  }
  function bindListActions(){
    $$('[data-edit]').forEach(btn=>btn.addEventListener('click',()=>editItem(btn.dataset.edit,btn.dataset.id)));
    $$('[data-delete]').forEach(btn=>btn.addEventListener('click',()=>deleteItem(btn.dataset.delete,btn.dataset.id)));
  }
  function openTab(tab){$$('.admin-tabs button').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));$$('.tab-panel').forEach(p=>p.classList.toggle('active',p.id===`tab-${tab}`));}
  async function save(table,formData,id){let response;if(id)response=await db.from(table).update(formData).eq('id',id);else response=await db.from(table).insert(formData);checkError(response.error);toast('Saved successfully.');await fetchAll();}
  async function deleteItem(type,id){if(!confirm('Delete this item from the website?'))return;const table={products:'products',banners:'banners',seasonal:'seasonal_collections',blogs:'blog_posts'}[type];const {error}=await db.from(table).delete().eq('id',id);checkError(error);toast('Item deleted.');await fetchAll();}
  function editItem(type,id){const item=cache[type].find(x=>String(x.id)===String(id));if(!item)return;openTab(type);
    if(type==='products'){$('#productId').value=item.id;$('#productName').value=item.name||'';$('#productCategory').value=item.category||'Celebration';$('#productDetail').value=item.detail||'';$('#productTag').value=item.tag||'';$('#productOrder').value=item.sort_order||10;$('#cancelProduct').classList.remove('hidden');}
    if(type==='banners'){$('#bannerId').value=item.id;$('#bannerLabel').value=item.label||'';$('#bannerEyebrow').value=item.eyebrow||'';$('#bannerTitle').value=item.title||'';$('#bannerDescription').value=item.description||'';$('#bannerButton').value=item.button_text||'';$('#bannerLink').value=item.button_link||'#cakes';$('#bannerTheme').value=item.theme||'signature';$('#bannerGroup').value=(item.banner_group==='evergreen'&&item.slot_key!=='birthday'&&item.theme!=='birthday')||(['anniversary','customcake','cakes','signature'].includes(item.slot_key||item.theme))?'evergreen':'special';$('#bannerSlot').value=['anniversary','customcake','cakes','signature'].includes(item.slot_key)?item.slot_key:'anniversary';$('#bannerStartDate').value=item.starts_on||'';$('#bannerEndDate').value=item.ends_on||'';$('#bannerOrder').value=item.sort_order||10;$('#bannerActive').checked=item.banner_group==='evergreen'||item.is_active!==false;toggleBannerFields();$('#cancelBanner').classList.remove('hidden');}
    if(type==='seasonal'){$('#seasonalId').value=item.id;$('#seasonalTitle').value=item.title||'';$('#seasonalDesc').value=item.description||'';$('#seasonalOrder').value=item.sort_order||10;$('#seasonalTheme').value=item.theme||'seasonal';$('#seasonalActive').checked=item.is_active!==false;$('#cancelSeasonal').classList.remove('hidden');}
    if(type==='blogs'){$('#blogId').value=item.id;$('#blogTitle').value=item.title||'';$('#blogCategory').value=item.category||'';$('#blogExcerpt').value=item.excerpt||'';$('#blogBody').value=item.body||'';$('#blogPublished').checked=item.is_published!==false;$('#cancelBlog').classList.remove('hidden');}
    window.scrollTo({top:$('#dashboard').offsetTop-20,behavior:'smooth'});
  }
  function resetForm(form,button){form.reset();const id=form.querySelector('input[type=hidden]');if(id)id.value='';if(button)button.classList.add('hidden');}
  const EVERGREEN_SLOTS=[['anniversary','Anniversary'],['customcake','Custom Cake'],['cakes','Cakes & Desserts'],['signature','Everyday Celebrations']];
  function toggleBannerFields(){
    const evergreen=$('#bannerGroup').value==='evergreen';
    $('#bannerSlotWrap').classList.toggle('hidden',!evergreen);
    $('#bannerDateFields').classList.toggle('hidden',evergreen);
    $('#bannerActiveLabel').textContent=evergreen?'Permanent slide is always shown':'Show this special banner during its selected date range';
  }
  function setPreset(id) {
    const p = presetData.find(x => x[0] === id);
    if (!p) return;
    resetForm($('#bannerForm'), $('#cancelBanner'));
    const group=EVERGREEN_SLOTS.some(slot=>slot[0]===id)?'evergreen':'special';
    const existing=cache.banners.find(b=>group==='evergreen'?(b.slot_key===id||b.theme===id):(b.theme===id&&b.banner_group==='special'));
    $('#bannerId').value = existing?.id || '';
    $('#bannerLabel').value = p[1];
    $('#bannerEyebrow').value = p[2];
    $('#bannerTitle').value = p[3];
    $('#bannerDescription').value = p[4];
    $('#bannerButton').value = p[5];
    $('#bannerLink').value = '#cakes';
    $('#bannerTheme').value = id;
    $('#bannerGroup').value=group;
    $('#bannerSlot').value=id;
    $('#bannerStartDate').value=existing?.starts_on||'';
    $('#bannerEndDate').value=existing?.ends_on||'';
    $('#bannerActive').checked = group==='evergreen'||(existing?existing.is_active!==false:true);
    $('#bannerOrder').value = existing?.sort_order || (group==='evergreen'?EVERGREEN_SLOTS.findIndex(slot=>slot[0]===id)+1:10);
    toggleBannerFields();
    if (existing) $('#cancelBanner').classList.remove('hidden');
    $('#bannerForm').scrollIntoView({behavior:'smooth', block:'center'});
  }
  async function init(){
    if(!ready){showDemoPanel();return;}
    $('#bannerTheme').innerHTML=themes.map(t=>`<option value="${t[0]}">${escape(t[1])}</option>`).join('');
    $('#bannerSlot').innerHTML=EVERGREEN_SLOTS.map(t=>`<option value="${t[0]}">${escape(t[1])}</option>`).join('');
    $('#bannerGroup').addEventListener('change',toggleBannerFields);
    toggleBannerFields();
    $('#seasonalTheme').innerHTML=themes.map(t=>`<option value="${t[0]}">${escape(t[1])}</option>`).join('');
    const coreSlots=['anniversary','customcake','cakes','signature'];
    $('#bannerPresets').innerHTML=presetData.map(p=>{
      const fixed=coreSlots.includes(p[0]);
      const visual=fixed ? '<img src="'+escape(p[6])+'" alt="">' : (window.BakeryThemeArt?window.BakeryThemeArt.svg(p[0],'preset-theme-art'):'');
      return '<button class="preset-button '+(fixed?'preset-core':'preset-festival')+'" type="button" data-preset="'+p[0]+'"><span class="preset-thumb">'+visual+'</span><b>'+escape(p[1])+'</b><small>'+(fixed?'PERMANENT SLIDE':'FESTIVAL / OCCASION · SELECT TO SCHEDULE')+'</small></button>';
    }).join('');
    $$('[data-preset]').forEach(btn=>btn.addEventListener('click',()=>setPreset(btn.dataset.preset)));
    $$('.admin-tabs button').forEach(btn=>btn.addEventListener('click',()=>openTab(btn.dataset.tab)));
    $('#loginForm').addEventListener('submit',login);
    $('#logoutButton').addEventListener('click',async()=>{await db.auth.signOut();currentUser=null;showLogin();toast('Signed out.');});
    $('#productForm').addEventListener('submit',saveProduct);$('#cancelProduct').addEventListener('click',()=>resetForm($('#productForm'),$('#cancelProduct')));
    $('#bannerForm').addEventListener('submit',saveBanner);$('#cancelBanner').addEventListener('click',()=>resetForm($('#bannerForm'),$('#cancelBanner')));
    $('#seasonalForm').addEventListener('submit',saveSeasonal);$('#cancelSeasonal').addEventListener('click',()=>resetForm($('#seasonalForm'),$('#cancelSeasonal')));
    $('#blogForm').addEventListener('submit',saveBlog);$('#cancelBlog').addEventListener('click',()=>resetForm($('#blogForm'),$('#cancelBlog')));
    $('#settingsForm').addEventListener('submit',saveSettings);
    try{const {data:{session}}=await db.auth.getSession();if(session){currentUser=session.user;await ownerCheck(currentUser);showDashboard();await fetchAll();}else showLogin();}catch(err){await db.auth.signOut();showLogin();$('#loginError').textContent=err.message;}
  }
  async function login(e){e.preventDefault();$('#loginError').textContent='';const email=$('#loginEmail').value.trim(),password=$('#loginPassword').value;const {data,error}=await db.auth.signInWithPassword({email,password});if(error){$('#loginError').textContent=error.message;return;}try{currentUser=data.user;await ownerCheck(currentUser);showDashboard();await fetchAll();toast('Welcome to your owner studio.');}catch(err){await db.auth.signOut();currentUser=null;$('#loginError').textContent=err.message;}}
  async function saveProduct(e){e.preventDefault();try{let image_url=null;const file=$('#productImage').files[0];if(file)image_url=await uploadImage(file,'products');const id=$('#productId').value;const old=cache.products.find(p=>String(p.id)===id);const data={name:$('#productName').value.trim(),category:$('#productCategory').value,detail:$('#productDetail').value.trim(),tag:$('#productTag').value.trim(),sort_order:Number($('#productOrder').value)||10,is_active:true};if(image_url)data.image_url=image_url;else if(old?.image_url)data.image_url=old.image_url;await save('products',data,id);resetForm($('#productForm'),$('#cancelProduct'));}catch(err){toast(err.message);}}
  async function saveBanner(e) {
    e.preventDefault();
    try {
      let image_url = null;
      const file = $('#bannerImage').files[0];
      if (file) image_url = await uploadImage(file, 'banners');
      const id = $('#bannerId').value;
      const old = cache.banners.find(p => String(p.id) === id);
      const theme = $('#bannerTheme').value;
      const themeInfo = themes.find(t => t[0] === theme);
      const group=$('#bannerGroup').value;
      const slot=group==='evergreen'?$('#bannerSlot').value:'special';
      const isActive = group==='evergreen'?true:$('#bannerActive').checked;
      const data = {
        label: $('#bannerLabel').value.trim(),
        eyebrow: $('#bannerEyebrow').value.trim(),
        title: $('#bannerTitle').value.trim(),
        description: $('#bannerDescription').value.trim(),
        button_text: $('#bannerButton').value.trim(),
        button_link: $('#bannerLink').value.trim() || '#cakes',
        theme,
        banner_group:group,
        slot_key:slot,
        starts_on:group==='special'?($('#bannerStartDate').value||null):null,
        ends_on:group==='special'?($('#bannerEndDate').value||null):null,
        background: themeInfo?.[2] || 'linear-gradient(110deg,#fff6eb,#ffedf1 55%,#f5d9e2)',
        sort_order: group==='evergreen'?EVERGREEN_SLOTS.findIndex(x=>x[0]===slot)+1:(Number($('#bannerOrder').value)||10),
        is_active: isActive
      };
      if (image_url) data.image_url = image_url;
      else if (old?.image_url) data.image_url = old.image_url;
      if(data.starts_on&&data.ends_on&&data.ends_on<data.starts_on) throw new Error('Hide-after date must be on or after the start date.');
      if(group==='special'&&isActive){
        const {error}=await db.from('banners').update({is_active:false}).eq('banner_group','special');
        checkError(error);
      }
      await save('banners', data, id);
      resetForm($('#bannerForm'), $('#cancelBanner'));
      toggleBannerFields();
    } catch (err) {
      toast(err.message);
    }
  }
  async function saveSeasonal(e){e.preventDefault();try{const id=$('#seasonalId').value;const file=$('#seasonalImage').files[0];let image_url=file?await uploadImage(file,'seasonal'):null;const old=cache.seasonal.find(p=>String(p.id)===id);const theme=$('#seasonalTheme').value;const themeInfo=themes.find(t=>t[0]===theme);const data={title:$('#seasonalTitle').value.trim(),description:$('#seasonalDesc').value.trim(),theme,background:`linear-gradient(110deg,${themeInfo?.[2]||'#fff6eb'},#ffedf1 55%,#f5d9e2)`,sort_order:Number($('#seasonalOrder').value)||10,is_active:$('#seasonalActive').checked};if(image_url)data.image_url=image_url;else if(old?.image_url)data.image_url=old.image_url;await save('seasonal_collections',data,id);resetForm($('#seasonalForm'),$('#cancelSeasonal'));}catch(err){toast(err.message);}}
  async function saveBlog(e){e.preventDefault();try{let image_url=null;const file=$('#blogImage').files[0];if(file)image_url=await uploadImage(file,'blogs');const id=$('#blogId').value;const old=cache.blogs.find(p=>String(p.id)===id);const data={title:$('#blogTitle').value.trim(),category:$('#blogCategory').value.trim(),excerpt:$('#blogExcerpt').value.trim(),body:$('#blogBody').value.trim(),is_published:$('#blogPublished').checked,date_label:new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})};if(image_url)data.image_url=image_url;else if(old?.image_url)data.image_url=old.image_url;await save('blog_posts',data,id);resetForm($('#blogForm'),$('#cancelBlog'));}catch(err){toast(err.message);}}
  async function saveSettings(e){e.preventDefault();try{const data={id:'main',tagline:$('#settingTagline').value.trim(),jabalpur_address:$('#settingJabalpur').value.trim(),indore_address:$('#settingIndore').value.trim(),whatsapp_number:$('#settingWhatsapp').value.replace(/\D/g,''),contact_email:$('#settingEmail').value.trim(),offer_text:$('#settingOffer').value.trim(),updated_at:new Date().toISOString()};const {error}=await db.from('site_settings').upsert(data,{onConflict:'id'});checkError(error);toast('Website details updated.');await fetchAll();}catch(err){toast(err.message);}}
  document.addEventListener('DOMContentLoaded',init);
})();
