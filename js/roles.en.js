/* ============================================================
   ПРОФЕССИИ — АНГЛИЙСКАЯ ВЕРСИЯ.
   Порядок и количество такие же, как в roles.js.
   Фото и его положение (id, sz, pos) берутся из roles.js — здесь только тексты.
   ============================================================ */
const ROLES_EN = [
  {
    label:'My projects', sub:'8 works · GitHub',
    meta:'portfolio · 2026', title:'Projects you can open',
    lead:'Five new 2026 projects and three earlier cases: a school gradebook on ASP.NET Core, a React/Angular app with an AI dispatcher, cloud infrastructure in Yandex Cloud, a winter web-analytics and SEO practice, and a VK ORD integration. Each one comes with a presentation and a GitHub link. Projects are also grouped by specialty: development under “Developer”, analytics and marketing under “Marketing & analytics”.',
    branches:[
      {name:'Projects · 2026', html:()=>projectsList(CONFIG.projects.filter(isNewProject), true)},
      {name:'Earlier cases', html:()=>projectsList(CONFIG.projects.filter(p=>!isNewProject(p)), true)},
      {name:'Stack', html:()=>'<p>Tools I use to build projects:</p><div class="chips">'+CONFIG.stack.map(s=>'<span class="chip">'+s+'</span>').join('')+'</div><p>Every project above includes a short description, three key results, a presentation and a GitHub link. The presentations live in the <a class="gh" href="presentations/">presentations/</a> folder of this repository.</p>'}
    ]
  },
  {
    label:'Developer', sub:'project manager',
    meta:'path: developer → team lead → project manager (PM)', title:'Development & project management',
    lead:'I grew from developer to project manager. My specialty is frontend, but on some projects I owned the backend and the full development cycle. Products we launched are running in several companies.',
    branches:[
      {name:'Project manager', html:()=>'<p>Today I make sure a project reaches its goal — on time and in the shape the client actually needs.</p>'+li(['Translate business needs into tasks the team understands — and back','Plan sprints and track product growth','Keep the client and the developers in sync','Check quality before every release'])},
      {name:'Team lead', html:()=>'<p>I have led — and still lead — a development team, from task planning to launch.</p>'+li(['Assigned tasks based on each person’s strengths','Reviewed code and helped with the hardest problems','Made technical decisions together with the team','Helped newcomers get up to speed'])},
      {name:'Developer', html:()=>'<p>I’m growing as a frontend developer: I love interfaces that don’t just work but feel good to use. On some projects I handled the server side or worked full-stack.</p><div class="chips">'+CONFIG.stack.map(s=>'<span class="chip">'+s+'</span>').join('')+'</div>'},
      {name:'Projects', html:()=>specProjects('dev', true)}
    ]
  },
  {
    label:'Deputy manager', sub:'people & processes',
    meta:'the manager’s right hand', title:'Deputy manager',
    lead:'Made sure the team worked as one: hired people, assigned tasks, resolved conflicts and worked with the database.',
    branches:[
      {name:'Team', html:()=>'<p>Built the team and kept it growing.</p>'+li(['Ran job interviews','Assessed candidates not only on skills but on team fit','Onboarded new hires'])},
      {name:'Conflicts', html:()=>'<p>When tension built up between people, I was the one who listened to both sides.</p>'+li(['Resolved conflicts within the team and with clients','Looked for solutions that worked for everyone','Kept small disputes from growing into big ones'])},
      {name:'Tasks & deadlines', html:()=>li(['Distributed tasks among the staff','Kept track of deadlines','Spotted where work stalled and helped get it moving'])}
    ]
  },
  {
    label:'Teacher', sub:'coding for kids',
    meta:'kids and teenagers', title:'Programming teacher',
    lead:'Taught kids and teens to code — so that their first lines of code turned into games and websites, not boring drills.',
    branches:[
      {name:'Courses', html:()=>li(['Introduction to programming','Game development basics','Python basics','HTML, CSS and JavaScript — first websites'])},
      {name:'Students', html:()=>'<p>With kids, other things matter: explain simply, celebrate small wins and don’t let them quit at the first error. I adapted my teaching to each student’s age.</p>'},
      {name:'Parents', html:()=>'<p>I kept in regular touch with parents: shared progress, explained what we were working on and answered their questions. A parent who understands what happens in class is a teacher’s best ally.</p>'}
    ]
  },
  {
    label:'Marketing & analytics', sub:'revenue ×2 · GA4 · SEO · VK ORD',
    meta:'social media, promos, web analytics, SEO', title:'Marketing & analytics',
    lead:'Grew the coffee shop on social media and doubled its revenue. In my 2026 projects I worked with web analytics and an SEO foundation for the website, UTM tags, GA4, lead collection and ad impression accounting for VK ORD.',
    branches:[
      {name:'Projects', html:()=>specProjects('marketing', true)},
      {name:'Result', html:()=>'<p class="result">×2</p><p>The coffee shop’s revenue doubled during my time there.</p>'},
      {name:'Social media', html:()=>li(['Ran the coffee shop’s social media','Built strategies and analyzed the results'])},
      {name:'Promos & posters', html:()=>li(['Came up with and launched promotions','Created posters and social media visuals with Figma and AI tools'])},
      {name:'Analytics', html:()=>'<p>Tracked what worked for the coffee shop: which promos paid off, which posts brought in guests, and on which days and hours sales dipped.</p><p>In my 2026 projects I focused on web analytics: funnels, GA4 events, UTM tagging, an SEO foundation, lead reconciliation and ad impression accounting in VK ORD.</p>'},
      {name:'Certificates', html:()=>'<p>I keep learning marketing and online sales.</p>'+certs(true)}
    ]
  },
  {
    label:'Administrator', sub:'my first real job, at 17',
    meta:'where it all began', title:'Kids’ shooting gallery administrator',
    lead:'My first job, at seventeen: administrator at a shooting gallery. I worked with children and their parents.',
    branches:[
      {name:'Working with kids', html:()=>'<p>Explained the rules, taught kids to shoot and kept things in order. That’s where I realized I can find common ground with all kinds of people.</p>'},
      {name:'Order', html:()=>li(['Kept visitors safe','Welcomed guests and ran the till','Kept the venue tidy and under control'])}
    ]
  }
];
