(() => {
  const read = (key, fallback) => {
    try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
    catch { return fallback; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { showToast('Your browser storage is full. Please remove some uploaded images and try again.'); return false; }
  };
  let user = read('user_login', null);
  if (!user?.isLoggedIn) { window.location.replace('login.html'); return; }

  const photo = (id, w = 160, h = 160) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=82`;
  const people = [
    {id:'p_rahul',name:'Rahul Sharma',username:'rahul.plays',photo:'photo-1500648767791-00dcc994a43e',passions:['Football','Fitness'],primary:'Football',goal:'Find teammates',goalKey:'teammates',category:'Sports',skill:'Intermediate',age:23,gender:'Man',distance:2,location:'Indiranagar, Bengaluru',bio:'Weekend striker looking for a friendly five-a-side crew. Big fan of good passes and post-game chai.',about:'I started playing in school and have been part of local weekend leagues for four years. I love welcoming new players and keeping the game fun.',hobbies:['Football','Running','Street food'],goals:['Find teammates','Play in a local league'],gallery:['photo-1579952363873-27f3bade9f55','photo-1517466787929-bc90951d0974','photo-1521412644187-c49fa049e84d']},
    {id:'p_aditi',name:'Aditi Rao',username:'aditi.frames',photo:'photo-1534528741775-53994a69daeb',passions:['Photography','Traveling'],primary:'Photography',goal:'Collaborate with photographers',goalKey:'professional',category:'Arts',skill:'Advanced',age:25,gender:'Woman',distance:5,location:'Koramangala, Bengaluru',bio:'Portrait and street photographer collecting stories, light, and little moments around the city.',about:'I work mostly with natural light and portrait photography. Looking for creative people to build a small photo walk collective and collaborate on editorial projects.',hobbies:['Film cameras','Travel','Coffee'],goals:['Collaborate on projects','Build a photo series'],gallery:['photo-1516035069371-29a1b244cc32','photo-1500530855697-b586d89ba3ee','photo-1470252649378-9c29740c9fa8']},
    {id:'p_aman',name:'Aman Verma',username:'aman.buildsai',photo:'photo-1506794778202-cad84cf45f1d',passions:['Artificial Intelligence','Coding'],primary:'AI & Machine Learning',goal:'Build AI projects',goalKey:'professional',category:'Technology',skill:'Advanced',age:26,gender:'Man',distance:3,location:'HSR Layout, Bengaluru',bio:'ML engineer exploring practical AI tools. Always up for a thoughtful build sprint or a good paper discussion.',about:'I work on machine learning systems and enjoy helping early builders turn ideas into small, useful prototypes. Recently exploring multimodal models and local-first AI.',hobbies:['Open source','Chess','Sci-fi'],goals:['Build AI projects','Mentor beginners'],gallery:['photo-1677442136019-21780ecad995','photo-1451187580459-43490279c0fa','photo-1485827404703-89b55fcc595e']},
    {id:'p_sneha',name:'Sneha Nair',username:'sneha.sounds',photo:'photo-1544005313-94ddf0286df2',passions:['Music','Singing'],primary:'Music',goal:'Find musicians',goalKey:'teammates',category:'Music',skill:'Intermediate',age:24,gender:'Woman',distance:4,location:'Jayanagar, Bengaluru',bio:'Indie vocalist and songwriter looking for kind people to make loud, heartfelt music with.',about:'I sing, write lyrics, and play a little keys. My dream is to build a small indie group and play intimate live sets around Bengaluru.',hobbies:['Songwriting','Live gigs','Keys'],goals:['Find musicians','Record an EP'],gallery:['photo-1516280440614-37939bbacd81','photo-1510915361894-db8b60106cb1','photo-1511379938547-c1f69419868d']},
    {id:'p_karan',name:'Karan Malhotra',username:'karan.moves',photo:'photo-1507003211169-0a1dd7228f2d',passions:['Fitness','Running'],primary:'Fitness',goal:'Find workout partners',goalKey:'teammates',category:'Fitness',skill:'Intermediate',age:27,gender:'Man',distance:5,location:'Whitefield, Bengaluru',bio:'Training for my first half marathon. Prefer easy miles, good playlists, and no pressure to be fast.',about:'I got into running a couple years ago and now mix it with strength training. Hoping to stay consistent and help other beginners feel comfortable.',hobbies:['Running','Strength training','Podcasts'],goals:['Improve fitness','Prepare for a half marathon'],gallery:['photo-1552674605-db6ffd4facb5','photo-1538805060514-97d9cc17730c','photo-1517836357463-d25dfeac3438']},
    {id:'p_priya',name:'Priya Iyer',username:'priya.paints',photo:'photo-1531123897727-8f129e1688ce',passions:['Painting','Arts'],primary:'Painting',goal:'Improve artistic skills',goalKey:'learn',category:'Arts',skill:'Beginner',age:22,gender:'Woman',distance:7,location:'Malleshwaram, Bengaluru',bio:'Learning watercolor and looking for fellow beginners to share sketches, ideas, and gentle feedback.',about:'I work in education and paint to slow down after busy days. I would love to learn more about composition and meet people who enjoy making art together.',hobbies:['Watercolor','Museums','Reading'],goals:['Improve artistic skills','Join an art circle'],gallery:['photo-1513364776144-60967b0f800f','photo-1460661419201-fd4cecdf8a8b','photo-1513475382585-d06e58bcb0e0']},
    {id:'p_arjun',name:'Arjun Mehta',username:'arjun.gg',photo:'photo-1535713875002-d1d0cf377fde',passions:['Gaming','Esports'],primary:'Gaming',goal:'Find gaming teammates',goalKey:'teammates',category:'Gaming',skill:'Advanced',age:21,gender:'Man',distance:8,location:'Electronic City, Bengaluru',bio:'Co-op and strategy gamer looking for a regular squad that keeps comms positive and plays to improve.',about:'I play a mix of competitive shooters and co-op games. Interested in forming a consistent group and entering a few local online tournaments.',hobbies:['PC building','Esports','Anime'],goals:['Find gaming teammates','Join a tournament'],gallery:['photo-1542751371-adc38448a05e','photo-1593305841991-05c297ba4575','photo-1493711662062-fa541adb3fc8']},
    {id:'p_neha',name:'Neha Kapoor',username:'neha.codes',photo:'photo-1524504388940-b1c1722653e1',passions:['Coding','Technology'],primary:'Coding',goal:'Collaborate on projects',goalKey:'professional',category:'Technology',skill:'Intermediate',age:24,gender:'Woman',distance:3,location:'Bellandur, Bengaluru',bio:'Frontend developer who loves turning tiny ideas into polished products. Looking for a side-project partner.',about:'I work mostly with JavaScript and React. I enjoy accessible design systems, weekend hackathons, and learning from people who approach problems differently.',hobbies:['React','Design systems','Hackathons'],goals:['Collaborate on projects','Become a professional'],gallery:['photo-1498050108023-c5249f4df085','photo-1519389950473-47ba0277781c','photo-1555066931-4365d14bab8c']},
    {id:'p_rohan',name:'Rohan Desai',username:'rohan.cricket',photo:'photo-1504593811423-6dd665756598',passions:['Cricket','Sports'],primary:'Cricket',goal:'Join a cricket team',goalKey:'teammates',category:'Sports',skill:'Advanced',age:28,gender:'Man',distance:6,location:'BTM Layout, Bengaluru',bio:'Top-order batter and occasional leg spinner. Searching for a weekend team and a friendly net session.',about:'I have played club cricket for eight years and enjoy mentoring younger players. Available for weekend matches and weekday evening nets.',hobbies:['Cricket','Cycling','Cooking'],goals:['Join a cricket team','Prepare for competitions'],gallery:['photo-1531415074968-036ba1b575da','photo-1593766827228-8737b4cd1475','photo-1540747913346-19e32dc3e97e']},
    {id:'p_meera',name:'Meera Joshi',username:'meera.dances',photo:'photo-1517841905240-472988babdf9',passions:['Dance','Music'],primary:'Dance',goal:'Find dance partners',goalKey:'teammates',category:'Arts',skill:'Intermediate',age:23,gender:'Woman',distance:4,location:'Indiranagar, Bengaluru',bio:'Learning contemporary and Bollywood choreography. Looking for a practice buddy and people to create with.',about:'Dance has been part of my life since childhood. Recently exploring contemporary movement and would love to collaborate on a short performance video.',hobbies:['Dance','Bollywood','Reels'],goals:['Find dance partners','Perform on stage'],gallery:['photo-1508700115892-45ecd05ae2ad','photo-1504609813442-a8924e83f76e','photo-1503095396549-807759245b35']},
    {id:'p_vikram',name:'Vikram Sethi',username:'vikram.founder',photo:'photo-1519085360753-af0119f7cbe7',passions:['Entrepreneurship','Business'],primary:'Entrepreneurship',goal:'Find startup collaborators',goalKey:'professional',category:'Business',skill:'Advanced',age:30,gender:'Man',distance:9,location:'Whitefield, Bengaluru',bio:'Building a climate-tech idea and looking for curious collaborators who care about thoughtful, sustainable products.',about:'I have worked across product and operations. Currently validating an early-stage concept and looking to meet mission-driven builders.',hobbies:['Startups','Climate tech','Long walks'],goals:['Find startup collaborators','Build a sustainable business'],gallery:['photo-1521737711867-e3b97375f902','photo-1556761175-b413da4baf72','photo-1522071820081-009f0129c71c']},
    {id:'p_ananya',name:'Ananya Bose',username:'ananya.roams',photo:'photo-1524250502761-1ac6f2e30d43',passions:['Traveling','Photography'],primary:'Traveling',goal:'Find travel companions',goalKey:'teammates',category:'Travel',skill:'Intermediate',age:25,gender:'Woman',distance:5,location:'Koramangala, Bengaluru',bio:'Slow traveler collecting local food spots and mountain sunrises. Planning a long weekend in Coorg soon.',about:'I like thoughtful itineraries with room for spontaneous detours. Hoping to find a travel companion who enjoys nature and local culture.',hobbies:['Hiking','Photography','Local food'],goals:['Find travel companions','Explore Karnataka'],gallery:['photo-1464822759023-fed622ff2c3b','photo-1500534623283-312aade485b7','photo-1476514525535-07fb3b4ae5f1']},
    {id:'p_yash',name:'Yash Agarwal',username:'yash.algos',photo:'photo-1531384441138-2736e62e0919',passions:['Competitive Programming','Coding'],primary:'Competitive Programming',goal:'Find coding partners',goalKey:'learn',category:'Technology',skill:'Advanced',age:20,gender:'Man',distance:2,location:'Jayanagar, Bengaluru',bio:'Practicing algorithms for upcoming contests. Looking for a consistent problem-solving partner.',about:'I enjoy breaking down hard problems and learning new approaches. Currently preparing for ICPC regionals with a small group.',hobbies:['Algorithms','Math','Chess'],goals:['Find coding partners','Prepare for competitions'],gallery:['photo-1518770660439-4636190af475','photo-1519389950473-47ba0277781c','photo-1555949963-ff9fe0c870eb']},
    {id:'p_simran',name:'Simran Kaur',username:'simran.sings',photo:'photo-1512316609839-ce289d3eba0a',passions:['Singing','Music'],primary:'Singing',goal:'Find musicians',goalKey:'teammates',category:'Music',skill:'Advanced',age:26,gender:'Woman',distance:6,location:'HSR Layout, Bengaluru',bio:'Classical vocalist exploring indie and fusion. Hoping to meet instrumentalists for relaxed collaborations.',about:'I trained in Hindustani classical music and now enjoy experimenting with contemporary arrangements. Available for rehearsals and small performances.',hobbies:['Classical music','Harmonium','Poetry'],goals:['Find musicians','Collaborate on projects'],gallery:['photo-1516280440614-37939bbacd81','photo-1507838153414-b4b713384a76','photo-1510915361894-db8b60106cb1']},
    {id:'p_dev',name:'Dev Kulkarni',username:'dev.robots',photo:'photo-1501196354995-cbb51c65aaea',passions:['Robotics','Artificial Intelligence'],primary:'Robotics',goal:'Build robotics projects',goalKey:'professional',category:'Technology',skill:'Intermediate',age:23,gender:'Man',distance:7,location:'Malleshwaram, Bengaluru',bio:'Electronics hobbyist building small robots and learning computer vision. Looking for project collaborators.',about:'I studied electrical engineering and spend weekends prototyping sensor-driven projects. Interested in educational robots and open-source hardware.',hobbies:['Arduino','3D printing','AI'],goals:['Build robotics projects','Learn computer vision'],gallery:['photo-1485827404703-89b55fcc595e','photo-1581092160562-40aa08e78837','photo-1518770660439-4636190af475']},
    {id:'p_ishita',name:'Ishita Nair',username:'ishita.python',photo:'photo-1551836022-d5d88e9218df',passions:['Python','Coding'],primary:'Python',goal:'Learn together',goalKey:'learn',category:'Education',skill:'Beginner',age:22,gender:'Woman',distance:3,location:'Bellandur, Bengaluru',bio:'New to Python and data science. Looking for a study buddy to keep the learning momentum going.',about:'I am switching careers into data analytics and learning Python fundamentals. I enjoy practical projects and patient explanations.',hobbies:['Data science','Puzzles','Reading'],goals:['Learn a new skill','Find a study partner'],gallery:['photo-1516321318423-f06f85e504b3','photo-1498050108023-c5249f4df085','photo-1519389950473-47ba0277781c']},
    {id:'p_kabir',name:'Kabir Khan',username:'kabir.reads',photo:'photo-1519345182560-3f2917c472ef',passions:['Reading','Writing'],primary:'Reading',goal:'Join a book club',goalKey:'learn',category:'Education',skill:'Intermediate',age:29,gender:'Man',distance:5,location:'Indiranagar, Bengaluru',bio:'Fantasy, sci-fi, and the occasional history book. Looking for a book club that likes a friendly debate.',about:'I work in publishing and read widely across fiction. Interested in building a relaxed monthly reading group with rotating picks.',hobbies:['Books','Writing','Board games'],goals:['Join a book club','Write more regularly'],gallery:['photo-1519682337058-a94d519337bc','photo-1507842217343-583bb7270b66','photo-1512820790803-83ca734da794']},
    {id:'p_tara',name:'Tara Shah',username:'tara.yoga',photo:'photo-1488426862026-3ee34a7d66df',passions:['Yoga','Fitness'],primary:'Fitness',goal:'Improve fitness',goalKey:'teammates',category:'Fitness',skill:'Beginner',age:27,gender:'Woman',distance:8,location:'Whitefield, Bengaluru',bio:'Returning to yoga and looking for a calm practice group. All levels and wobbly poses welcome.',about:'I enjoy mindful movement, outdoor walks, and making wellness feel approachable rather than competitive.',hobbies:['Yoga','Meditation','Gardening'],goals:['Improve fitness','Build a weekly practice'],gallery:['photo-1544367567-0f2fcb009e0b','photo-1506126613408-eca07ce68773','photo-1518611012118-696072aa579a']},
    {id:'p_om',name:'Om Prakash',username:'om.founders',photo:'photo-1502378735452-bc7d866328fb',passions:['Business','Entrepreneurship'],primary:'Entrepreneurship',goal:'Find a mentor',goalKey:'professional',category:'Business',skill:'Intermediate',age:24,gender:'Man',distance:4,location:'BTM Layout, Bengaluru',bio:'Early-stage founder learning the ropes. Hoping to connect with mentors and other first-time builders.',about:'I am building a small local commerce product and want to learn from people who have navigated the messy early stages.',hobbies:['Product design','Podcasts','Cycling'],goals:['Find a mentor','Build a business'],gallery:['photo-1521737711867-e3b97375f902','photo-1552664730-d307ca884978','photo-1522071820081-009f0129c71c']},
    {id:'p_lavanya',name:'Lavanya Reddy',username:'lavanya.cooks',photo:'photo-1529626455594-4ff0802cfb7e',passions:['Cooking','Photography'],primary:'Cooking',goal:'Learn new recipes',goalKey:'learn',category:'Arts',skill:'Intermediate',age:28,gender:'Woman',distance:6,location:'Koramangala, Bengaluru',bio:'Home cook learning regional recipes and styling food photos. Let’s swap recipes and make a weekend feast.',about:'Food is how I connect with family stories. I am documenting recipes from across South India and love trying new ingredients.',hobbies:['Cooking','Food styling','Travel'],goals:['Learn new recipes','Collaborate on food stories'],gallery:['photo-1498837167922-ddd27525d352','photo-1504674900247-0877df9cc836','photo-1547592180-85f173990554']},
  ];

  const communities = [
    {id:'football-lovers',name:'Football Lovers',category:'Sports',description:'Pick-up games, match talk, and good teammates around the city.',members:1240,icon:'trophy',cover:'photo-1521412644187-c49fa049e84d'},
    {id:'ai-ml',name:'AI & Machine Learning',category:'Technology',description:'Build practical AI, share papers, and learn from each other.',members:986,icon:'brain-circuit',cover:'photo-1677442136019-21780ecad995'},
    {id:'python-devs',name:'Python Developers',category:'Technology',description:'A friendly home for Python learners, builders, and mentors.',members:815,icon:'code-2',cover:'photo-1526379095098-d400fd0bf935'},
    {id:'photo-club',name:'Photography Club',category:'Arts',description:'Photo walks, creative prompts, and constructive feedback.',members:672,icon:'camera',cover:'photo-1516035069371-29a1b244cc32'},
    {id:'fitness-gym',name:'Fitness & Gym',category:'Fitness',description:'Find a workout buddy and celebrate showing up together.',members:1510,icon:'dumbbell',cover:'photo-1517836357463-d25dfeac3438'},
    {id:'music-creators',name:'Music Creators',category:'Music',description:'Songwriters and musicians making room for new sounds.',members:540,icon:'music-2',cover:'photo-1511379938547-c1f69419868d'},
    {id:'travel-explorers',name:'Travelling Explorers',category:'Travel',description:'Plan thoughtful trips and discover nearby hidden gems.',members:739,icon:'plane',cover:'photo-1476514525535-07fb3b4ae5f1'},
    {id:'competitive-programmers',name:'Competitive Programmers',category:'Technology',description:'Practice problems, contest prep, and peer learning.',members:462,icon:'terminal',cover:'photo-1518770660439-4636190af475'},
    {id:'book-readers',name:'Book Readers',category:'Education',description:'Monthly reads, warm conversations, and no-pressure book picks.',members:903,icon:'book-open',cover:'photo-1507842217343-583bb7270b66'},
    {id:'startup-founders',name:'Startup Founders',category:'Business',description:'Meet early builders and share the lessons along the way.',members:385,icon:'lightbulb',cover:'photo-1521737711867-e3b97375f902'},
  ];

  const seedPosts = [
    {id:'seed_1',communityId:'football-lovers',authorId:'p_rahul',text:'Saturday five-a-side was such a good reminder that the best part of football is the people. We have two spots for next week if anyone wants to join!',image:photo('photo-1579952363873-27f3bade9f55',800,500),createdAt:Date.now()-3600000,likes:14,comments:[{name:'Aman',text:'Count me in for next Saturday!'}]},
    {id:'seed_2',communityId:'football-lovers',authorId:'p_aman',text:'Quick tip for new players: keep your first touch simple and look up before the ball reaches you. Anyone want a relaxed practice session this week?',createdAt:Date.now()-7200000,likes:8,comments:[]},
    {id:'seed_3',communityId:'ai-ml',authorId:'p_aman',text:'We are doing a tiny weekend build: a personal reading assistant for research papers. If you are curious about practical RAG patterns, come brainstorm.',image:photo('photo-1451187580459-43490279c0fa',800,500),createdAt:Date.now()-5200000,likes:22,comments:[{name:'Neha',text:'Would love to join this!'}]},
    {id:'seed_4',communityId:'photo-club',authorId:'p_aditi',text:'This week’s prompt is “one color, three stories.” Take a short walk and find three frames that share a color. Drop your favorites below.',image:photo('photo-1470252649378-9c29740c9fa8',800,500),createdAt:Date.now()-9000000,likes:19,comments:[]},
  ];

  const viewArea = document.querySelector('#view-area');
  const toast = document.querySelector('#toast');
  const toastMessage = document.querySelector('#toast-message');
  let currentView = 'home';
  let activeCommunity = null;
  let activeProfile = null;
  let toastTimer;
  let globalQuery = '';

  function esc(value = '') { return String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
  function safeImage(url, fallback) { return /^(https:\/\/|data:image\/)/i.test(url || '') ? url : fallback; }
  function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
  }
  function refreshIcons() {
    if (!window.lucide) return;
    window.lucide.createIcons();
  }
  window.addEventListener('load',refreshIcons);
  function getRequests() { return read('pc_connection_requests', []); }
  function hasRequest(personId) { return getRequests().some((item) => item.senderId === user.id && item.recipientId === personId); }
  function getJoins() { return read('pc_joined_communities', []); }
  function getPosts() { return read('pc_posts', null) || seedPosts; }
  function getLikes() { return read('pc_likes', []); }
  function getNotifications() { return read('pc_notifications', []); }
  function addNotification(text, icon = 'sparkles') {
    const list = getNotifications();
    list.unshift({id:`n_${Date.now()}`,text,icon,createdAt:Date.now(),read:false});
    write('pc_notifications', list.slice(0,30));
    renderNotifications();
  }
  function avatarSrc(person) { return safeImage(person.avatar || person.photoUrl || photo(person.photo), photo('photo-1534528741775-53994a69daeb')); }
  function findPerson(id) { return people.find((person) => person.id === id); }
  function unique(key) { return [...new Set(people.map((person) => person[key]))].sort(); }
  function currentProfile() {
    const savedProfile = read('pc_my_profile', {});
    const stored = savedProfile.userId === user.id ? savedProfile : {};
    return {
      userId: user.id, name: stored.name || user.name || 'Alex Demo', username: stored.username || 'alex.demo',
      location: stored.location || 'Bengaluru, India', bio: stored.bio || 'Curious about people, ideas, and the little things that bring us together. Here to find good company for learning and creating.',
      about: stored.about || 'I’m Alex, a lifelong learner who loves discovering new interests with kind, curious people. Currently exploring coding, football, and creative side projects.',
      passions: stored.passions || ['Coding','Football','Photography'], goals: stored.goals || ['Learn together','Find teammates'], interests: stored.interests || ['Creative projects','Good coffee','Weekend walks'],
      skill: stored.skill || 'Beginner', avatar: stored.avatar || '', gallery: stored.gallery || [photo('photo-1498050108023-c5249f4df085',600,400),photo('photo-1521412644187-c49fa049e84d',600,400),photo('photo-1516035069371-29a1b244cc32',600,400)], cover: stored.cover || photo('photo-1519389950473-47ba0277781c',1200,360)
    };
  }
  function syncAccount() {
    const profile = currentProfile();
    user = read('user_login', user);
    const name = profile.name || user.name;
    document.querySelector('#top-name').textContent = name;
    document.querySelector('#sidebar-name').textContent = name;
    document.querySelector('#top-avatar').textContent = profile.avatar ? '' : name.trim().charAt(0).toUpperCase();
    document.querySelector('#sidebar-avatar').textContent = profile.avatar ? '' : name.trim().charAt(0).toUpperCase();
    document.querySelector('#top-avatar').style.backgroundImage = profile.avatar ? `url("${profile.avatar}")` : '';
    document.querySelector('#sidebar-avatar').style.backgroundImage = profile.avatar ? `url("${profile.avatar}")` : '';
    document.querySelector('#top-avatar').style.backgroundSize = 'cover';
    document.querySelector('#sidebar-avatar').style.backgroundSize = 'cover';
  }
  function route(view, options = {}) {
    const activeSession=read('user_login',null);
    if(!activeSession?.isLoggedIn){showToast('Please log in to access PassionConnect.');setTimeout(()=>window.location.assign('login.html'),650);return;}
    user=activeSession;
    currentView = view;
    activeProfile = options.profileId || activeProfile;
    activeCommunity = options.communityId || activeCommunity;
    const routePart = view === 'profile' ? `profile/${activeProfile}` : view === 'community-detail' ? `community-detail/${activeCommunity}` : view;
    history.pushState({view,profileId:activeProfile,communityId:activeCommunity},'',`#${routePart}`);
    render();
    document.querySelector('#sidebar').classList.remove('is-open');
    document.querySelector('#mobile-menu').setAttribute('aria-expanded','false');
    window.scrollTo({top:0,behavior:'smooth'});
  }
  function updateNav() {
    const titles = {home:'Home',discover:'Discover People',nearby:'Nearby People',community:'Community','community-detail':'Community','my-profile':'My Profile',profile:'People'};
    document.querySelector('#page-title').textContent = titles[currentView] || 'Home';
    document.querySelectorAll('[data-view]').forEach((button) => button.classList.toggle('is-active', button.dataset.view === (currentView === 'community-detail' ? 'community' : currentView)));
  }
  function personCard(person) {
    const sent = hasRequest(person.id);
    return `<article class="user-card" data-person-card="${esc(person.id)}">
      <div class="user-cover" style="background-image:url('${esc(photo(person.gallery?.[0] || person.photo,700,260))}')"><span class="distance-badge"><i data-lucide="map-pin"></i>${person.distance} km away</span></div>
      <div class="user-card-body"><img class="user-card-avatar" src="${esc(avatarSrc(person))}" alt="${esc(person.name)}" loading="lazy"><h3>${esc(person.name)} ${person.verified?'<span class="verified-mark">✓</span>':''}</h3><span class="user-handle">@${esc(person.username)}</span>
      <p class="user-card-bio">${esc(person.bio)}</p><div class="user-card-meta"><span>${esc(person.primary)}</span><span class="goal-chip">${esc(person.goal)}</span></div><p class="user-card-location"><i data-lucide="map-pin"></i>${esc(person.location)} · ${esc(person.skill)}</p>
      <div class="user-card-actions"><button data-request="${esc(person.id)}" class="${sent?'is-sent':''}" ${sent?'disabled':''}>${sent?'Request Sent ✓':'Connect'} ${sent?'':'<i data-lucide="user-plus"></i>'}</button><button data-profile="${esc(person.id)}"><i data-lucide="user-round"></i> View Profile</button></div></div></article>`;
  }
  function compactPerson(person) {
    const sent=hasRequest(person.id);
    return `<div class="mini-person"><img class="mini-avatar" src="${esc(avatarSrc(person))}" alt="" loading="lazy"><span class="mini-person-info"><strong>${esc(person.name)}</strong><small>${esc(person.primary)} · ${person.distance} km</small></span><button class="mini-connect ${sent?'is-sent':''}" data-request="${esc(person.id)}" ${sent?'disabled':''} aria-label="${sent?'Request sent':`Connect with ${esc(person.name)}`}">${sent?'✓':'+'}</button><button data-profile="${esc(person.id)}" aria-label="View ${esc(person.name)} profile"><i data-lucide="arrow-up-right"></i></button></div>`;
  }
  function communityCard(group) {
    const joined = getJoins().includes(group.id);
    return `<article class="community-card"><div class="community-cover" style="background-image:url('${esc(photo(group.cover,700,300))}')"><span><i data-lucide="${esc(group.icon)}"></i></span></div><div class="community-body"><h3>${esc(group.name)}</h3><p>${esc(group.description)}</p><div class="community-meta"><span>${esc(group.category)}</span><span>${group.members.toLocaleString()} members</span></div><div class="community-card-actions"><button class="join-button ${joined?'is-joined':''}" data-join="${esc(group.id)}" ${joined?'disabled':''}>${joined?'Joined ✓':'Join Community'}</button><button class="community-open" data-open-community="${esc(group.id)}" aria-label="Open ${esc(group.name)}"><i data-lucide="arrow-up-right"></i></button></div></div></article>`;
  }
  function sectionHead(title, subtitle = '', action = '') {
    return `<div class="section-head"><div><h2>${title}</h2>${subtitle?`<p>${subtitle}</p>`:''}</div>${action}</div>`;
  }

  function renderHome() {
    const profile = currentProfile();
    const suggested = people.filter((person) => !hasRequest(person.id)).slice(0,3);
    const active = [people[3],people[5],people[8],people[12]];
    return `<section class="hero-dashboard"><div class="welcome"><span>WEDNESDAY, NOVEMBER 19 · YOUR COMMUNITY IS GROWING</span><h1>Welcome back, ${esc(profile.name.split(' ')[0])}!</h1><p>Follow a curiosity, find a teammate, or say hello to someone new. Your next great connection could be right around the corner.</p><button class="primary-btn" data-view="discover">Discover people <i data-lucide="arrow-right"></i></button></div><div class="hero-decoration"><i data-lucide="orbit"></i></div></section>
      <div class="dashboard-grid"><div>
        <section class="section-block">${sectionHead('Featured passions','A few good places to start')}<div class="passion-grid">${[['Football','trophy','#fff2e9','#ed9255',12],['Cricket','circle-dot','#eff8ed','#5ca96c',8],['Gaming','gamepad-2','#f2edff','#7659df',18],['Coding','code-2','#eaf4ff','#4983da',25],['AI & technology','bot','#e9fafa','#22a2a4',30],['Music','music-2','#fff0f6','#d05d9b',14],['Photography','camera','#fdf6e8','#cf9b3a',11],['Fitness','dumbbell','#eaf8f0','#42a578',17]].map(([name,icon,bg,fg,count])=>`<button class="passion-tile" data-passion="${name.toLowerCase().split(' ')[0]}"><i style="--tile-bg:${bg};--tile-color:${fg}"><i data-lucide="${icon}"></i></i><span><strong>${name}</strong><small>${count} people nearby</small></span></button>`).join('')}</div></section>
        <section class="section-block">${sectionHead('Suggested connections','People you might click with','<button data-view="discover">See all people →</button>')}<div class="people-row">${suggested.map(compactPerson).join('')}</div></section>
        <section class="section-block">${sectionHead('Trending communities','Find your corner of the community','<button data-view="community">Browse communities →</button>')}<div class="community-grid compact-communities">${[communities[0],communities[1],communities[3]].map(communityCard).join('')}</div></section>
      </div><aside class="side-stack"><section class="widget card">${sectionHead('Popular goals','People are looking to...')}<div class="trend-list">${[['Find teammates','users-round','#f0edff','#6352d1','1.2k'],['Learn together','book-open','#eaf4ff','#4382c9','860'],['Build a project','rocket','#fff0e8','#e78951','640'],['Find a mentor','graduation-cap','#e9f8f0','#3f9b73','420']].map(([label,icon,bg,fg,count])=>`<div class="trend-row"><i class="trend-icon" style="--bg:${bg};--fg:${fg}"><i data-lucide="${icon}"></i></i><span><strong>${label}</strong><small>Connections this month</small></span><span>${count}</span></div>`).join('')}</div></section>
        <section class="widget card">${sectionHead('Recently active','People around your interests')}<div class="activity-list">${active.map((person,i)=>`<div class="activity-row"><img src="${esc(avatarSrc(person))}" alt="" loading="lazy"><p><strong>${esc(person.name.split(' ')[0])}</strong> is exploring ${esc(person.primary)}<small>${i+2} min ago · ${esc(person.location.split(',')[0])}</small></p></div>`).join('')}</div></section>
        <section class="widget card">${sectionHead('Your community')}<p class="widget-copy">You’re one hello away from finding a new favorite teammate.</p><button class="soft-btn full-button" data-view="nearby">See who’s nearby <i data-lucide="arrow-right"></i></button></section>
      </aside></div>`;
  }

  function renderHomeFeed() {
    const posts=getPosts().slice().sort((a,b)=>b.createdAt-a.createdAt).slice(0,3);
    const likes=getLikes();
    return `<section class="section-block">${sectionHead('Activity from your passions','Fresh ideas and updates from the community')}<div class="home-feed-list">${posts.map((post)=>{const author=findPerson(post.authorId);const group=communities.find((item)=>item.id===post.communityId);const image=post.image?.startsWith('photo-')?photo(post.image,800,400):post.image;return `<article class="post-card"><div class="post-author"><img src="${esc(post.authorAvatar||(author?avatarSrc(author):photo('photo-1534528741775-53994a69daeb')))}" alt=""><span><strong>${esc(post.authorName||author?.name||currentProfile().name)}</strong><small>${timeAgo(post.createdAt)} · ${esc(group?.name||'PassionConnect')}</small></span></div><p class="post-content">${esc(post.text)}</p>${image?`<img class="post-image" src="${esc(image)}" alt="Community activity" loading="lazy">`:''}<div class="post-actions"><button data-like="${esc(post.id)}" class="${likes.includes(post.id)?'is-liked':''}"><i data-lucide="heart"></i>${post.likes+(likes.includes(post.id)?1:0)} likes</button><button data-open-community="${esc(group?.id||'football-lovers')}"><i data-lucide="message-circle"></i>Open discussion</button></div></article>`;}).join('')}</div></section>`;
  }

  function renderFilters(nearby = false) {
    const fields = [
      ['passion-filter','PASSION',`<option value="">All passions</option>${unique('primary').map((value)=>`<option>${esc(value)}</option>`).join('')}`],
      ['goal-filter','GOAL',`<option value="">All goals</option>${unique('goal').map((value)=>`<option>${esc(value)}</option>`).join('')}`],
      ...(!nearby ? [['category-filter','CATEGORY',`<option value="">All categories</option>${unique('category').map((value)=>`<option>${esc(value)}</option>`).join('')}`],['age-filter','AGE RANGE','<option value="">Any age</option><option value="18-24">18–24</option><option value="25-30">25–30</option><option value="31-40">31–40</option>'],['gender-filter','GENDER','<option value="">Any gender</option><option>Woman</option><option>Man</option>'],['skill-filter','SKILL LEVEL','<option value="">Any level</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option>'],['location-filter','LOCATION',`<option value="">Any location</option>${unique('location').map((value)=>`<option>${esc(value.split(',')[0])}</option>`).join('')}`]] : [['distance-filter','DISTANCE','<option value="10">Within 10 km</option><option value="3">Within 3 km</option><option value="5">Within 5 km</option><option value="8">Within 8 km</option>']]),
    ];
    return `<form class="filter-panel" id="filters-form">${fields.map(([id,label,options])=>`<div class="filter-field"><label for="${id}">${label}</label><select id="${id}">${options}</select></div>`).join('')}<div class="filter-actions"><button class="secondary-btn" type="reset"><i data-lucide="rotate-ccw"></i> Clear</button></div></form>`;
  }
  function renderDiscover() {
    return `<div class="view-heading"><div><span class="eyebrow">MEET YOUR NEXT FAVORITE PEOPLE</span><h1>Discover people</h1><p>Find people who share your interests, goals, and maybe your next big idea.</p></div><div class="view-heading-action"><span class="soft-btn"><i data-lucide="users-round"></i> ${people.length} members</span></div></div>${renderFilters()}<p class="result-count" id="result-count"></p><div class="people-cards" id="people-results"></div>`;
  }
  function applyDiscoverFilters() {
    const form = document.querySelector('#filters-form');
    if (!form) return;
    const passion = document.querySelector('#passion-filter').value.toLowerCase();
    const goal = document.querySelector('#goal-filter').value.toLowerCase();
    const category = document.querySelector('#category-filter').value.toLowerCase();
    const age = document.querySelector('#age-filter').value;
    const gender = document.querySelector('#gender-filter').value.toLowerCase();
    const skill = document.querySelector('#skill-filter').value.toLowerCase();
    const location = document.querySelector('#location-filter').value.toLowerCase();
    const search = globalQuery.toLowerCase();
    const filtered = people.filter((person) => [person.primary,...person.passions].join(' ').toLowerCase().includes(passion) && person.goal.toLowerCase().includes(goal) && person.category.toLowerCase().includes(category) && (!age || (age==='18-24'?person.age>=18&&person.age<=24:age==='25-30'?person.age>=25&&person.age<=30:person.age>=31&&person.age<=40)) && person.gender.toLowerCase().includes(gender) && person.skill.toLowerCase().includes(skill) && person.location.toLowerCase().includes(location) && (!search || [person.name,person.primary,person.bio,person.location,person.goal].join(' ').toLowerCase().includes(search)));
    document.querySelector('#people-results').innerHTML = filtered.map(personCard).join('') || `<div class="empty-state"><i data-lucide="search-x"></i><h3>No people found</h3><p>Try a different passion, goal, or location.</p></div>`;
    document.querySelector('#result-count').textContent = `${filtered.length} ${filtered.length === 1 ? 'person' : 'people'} found`;
    refreshIcons(document.querySelector('#people-results'));
  }

  function renderNearby() {
    const list = people.filter((person) => person.distance <= 8).sort((a,b)=>a.distance-b.distance);
    return `<div class="view-heading"><div><span class="eyebrow">A LITTLE CLOSER TO HOME</span><h1>Nearby people</h1><p>Discover people within your community. Distances are demo data; no GPS is used.</p></div><span class="soft-btn"><i data-lucide="map-pin"></i> Bengaluru, India</span></div>
      <div class="nearby-filter">${[['nearby-passion','PASSION',`<option value="">All passions</option>${unique('primary').map(v=>`<option>${esc(v)}</option>`).join('')}`],['nearby-goal','GOAL',`<option value="">All goals</option>${unique('goal').map(v=>`<option>${esc(v)}</option>`).join('')}`],['nearby-radius','RADIUS','<option value="10">Within 10 km</option><option value="3">Within 3 km</option><option value="5">Within 5 km</option><option value="8">Within 8 km</option>']].map(([id,label,opts])=>`<div class="filter-field"><label for="${id}">${label}</label><select id="${id}">${opts}</select></div>`).join('')}</div>
      <div class="nearby-layout"><div class="map-card" role="img" aria-label="Illustrative map showing community members around Bengaluru"><span class="map-river"></span><span class="map-park park-a"></span><span class="map-park park-b"></span><span class="map-road"></span><span class="map-label label-a">INDIRANAGAR</span><span class="map-label label-b">JAYANAGAR</span><span class="map-label label-c">WHITEFIELD</span><i class="map-pin pin-a"><i data-lucide="user-round"></i></i><i class="map-pin pin-b"><i data-lucide="user-round"></i></i><i class="map-pin pin-c"><i data-lucide="user-round"></i></i><span class="map-caption">Illustrative community map · Demo locations</span></div><div class="nearby-sidebar" id="nearby-results"></div></div>`;
  }
  function applyNearbyFilters() {
    const passion = (document.querySelector('#nearby-passion')?.value || '').toLowerCase();
    const goal = (document.querySelector('#nearby-goal')?.value || '').toLowerCase();
    const radius = Number(document.querySelector('#nearby-radius')?.value || 10);
    const matched = people.filter((person)=>person.distance<=radius&&[person.primary,...person.passions].join(' ').toLowerCase().includes(passion)&&person.goal.toLowerCase().includes(goal)).sort((a,b)=>a.distance-b.distance);
    document.querySelector('#nearby-results').innerHTML = matched.map((person)=>`<article class="nearby-user"><img src="${esc(avatarSrc(person))}" alt="${esc(person.name)}" loading="lazy"><span class="mini-person-info"><strong>${esc(person.name)} · ${person.distance} km</strong><small>${esc(person.location)} · ${esc(person.primary)} · ${esc(person.goal)}</small><small class="nearby-bio">${esc(person.bio)}</small></span><span class="nearby-card-actions"><button class="secondary-btn" data-profile="${esc(person.id)}">View Profile</button><button class="nearby-connect" data-request="${esc(person.id)}" ${hasRequest(person.id)?'disabled':''}>${hasRequest(person.id)?'Sent ✓':'Connect'}</button></span></article>`).join('') || '<p class="nearby-empty">No nearby members match those filters.</p>';
    refreshIcons(document.querySelector('#nearby-results'));
  }

  function renderCommunities() {
    const joinedCount = getJoins().length;
    return `<div class="view-heading"><div><span class="eyebrow">SHARED INTERESTS, GOOD COMPANY</span><h1>Communities</h1><p>Find a group to learn, create, play, and grow together.</p></div><span class="soft-btn"><i data-lucide="users-round"></i> ${joinedCount} joined</span></div><div class="community-grid">${communities.map(communityCard).join('')}</div>`;
  }
  function renderCommunityDetail(group) {
    const joined = getJoins().includes(group.id);
    const posts = getPosts().filter((post)=>post.communityId===group.id).sort((a,b)=>b.createdAt-a.createdAt);
    const likes = getLikes();
    return `<div class="community-detail-banner" style="background-image:url('${esc(photo(group.cover,1200,450))}')"><div><h1>${esc(group.name)}</h1><p>${esc(group.description)} · ${group.members.toLocaleString()} members</p></div><button class="join-button ${joined?'is-joined':''}" data-join="${esc(group.id)}" ${joined?'disabled':''}>${joined?'Joined ✓':'Join Community'}</button></div><div class="community-detail-layout"><div class="feed-column"><form class="create-post" id="create-post"><textarea name="post" placeholder="Share an idea, a win, or a question with the community..." required maxlength="600" aria-label="Write a community post"></textarea><div class="create-post-footer"><label class="feed-image-label"><i data-lucide="image-plus"></i> Add image URL <input name="image" type="url" placeholder="https://…"></label><button class="primary-btn" type="submit"><i data-lucide="send"></i> Post</button></div></form>${posts.map((post)=>{const author=findPerson(post.authorId);const liked=likes.includes(post.id);return `<article class="post-card" data-post="${esc(post.id)}"><div class="post-author"><img src="${esc(author?avatarSrc(author):currentProfile().avatar||photo('photo-1534528741775-53994a69daeb'))}" alt=""><span><strong>${esc(author?.name||currentProfile().name)}</strong><small>${timeAgo(post.createdAt)} · ${esc(group.name)}</small></span></div><p class="post-content">${esc(post.text)}</p>${post.image?`<img class="post-image" src="${esc(safeImage(post.image,photo('photo-1498050108023-c5249f4df085',800,500)))}" alt="Community post image" loading="lazy">`:''}<div class="post-actions"><button data-like="${esc(post.id)}" class="${liked?'is-liked':''}"><i data-lucide="heart"></i>${post.likes+(liked?1:0)} likes</button><button data-comments="${esc(post.id)}"><i data-lucide="message-circle"></i>${post.comments.length} comments</button></div><div class="comments">${post.comments.map((comment)=>`<div class="comment-row"><strong>${esc(comment.name)}</strong>${esc(comment.text)}</div>`).join('')}<form class="comment-form" data-comment-form="${esc(post.id)}"><input name="comment" placeholder="Write a comment..." required maxlength="240"><button type="submit">Comment</button></form></div></article>`;}).join('')||'<div class="empty-state"><i data-lucide="messages-square"></i><h3>Start the conversation</h3><p>Share the first post with your community.</p></div>'}</div><aside class="community-info"><h3>About this community</h3><p>${esc(group.description)} PassionConnect groups are friendly spaces to connect around shared goals and interests.</p><div class="community-info-row"><span>Category</span><strong>${esc(group.category)}</strong></div><div class="community-info-row"><span>Members</span><strong>${group.members.toLocaleString()}</strong></div><div class="community-info-row"><span>Your status</span><strong>${joined?'Member':'Not joined yet'}</strong></div><button class="soft-btn full-button" data-view="community"><i data-lucide="arrow-left"></i> All communities</button></aside></div>`;
  }
  function timeAgo(time) { const mins=Math.max(1,Math.floor((Date.now()-time)/60000));return mins<60?`${mins} min ago`:mins<1440?`${Math.floor(mins/60)} hr ago`:`${Math.floor(mins/1440)} days ago`; }

  function renderProfile(person) {
    const sent=hasRequest(person.id); const gallery=person.gallery||[];
    return `<div class="profile-cover" style="background-image:url('${esc(photo(gallery[0]||person.photo,1300,440))}')"></div><section class="profile-header-card"><div class="profile-main-info"><img class="profile-large-avatar" src="${esc(avatarSrc(person))}" alt="${esc(person.name)}"><div class="profile-title"><h1>${esc(person.name)} ${person.verified?'<span class="verified-mark">✓</span>':''}</h1><p>@${esc(person.username)} · ${esc(person.location)}</p></div><div class="profile-action"><button class="primary-btn" data-request="${esc(person.id)}" ${sent?'disabled':''}>${sent?'Request Sent ✓':'Connect'} ${sent?'':'<i data-lucide="user-plus"></i>'}</button></div></div><p class="profile-bio-header">${esc(person.bio)}</p><div class="profile-location"><i data-lucide="map-pin"></i>${esc(person.location)} · ${person.distance} km away</div><div class="profile-stat-row"><span><strong>${person.passions.length}</strong><small>Passions</small></span><span><strong>${esc(person.skill)}</strong><small>Experience</small></span><span><strong>${esc(person.goal)}</strong><small>Main goal</small></span></div></section>
      <div class="profile-columns"><div class="profile-section"><h2>About ${esc(person.name.split(' ')[0])}</h2><p>${esc(person.about)}</p><h2 class="profile-subhead">Passions &amp; interests</h2><div class="tag-list">${person.passions.map((x)=>`<span>${esc(x)}</span>`).join('')}${person.hobbies.map((x)=>`<span>${esc(x)}</span>`).join('')}</div><h2 class="profile-subhead">Goals</h2><div class="goal-list">${person.goals.map((x)=>`<div class="goal-item"><i data-lucide="circle-check"></i>${esc(x)}</div>`).join('')}</div></div><div class="profile-section"><h2>Gallery</h2><div class="gallery-grid">${gallery.map((image)=>`<img src="${esc(photo(image,500,360))}" alt="${esc(person.name)} passion gallery" loading="lazy">`).join('')}</div><h2 class="profile-subhead">More about ${esc(person.name.split(' ')[0])}</h2><div class="profile-info-row"><span>Experience level</span><strong>${esc(person.skill)}</strong></div><div class="profile-info-row"><span>Interested in</span><strong>${esc(person.goal)}</strong></div><div class="profile-info-row"><span>Usually free</span><strong>${esc(person.availability||'Flexible')}</strong></div></div></div>`;
  }

  function renderMyProfile() {
    const profile=currentProfile();
    const passions=profile.passions.join(', '),goals=profile.goals.join(', '),interests=profile.interests.join(', ');
    return `<div class="view-heading"><div><span class="eyebrow">YOUR STORY, YOUR WAY</span><h1>My profile</h1><p>Make it easy for your next connection to say hello.</p></div><span class="soft-btn"><i data-lucide="user-round-check"></i> Profile preview</span></div><div class="my-profile-grid"><form class="edit-card" id="edit-profile-form"><h2>Edit your profile</h2><div class="upload-row"><img class="upload-avatar" id="edit-avatar-preview" src="${esc(profile.avatar||photo('photo-1534528741775-53994a69daeb'))}" alt="Profile preview"><label class="file-label"><i data-lucide="image-up"></i> Change photo<input type="file" id="profile-image" accept="image/*"></label></div><div class="edit-field"><label for="edit-name">FULL NAME</label><input id="edit-name" name="name" value="${esc(profile.name)}" required minlength="2"></div><div class="edit-field"><label for="edit-location">LOCATION</label><input id="edit-location" name="location" value="${esc(profile.location)}"></div><div class="edit-field"><label for="edit-bio">SHORT BIO</label><textarea id="edit-bio" name="bio" maxlength="240">${esc(profile.bio)}</textarea></div><div class="edit-field"><label for="edit-about">ABOUT YOU</label><textarea id="edit-about" name="about">${esc(profile.about)}</textarea></div><div class="edit-field"><label for="edit-passions">PASSIONS (SEPARATE WITH COMMAS)</label><input id="edit-passions" name="passions" value="${esc(passions)}"></div><div class="edit-field"><label for="edit-goals">GOALS (SEPARATE WITH COMMAS)</label><input id="edit-goals" name="goals" value="${esc(goals)}"></div><div class="edit-field"><label for="edit-interests">INTERESTS (SEPARATE WITH COMMAS)</label><input id="edit-interests" name="interests" value="${esc(interests)}"></div><div class="edit-field"><label for="edit-skill">EXPERIENCE LEVEL</label><select id="edit-skill" name="skill">${['Beginner','Intermediate','Advanced'].map((x)=>`<option ${profile.skill===x?'selected':''}>${x}</option>`).join('')}</select></div><button class="primary-btn" type="submit"><i data-lucide="save"></i> Save profile</button></form><div class="preview-card"><h2>Profile preview</h2><div class="preview-cover" style="background-image:url('${esc(profile.cover)}');background-size:cover;background-position:center"></div><div class="preview-head"><img src="${esc(profile.avatar||photo('photo-1534528741775-53994a69daeb'))}" alt=""><span><strong>${esc(profile.name)}</strong><small>@${esc(profile.username)} · ${esc(profile.location)}</small></span></div><p class="user-card-bio">${esc(profile.bio)}</p><div class="tag-list">${profile.passions.map((x)=>`<span>${esc(x)}</span>`).join('')}</div><div class="edit-field gallery-upload-field"><label for="gallery-upload">ADD GALLERY PHOTOS</label><label class="file-label"><i data-lucide="images"></i> Choose images<input id="gallery-upload" type="file" accept="image/*" multiple></label><small>Images are resized and saved in this browser.</small></div><div class="gallery-grid">${profile.gallery.map((x)=>`<img src="${esc(x)}" alt="Profile gallery image" loading="lazy">`).join('')}</div></div></div>`;
  }

  function render() {
    updateNav(); syncAccount();
    if(currentView==='home') {
      viewArea.innerHTML=renderHome();
      viewArea.querySelector('.passion-grid').insertAdjacentHTML('beforeend',[
        ['Painting','palette','#fff0ed','#e37d68','painting'],
        ['Traveling','plane','#eaf7ff','#438fc0','traveling'],
        ['Reading','book-open','#f3efff','#7960bd','reading'],
        ['Entrepreneurship','lightbulb','#fff7e8','#d49739','entrepreneurship'],
      ].map(([name,icon,bg,fg,key])=>`<button class="passion-tile" data-passion="${key}"><i style="--tile-bg:${bg};--tile-color:${fg}"><i data-lucide="${icon}"></i></i><span><strong>${name}</strong><small>Explore with others</small></span></button>`).join(''));
      viewArea.querySelector('.dashboard-grid > div').insertAdjacentHTML('beforeend',renderHomeFeed());
    }
    else if(currentView==='discover') viewArea.innerHTML=renderDiscover();
    else if(currentView==='nearby') viewArea.innerHTML=renderNearby();
    else if(currentView==='community') viewArea.innerHTML=renderCommunities();
    else if(currentView==='community-detail') { const group=communities.find((x)=>x.id===activeCommunity)||communities[0]; viewArea.innerHTML=renderCommunityDetail(group); }
    else if(currentView==='my-profile') viewArea.innerHTML=renderMyProfile();
    else if(currentView==='profile') {const person=findPerson(activeProfile); if(!person){viewArea.innerHTML='<div class="empty-state"><h3>Profile not found</h3></div>'; } else {document.querySelector('#page-title').textContent=person.name;viewArea.innerHTML=renderProfile(person);}}
    refreshIcons(viewArea);
    if(currentView==='discover'){if(globalQuery)document.querySelector('#global-search').value=globalQuery;applyDiscoverFilters();}
    if(currentView==='nearby')applyNearbyFilters();
    if(currentView==='home') viewArea.querySelectorAll('[data-request]').forEach(updateRequestButton);
    if(currentView==='my-profile') bindProfileEditor();
  }

  function updateRequestButton(button) {
    const recipientId=button.dataset.request;
    const sent=hasRequest(recipientId);
    button.disabled=sent;
    button.classList.toggle('is-sent',sent);
    if(button.classList.contains('nearby-connect')) button.textContent=sent?'Sent ✓':'Connect';
    else if(button.classList.contains('mini-connect')) button.textContent=sent?'✓':'+';
    else button.innerHTML=sent?'Request Sent ✓':'Connect <i data-lucide="user-plus"></i>';
  }
  function sendRequest(personId) {
    const activeSession=read('user_login',null);
    if(!activeSession?.isLoggedIn){
      user=null;
      showToast('Please log in to send a request.');
      setTimeout(()=>window.location.assign(`login.html?next=index.html&request=${encodeURIComponent(personId)}`),850);
      return;
    }
    user=activeSession;
    if(hasRequest(personId))return;
    const person=findPerson(personId);if(!person)return;
    const requests=getRequests();
    // Replace this localStorage append with POST /api/connection-requests.
    requests.push({id:`req_${user.id}_${personId}`,senderId:user.id,senderName:currentProfile().name,recipientId:personId,recipientName:person.name,status:'pending',createdAt:new Date().toISOString()});
    if(!write('pc_connection_requests',requests))return;
    document.querySelectorAll(`[data-request="${CSS.escape(personId)}"]`).forEach(updateRequestButton);
    addNotification(`Connection request sent to ${person.name}.`,'user-plus');
    showToast('Connection request sent successfully!');
  }

  function openProfile(personId) { activeProfile=personId;route('profile',{profileId:personId}); }
  function toggleJoin(communityId) {
    const joined=getJoins(); if(joined.includes(communityId))return;
    joined.push(communityId);
    // Replace this localStorage membership update with POST /api/communities/:id/join.
    write('pc_joined_communities',joined);
    const group=communities.find((x)=>x.id===communityId);
    addNotification(`You joined ${group.name}.`,'users-round');showToast(`Welcome to ${group.name}!`);render();
  }
  function bindProfileEditor() {
    const form=document.querySelector('#edit-profile-form');
    form.addEventListener('submit',(event)=>{
      event.preventDefault();
      const old=currentProfile();
      const value=(id)=>document.querySelector(id).value.trim();
      const split=(id)=>value(id).split(',').map((x)=>x.trim()).filter(Boolean);
      const next={...old,userId:user.id,name:value('#edit-name'),location:value('#edit-location')||'Bengaluru, India',bio:value('#edit-bio'),about:value('#edit-about'),passions:split('#edit-passions'),goals:split('#edit-goals'),interests:split('#edit-interests'),skill:value('#edit-skill')};
      if(next.name.length<2){showToast('Please enter a name with at least 2 characters.');return;}
      // Replace the profile localStorage update with PATCH /api/me.
      write('pc_my_profile',next);
      user={...user,name:next.name};write('user_login',user);
      addNotification('Your profile was updated.','user-round');showToast('Profile updated successfully!');render();
    });
    document.querySelector('#profile-image').addEventListener('change',async(event)=>{
      const file=event.target.files[0];if(!file)return;
      const data=await compressImage(file);const profile=currentProfile();profile.avatar=data;write('pc_my_profile',profile);document.querySelector('#edit-avatar-preview').src=data;document.querySelector('.preview-head img').src=data;syncAccount();showToast('Profile picture updated. Remember to save your profile.');
    });
    document.querySelector('#gallery-upload').addEventListener('change',async(event)=>{
      const files=[...event.target.files].slice(0,8);if(!files.length)return;
      const images=await Promise.all(files.map(compressImage));const profile=currentProfile();profile.gallery=[...images,...profile.gallery].slice(0,9);write('pc_my_profile',profile);showToast('Gallery photos added.');render();
    });
  }
  function compressImage(file) {
    return new Promise((resolve,reject)=>{
      const reader=new FileReader();reader.onerror=()=>reject(reader.error);reader.onload=()=>{
        const image=new Image();image.onerror=()=>reject(new Error('Image could not be loaded'));image.onload=()=>{
          const max=720,scale=Math.min(1,max/Math.max(image.width,image.height));const canvas=document.createElement('canvas');canvas.width=Math.round(image.width*scale);canvas.height=Math.round(image.height*scale);canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);resolve(canvas.toDataURL('image/jpeg',.78));
        };image.src=reader.result;
      };reader.readAsDataURL(file);
    }).catch(()=>{showToast('This image could not be loaded. Try another file.');return '';});
  }

  function renderNotifications() {
    const notes=getNotifications();
    document.querySelector('#notification-dot').hidden=!notes.some((n)=>!n.read);
    document.querySelector('#notification-list').innerHTML=notes.length?notes.map((n)=>`<div class="notification-row"><i><i data-lucide="${esc(n.icon||'sparkles')}"></i></i><span>${esc(n.text)}<small>${timeAgo(n.createdAt)}</small></span></div>`).join(''):'<div class="notification-empty">You’re all caught up.</div>';
    refreshIcons(document.querySelector('#notification-list'));
  }
  function timeAgo(value){const mins=Math.max(1,Math.floor((Date.now()-new Date(value).getTime())/60000));return mins<60?`${mins}m ago`:mins<1440?`${Math.floor(mins/60)}h ago`:`${Math.floor(mins/1440)}d ago`;}
  async function createPost(form) {
    const data=new FormData(form),text=data.get('post').trim(),image=(data.get('image')||'').trim();
    if(!text)return;
    if(image&&!/^https:\/\//i.test(image)){showToast('Image URL must start with https://');return;}
    const posts=getPosts();posts.push({id:`post_${Date.now()}`,communityId:activeCommunity,authorId:'current_user',authorName:currentProfile().name,authorAvatar:currentProfile().avatar,text,image,createdAt:Date.now(),likes:0,comments:[]});
    write('pc_posts',posts);addNotification('Your community post was published.','message-square');showToast('Post shared with the community!');render();
  }

  viewArea.addEventListener('click',(event)=>{
    const viewButton=event.target.closest('[data-view]');if(viewButton){route(viewButton.dataset.view);return;}
    const passionButton=event.target.closest('[data-passion]');if(passionButton){globalQuery='';route('discover');setTimeout(()=>{const select=document.querySelector('#passion-filter');if(select){const target=passionButton.dataset.passion.toLowerCase();const option=[...select.options].find((x)=>x.text.toLowerCase().includes(target));if(option)select.value=option.value;applyDiscoverFilters();}},0);return;}
    const requestButton=event.target.closest('[data-request]');if(requestButton){sendRequest(requestButton.dataset.request);return;}
    const profileButton=event.target.closest('[data-profile]');if(profileButton){openProfile(profileButton.dataset.profile);return;}
    const joinButton=event.target.closest('[data-join]');if(joinButton){toggleJoin(joinButton.dataset.join);return;}
    const openGroup=event.target.closest('[data-open-community]');if(openGroup){activeCommunity=openGroup.dataset.openCommunity;route('community-detail',{communityId:activeCommunity});return;}
    const likeButton=event.target.closest('[data-like]');if(likeButton){const likes=getLikes();const id=likeButton.dataset.like;const next=likes.includes(id)?likes.filter((x)=>x!==id):[...likes,id];/* Replace this local like toggle with PUT /api/posts/:id/like. */write('pc_likes',next);render();return;}
    const commentsButton=event.target.closest('[data-comments]');if(commentsButton){const form=viewArea.querySelector(`[data-comment-form="${CSS.escape(commentsButton.dataset.comments)}"]`);form?.querySelector('input')?.focus();}
  });
  viewArea.addEventListener('submit',(event)=>{
    if(event.target.id==='filters-form'){event.preventDefault();applyDiscoverFilters();return;}
    if(event.target.id==='create-post'){event.preventDefault();createPost(event.target);return;}
    if(event.target.matches('[data-comment-form]')){event.preventDefault();const form=event.target,input=form.querySelector('input');const content=input.value.trim();if(!content)return;const posts=getPosts();const post=posts.find((x)=>x.id===form.dataset.commentForm);if(post){post.comments.push({name:currentProfile().name,text:content});/* Replace with POST /api/posts/:id/comments. */write('pc_posts',posts);addNotification('Your comment was added.','message-circle');showToast('Comment added.');render();}}
  });
  viewArea.addEventListener('change',(event)=>{
    if(event.target.closest('#filters-form'))applyDiscoverFilters();
    if(['nearby-passion','nearby-goal','nearby-radius'].includes(event.target.id))applyNearbyFilters();
  });
  viewArea.addEventListener('reset',(event)=>{if(event.target.id==='filters-form'){globalQuery='';setTimeout(applyDiscoverFilters,0);}});
  document.querySelectorAll('.side-link,.mobile-nav button').forEach((button)=>button.addEventListener('click',()=>route(button.dataset.view)));
  window.addEventListener('popstate',(event)=>{
    const liveSession=read('user_login',null);
    if(!liveSession?.isLoggedIn){window.location.replace('login.html');return;}
    user=liveSession;
    const state=event.state;
    if(state?.view){currentView=state.view;activeProfile=state.profileId||null;activeCommunity=state.communityId||null;render();window.scrollTo({top:0,behavior:'smooth'});}
    else {currentView='home';activeProfile=null;activeCommunity=null;render();}
  });
  document.querySelector('#mobile-menu').addEventListener('click',()=>{const sidebar=document.querySelector('#sidebar');const isOpen=sidebar.classList.toggle('is-open');document.querySelector('#mobile-menu').setAttribute('aria-expanded',String(isOpen));});
  document.querySelector('#sidebar-logout').addEventListener('click',logout);
  document.querySelector('#top-logout').addEventListener('click',logout);
  function logout(){localStorage.removeItem('user_login');window.location.assign('login.html');}
  document.querySelector('#notification-button').addEventListener('click',()=>{const pop=document.querySelector('#notification-popover');pop.hidden=!pop.hidden;if(!pop.hidden){const notes=getNotifications().map((x)=>({...x,read:true}));write('pc_notifications',notes);renderNotifications();}});
  document.querySelector('#clear-notifications').addEventListener('click',()=>{write('pc_notifications',[]);renderNotifications();});
  document.addEventListener('click',(event)=>{const wrap=document.querySelector('.notification-wrap');if(!wrap.contains(event.target))document.querySelector('#notification-popover').hidden=true;});
  document.querySelector('#global-search').addEventListener('keydown',(event)=>{if(event.key==='Enter'){event.preventDefault();globalQuery=event.target.value.trim();route('discover');}});
  document.addEventListener('keydown',(event)=>{if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();document.querySelector('#global-search').focus();}});

  // Start in the protected app only after a local dummy session has been established.
  const initialRoute=location.hash.slice(1).split('/');
  if(initialRoute[0]==='profile'&&initialRoute[1]){currentView='profile';activeProfile=initialRoute[1];}
  else if(initialRoute[0]==='community-detail'&&initialRoute[1]){currentView='community-detail';activeCommunity=initialRoute[1];}
  else if(['home','discover','nearby','community','my-profile'].includes(initialRoute[0]))currentView=initialRoute[0];
  renderNotifications();render();document.body.classList.add('app-ready');
  const pendingRequest=new URLSearchParams(location.search).get('request');
  if(pendingRequest&&findPerson(pendingRequest)){
    history.replaceState({},'',location.pathname);
    setTimeout(()=>sendRequest(pendingRequest),250);
  }
})();
