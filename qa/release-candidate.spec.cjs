const {test,expect}=require('@playwright/test');
for (const width of [390,1280]) {
  test('V35.1 trial + no-payment launch gate '+width, async ({page}) => {
    await page.setViewportSize({width,height:850});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto('http://127.0.0.1:8000/release-candidate.html');
    await expect(page.getByRole('heading',{name:'아는 영어를, 말하는 영어로.'})).toBeVisible();
    const stage=page.locator('#stage');
    await stage.getByRole('button',{name:'표현 익히기'}).click();
    await expect(page.locator('#pins')).toBeVisible();
    await stage.getByRole('button',{name:'어순 배열 시작'}).click();
    const pool=stage.locator('.unitRow');
    for (const word of ['my book.','She','took']) await pool.getByRole('button',{name:word,exact:true}).click();
    await stage.getByRole('button',{name:'확인',exact:true}).click();
    await expect(page.locator('#status')).toContainText('어순을 다시');
    await stage.getByRole('button',{name:'다시 배열'}).click();
    for (const word of ['She','took','my book.']) await pool.getByRole('button',{name:word,exact:true}).click();
    await stage.getByRole('button',{name:'확인',exact:true}).click();
    await stage.getByRole('button',{name:'말했어요 · 정답 확인'}).click();
    await expect(page.locator('#revealedAnswer')).toHaveText('She took my book.');
    await stage.getByRole('button',{name:'체험 마치기'}).click();
    await expect(stage).toContainText('체험을 마쳤어요');
    await expect(stage.getByRole('heading',{name:'오늘의 체험을 마쳤어요.'})).toBeInViewport();
    await expect(stage.getByRole('link',{name:'다음 학습 단계 보기'})).toHaveAttribute('href','#curriculum');
    await expect(stage).not.toContainText('문장이 정확하게 인식됐어요');
    await expect(page.locator('#purchase-status')).toContainText('직접 결제하지 않습니다');
    expect(await page.locator('form[action*="pay"],a[href*="checkout"]').count()).toBe(0);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1)).toBeTruthy();
    expect(errors).toEqual([]);
  });
}
test('main index is not release candidate',async ({page})=>{
  await page.goto('http://127.0.0.1:8000/index.html');
  await expect(page).toHaveTitle('눈트다 | 영어가 말이 되는 순간');
  await page.goto('http://127.0.0.1:8000/release-candidate.html');
  await expect(page).toHaveTitle('눈트다 영어 | V35.1 출시 후보 검수');
});

test('local attribution and unsupported microphone fallback',async({page})=>{await page.addInitScript(()=>{Object.defineProperty(window,'SpeechRecognition',{value:undefined});Object.defineProperty(window,'webkitSpeechRecognition',{value:undefined})});await page.goto('http://127.0.0.1:8000/release-candidate.html?asr=1&utm_source=meta&utm_content=interview');const s=page.locator('#stage');await s.getByRole('button',{name:'표현 익히기'}).click();await s.getByRole('button',{name:'어순 배열 시작'}).click();for(const word of ['She','took','my book.'])await s.locator('.unitRow').getByRole('button',{name:word,exact:true}).click();await s.getByRole('button',{name:'확인',exact:true}).click();await s.getByRole('button',{name:'마이크 없이 말하기'}).click();await s.getByRole('button',{name:'말했어요 · 정답 확인'}).click();await s.getByRole('button',{name:'체험 마치기'}).click();const events=await page.evaluate(()=>window.nuntdaReviewEvents());expect(events.map(e=>e.event)).toEqual(expect.arrayContaining(['landing_view','trial_start','trial_complete']));expect(events.every(e=>e.attribution.utm_source==='meta')).toBeTruthy();expect(events.find(e=>e.event==='trial_complete').completion_mode).toBe('manual');expect(events.every(e=>Number.isFinite(e.elapsed_ms)&&e.elapsed_ms>=0)).toBeTruthy();expect(events.some(e=>e.event==='purchase')).toBeFalsy();});

for(const width of [390,1280])test('official course navigation and attribution '+width,async({page})=>{await page.setViewportSize({width,height:850});await page.goto('http://127.0.0.1:8000/release-candidate.html?utm_source=meta&utm_medium=paid_social&utm_campaign=qa&utm_content=interview');for(const id of ['72','85']){const a=page.locator('a[data-course="'+id+'"]');await expect(a).toBeVisible();const url=new URL(await a.getAttribute('href'));expect(url.origin).toBe('https://nuntda.com');expect(url.pathname).toBe('/lecture_view.php');expect(url.searchParams.get('LectureSeq')).toBe(id);expect(url.searchParams.get('LectureStep1')).toBe('37');expect(url.searchParams.get('utm_content')).toBe('interview');await page.route('https://nuntda.com/**',route=>route.fulfill({status:200,body:'Mock external destination'}));await a.evaluate(el=>el.addEventListener('click',e=>e.preventDefault(),{once:true}));await a.click();expect(await page.evaluate(()=>window.nuntdaReviewEvents().map(e=>e.event))).toContain('course_outbound_'+id);}expect(await page.evaluate(()=>window.nuntdaReviewEvents().some(e=>e.event==='purchase'))).toBeFalsy();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();});

for(const width of [360,390,1280])test('responsive enrollment cards and reassurance '+width,async({page})=>{await page.setViewportSize({width,height:850});await page.goto('http://127.0.0.1:8000/release-candidate.html');await expect(page.locator('.hero .caption')).toContainText('회원가입 없이');const cards=page.locator('#courses .tile');await expect(cards).toHaveCount(2);const a=await cards.nth(0).boundingBox(),b=await cards.nth(1).boundingBox();if(width<=760){expect(b.y).toBeGreaterThan(a.y+a.height-1)}else{expect(b.x).toBeGreaterThan(a.x);expect(Math.abs(b.y-a.y)).toBeLessThan(2)}expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();});

for(const width of [360,1280])test('interview to free trial '+width,async({page})=>{await page.setViewportSize({width,height:850});await page.route('https://www.youtube-nocookie.com/**',route=>route.fulfill({status:200,body:'Video placeholder for layout test'}));await page.goto('http://127.0.0.1:8000/release-candidate.html');const interview=page.locator('#interview');await expect(interview.locator('iframe')).toHaveAttribute('src',/j-Dm4E1te44/);await interview.getByRole('link',{name:'무료로 체험하기'}).click();await expect(page.locator('#stage')).toBeInViewport();await expect(page.locator('#courses .tile')).toHaveCount(2);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();});

test('adult conversion sequence and optional evidence',async({page})=>{await page.goto('http://127.0.0.1:8000/release-candidate.html');await expect(page.locator('.brandProof')).toContainText('12억 원 돌파');await expect(page.locator('.reviewFeature')).toContainText('22강');expect(await page.locator('#lessons').evaluate(e=>!!(e.compareDocumentPosition(document.querySelector('#demo'))&Node.DOCUMENT_POSITION_FOLLOWING))).toBeTruthy();await expect(page.locator('.secondaryCases')).not.toHaveAttribute('open','');await expect(page.locator('#why')).toBeHidden();});

for(const width of [360,1280])test('supplementary content remains accessible without blocking purchase '+width,async({page})=>{await page.setViewportSize({width,height:850});await page.goto('http://127.0.0.1:8000/release-candidate.html');const details=page.locator('.supplementaryDetails');await expect(details).toHaveCount(1);await expect(page.locator('#teacher')).toBeHidden();await expect(page.locator('#next')).toBeHidden();await expect(page.locator('#courses .tile')).toHaveCount(2);await details.locator('summary').click();await expect(page.locator('#teacher')).toBeVisible();await expect(page.locator('#next')).toBeVisible();await details.locator('summary').click();await expect(page.locator('#teacher')).toBeHidden();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();});

for(const width of [390,1280])test('representative lesson video asset and trial link '+width,async({page,request})=>{await page.setViewportSize({width,height:850});await page.goto('http://127.0.0.1:8000/release-candidate.html');const video=page.locator('#lessons video');await expect(video).toHaveAttribute('src','media/nuntda_signature_review_AI_v7.mp4');await expect(video).toHaveAttribute('playsinline','');const response=await request.get('http://127.0.0.1:8000/media/nuntda_signature_review_AI_v7.mp4');expect(response.ok()).toBeTruthy();expect(response.headers()['content-type']).toContain('video/mp4');expect((await response.body()).length).toBe(3891282);await video.scrollIntoViewIfNeeded();await video.evaluate(v=>{v.preload='metadata';v.load()});console.log('MP4 capability',await video.evaluate(v=>({h264:v.canPlayType('video/mp4; codecs="avc1.64001f, mp4a.40.2"'),error:v.error?.message})));await expect.poll(()=>video.evaluate(v=>Number.isFinite(v.duration)?v.duration:0),{timeout:15000}).toBeGreaterThan(50);await expect.poll(()=>video.evaluate(v=>v.duration)).toBeLessThan(65);await page.locator('#lessons a[href="#demo"]').click();await expect(page.locator('#stage')).toBeInViewport();});

for(const width of [360,390,1280])test('adult conversion navigation and readable purchase bridge '+width,async({page})=>{await page.setViewportSize({width,height:850});await page.goto('http://127.0.0.1:8000/release-candidate.html');await expect(page.locator('.heroKicker')).toContainText('눈트다 이미지 쉐도잉');await expect(page.locator('.heroLead')).toContainText('영어로 반응하는 훈련으로.');await expect(page.locator('.heroDesc')).toContainText('그림 속 번호를 따라 영어로 말해 보세요.');const nav=page.locator(width<=760?'nav .mobileMenu':'nav .navLinks');if(width<=760)await nav.locator('summary').click();await expect(nav.locator('a[href="#results"]')).toBeVisible();await expect(nav.locator('a[href="#teacher"]')).toHaveCount(0);await expect(nav.locator('a[href="#next"]')).toHaveCount(0);await expect(page.locator('.reviewIdentity')).toContainText('22강 수강');await expect(page.locator('#courses a[data-course="72"]')).toHaveText('1년 과정 자세히 보기');await expect(page.locator('#courses a[data-course="85"]')).toHaveText('3년 과정 자세히 보기');await expect(page.locator('.lessonBridge p')).toHaveCSS('color','rgb(67, 83, 106)');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();});

for(const width of [390,1280])test('hero trial destination and actual MP4 playback '+width,async({page})=>{await page.setViewportSize({width,height:850});await page.goto('http://127.0.0.1:8000/release-candidate.html');await page.locator('.hero a[href="#demo"]').click();await expect(page.locator('#stage')).toBeInViewport();expect(new URL(page.url()).pathname).toBe('/release-candidate.html');await expect(page.locator('#stage').getByRole('button',{name:'표현 익히기'})).toBeInViewport();const v=page.locator('#lessons video');await v.scrollIntoViewIfNeeded();await v.evaluate(async el=>{el.muted=true;await el.play()});await expect.poll(()=>v.evaluate(el=>el.currentTime),{timeout:15000}).toBeGreaterThan(1);await v.evaluate(el=>el.pause());});

for(const width of [360,390,768,1280])test('integrated curriculum and purchase layout '+width,async({page})=>{await page.setViewportSize({width,height:850});await page.goto('http://127.0.0.1:8000/release-candidate.html');await expect(page.locator('#curriculum .adultSteps article')).toHaveCount(4);await expect(page.locator('#curriculum .curriculumGrid .tile')).toHaveCount(6);await expect(page.locator('#demo .trialNext a[href="#lessons"]')).toBeVisible();await expect(page.locator('#courses .planFit strong')).toHaveCount(2);for(const a of await page.locator('#courses a[data-course]').all()){const b=await a.boundingBox();expect(b.height).toBeGreaterThanOrEqual(48);expect(b.x).toBeGreaterThanOrEqual(0);expect(b.x+b.width).toBeLessThanOrEqual(width+1);}const faq=page.getByText('무료 체험을 하면 자동으로 결제되나요?',{exact:true});await faq.click();await expect(faq.locator('..')).toContainText('결제 없이 이용');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();});

for(const width of [360,390,768,1280])test('testimonial contrast and enrollment guide '+width,async({page})=>{
 await page.setViewportSize({width,height:850});
 await page.goto('http://127.0.0.1:8000/release-candidate.html');
 const ratios=await page.locator('#results .reviewFeature').evaluate(card=>{
  const rgb=s=>s.match(/[\d.]+/g).slice(0,3).map(Number);
  const lum=a=>a.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
  const bg=lum(rgb(getComputedStyle(card).backgroundColor));
  return ['.reviewIdentity strong','.reviewIdentity p','blockquote','.reviewHighlight','.reviewContext','.caption'].map(sel=>{
   const e=card.querySelector(sel),style=getComputedStyle(e),fg=lum(rgb(style.color));
   return {sel,ratio:(Math.max(bg,fg)+.05)/(Math.min(bg,fg)+.05),opacity:Number(style.opacity)};
  });
 });
 for(const r of ratios){expect(r.ratio,r.sel).toBeGreaterThanOrEqual(4.5);expect(r.opacity,r.sel).toBe(1);}
 const guide=page.locator('#courses .courseGuide');
 await expect(guide.locator('li')).toHaveCount(3);
 const columns=await guide.locator('ol').evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length);
 expect(columns).toBe(width<=760?1:3);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
});

for(const width of [360,390,768,1280])test('sales typography and curriculum contrast '+width,async({page})=>{
 await page.setViewportSize({width,height:850});
 await page.goto('http://127.0.0.1:8000/release-candidate.html');
 const rows=await page.evaluate(()=>{
  const lum=s=>s.match(/[\d.]+/g).slice(0,3).map(Number).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
  const selectors=['#curriculum .adultSteps article h3','#curriculum .adultSteps article p','#curriculum .curriculumGrid .tile p','#courses .tile .planFit','#courses .courseGuide .courseNote','#results .reviewContext'];
  return selectors.flatMap(sel=>Array.from(document.querySelectorAll(sel)).map(e=>{
   const style=getComputedStyle(e);let a=e;
   while(a&&['rgba(0, 0, 0, 0)','transparent'].includes(getComputedStyle(a).backgroundColor))a=a.parentElement;
   const fg=lum(style.color),bg=lum(a?getComputedStyle(a).backgroundColor:'rgb(255,255,255)');
   return {sel,size:parseFloat(style.fontSize),ratio:(Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05)};
  }));
 });
 expect(rows.length).toBeGreaterThan(10);
 for(const r of rows){expect(r.size,r.sel).toBeGreaterThanOrEqual(15);expect(r.ratio,r.sel).toBeGreaterThanOrEqual(4.5);}
 await expect(page.locator('body')).toHaveCSS('font-size','17px');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
});

for(const width of [360,390,1280])test('free trial and FAQ readable text '+width,async({page})=>{
 await page.setViewportSize({width,height:850});
 await page.goto('http://127.0.0.1:8000/release-candidate.html');
 const faq=page.getByText('무료 체험을 하면 자동으로 결제되나요?',{exact:true}).locator('..').locator('..');
 for(const d of await faq.locator('details').all())await d.locator('summary').click();
 const rows=await page.evaluate(()=>{
  const lum=s=>s.match(/[\d.]+/g).slice(0,3).map(Number).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
  const faq=Array.from(document.querySelectorAll('summary')).find(e=>e.textContent.includes('무료 체험을 하면 자동으로 결제되나요?')).closest('.wrap');
  const nodes=[...document.querySelectorAll('#demo .trialMeta,#demo .trialNext p:not(.tag),#demo #stage h3,#demo #stage p'),...faq.querySelectorAll('summary,details p')];
  return nodes.filter(e=>e.getClientRects().length&&e.textContent.trim()).map(e=>{
   const st=getComputedStyle(e);let a=e;while(a&&getComputedStyle(a).backgroundColor==='rgba(0, 0, 0, 0)')a=a.parentElement;
   const fg=lum(st.color),bg=lum(a?getComputedStyle(a).backgroundColor:'rgb(255,255,255)');
   return {text:e.textContent.slice(0,60),size:parseFloat(st.fontSize),ratio:(Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05)};
  });
 });
 expect(rows.length).toBeGreaterThanOrEqual(10);
 for(const r of rows){expect(r.size,r.text).toBeGreaterThanOrEqual(14);expect(r.ratio,r.text).toBeGreaterThanOrEqual(4.5);}
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
});

 test('local video engagement is deduplicated and never counts as purchase',async({page})=>{await page.goto('http://127.0.0.1:8000/release-candidate.html?utm_source=meta');const v=page.locator('#lessons video');await v.evaluate(el=>{el.dispatchEvent(new Event('play'));el.dispatchEvent(new Event('play'));el.dispatchEvent(new Event('ended'));});const events=await page.evaluate(()=>window.nuntdaReviewEvents());expect(events.filter(e=>e.event==='lesson_video_start')).toHaveLength(1);expect(events.filter(e=>e.event==='lesson_video_complete')).toHaveLength(1);expect(events.some(e=>e.event==='purchase')).toBeFalsy();});

for(const width of [360,390,768,1280])test('premium journey layout and course clarity '+width,async({page})=>{await page.setViewportSize({width,height:850});await page.goto('http://127.0.0.1:8000/release-candidate.html');await expect(page.locator('.heroVisual')).toBeVisible();await expect(page.locator('#curriculum .rangeIntro')).toBeVisible();await expect(page.locator('#curriculum .curriculumBridge a')).toHaveAttribute('href','#lessons');await expect(page.locator('#courses .planDuration')).toHaveCount(2);await expect(page.locator('#courses .planDuration').nth(0)).toContainText('365');await expect(page.locator('#courses .planDuration').nth(1)).toContainText('1,245');for(const a of await page.locator('#courses a[data-course]').all()){const b=await a.boundingBox();expect(b.height).toBeGreaterThanOrEqual(48);expect(b.x).toBeGreaterThanOrEqual(0);expect(b.x+b.width).toBeLessThanOrEqual(width+1);}expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();});
