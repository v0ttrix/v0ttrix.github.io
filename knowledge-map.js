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

  const map = document.querySelector('#knowledge-map');
  const board = map.querySelector('.km-branches');
  const panel = map.querySelector('.km-panel');
  const reset = board.querySelector('.km-reset');
  const graph = map.querySelector('.km-course-graph');
  const mobile = matchMedia('(max-width: 550px)');
  let selectedPath = null;
  let selectedButton = null;
  const nodes = [];
  let drag = null;

  function explore(path) {
    selectedPath = path;
    selectedButton = nodes.find(node => node.path === path)?.button;
    if (mobile.matches) {
      showCourseGraph(path);
      return;
    }
    panel.querySelector('h3').textContent = path.subject;
    panel.querySelector('h3').tabIndex = -1;
    nodes.forEach(node => node.button.setAttribute('aria-pressed', String(node.path === path)));
    panel.querySelector('ul').replaceChildren(...path.courses.map(course => {
      const item = document.createElement('li');
      item.textContent = course;
      return item;
    }));
    panel.hidden = false;
    panel.querySelector('h3').focus({preventScroll: true});
    panel.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'nearest'});
  }

  const courseArea = graph.querySelector('.km-course-nodes');
  const caption = graph.querySelector('.km-caption');
  const courseNodes = [];
  let activeArea = board;

  function switchArea(area) {
    cancelAnimationFrame(frame);
    frame = previous = 0;
    drag = null;
    activeArea = area;
    board.hidden = area !== board;
    graph.hidden = area !== courseArea;
  }

  function layoutCourses() {
    if (graph.hidden || !courseNodes.length) return;
    const width = courseArea.clientWidth;
    const height = courseArea.clientHeight;
    const rows = Math.ceil(courseNodes.length / 4);
    const size = Math.floor(Math.min(width / 4.4, height / rows) - 1);
    courseArea.style.setProperty('--size', size + 'px');
    const font = getComputedStyle(courseNodes[0].button);
    ctx.font = font.fontWeight + ' ' + font.fontSize + ' ' + font.fontFamily;
    courseNodes.forEach((node, index) => {
      const labelWidth = ctx.measureText(node.button.textContent).width;
      node.button.style.setProperty('--label-width', Math.ceil(labelWidth) + 'px');
      const row = Math.floor(index / 4);
      const columns = Math.min(4, courseNodes.length - row * 4);
      node.x = width / 2 + (index % 4 - (columns - 1) / 2) * width / 4.4;
      if (columns === 4) node.x += (row % 2 ? 1 : -1) * width / 22;
      node.y = (row + .5) * height / rows;
      node.vx = node.vy = 0;
      place(node, node.x, node.y);
    });
  }

  function showCourseGraph(path) {
    panel.hidden = true;
    switchArea(courseArea);
    graph.querySelector('h3').textContent = path.subject;
    caption.textContent = 'Tap a bubble for the full course name';
    courseArea.replaceChildren();
    courseNodes.length = 0;
    path.courses.forEach((course, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'km-course-node';
      button.setAttribute('aria-label', course);
      button.setAttribute('aria-pressed', 'false');
      button.textContent = path.labels[index];
      button.style.setProperty('--delay', index * 18 + 'ms');
      const node = {button, vx: 0, vy: 0};
      courseNodes.push(node);
      courseArea.append(button);
      enableDrag(node, () => {
        caption.textContent = course;
        courseNodes.forEach(item => item.button.setAttribute('aria-pressed', String(item === node)));
      });
    });
    layoutCourses();
    graph.querySelector('.km-back').focus({preventScroll: true});
  }

  function showSubjects() {
    switchArea(board);
    panel.hidden = true;
    layout();
    selectedButton?.focus({preventScroll: true});
  }

  graph.querySelector('.km-back').addEventListener('click', showSubjects);
  mobile.addEventListener('change', () => {
    if (!selectedPath) return;
    if (!mobile.matches && !graph.hidden) {
      switchArea(board);
      layout();
      explore(selectedPath);
    } else if (mobile.matches && !panel.hidden) {
      showCourseGraph(selectedPath);
    }
  });

  function place(node, x, y) {
    node.button.style.left = x + 'px';
    node.button.style.top = y + 'px';
  }

  const wires = document.createElement('canvas');
  wires.className = 'km-wires';
  wires.setAttribute('aria-hidden', 'true');
  board.prepend(wires);
  const ctx = wires.getContext('2d');

  function drawWires() {
    const width = board.clientWidth;
    const height = board.clientHeight;
    const scale = Math.min(devicePixelRatio, 2);
    if (wires.width !== Math.round(width * scale) || wires.height !== Math.round(height * scale)) {
      wires.width = Math.round(width * scale);
      wires.height = Math.round(height * scale);
    }
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const cx = width / 2;
    const cy = height / 2;
    const start = reset.offsetWidth / 2;
    const radius = nodes[0].button.offsetWidth / 2;
    const circles = new Path2D();
    const lines = [];
    for (const node of nodes) {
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
    ctx.clearRect(0, 0, width, height);
    ctx.filter = 'blur(' + 5 * scale + 'px)';
    ctx.strokeStyle = '#ff8a1faa';
    for (const line of lines) ctx.stroke(line);
    ctx.restore();
  }

  function layout() {
    if (board.hidden) return;
    const width = board.clientWidth;
    const height = board.clientHeight;
    const narrow = width < 550;
    const radius = nodes[0].button.offsetWidth / 2 + 2;
    // Rotate the hexagon on narrow screens to leave space for long names.
    nodes.forEach((node, index) => {
      const angle = (index * 60 - (narrow ? 90 : 120)) * Math.PI / 180;
      node.x = width / 2 + Math.cos(angle) * (width / 2 - radius) / (narrow ? Math.sqrt(3)/2 : 1);
      node.y = height / 2 + Math.sin(angle) * (height / 2 - radius) / (narrow ? 1 : Math.sqrt(3)/2);
      node.vx = 0; node.vy = 0;
      place(node, node.x, node.y);
    });
    drawWires();
  }


  let frame = 0;
  let previous = 0;
  function animate(time) {
    const particles = activeArea === board ? nodes : courseNodes;
    const dt = Math.min((time - (previous || time)) / 16.67, 2);
    previous = time;
    let active = Boolean(drag && drag.moved);
    particles.forEach(node => {
      if (drag?.node === node && drag.moved) return;
      node.x += node.vx * dt;
      node.y += node.vy * dt;
      node.vx *= Math.pow(.91, dt);
      node.vy *= Math.pow(.91, dt);
      if (Math.abs(node.vx) + Math.abs(node.vy) > .03) active = true;
    });
    for (let pass = 0; pass < 3; pass++) {
      particles.forEach((node, i) => {
        const radius = node.button.offsetWidth / 2;
        const boundaries = [
          ['x', 'vx', radius, activeArea.clientWidth - radius],
          ['y', 'vy', radius, activeArea.clientHeight - radius]
        ];
        boundaries.forEach(([axis, velocity, low, high]) => {
          if (node[axis] < low || node[axis] > high) {
            node[axis] = Math.max(low, Math.min(high, node[axis]));
            node[velocity] *= -.35;
          }
        });
        particles.slice(i + 1).forEach(other => {
          let dx = other.x - node.x;
          let dy = other.y - node.y;
          let distance = Math.hypot(dx, dy);
          const minDistance = radius + other.button.offsetWidth / 2 + 3;
          if (distance >= minDistance) return;
          if (distance < .01) { dx = 1; dy = 0; distance = 1; }
          const nx = dx / distance, ny = dy / distance;
          const overlap = minDistance - distance;
          const fixedA = drag?.moved && drag.node === node;
          const fixedB = drag?.moved && drag.node === other;
          const shareA = fixedA ? 0 : fixedB ? 1 : .5;
          const shareB = fixedB ? 0 : fixedA ? 1 : .5;
          node.x -= nx * overlap * shareA;
          node.y -= ny * overlap * shareA;
          other.x += nx * overlap * shareB;
          other.y += ny * overlap * shareB;
          const relative = (other.vx - node.vx) * nx + (other.vy - node.vy) * ny;
          if (relative < 0) {
            const impulse = -relative * .7;
            if (!fixedA) { node.vx -= impulse * nx * shareA; node.vy -= impulse * ny * shareA; }
            if (!fixedB) { other.vx += impulse * nx * shareB; other.vy += impulse * ny * shareB; }
          }
          if (overlap > .1) active = true;
        });
      });
    }
    particles.forEach(node => place(node, node.x, node.y));
    if (activeArea === board) drawWires();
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
    button.setAttribute('aria-controls', 'km-title');
    const count = document.createElement('small');
    count.textContent = path.courses.length + ' courses';
    button.append(path.subject, count);
    board.append(button);
    const node = {button, index, path, vx: 0, vy: 0};
    nodes.push(node);
    enableDrag(node, () => explore(path));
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
      const radius = button.offsetWidth / 2;
      node.x = Math.max(radius, Math.min(activeArea.clientWidth - radius, drag.startX + dx));
      node.y = Math.max(radius, Math.min(activeArea.clientHeight - radius, drag.startY + dy));
      const elapsed = Math.max(8, event.timeStamp - drag.time);
      node.vx = Math.max(-12, Math.min(12, (node.x - drag.lastX) * 16.67 / elapsed));
      node.vy = Math.max(-12, Math.min(12, (node.y - drag.lastY) * 16.67 / elapsed));
      drag.lastX = node.x; drag.lastY = node.y; drag.time = event.timeStamp;
      wake();
    });
    function release(event) {
      if (drag?.id !== event.pointerId || drag.node !== node) return;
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
  reset.addEventListener('click', () => {
    drag = null;
    if (frame) cancelAnimationFrame(frame);
    frame = previous = 0;
    layout();
  });
  panel.querySelector('.km-close').addEventListener('click', () => {
    panel.hidden = true;
    selectedPath = null;
    map.querySelector('.km-node[aria-pressed="true"]')?.focus({preventScroll: true});
  });
  new ResizeObserver(layoutCourses).observe(courseArea);
  new ResizeObserver(layout).observe(board);
  layout();
})();
