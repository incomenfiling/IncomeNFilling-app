const {SERVICE_PAGES}=await import('./servicePages.js');const {CASES}=await import('./caseStudies.js');const {POSTS}=await import('./posts.js');const {OFFICIAL_SOURCES,...o}=await import('./officialSources.js');
const slugs=new Set(SERVICE_PAGES.map(s=>s.slug));
console.log('OFFKEYS',Object.keys({OFFICIAL_SOURCES,...o}));
for(const s of SERVICE_PAGES.filter(s=>/gst|itr|income-tax|tax-/.test(s.slug)))console.log(s.slug,'faq',s.faqs?.length,'sec',s.sections?.length,'words',JSON.stringify(s).split(/\s+/).length,'upd',s.updated);
console.log('--CASES');for(const c of CASES)console.log(JSON.stringify(c));
console.log('--POSTS');for(const p of POSTS){const j=JSON.stringify(p);console.log(p.slug,'|',p.date,p.updated,'|author',p.author,'|reviewer',p.reviewer||p.reviewedBy,'|svc',p.service,'|faqs',p.faqs?.length,'|src',JSON.stringify(p.sources||p.source||null)?.slice(0,300),'|gov',(j.match(/https?:\/\/[^")\s]*gov\.in[^")\s]*/g)||[]).length,'|links',(j.match(/\]\(\//g)||[]).length,'|words',j.split(/\s+/).length)}
