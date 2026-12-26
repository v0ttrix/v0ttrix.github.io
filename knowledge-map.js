(() => {
  const paths = [
  {
    "subject": "Hardware",
    "courses": [
      "Structure and Application of Microcomputers",
      "Computer Systems Architecture Fundamentals",
      "Electronics Engineering Skills",
      "Digital Electronics I",
      "DC Circuits",
      "Electronics I",
      "Digital Electronics II",
      "AC Circuits",
      "Electronics II",
      "Microprocessors",
      "Digital Design",
      "Power Electronics",
      "Electronics Lab",
      "Embedded Systems",
      "Printed Circuit Board Design",
      "Mechatronics"
    ],
    "topic": "From circuits to instructions",
    "story": "Working with registers in ARM assembly showed me how a single bit can change what a device does.",
    "project": "ARM Assembly & Hardware Control",
    "slug": "arm-assembly",
    "labels": [
      "Micro PC",
      "Arch",
      "EE Skills",
      "Digital I",
      "DC",
      "Elec I",
      "Digital II",
      "AC",
      "Elec II",
      "CPU",
      "Logic",
      "Power",
      "Lab",
      "Embed",
      "PCB",
      "Mech"
    ]
  },
  {
    "subject": "Systems",
    "courses": [
      "Operating Systems I",
      "Computer Networks",
      "Database Systems and Concepts",
      "Cloud Computing",
      "Computer Security Foundations",
      "Introduction to Cryptography",
      "Operating Systems and Security Fundamentals",
      "Introduction to Database Systems",
      "Project IV \u2013 Mobile and Networked Environments",
      "Mobile and Networked Systems",
      "Computer Networking",
      "Principles of Telecommunication Systems",
      "Transmission Lines",
      "Telecommunications Lab",
      "Embedded Operating System Development",
      "Network Enabled Hardware Development"
    ],
    "topic": "From browser to server",
    "story": "On CTF Pi, a browser sends messages over WebSockets. Our Node.js bridge translates them for a C++ server running on a Raspberry Pi.",
    "project": "CTF Pi",
    "slug": "ctfpi",
    "labels": [
      "OS I",
      "Nets",
      "DB",
      "Cloud",
      "Sec",
      "Crypto",
      "OS Sec",
      "Intro DB",
      "Proj IV",
      "Mobile",
      "Net Link",
      "Telecom",
      "T-Lines",
      "Tel Lab",
      "Emb OS",
      "NHD"
    ]
  },
  {
    "subject": "Programming",
    "courses": [
      "Programming",
      "Intermediate Programming",
      "Object Oriented Programming",
      "Data Structures",
      "Analysis and Design of Computer Algorithms",
      "Theory of Computation",
      "Compilers",
      "Parallel Programming",
      "Introduction to Intelligent Systems",
      "Systems Programming",
      "Data Science",
      "Image Processing and Vision",
      "Computational Intelligence",
      "Programming Principles",
      "Data Structures and Algorithms",
      "Programming I",
      "Programming II"
    ],
    "topic": "Why a stack reverses a string",
    "story": "Push each character onto a stack, then pop them one at a time. The last letter in becomes the first letter out.",
    "project": "Stack ADT & String Reversal",
    "slug": "stack-string-reversal",
    "labels": [
      "Prog",
      "Int Prog",
      "OOP",
      "Struct",
      "Algo",
      "Theory",
      "Comp",
      "Parallel",
      "Intro AI",
      "Sys Prog",
      "Data Sci",
      "Vision",
      "CI",
      "Basics",
      "DSA",
      "Prog I",
      "Prog II"
    ]
  },
  {
    "subject": "Design & testing",
    "courses": [
      "Software Systems Development and Integration",
      "System Analysis and Design in Applications",
      "Software Engineering",
      "System Modeling and Simulation",
      "Software Reliability and Testing",
      "Computer Science Project",
      "Software Engineering Fundamentals",
      "Project I \u2013 Software Implementation and Unit Testing",
      "User Experience Design",
      "Software Quality I \u2013 Testing Tools and Methodologies",
      "Systems Analysis and Design",
      "Software Design Techniques",
      "Software Quality II \u2013 User Experience Evaluation",
      "Automated Test and Measurement",
      "User Interface Design"
    ],
    "topic": "Testing the limits",
    "story": "For a coffee order, I tested what happens at the quantity limit and one item beyond it. Those two cases can catch a comparison that is off by one.",
    "project": "Coffee Order System",
    "slug": "coffee-order-system",
    "labels": [
      "Dev",
      "Analysis",
      "SE",
      "Sim",
      "Testing",
      "CS Proj",
      "SE Intro",
      "Proj I",
      "UX",
      "QA I",
      "SAD",
      "Design",
      "QA II",
      "Auto",
      "UI"
    ]
  },
  {
    "subject": "Mathematics",
    "courses": [
      "Discrete Structures in Computing I",
      "Calculus I",
      "Discrete Structures in Computing II",
      "Linear Algebra I",
      "Statistics I",
      "Abstract Algebra",
      "Calculus II",
      "Statistics II",
      "Linear Algebra II",
      "Applied Regression Analysis",
      "Experimental Design",
      "Linear Algebra and Discrete Mathematics",
      "Probability and Statistics",
      "Mathematics I (Electronics)",
      "Mathematics II (Electronics)",
      "Technical Calculus I",
      "Technical Calculus II",
      "DSP Applications I",
      "DSP Applications II"
    ],
    "topic": "Geometry in code",
    "story": "Before classifying a triangle, the program has to decide whether the three sides can form one at all.",
    "project": "Polygon Checker",
    "slug": "polygon-checker",
    "labels": [
      "Disc I",
      "Calc I",
      "Disc II",
      "Lin I",
      "Stats I",
      "Algebra",
      "Calc II",
      "Stats II",
      "Lin II",
      "Regress",
      "Exp",
      "Lin Disc",
      "Prob",
      "Math I",
      "Math II",
      "Tech I",
      "Tech II",
      "DSP I",
      "DSP II"
    ]
  },
  {
    "subject": "People & teams",
    "courses": [
      "Ethics",
      "War and Society",
      "Ethics of Artificial Intelligence",
      "Job Fair Preparation",
      "Career Management in Canada",
      "Conestoga 101",
      "Scientific and Technical Communications",
      "Project II \u2013 Team Based Software Development",
      "Group Dynamics",
      "Co-op and Career Preparation",
      "Project III \u2013 Software Development Life Cycle",
      "Advanced Technical Communication",
      "College Reading & Writing Across Contexts",
      "Microeconomics",
      "Macroeconomics",
      "Capstone Project I",
      "Capstone Project II"
    ],
    "topic": "Working across borders",
    "story": "For the robotics collaboration between Canada and the Netherlands, the teams needed a shared definition of each command so a browser click could reliably move the robot.",
    "project": "Path Finder Maze Robot",
    "slug": "coil-robot",
    "labels": [
      "Ethics",
      "War",
      "AI Ethics",
      "Job Fair",
      "Career",
      "CON",
      "Sci Com",
      "Proj II",
      "Teams",
      "Co-op",
      "Proj III",
      "Tech Com",
      "Writing",
      "Micro",
      "Macro",
      "Cap I",
      "Cap II"
    ]
  }
];

  const professors = {
    "Structure and Application of Microcomputers": ["Gary Grewal"],
    "Computer Systems Architecture Fundamentals": ["Emilio Verdugo Paredes"],
    "Electronics Engineering Skills": ["Jane Carr"],
    "Digital Electronics I": ["Hameed Al-Aubodah"],
    "DC Circuits": ["Hameed Al-Aubodah"],
    "Electronics II": ["Michael Toll"],
    "Microprocessors": ["Nancy Nelson"],
    "Power Electronics": ["Harprit Randhawa"],
    "Embedded Systems": ["Jane Carr"],
    "Operating Systems I": ["Iuliia Kotseruba"],
    "Computer Networks": ["Elliott Coleshill", "Sajid Marhon"],
    "Database Systems and Concepts": ["Ritu Chaturvedi"],
    "Cloud Computing": ["Edward Sykes"],
    "Computer Security Foundations": ["Hassan Khan"],
    "Introduction to Cryptography": ["Charlie Obimbo"],
    "Operating Systems and Security Fundamentals": ["Sukhjit Singh Sehra"],
    "Introduction to Database Systems": ["Kamaljeet Batra"],
    "Project IV \u2013 Mobile and Networked Environments": ["Elliott Coleshill"],
    "Mobile and Networked Systems": ["Elliott Coleshill"],
    "Computer Networking": ["Michael Phillips"],
    "Principles of Telecommunication Systems": ["Michael Toll"],
    "Transmission Lines": ["Michael Toll"],
    "Programming": ["Ritu Chaturvedi"],
    "Intermediate Programming": ["Ritu Chaturvedi"],
    "Object Oriented Programming": ["Akrem El-Ghazal", "Fei Song"],
    "Data Structures": ["Elliott Coleshill", "Yan Yan"],
    "Analysis and Design of Computer Algorithms": ["Daniel Gabri\u0107"],
    "Theory of Computation": ["Daniel Gabri\u0107"],
    "Compilers": ["Fei Song"],
    "Parallel Programming": ["Denis Nikitenko"],
    "Introduction to Intelligent Systems": ["Kelly Moylan"],
    "Systems Programming": ["Andrew Hamilton-Wright"],
    "Data Science": ["Neil Bruce"],
    "Image Processing and Vision": ["Amirhossein Sabour"],
    "Computational Intelligence": ["Yang Xiang"],
    "Programming Principles": ["Steven Hendrikse"],
    "Data Structures and Algorithms": ["Kamaljeet Batra"],
    "Programming I": ["Ignac Kolenko"],
    "Software Systems Development and Integration": ["Denis Nikitenko"],
    "System Analysis and Design in Applications": ["Daniel Gillis"],
    "Software Engineering": ["Denis Nikitenko"],
    "System Modeling and Simulation": ["Sajid Marhon"],
    "Software Reliability and Testing": ["Edward Sykes"],
    "Computer Science Project": ["Iuliia Kotseruba"],
    "Software Engineering Fundamentals": ["Petros Spachos"],
    "Project I \u2013 Software Implementation and Unit Testing": ["Ulisses Telemaco Neto"],
    "User Experience Design": ["Prashanth Cheluvasai Ranga"],
    "Software Quality I \u2013 Testing Tools and Methodologies": ["Russell Foubert"],
    "Systems Analysis and Design": ["Akrem El-Ghazal"],
    "Software Design Techniques": ["Akrem El-Ghazal"],
    "Software Quality II \u2013 User Experience Evaluation": ["Karina Arrambide"],
    "User Interface Design": ["Ali Tehrani"],
    "Discrete Structures in Computing I": ["Joe Sawada"],
    "Calculus I": ["Kimberly Levere"],
    "Discrete Structures in Computing II": ["Joe Sawada"],
    "Linear Algebra I": ["Rajesh Pereira"],
    "Statistics I": ["Jeremy Balka"],
    "Abstract Algebra": ["Peter Kim"],
    "Calculus II": ["Kimberly Levere"],
    "Statistics II": ["Zeny Feng"],
    "Linear Algebra II": ["David Kribs"],
    "Applied Regression Analysis": ["Jeremy Balka"],
    "Experimental Design": ["Gary Umphrey"],
    "Linear Algebra and Discrete Mathematics": ["Sunita Thakur"],
    "Probability and Statistics": ["Emilio Verdugo Paredes"],
    "Mathematics I (Electronics)": ["Mehrdad Hajivandi"],
    "Technical Calculus I": ["Jerzy Bulik"],
    "DSP Applications I": ["Michael Phillips"],
    "DSP Applications II": ["Michael Phillips"],
    "Ethics": ["Patricia Sheridan"],
    "War and Society": ["William Cormack"],
    "Ethics of Artificial Intelligence": ["Joshua Skorburg"],
    "Scientific and Technical Communications": ["Suzanne Rintoul"],
    "Project II \u2013 Team Based Software Development": ["Elliott Coleshill"],
    "Group Dynamics": ["Laura Quirk"],
    "Project III \u2013 Software Development Life Cycle": ["Russell Foubert"],
    "Advanced Technical Communication": ["Alec Follett"],
    "College Reading & Writing Across Contexts": ["Timothy Main"],
    "Microeconomics": ["Kalpesh Kotecha"],
    "Macroeconomics": ["Kalpesh Kotecha"]
  };

  const t = window.portfolioTranslate;
  const shortTitle = (course, label) => {
    const key = 'Short: ' + course;
    const value = t(key);
    return value === key ? label : value;
  };
  const map = document.querySelector('#knowledge-map');
  const board = map.querySelector('.km-branches');
  const core = board.querySelector('.km-core');
  const graph = map.querySelector('.km-course-graph');
  const fullLabels = matchMedia('(min-width: 768px) and (not ((max-height: 500px) and (pointer: coarse)))');
  let selectedButton = null;
  const allSubjects = [];
  let nodes = allSubjects;
  const search = map.querySelector('#km-search');
  const empty = map.querySelector('.km-empty');
  const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[^\p{L}\p{N}+#]+/gu, ' ').trim();
  const matches = new Set();

  function filterCourses() {
    const query = normalize(search.value);
    const terms = query.split(' ');
    matches.clear();
    for (const node of allSubjects) {
      const {subject, courses, labels} = node.path;
      courses.forEach((course, i) => {
        const names = professors[course] || [];
        const text = normalize([subject, course, labels[i], t(subject), t(course),
          shortTitle(course, labels[i]), ...names, ...names.map(t)].join(' '));
        if (query && terms.every(term => text.includes(term))) matches.add(course);
      });
      node.button.hidden = Boolean(query) && !courses.some(course => matches.has(course));
    }
    nodes = allSubjects.filter(node => !node.button.hidden);
    nodes.forEach((node, index) => { node.index = index; });
    board.classList.toggle('empty', !nodes.length);
    empty.hidden = activeArea !== board || nodes.length > 0;
    if (activeArea === board) {
      drag = null;
      layout();
    } else {
      for (const node of courseNodes) node.button.classList.toggle('km-match', matches.has(node.course));
    }
  }
  search.addEventListener('input', filterCourses);
  let drag = null;

  const courseArea = graph.querySelector('.km-course-nodes');
  const caption = graph.querySelector('.km-caption');
  const courseNodes = [];
  let activeArea = board;

  const description = map.querySelector('.km-glass > p');
  const subjectPrompt = description.textContent;
  const coursePrompt = "Click on a course to see the instructor's name.";
  const promptText = document.createElement('span');
  promptText.textContent = subjectPrompt;
  description.dataset.alternate = coursePrompt;
  description.replaceChildren(promptText);

  promptText.dataset.noTranslate = '';
  caption.dataset.noTranslate = '';
  graph.querySelector('h3').dataset.noTranslate = '';

  function updatePrompt(area) {
    promptText.textContent = t(area === board ? subjectPrompt : coursePrompt);
    description.dataset.alternate = t(area === board ? coursePrompt : subjectPrompt);
  }

  function updateCaption(course) {
    caption.classList.toggle('km-hint', !course);
    if (!course) {
      caption.textContent = t('Tap a bubble for the full course name');
      return;
    }
    const names = professors[course]?.map(name => t('Professor {name}').replace('{name}', t(name)));
    caption.textContent = names?.length
      ? t(course) + '\n' + t('Taught by {names}').replace('{names}', names.join(t(' and ')))
      : t(course);
  }

  function switchArea(area) {
    updatePrompt(area);
    cancelAnimationFrame(frame);
    frame = previous = 0;
    drag = null;
    activeArea = area;
    board.hidden = area !== board;
    empty.hidden = board.hidden || nodes.length > 0;
    graph.hidden = area !== courseArea;
  }

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let mapVisible = false;
  function updateDrift() {
    if (activeArea === board) {
      if (reducedMotion.matches) layout();
      else if (mapVisible) wake();
      return;
    }
    if (mapVisible && !reducedMotion.matches) wake();
    else {
      for (const node of courseNodes) node.vx = node.vy = 0;
    }
  }
  reducedMotion.addEventListener('change', updateDrift);
  new IntersectionObserver(([entry]) => {
    mapVisible = entry.isIntersecting;
    updateDrift();
  }).observe(map);

  function layoutCourses() {
    if (graph.hidden || !courseNodes.length) return;
    const title = map.querySelector('#map-title');
    graph.style.setProperty('--title-center', (title.offsetTop + title.offsetHeight / 2) + 'px');
    const width = courseArea.clientWidth;
    const height = courseArea.clientHeight;
    if (!width || !height) return;
    const wide = fullLabels.matches;
    const gap = wide ? 10 : 6;
    const font = getComputedStyle(courseNodes[0].button);
    // Compare all labels at the same font size, independent of the previous layout.
    ctx.font = font.fontWeight + ' 16px ' + font.fontFamily;
    const lengths = courseNodes.map(node => {
      node.button.setAttribute('aria-label', t(node.course));
      node.button.textContent = wide ? t(node.course) : shortTitle(node.course, node.label);
      return ctx.measureText(node.button.textContent).width;
    });
    const shortest = Math.min(...lengths);
    const range = Math.max(1, Math.max(...lengths) - shortest);
    const weights = lengths.map(length => .62 + .38 * Math.sqrt((length - shortest) / range));

    // Pack actual diameters so short labels free up space for longer ones.
    let rows;
    for (let max = Math.min(width, height, wide ? 232 : 96); max >= 1; max--) {
      rows = [];
      let row;
      for (const weight of weights) {
        const size = Math.min(max, Math.max(wide ? 88 : 44, Math.round(max * weight)));
        if (!row || row.width + gap + size > width) {
          row = {width: 0, height: 0, sizes: []};
          rows.push(row);
        }
        row.width += (row.sizes.length ? gap : 0) + size;
        row.height = Math.max(row.height, size);
        row.sizes.push(size);
      }
      if (rows.reduce((sum, r) => sum + r.height + gap, -gap) <= height) break;
    }
    const spaceY = (height - rows.reduce((sum, r) => sum + r.height, 0)) / rows.length;
    let top = spaceY / 2;
    let index = 0;
    for (const row of rows) {
      const spaceX = (width - row.width) / (row.sizes.length + 1);
      let left = spaceX;
      for (const size of row.sizes) {
        const node = courseNodes[index];
        node.button.style.setProperty('--size', size + 'px');
        node.x = left + size / 2;
        node.y = top + row.height / 2;
        left += size + gap + spaceX;
        node.heading = index * 2.4 + .55;
        node.cruise = (wide ? .24 : .14) * (1 + (index % 5) * .09);
        node.vx = node.vy = 0;
        place(node, node.x, node.y);
        index++;
      }
      top += row.height + spaceY;
    }
    updateDrift();
  }

  function showCourseGraph(path) {
    switchArea(courseArea);
    graph.querySelector('h3').textContent = t(path.subject);
    updateCaption();
    courseArea.replaceChildren();
    courseNodes.length = 0;
    path.courses.forEach((course, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'km-course-node';
      button.classList.toggle('km-match', matches.has(course));
      button.dataset.noTranslate = '';
      button.setAttribute('aria-pressed', 'false');
      button.style.setProperty('--delay', index * 18 + 'ms');
      const node = {button, course, label: path.labels[index], vx: 0, vy: 0};
      courseNodes.push(node);
      courseArea.append(button);
      enableDrag(node, () => {
        updateCaption(course);
        wake();
        courseNodes.forEach(item => item.button.setAttribute('aria-pressed', String(item === node)));
      });
    });
    layoutCourses();
    graph.querySelector('.km-back').focus({preventScroll: true});
  }

  function showSubjects() {
    switchArea(board);
    layout();
    (selectedButton?.hidden ? search : selectedButton)?.focus({preventScroll: true});
  }

  graph.querySelector('.km-back').addEventListener('click', showSubjects);
  fullLabels.addEventListener('change', layoutCourses);

  function place(node, x, y) {
    // Move without reflow. The separate transform still handles centering and scale.
    node.button.style.translate = x + 'px ' + y + 'px';
  }

  const wires = document.createElement('canvas');
  wires.className = 'km-wires';
  wires.setAttribute('aria-hidden', 'true');
  board.prepend(wires);
  const ctx = wires.getContext('2d');

  function subjectBounds() {
    const card = glass.getBoundingClientRect();
    const area = board.getBoundingClientRect();
    const scale = area.width / board.clientWidth || 1;
    const left = (card.left - area.left) / scale;
    const top = (card.top - area.top) / scale;
    return {left, top, right: left + glass.clientWidth, bottom: top + glass.clientHeight};
  }

  function drawWires() {
    const width = board.clientWidth;
    const height = board.clientHeight;
    const {left, top} = subjectBounds();
    const scale = Math.min(devicePixelRatio, 2);
    const w = glass.clientWidth, h = glass.clientHeight;
    if (wires.width !== Math.round(w * scale) || wires.height !== Math.round(h * scale)) {
      wires.width = Math.round(w * scale);
      wires.height = Math.round(h * scale);
      wires.style.width = w + 'px';
      wires.style.height = h + 'px';
    }
    wires.style.left = left + 'px';
    wires.style.top = top + 'px';
    ctx.setTransform(scale, 0, 0, scale, -left * scale, -top * scale);
    ctx.clearRect(left, top, w, h);
    const cx = width / 2;
    const cy = height / 2;
    const start = core.clientWidth * coreScale * .45;
    const baseRadius = nodes[0].button.offsetWidth / 2;
    const circles = new Path2D();
    const lines = [];
    for (const node of nodes) {
      const radius = baseRadius * node.scale;
      circles.moveTo(node.x + radius, node.y);
      circles.arc(node.x, node.y, radius, 0, Math.PI * 2);
      const dx = node.x - cx;
      const dy = node.y - cy;
      const distance = Math.hypot(dx, dy);
      if (distance <= start + radius) continue;
      const x = node.x - dx * radius / distance;
      const y = node.y - dy * radius / distance;
      const line = new Path2D();
      line.moveTo(cx + dx * start / distance, cy + dy * start / distance);
      line.lineTo(x, y);
      const tint = ctx.createLinearGradient(cx, cy, x, y);
      tint.addColorStop(0, '#ff8a1f');
      tint.addColorStop(1, '#ff334488');
      ctx.strokeStyle = tint;
      ctx.stroke(line);
      lines.push(line);
    }
    // Soften crossing segments even when nested backdrop filters are flattened.
    ctx.save();
    ctx.clip(circles);
    ctx.clearRect(left, top, w, h);
    ctx.filter = 'blur(' + 5 * scale + 'px)';
    ctx.strokeStyle = '#ff8a1faa';
    for (const line of lines) ctx.stroke(line);
    ctx.restore();
  }

  let orbitTime = 0;
  let coreScale = 1;


  function orbit(step, initial = false) {
    const width = board.clientWidth, height = board.clientHeight;
    const radius = nodes[0].button.offsetWidth / 2 + 2;
    const response = 1 - Math.exp(-step / 12);
    const turn = Math.PI * 2;
    // All spokes share one eight-second cycle.
    const pulse = Math.cos(turn * orbitTime / 480);
    const reach = reducedMotion.matches ? 1 : .88 + .12 * pulse;
    coreScale = reducedMotion.matches ? 1 : 1 - .25 * pulse;
    core.style.scale = String(coreScale);
    for (const node of nodes) {
      const angle = turn * (node.index / nodes.length + orbitTime / 3600)
        - (width < 550 ? Math.PI / 2 : turn / 3);
      const x = width / 2 + Math.cos(angle) * reach * (width / 2 - radius);
      const y = height / 2 + Math.sin(angle) * reach * (height / 2 - radius);
      if (initial) {
        node.x = x;
        node.y = y;
      } else if (drag?.node === node) {
        continue;
      } else {
        // Steer toward the moving orbit so contact forces can redirect the bubble.
        const dx = x - node.x, dy = y - node.y;
        const pull = Math.min(.035, 3 / Math.max(1, Math.hypot(dx, dy)));
        node.vx += (dx * pull - node.vx) * response;
        node.vy += (dy * pull - node.vy) * response;
      }
      node.scale = reducedMotion.matches ? 1 :
        .945 + .055 * Math.sin(turn * orbitTime / 270 + node.index * .65);
      node.button.style.transform = 'translate(-50%, -50%) scale(' + node.scale + ')';
    }
  }

  function layout() {
    if (board.hidden || !nodes.length) return;
    orbitTime = 0;
    orbit(0, true);
    for (const node of nodes) {
      node.vx = node.vy = 0;
      place(node, node.x, node.y);
    }
    drawWires();
    if (mapVisible && !reducedMotion.matches) wake();
  }

  let frame = 0;
  let previous = 0;
  const glass = graph.closest('.km-glass');

  function mapBounds() {
    const area = activeArea.getBoundingClientRect();
    const card = glass.getBoundingClientRect();
    const scale = area.height / activeArea.clientHeight || 1;
    const obstacles = [];
    // Measure the actual lines, leaving the empty part of each heading available.
    const headings = '#map-title, .km-glass > p > span, #km-search';
    // Measure the clipped Conestoga wrapper and the Guelph image separately.
    const targets = activeArea === board ? headings + ', .km-logo > *' : headings + ', .km-back, #km-course-title, .km-caption';
    for (const el of glass.querySelectorAll(targets)) {
      if (getComputedStyle(el).visibility === 'hidden') continue;
      const range = document.createRange();
      range.selectNodeContents(el);
      const boxes = el.matches('.km-logo > *, .km-back, #km-course-title, #km-search') ? [el.getBoundingClientRect()] : range.getClientRects();
      for (const box of boxes) {
        if (!box.width) continue;
        obstacles.push({
          left: (box.left - area.left) / scale, right: (box.right - area.left) / scale,
          top: (box.top - area.top) / scale, bottom: (box.bottom - area.top) / scale
        });
      }
    }
    return {left: (card.left - area.left) / scale + 6,
      right: (card.right - area.left) / scale - 6,
      top: (card.top - area.top) / scale + 6,
      bottom: (card.bottom - area.top) / scale - 6, obstacles};
  }

  function repelText(node, radius, box, bounds, width) {
    const x = Math.max(box.left, Math.min(box.right, node.x));
    const y = Math.max(box.top, Math.min(box.bottom, node.y));
    const distance = Math.hypot(node.x - x, node.y - y);
    const push = radius + 8 - distance;
    if (push <= 0) return;
    let nx = distance ? (node.x - x) / distance : 0;
    let ny = distance ? (node.y - y) / distance : 0;
    const clearance = radius + 8;
    // If the nearest face leads into a closed gap, deflect toward open space.
    if (!distance || (nx === 0 && (y + ny * clearance < bounds.top + radius ||
        y + ny * clearance > bounds.bottom - radius)) ||
        (ny === 0 && (x + nx * clearance < radius || x + nx * clearance > width - radius))) {
      nx = 0;
      ny = box.top - bounds.top > bounds.bottom - box.bottom ? -1 : 1;
      node.y = (ny > 0 ? box.bottom : box.top) + ny * clearance;
    } else {
      node.x += nx * push;
      node.y += ny * push;
    }
    const speed = node.vx * nx + node.vy * ny;
    if (speed < 0) {
      node.vx -= 1.55 * speed * nx;
      node.vy -= 1.55 * speed * ny;
    }
  }

  function animate(time) {
    if (activeArea === board && !nodes.length) { frame = previous = 0; return; }
    const particles = activeArea === board ? nodes : courseNodes;
    const dt = Math.min((time - (previous || time)) / 16.67, 2);
    previous = time;
    const drifting = activeArea === courseArea && mapVisible && !reducedMotion.matches;
    const orbiting = activeArea === board && mapVisible && !reducedMotion.matches;
    if (orbiting) {
      orbitTime += dt;
      orbit(dt);
    }
    let active = orbiting || drifting || Boolean(drag && drag.moved);
    particles.forEach(node => {
      if (drag?.node === node && (drag.moved || activeArea === board)) return;
      if (drifting) {
        // Preserve the direction after a bounce and ease throws back to cruising speed.
        const speed = Math.hypot(node.vx, node.vy);
        if (speed > .001) node.heading = Math.atan2(node.vy, node.vx);
        const next = speed < .001 ? node.cruise :
          node.cruise + (speed - node.cruise) * Math.pow(.91, dt);
        node.vx = Math.cos(node.heading) * next;
        node.vy = Math.sin(node.heading) * next;
      } else if (!orbiting) {
        node.vx *= Math.pow(.91, dt);
        node.vy *= Math.pow(.91, dt);
      }
      node.x += node.vx * dt;
      node.y += node.vy * dt;
      if (Math.abs(node.vx) + Math.abs(node.vy) > .03) active = true;
    });
    const courses = activeArea === courseArea;
    const bounds = mapBounds();
    const width = activeArea.clientWidth, height = activeArea.clientHeight;
    // Read each diameter once per frame, including the current breathing scale.
    for (const node of particles) node.radius = node.button.offsetWidth * (node.scale ?? 1) / 2;
    const passes = courses ? (drag?.moved ? 20 : 6) : 12;
    for (let pass = 0; pass < passes; pass++) {
      particles.forEach((node, i) => {
        const radius = node.radius;
        const boundaries = [
          ['x', 'vx', (bounds?.left ?? 0) + radius, (bounds?.right ?? width) - radius],
          ['y', 'vy', (bounds?.top ?? 0) + radius, (bounds?.bottom ?? height) - radius]
        ];
        boundaries.forEach(([axis, velocity, low, high]) => {
          if (node[axis] < low || node[axis] > high) {
            const edge = Math.max(low, Math.min(high, node[axis]));
            if (courses) {
              // Apply the spring once per frame, then let collisions push past the edge.
              if (pass !== 0) return;
              const delta = edge - node[axis];
              if (drifting && Math.abs(delta) < 2 && Math.abs(node[velocity]) < 1) {
                node[axis] = edge;
                if (node[velocity] * delta < 0) node[velocity] *= -1;
                return;
              }
              if (Math.abs(delta) > .1 || Math.abs(node[velocity]) > .1) {
                node[velocity] = node[velocity] * Math.pow(.74, dt) + delta * .085 * dt;
                active = true;
              } else {
                node[axis] = edge;
                node[velocity] = 0;
              }
              return;
            }
            node[axis] = edge;
            if ((edge === low && node[velocity] < 0) || (edge === high && node[velocity] > 0)) {
              node[velocity] *= -.65;
            }
          }
        });
        for (const box of bounds.obstacles) repelText(node, radius, box, bounds, width);
        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];
          let dx = other.x - node.x;
          let dy = other.y - node.y;
          let distance = Math.hypot(dx, dy);
          const minDistance = radius + other.radius + 3;
          if (distance >= minDistance) continue;
          if (distance < .01) { dx = 1; dy = 0; distance = 1; }
          const nx = dx / distance, ny = dy / distance;
          const overlap = minDistance - distance;
          const fixedA = drag?.node === node && (!courses || drag.moved);
          const fixedB = drag?.node === other && (!courses || drag.moved);
          const shareA = fixedA ? 0 : fixedB ? 1 : .5;
          const shareB = fixedB ? 0 : fixedA ? 1 : .5;
          node.x -= nx * overlap * shareA;
          node.y -= ny * overlap * shareA;
          other.x += nx * overlap * shareB;
          other.y += ny * overlap * shareB;
          const relative = (other.vx - node.vx) * nx + (other.vy - node.vy) * ny;
          if (relative < 0) {
            const impulse = -relative * (drifting && !drag ? 1.85 : .7);
            if (!fixedA) { node.vx -= impulse * nx * shareA; node.vy -= impulse * ny * shareA; }
            if (!fixedB) { other.vx += impulse * nx * shareB; other.vy += impulse * ny * shareB; }
          }
          if (overlap > .1) active = true;
        }
      });
    }
    particles.forEach(node => place(node, node.x, node.y));
    if (activeArea === board) {
      // A stationary pointer must not keep delivering its last drag impulse.
      if (drag) drag.node.vx = drag.node.vy = 0;
      drawWires();
    }
    if (active) frame = requestAnimationFrame(animate);
    else { frame = 0; previous = 0; }
  }
  function wake() {
    if (!frame) frame = requestAnimationFrame(animate);
  }

  paths.forEach((path, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'km-node';
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-controls', 'km-course-graph');
    const count = document.createElement('small');
    button.dataset.noTranslate = '';
    count.textContent = path.courses.length + ' courses';
    button.append(path.subject, count);
    board.append(button);
    const node = {button, index, path, vx: 0, vy: 0};
    allSubjects.push(node);
    enableDrag(node, () => {
      selectedButton = button;
      showCourseGraph(path);
    });
  });

  document.addEventListener('portfolio-language-change', () => {
    updatePrompt(activeArea);
    for (const {button, path} of allSubjects) {
      button.firstChild.nodeValue = t(path.subject);
      button.querySelector('small').textContent = t('{n} courses').replace('{n}',
        path.courses.length.toLocaleString(document.documentElement.lang));
      if (button === selectedButton) graph.querySelector('h3').textContent = t(path.subject);
    }
    filterCourses();
    if (activeArea === courseArea) {
      updateCaption(courseNodes.find(n => n.button.getAttribute('aria-pressed') === 'true')?.course);
      layoutCourses();
    }
  });

  function enableDrag(node, select) {
    const {button} = node;
    let moved = false;
    button.addEventListener('click', event => {
      if (!moved || event.detail === 0) select();
    });
    button.addEventListener('pointerdown', event => {
      if (drag || event.button !== 0 || !event.isPrimary) return;
      moved = false;
      drag = {node, id: event.pointerId, x: event.clientX, y: event.clientY,
              startX: node.x, startY: node.y, lastX: node.x, lastY: node.y, time: event.timeStamp, moved: false};
      node.vx = node.vy = 0;
      button.setPointerCapture(event.pointerId);
    });
    button.addEventListener('pointermove', event => {
      if (drag?.id !== event.pointerId || drag.node !== node) return;
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      moved = drag.moved = true;
      button.classList.add('dragging');
      const radius = button.offsetWidth * (node.scale ?? 1) / 2;
      const bounds = mapBounds();
      const left = activeArea === board ? bounds.left : 0;
      const right = activeArea === board ? bounds.right : activeArea.clientWidth;
      node.x = Math.max(left + radius, Math.min(right - radius, drag.startX + dx));
      node.y = Math.max((bounds?.top ?? 0) + radius,
        Math.min((bounds?.bottom ?? activeArea.clientHeight) - radius, drag.startY + dy));
      const elapsed = Math.max(8, event.timeStamp - drag.time);
      node.vx = Math.max(-12, Math.min(12, (node.x - drag.lastX) * 16.67 / elapsed));
      node.vy = Math.max(-12, Math.min(12, (node.y - drag.lastY) * 16.67 / elapsed));
      drag.vx = node.vx; drag.vy = node.vy;
      drag.lastX = node.x; drag.lastY = node.y; drag.time = event.timeStamp;
      wake();
    });
    function release(event) {
      if (drag?.id !== event.pointerId || drag.node !== node) return;
      if (activeArea === board && drag.moved) {
        const decay = Math.exp(-Math.max(0, event.timeStamp - drag.time) / 70);
        node.vx = drag.vx * decay;
        node.vy = drag.vy * decay;
      }
      if (event.type !== 'pointerup' || !drag.moved || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        node.vx = node.vy = 0;
      }
      drag = null;
      button.classList.remove('dragging');
      wake();
    }
    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', release);
    button.addEventListener('lostpointercapture', release);
  }
  new ResizeObserver(layoutCourses).observe(courseArea);
  new ResizeObserver(layout).observe(board);
  layout();
})();
