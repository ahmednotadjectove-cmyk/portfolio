/* Portfolio of Ahmed Abdul Maqsoud Hassan. Text and links live in content.js; this file draws the scenes. */
{
  const S = SITE,
    $ = (q) => document.querySelector(q),
    reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* ---------- Text of every scene ---------- */
  const field = (t, l) => `<h2>${t}</h2><p class="lead">${l}</p>`;
  const icon = {
    LinkedIn:
      '<path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>',
    GitHub:
      '<path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>',
    Email: '<path fill="none" stroke="currentColor" stroke-width="1.7" d="M2 5h20v14H2zM2 6l10 8L22 6"/>',
  };
  /* While showPlaceholders is on, a fact that is still missing keeps its place with a short note. */
  const wait = S.showPlaceholders,
    tba = (v, note) => v || (wait ? `<span class="tba">${note}</span>` : '');
  const links = [
    ['LinkedIn', S.links.linkedin, 'Profile name to be added'],
    ['GitHub', S.links.github, 'Username to be added'],
    ['Email', S.links.email, 'Address to be added'],
  ].filter((l) => l[1] || wait);
  /* What a card shows and where it leads: a profile address, or a mail address. */
  const shown = (v) => v.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
    target = ([n, v]) => (!v ? '' : n === 'Email' ? `href="mailto:${v}"` : `href="${v}" target="_blank" rel="noopener"`);
  const some = (v, html) => (v ? html : '');
  /* The ring needs four widgets, so free places are filled with "Next project". */
  const slots = [...S.projects];
  while (slots.length < 4) slots.push({ name: 'Next project', status: 'Empty for now', summary: '' });
  const scenes = [
    [
      'home',
      'Home',
      `<h1>${S.lines.map((l) => `<span>${l}</span>`).join('')}</h1><p class="job">${S.role}</p><p class="aim">${S.focus}</p>`,
    ],
    ['about', 'About', `<h2>About</h2><p class="lead">${S.about[0]}</p><p class="mu">${S.about[1]}</p>`],
    [
      'ml',
      'Machine Learning',
      field('Machine Learning', 'Models that learn patterns from data, then draw the line between one group and another.'),
    ],
    ['dl', 'Deep Learning', field('Deep Learning', 'Many layers of simple units. Each layer builds on what the one before it found.')],
    [
      'nlp',
      'NLP',
      field(
        'Natural Language Processing (NLP)',
        'Reading a sentence and pulling out what it means: the action, the thing, the place and the time.',
      ),
    ],
    ['cv', 'Computer Vision', field('Computer Vision', 'Turning pixels into objects a machine can find and name.')],
    ['gen', 'Generative AI', field('Generative AI', 'Describe it in words, and the model shapes noise into something new.')],
    ['agentic', 'Agentic AI', field('Agentic AI', 'Give it a goal. It plans the steps, picks its tools and checks its own work.')],
    [
      'projects',
      'Projects',
      `<div class="out"><h2>Projects</h2><p class="lead">What I am building.</p><button class="btn" id="door">Open projects</button></div>
<div class="in"><div class="top"><h2>Projects</h2><button class="btn quiet" id="shut">Close</button></div><div class="wg" id="wg">${slots.map((p) => `<button class="w"><b>${p.name}</b><span>${p.status}</span><i class="blank">${p.summary || (wait && p.name !== 'Next project' ? 'Content to be added' : '')}</i></button>`).join('')}<button class="go" id="gp" aria-label="Previous project"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3 6 9l6 6"/></svg></button><button class="go" id="gn" aria-label="Next project"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m6 3 6 6-6 6"/></svg></button></div></div>`,
    ],
    [
      'education',
      'Education',
      `<div class="pair"><div><h2>${S.education.title}</h2><p>${tba([S.education.place, S.education.years].filter(Boolean).join(', '), 'Institution, degree and dates to be added')}</p></div>${some(S.certificates.length, `<div><h2 class="small">Certificates</h2><ul class="certs">${S.certificates.map((c) => `<li>${c.link ? `<a href="${c.link}" target="_blank" rel="noopener">${c.name}</a>` : c.name}<span class="mu">${[c.issuer, c.date].filter(Boolean).join(', ')}</span></li>`).join('')}</ul></div>`)}${some(wait && !S.certificates.length, '<div><h2 class="small">No certifications listed yet</h2><p class="mu">Each one will show its issuer, its date and a link to verify it.</p></div>')}</div>`,
    ],
    [
      'blog',
      'Blog',
      `<h2>Technical blog</h2><div class="rows">${S.posts.map((p, i) => `<button data-page="${i}" aria-pressed="${!i}"><b>${p[0]}</b><span class="mu">${p[1]}</span></button>`).join('')}</div>${some(S.postNote, `<p class="mu">${S.postNote}</p>`)}`,
    ],
    [
      'resume',
      'CV',
      `<h2>CV</h2><dl class="sheet"><dt>Name</dt><dd>${S.name}</dd><dt>Focus</dt><dd>${S.focus}</dd><dt>Education</dt><dd>${S.education.title}</dd><dt>Projects</dt><dd>${S.projects.map((p) => p.name + ', ' + p.status.toLowerCase()).join('<br>')}</dd></dl>${some(S.cvPdf, `<a class="btn" href="${S.cvPdf}" target="_blank" rel="noopener">Open the PDF</a>`)}${some(wait && !S.cvPdf, `<p class="mu">The PDF will be linked here once it is supplied. This page already carries the same facts.</p>`)}`,
    ],
    [
      'contact',
      'Contact',
      `<div class="say"><h2>Find me here</h2><button class="btn quiet" data-say>Say hello</button></div><div class="lks">${links.map((l) => `<a class="lk" ${target(l)} data-app="${l[0]}"><svg viewBox="0 0 24 24" aria-hidden="true">${icon[l[0]]}</svg><b>${l[0]}</b><span>${l[1] ? shown(l[1]) : l[2]}</span></a>`).join('')}</div>`,
    ],
  ].filter((q) => q[0] !== 'blog' || S.showBlog);
  const PROJECTS = scenes.findIndex((q) => q[0] === 'projects');

  $('#app').innerHTML = scenes.map((s) => `<section class="scene" id="${s[0]}" aria-label="${s[1]}">${s[2]}</section>`).join('');
  $('#reel').innerHTML = scenes.map((s, i) => `<li><button data-i="${i}" aria-label="${s[1]}"><span>${s[1]}</span></button></li>`).join('');

  let cur = 0,
    gl = null;
  /* ---------- 3D ----------
   Each scene owns a group, a camera position (at), a place the camera arrives
   from (from), its lights, and set(t): t runs 0 to 1 as the scene plays.
   idle(ms) keeps a scene gently alive once it has settled. */
  const start = () => {
    const T = THREE,
      R = new T.WebGLRenderer({ canvas: $('#gl'), antialias: true, powerPreference: 'low-power' });
    R.shadowMap.enabled = true;
    R.shadowMap.type = T.PCFSoftShadowMap;
    R.shadowMap.autoUpdate = false;
    R.outputEncoding = T.sRGBEncoding;
    R.toneMapping = T.ACESFilmicToneMapping;
    R.toneMappingExposure = 1.15;
    const W = new T.Scene();
    W.background = new T.Color('#0C0B10');
    W.fog = new T.Fog('#0C0B10', 12, 46);
    const cam = new T.PerspectiveCamera(38, 1, 0.1, 120),
      V = (x, y, z) => new T.Vector3(x, y, z),
      box = (w, h, d) => new T.BoxGeometry(w, h, d);
    let sd = 11;
    const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647,
      mix = (a, b, t) => a + (b - a) * t,
      clamp = (t) => Math.max(0, Math.min(1, t)),
      part = (t, a, b) => {
        t = clamp((t - a) / (b - a));
        return t * t * (3 - 2 * t);
      };
    const std = (color, roughness = 0.62, o = {}) => new T.MeshStandardMaterial({ color, roughness, ...o }),
      lum = (color, opacity = 1) =>
        new T.MeshBasicMaterial({
          color,
          toneMapped: false,
          transparent: opacity < 1,
          opacity,
          depthWrite: opacity >= 1,
          side: T.DoubleSide,
        });
    const stone = std('#4a3a60', 0.62, { metalness: 0.1 }),
      dark = std('#241a33', 0.85),
      pale = std('#e9e3f8', 0.7),
      violet = std('#8a63e8', 0.35, { emissive: '#4a2a94', emissiveIntensity: 0.5 }),
      white = lum('#F5F3FF');
    let G;
    const put = (m, x = 0, y = 0, z = 0, ry = 0, rz = 0) => {
        m.position.set(x, y, z);
        m.rotation.y = ry;
        m.rotation.z = rz;
        G.add(m);
        return m;
      },
      solid = (g, m, ...p) => {
        const k = put(new T.Mesh(g, m), ...p);
        k.castShadow = k.receiveShadow = true;
        return k;
      },
      glow = (g, m, ...p) => put(new T.Mesh(g, m), ...p);
    const halo = (() => {
      const c = document.createElement('canvas');
      c.width = c.height = 256;
      const x = c.getContext('2d'),
        g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
      g.addColorStop(0, 'rgba(150,105,255,.8)');
      g.addColorStop(0.3, 'rgba(92,52,190,.36)');
      g.addColorStop(1, 'rgba(50,30,72,0)');
      x.fillStyle = g;
      x.fillRect(0, 0, 256, 256);
      return new T.CanvasTexture(c);
    })();
    const aura = (x, y, z, s, o = 1) => {
      const k = put(
        new T.Sprite(
          new T.SpriteMaterial({ map: halo, blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: o, fog: false }),
        ),
        x,
        y,
        z,
      );
      k.scale.set(s, s, 1);
      return k;
    };
    const rod = (a, b, q, m) => {
      const d = b.clone().sub(a),
        k = new T.Mesh(new T.CylinderGeometry(q, q, d.length(), 6), m);
      k.position.copy(a).addScaledVector(d, 0.5);
      k.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
      G.add(k);
      return k;
    };
    const sign = (text, w, h, bg, px) => {
      const c = document.createElement('canvas');
      c.width = w * 200;
      c.height = h * 200;
      const x = c.getContext('2d');
      x.fillStyle = bg;
      x.fillRect(0, 0, c.width, c.height);
      x.fillStyle = '#170d25';
      x.font = `400 ${px}px Antonio, "Arial Narrow", sans-serif`;
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText(text, c.width / 2, c.height * 0.54);
      const t = new T.CanvasTexture(c);
      t.encoding = T.sRGBEncoding;
      t.anisotropy = 8;
      return t;
    };
    const many = (g, m, n) => {
      const k = new T.InstancedMesh(g, m, n);
      k.castShadow = k.receiveShadow = true;
      k.frustumCulled = false;
      G.add(k);
      return k;
    };
    const M = new T.Matrix4(),
      Q = new T.Quaternion(),
      E = new T.Euler(),
      C = new T.Color(),
      one = V(1, 1, 1);
    /* One set of lamps is re-aimed for each scene, so nothing recompiles on the way. */
    W.add(new T.Mesh(new T.PlaneGeometry(160, 160).rotateX(-Math.PI / 2), dark));
    W.children[0].receiveShadow = true;
    W.add(new T.HemisphereLight('#8a72bd', '#120d1a', 0.42));
    const lamp = () => {
        const l = new T.SpotLight('#cbb8ff', 0, 60, 0.6, 0.75, 1);
        l.castShadow = true;
        l.shadow.mapSize.set(1024, 1024);
        l.shadow.bias = -0.0006;
        l.shadow.radius = 5;
        W.add(l, l.target);
        return l;
      },
      lamps = [lamp(), lamp()];
    const bulb = new T.PointLight('#c3abff', 0, 17, 1.4);
    bulb.position.set(0, 2.2, 0);
    bulb.castShadow = true;
    bulb.shadow.mapSize.set(512, 512);
    bulb.shadow.bias = -0.004;
    W.add(bulb);
    const off = [0, 10, 0, 0, 0, 0, 0, 0.5];
    const light = (L, k = 1) => {
      lamps.forEach((l, i) => {
        const q = L[i] || off;
        l.position.set(q[0], q[1], q[2]);
        l.target.position.set(q[3], q[4], q[5]);
        l.intensity = q[6] * k;
        l.angle = q[7];
        l.color.set(q[8] || '#cbb8ff');
      });
      bulb.intensity = L.bulb || 0;
    };

    const D = {
      /* Mixed spheres roll into two groups, then a wall of light rises between them. Camera drops from overhead. */
      ml: {
        at: [
          [-6.5, 7.8, 12.5],
          [-1.9, -0.3, 1.4],
        ],
        from: [
          [0, 19, 1],
          [0, 0, 0],
        ],
        w: 14,
        y: 1,
        ms: 3200,
        l: [
          [5, 12, -6, 0, 0, 0, 2.7, 0.62],
          [-8, 9, 8, 0, 0, 0, 0.9, 0.6, '#a78bfa'],
        ],
        build() {
          const cz = (x) => 1.5 * Math.sin(x * 0.55),
            P = [[], []];
          for (let i = 0; i < 78; i++) {
            const c = i % 2 ? 1 : -1,
              x = mix(-6.2, 6.2, r());
            P[i % 2].push([mix(-6, 6, r()), mix(-5, 5, r()), x, cz(x) + c * mix(0.9, 4.4, r()), 0.2 + r() * 0.13, r() * 0.25]);
          }
          const g = new T.SphereGeometry(1, 24, 18),
            I = [many(g, pale, 39), many(g, violet, 39)];
          const pg = new T.PlaneGeometry(14, 2.3, 70, 1),
            p = pg.attributes.position;
          for (let i = 0; i < p.count; i++) {
            p.setZ(i, cz(p.getX(i)));
            p.setY(i, p.getY(i) + 1.15);
          }
          const wall = glow(pg, lum('#A78BFA', 0.36));
          const line = () => {
              const pts = [];
              for (let x = -7; x <= 7.01; x += 0.25) pts.push(V(x, 0, cz(x)));
              return glow(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 90, 0.03, 6), lum('#e6dcff'));
            },
            lo = line(),
            hi = line();
          lo.position.y = 0.03;
          aura(0, 2, -7, 18, 0.45);
          this.set = (t) => {
            I.forEach((m, k) => {
              P[k].forEach((q, i) => {
                const s = part(t, q[5] * 0.5, 0.5 + q[5] * 0.5);
                M.makeScale(q[4], q[4], q[4]).setPosition(mix(q[0], q[2], s), q[4], mix(q[1], q[3], s));
                m.setMatrixAt(i, M);
              });
              m.instanceMatrix.needsUpdate = true;
            });
            const u = Math.max(0.001, part(t, 0.62, 1));
            wall.scale.y = u;
            hi.position.y = 2.3 * u;
            wall.visible = lo.visible = hi.visible = t > 0.62;
          };
        },
      },
      /* A signal passes from layer to layer. Camera flies alongside, first layer to last. */
      dl: {
        at: [
          [-6.5, 4.6, 14],
          [-2.3, 2.1, 0],
        ],
        from: [
          [-12, 4, 3.4],
          [-3, 3.6, 0],
        ],
        w: 13.6,
        y: 3.6,
        ms: 3000,
        l: [[0, 13, 7, 0, 2, 0, 1.8, 0.7]],
        build() {
          const N = [4, 6, 8, 6, 3].map((n, i) =>
            Array.from({ length: n }, (_, j) => {
              const c = n > 5 ? 2 : 1,
                w = n / c;
              return V((i - 2) * 3.1, 3.6 + ((j % w) - (w - 1) / 2) * 1.35, (Math.floor(j / w) - (c - 1) / 2) * 2.3);
            }),
          );
          const lit = N.map(() => lum('#ffffff')),
            wire = N.map(() => lum('#ffffff')),
            dim = lum('#5a4380'),
            A = [];
          const g = new T.SphereGeometry(0.36, 28, 20),
            a = new T.Color('#4a3a60'),
            b = new T.Color('#f0eaff'),
            c = new T.Color('#4d3972'),
            d = new T.Color('#cdbbff');
          N.forEach((l, i) => {
            A[i] = [];
            if (i < 4)
              l.forEach((p, u) =>
                N[i + 1].forEach((q, v) => {
                  const on = (u * 3 + v * 5 + i) % 4 === 0;
                  rod(p, q, on ? 0.024 : 0.009, on ? wire[i] : dim);
                }),
              );
            l.forEach((p, j) => {
              const on = (j * 2 + i) % 3 !== 1;
              solid(g, on ? lit[i] : stone, p.x, p.y, p.z);
              if (on) A[i].push(aura(p.x, p.y, p.z, 1.9, 0));
            });
          });
          aura(0, 4, -7, 20, 0.45);
          const paint = (f) =>
            N.forEach((_, i) => {
              const e = f(i),
                w = f(i + 0.5);
              lit[i].color.lerpColors(a, b, e);
              wire[i].color.lerpColors(c, d, w);
              A[i].forEach((s) => (s.material.opacity = 0.6 * e));
            });
          this.set = (t) => paint((i) => part(t * 5.6 - i, 0, 1));
          this.idle = (m) => {
            const h = ((m / 650) % 8) - 1.5;
            paint((i) => 0.5 + 0.5 * Math.exp(-((i - h) ** 2) * 1.4));
          };
        },
      },
      /* Flat pixels rise into an eye and a detection frame closes on it. Camera pulls back from the pixels. */
      cv: {
        at: [
          [-4.4, 3.4, 15.2],
          [-2.8, 2.1, 0],
        ],
        from: [
          [0.4, 3.6, 3.6],
          [0, 3.55, 0],
        ],
        w: 11,
        y: 3.55,
        ms: 3200,
        l: [[-8, 9, 9, 0, 3, 0, 2.1, 0.5]],
        build() {
          const w = 46,
            h = 26,
            s = 0.235,
            P = [],
            a = new T.Color('#1c132b');
          for (let j = 0; j < h; j++)
            for (let i = 0; i < w; i++) {
              const u = i - (w - 1) / 2,
                o = j - (h - 1) / 2,
                x = u / 21,
                y = o / 11,
                lid = 0.95 * (1 - Math.abs(x) ** 2.1),
                d = Math.hypot(u, o),
                inn = Math.abs(y) < lid && Math.abs(x) < 1,
                spark = Math.hypot(u - 1.7, o - 2.1) < 1.5;
              let v = 0.14 + r() * 0.05;
              if (inn) v = 0.86;
              if (inn && d < 8) v = 0.45 + 0.12 * Math.sin(Math.atan2(o, u) * 9);
              if (inn && d < 3.8) v = 0.6;
              if (spark) v = 1;
              if (Math.abs(Math.abs(y) - lid) < 0.1 && Math.abs(x) < 1) v = 0.62;
              const col =
                inn && d < 3.8 && !spark ? new T.Color('#07050b') : a.clone().lerp(new T.Color(v > 0.7 ? '#efe9ff' : '#8f63f5'), v);
              P.push([u * s, 3.55 + o * s, v, col, a.clone().lerp(new T.Color('#8f63f5'), r() * 0.7), d / 26]);
            }
          const I = many(box(s * 0.9, s * 0.9, 1), std('#ffffff', 0.6), P.length),
            l = lum('#ffffff'),
            F = [];
          for (const x of [-1, 1])
            for (const y of [-1, 1]) {
              const k = new T.Group();
              for (const [bw, bh] of [
                [0.95, 0.1],
                [0.1, 0.95],
              ]) {
                const b = new T.Mesh(box(bw, bh, 0.1), l);
                b.position.set((-x * (bw - 0.1)) / 2, (-y * (bh - 0.1)) / 2, 0);
                k.add(b);
              }
              G.add(k);
              F.push([k, x, y]);
            }
          aura(0, 3.5, -4, 19, 0.5);
          this.set = (t) => {
            P.forEach((p, i) => {
              const e = part(t, p[5] * 0.5, 0.32 + p[5] * 0.5),
                q = 0.12 + p[2] * 1.15 * e;
              M.makeScale(1, 1, q).setPosition(p[0], p[1], q / 2);
              I.setMatrixAt(i, M);
              I.setColorAt(i, C.copy(p[4]).lerp(p[3], e));
            });
            I.instanceMatrix.needsUpdate = I.instanceColor.needsUpdate = true;
            const e = part(t, 0.62, 1),
              k = mix(4.4, 2.25, e);
            F.forEach(([g, x, y]) => {
              g.position.set(x * k, 3.55 + y * Math.min(k, 3.4), 1.75);
              g.visible = t > 0.55;
            });
          };
        },
      },
      /* A carved brain with signals firing across it. open(k) charges it, parts the two
   halves and lets the light out; the project widgets come from that light. */
      projects: {
        at: [
          [-11.6, 5.4, 5.6],
          [-1, 2.1, -2.3],
        ],
        from: [
          [10, 4, 10],
          [0, 3, 0],
        ],
        w: 7.6,
        y: 3.3,
        ms: 2800,
        openMs: 1800,
        l: [
          [-7, 10, 8, 0, 3, 0, 2.1, 0.42],
          [7, 8, -8, 0, 3, 0, 2.6, 0.5, '#a78bfa'],
        ],
        flat: [3.4, 14],
        inside: [
          [0, 3.4, 14],
          [0, 3.4, 0],
        ],
        build() {
          const skin = std('#ffffff', 0.5, { vertexColors: true, metalness: 0.05 }),
            lo = new T.Color('#1d1230'),
            hi = new T.Color('#8f78b8'),
            c = new T.Color(),
            halves = [],
            N = [];
          /* Folds: a warped wave gives winding ridges with narrow grooves between them. */
          const fold = (x, y, z) => {
            const a =
              3.4 * (y + z * 0.35) +
              2.7 * Math.sin(2.9 * z + 2.3 * x + 0.6) +
              2.4 * Math.sin(3.6 * y - 3.1 * z + 1.4 * Math.sin(3.3 * x + z) + 2) +
              1.7 * Math.sin(4.8 * x + 3.9 * z - 2.4 * y);
            return 1 - Math.pow(1 - Math.abs(Math.sin(a)), 2.6);
          };
          const shape = (s, x, y, z) => {
            const g = fold(x * s + (s > 0 ? 0.4 : 0), y, z),
              q = 1 + 0.085 * (g - 1),
              X = Math.max(0, x);
            let Y = y * (y < 0 ? 0.74 : 0.98);
            if (z < 0 && y < 0) Y *= 1 - 0.18 * z;
            return [g, [s * (0.05 + X * 1.62 * q), Y * 2.02 * q, z * 2.55 * q * (1 - 0.1 * Math.max(0, z))]];
          };
          for (const s of [-1, 1]) {
            const q = new T.Group(),
              g = new T.SphereGeometry(1, 220, 150);
            g.rotateX(Math.PI / 2);
            const p = g.attributes.position,
              col = new Float32Array(p.count * 3);
            for (let i = 0; i < p.count; i++) {
              const x = p.getX(i) * s,
                y = p.getY(i),
                z = p.getZ(i),
                [f, v] = shape(s, x, y, z);
              p.setXYZ(i, ...v);
              c.copy(lo)
                .lerp(hi, x <= 0.02 ? 0.12 : f)
                .toArray(col, i * 3);
            }
            g.setAttribute('color', new T.BufferAttribute(col, 3));
            g.computeVertexNormals();
            const m = new T.Mesh(g, skin);
            q.add(m);
            const cb = new T.SphereGeometry(1, 60, 60),
              cp = cb.attributes.position,
              cc = new Float32Array(cp.count * 3);
            for (let i = 0; i < cp.count; i++) {
              const y = cp.getY(i),
                w = Math.abs(Math.sin(y * 13)),
                k = 1 + 0.05 * (w - 1),
                x = cp.getX(i);
              cp.setXYZ(i, s * (0.05 + Math.max(0, x * s) * 1.12 * k), y * 0.62 * k - 1.42, cp.getZ(i) * 0.85 * k - 1.5);
              c.copy(lo)
                .lerp(hi, 0.15 + w * 0.65)
                .toArray(cc, i * 3);
            }
            cb.setAttribute('color', new T.BufferAttribute(cc, 3));
            cb.computeVertexNormals();
            q.add(new T.Mesh(cb, skin));
            q.traverse((o) => {
              o.castShadow = o.receiveShadow = true;
            });
            q.position.y = 3.35;
            G.add(q);
            halves.push([q, s]);
            /* Neurons sit on the ridges; near ones are wired together. */
            const P = [];
            let guard = 0;
            while (P.length < 34 && guard++ < 4000) {
              const u = r() * 2 - 1,
                a = r() * 6.283,
                k = Math.sqrt(1 - u * u),
                x = k * Math.cos(a),
                y = k * Math.sin(a),
                z = u;
              if (x < 0.18 || y < -0.45) continue;
              const [f, v] = shape(s, x, y, z);
              if (f < 0.9) continue;
              const n = V(...v).multiplyScalar(1.035);
              if (P.every((o) => o.distanceTo(n) > 0.62)) P.push(n);
            }
            const pts = [];
            P.forEach((a, i) =>
              P.forEach((b, j) => {
                if (j > i && a.distanceTo(b) < 1.15) {
                  const m = a.clone().add(b).multiplyScalar(0.5).multiplyScalar(1.05);
                  const cv = new T.QuadraticBezierCurve3(a, m, b).getPoints(8);
                  for (let t = 0; t < 8; t++) pts.push(cv[t], cv[t + 1]);
                }
              }),
            );
            q.add(
              new T.LineSegments(
                new T.BufferGeometry().setFromPoints(pts),
                new T.LineBasicMaterial({ color: '#cbb8ff', transparent: true, opacity: 0.55, toneMapped: false }),
              ),
            );
            const I = new T.InstancedMesh(new T.SphereGeometry(1, 12, 10), lum('#f3edff'), P.length);
            I.frustumCulled = false;
            q.add(I);
            N.push([I, P, P.map(() => r() * 6.283)]);
          }
          const ring = glow(new T.TorusGeometry(2.7, 0.03, 8, 120).rotateX(Math.PI / 2), lum('#a78bfa'), 0, 0.05, 0),
            floor = aura(0, 0.4, 0, 9, 0.35),
            back = aura(0, 3.6, -4, 13, 0.5),
            core = aura(0, 3.4, 0.4, 3, 0),
            burst = aura(0, 3.4, -1, 18, 0);
          let charge = 0;
          const fire = (m) =>
            N.forEach(([I, P, h]) => {
              P.forEach((p, i) => {
                const w = Math.pow(0.5 + 0.5 * Math.sin(m / 420 + h[i] + p.z * 1.6), 6),
                  z = 0.035 + 0.075 * Math.max(w, charge);
                M.makeScale(z, z, z).setPosition(p.x, p.y, p.z);
                I.setMatrixAt(i, M);
              });
              I.instanceMatrix.needsUpdate = true;
            });
          fire(0);
          let far = 5.6;
          this.plan = () => {
            far = Math.min(5.9, Math.max(2.9, Math.tan((cam.fov * Math.PI) / 360) * 14 * cam.aspect * 0.8));
          };
          this.open = (k) => {
            charge = part(k, 0, 0.22) * (1 - part(k, 0.55, 0.9));
            const e = part(k, 0.2, 0.95),
              b = part(k, 0.2, 0.5);
            halves.forEach(([q, s]) => {
              q.position.set(s * mix(0, far, e), 3.35 + 0.25 * e, mix(0, -1.6, e));
              q.rotation.set(0, -s * mix(0, 1.15, e), s * mix(0, -0.12, e));
            });
            core.material.opacity = Math.min(1, charge * 0.9 + b) * (1 - part(k, 0.75, 1) * 0.6);
            core.scale.setScalar(mix(2.5, 11, b));
            burst.material.opacity = 0.8 * b * (1 - part(k, 0.7, 1) * 0.35);
            back.material.opacity = 0.5;
            ring.scale.setScalar(mix(1, 1.9, e));
          };
          this.set = () => {};
          this.idle = (m) => fire(m);
          /* A plain shape around the brain, never drawn, tells whether the pointer is on it. */
          const skull = new T.Mesh(new T.SphereGeometry(1, 24, 16), dark),
            ray = new T.Raycaster();
          skull.scale.set(1.75, 1.95, 2.65);
          skull.position.y = 3.3;
          skull.updateMatrixWorld();
          this.hit = (x, y) => {
            ray.setFromCamera({ x: (x / innerWidth) * 2 - 1, y: 1 - (y / innerHeight) * 2 }, cam);
            return ray.intersectObject(skull).length ? 0 : -1;
          };
        },
      },
      resume: {
        at: [
          [-5.4, 2.6, 11.2],
          [-2.7, 1.8, 0],
        ],
        from: [
          [-1, 2.8, 7.5],
          [0, 2.7, 0],
        ],
        w: 6.6,
        lift: 0.19,
        y: 2.7,
        l: [[-4, 11, 6, 0, 2, 0, 1.7, 0.32]],
        build() {
          const c = document.createElement('canvas');
          c.width = 768;
          c.height = 1086;
          const x = c.getContext('2d');
          x.fillStyle = '#ece7f8';
          x.fillRect(0, 0, 768, 1086);
          x.fillStyle = '#1c1228';
          let y = 130;
          const w = (t, f, g) => {
            x.font = f;
            x.fillText(t, 70, y);
            y += g;
          };
          w('Ahmed Abdul Maqsoud', '600 54px Arial', 62);
          w('Hassan', '600 54px Arial', 56);
          w(S.role, '32px Arial', 110);
          for (const [h, b] of [
            ['Focus', ['Machine learning, deep learning', 'and agentic AI']],
            ['Education', [S.education.title]],
            ['Projects', S.projects.map((p) => p.name + ', ' + p.status.toLowerCase())],
          ]) {
            x.fillRect(70, y - 44, 628, 2);
            w(h, '600 32px Arial', 50);
            b.forEach((l) => w(l, '32px Arial', 44));
            y += 60;
          }
          const t = new T.CanvasTexture(c);
          t.encoding = T.sRGBEncoding;
          t.anisotropy = 8;
          solid(box(3.3, 4.67, 0.06), [pale, pale, pale, pale, std('#ffffff', 0.7, { map: t }), pale], 0, 2.75, 0, -0.36);
          aura(0, 3, -4, 13, 0.45);
        },
      },
    };

    const rbox = (w, h, d, q = 0.2, b = 0.06) => {
      const s = new T.Shape(),
        x = -w / 2 + b,
        y = -h / 2 + b,
        W = w - 2 * b,
        H = h - 2 * b,
        R = Math.min(q, W / 2, H / 2);
      s.moveTo(x + R, y);
      s.lineTo(x + W - R, y);
      s.quadraticCurveTo(x + W, y, x + W, y + R);
      s.lineTo(x + W, y + H - R);
      s.quadraticCurveTo(x + W, y + H, x + W - R, y + H);
      s.lineTo(x + R, y + H);
      s.quadraticCurveTo(x, y + H, x, y + H - R);
      s.lineTo(x, y + R);
      s.quadraticCurveTo(x, y, x + R, y);
      const g = new T.ExtrudeGeometry(s, {
        depth: d - 2 * b,
        bevelEnabled: true,
        bevelThickness: b,
        bevelSize: b,
        bevelSegments: 4,
        curveSegments: 10,
      });
      g.translate(0, 0, -(d - 2 * b) / 2);
      return g;
    };
    const paper = (w, h, f) => {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const x = c.getContext('2d', { willReadFrequently: true });
      f && f(x, w, h);
      const t = new T.CanvasTexture(c);
      t.encoding = T.sRGBEncoding;
      t.anisotropy = 8;
      return [t, x, c];
    };
    const flat = (map, w, h, ...p) =>
      glow(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map, toneMapped: false, transparent: true }), ...p);
    const text = (x, t, px, cx, cy, col) => {
      x.font = `400 ${px}px Antonio, "Arial Narrow", sans-serif`;
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillStyle = col;
      x.fillText(t, cx, cy);
    };
    const D2 = {
      /* A sentence in a speech bubble; each phrase is matched to what it means. */
      nlp: {
        at: [
          [-4.8, 3, 18.4],
          [-2.7, 1.55, 0],
        ],
        from: [
          [-1, 4.6, 6.5],
          [0, 4.6, 0],
        ],
        w: 12.6,
        y: 3.4,
        ms: 4200,
        l: [
          [-4, 11, 10, 0, 3, 0, 2, 0.6],
          [6, 8, -7, 0, 2, 0, 1.4, 0.6, '#a78bfa'],
        ],
        build() {
          const B = new T.Group();
          G.add(B);
          B.position.set(0, 5.1, 0);
          const b = new T.Mesh(rbox(12, 2.3, 0.8, 0.75, 0.12), stone);
          const tail = new T.Mesh(new T.ConeGeometry(0.62, 1.25, 4, 1), stone);
          tail.rotation.set(0, Math.PI / 4, 0);
          tail.scale.z = 0.6;
          tail.position.set(-4.7, -1.45, 0);
          tail.rotation.x = Math.PI;
          [b, tail].forEach((m) => {
            m.castShadow = m.receiveShadow = true;
            B.add(m);
          });
          const P = [
            ['Book', 'Action', 2],
            ['a table', 'Thing', 2.75],
            ['in Cairo', 'Place', 3],
            ['tomorrow', 'Time', 3.1],
          ];
          let x = -5.62;
          const K = P.map(([t, l, w], i) => {
            const cx = x + w / 2;
            x += w + 0.13;
            const face = (on) =>
              paper(w * 150, 190, (c, W, H) => {
                text(c, t, 118, W / 2, H * 0.54, on ? '#170d25' : '#f5f3ff');
              })[0];
            const chip = new T.Mesh(
              rbox(w - 0.08, 1.35, 0.34, 0.26, 0.06),
              std('#A78BFA', 0.45, { emissive: '#7d5ae0', emissiveIntensity: 0.35 }),
            );
            chip.castShadow = true;
            chip.position.set(cx, 0, 0.42);
            B.add(chip);
            const wt = new T.Mesh(
                new T.PlaneGeometry(w, 1.27),
                new T.MeshBasicMaterial({ map: face(0), transparent: true, toneMapped: false }),
              ),
              dk = new T.Mesh(
                new T.PlaneGeometry(w, 1.27),
                new T.MeshBasicMaterial({ map: face(1), transparent: true, toneMapped: false }),
              );
            wt.position.set(cx, 0, 0.43);
            dk.position.set(cx, 0, 0.61);
            B.add(wt, dk);
            const g = new T.Group(),
              tile = new T.Mesh(rbox(2.3, 1.25, 0.4, 0.24, 0.06), pale);
            tile.castShadow = tile.receiveShadow = true;
            g.add(tile);
            const tx = new T.Mesh(
              new T.PlaneGeometry(2.3, 1.25),
              new T.MeshBasicMaterial({
                map: paper(345, 188, (c, W, H) => text(c, l, 96, W / 2, H * 0.54, '#321E48'))[0],
                transparent: true,
                toneMapped: false,
              }),
            );
            tx.position.z = 0.21;
            g.add(tx);
            G.add(g);
            const wire = glow(new T.CylinderGeometry(0.035, 0.035, 1, 8).translate(0, -0.5, 0), lum('#cdb9ff'), cx, 4.42, 0.42),
              dot = glow(new T.SphereGeometry(0.12, 16, 12), white, cx, 4.4, 0.42);
            return { cx, chip, wt, dk, g, wire, dot, lx: (i - 1.5) * 2.95 };
          });
          aura(0, 4.6, -5, 22, 0.5);
          this.set = (t) => {
            const e = part(t, 0, 0.16);
            B.scale.setScalar(mix(0.6, 1, e));
            B.position.y = mix(4.4, 5.1, e);
            K.forEach((k, i) => {
              const a = part(t, 0.1 + i * 0.07, 0.2 + i * 0.07),
                o = part(t, 0.42 + i * 0.1, 0.52 + i * 0.1),
                q = part(t, 0.48 + i * 0.1, 0.62 + i * 0.1);
              k.wt.material.opacity = a * (1 - o);
              k.dk.material.opacity = o;
              k.chip.scale.set(1, Math.max(0.001, o), Math.max(0.001, o));
              k.chip.visible = k.dk.visible = o > 0.01;
              k.wire.visible = k.dot.visible = k.g.visible = q > 0.01;
              const tx = k.lx,
                ty = 2.15,
                dx = tx - k.cx,
                dy = 4.42 - ty - 0.6;
              k.wire.scale.y = Math.max(0.001, q * Math.hypot(dx, dy));
              k.wire.rotation.z = Math.atan2(dx, dy);
              k.dot.position.set(k.cx + dx * q, 4.42 - dy * q, 0.42);
              k.g.position.set(tx, ty, 0.1);
              k.g.rotation.x = mix(-1.6, 0, part(t, 0.56 + i * 0.1, 0.7 + i * 0.1));
              k.g.scale.setScalar(Math.max(0.001, part(t, 0.54 + i * 0.1, 0.66 + i * 0.1)));
            });
          };
          this.idle = (m) => {
            const h = (m / 1400) % 4.6;
            K.forEach((k, i) => {
              const z = Math.max(0, 1 - Math.abs(h - i - 0.5) * 2);
              k.chip.material.emissiveIntensity = 0.35 + z * 0.6;
              k.dot.scale.setScalar(1 + z * 0.7);
            });
          };
        },
      },
      /* A typed request; noise clears into a picture, then the picture gains real depth. */
      gen: {
        at: [
          [-5.6, 3.6, 17.2],
          [-3.1, 2.15, 0],
        ],
        from: [
          [0, 4.4, 8.6],
          [0, 4.2, 0],
        ],
        w: 9.6,
        y: 3.7,
        ms: 5200,
        l: [
          [-5, 11, 9, 0, 3, 0, 1.9, 0.55],
          [7, 8, -7, 0, 2, 0, 1.5, 0.6, '#a78bfa'],
        ],
        build() {
          const w = 384,
            h = 240,
            FW = 8.4,
            FH = 5.25,
            cy = 4.45;
          let sd2 = 5;
          const q = () => (sd2 = (sd2 * 16807) % 2147483647) / 2147483647;
          const ridge = (x, base, amp, f, s, col, to) => {
            const y = (i) =>
              base -
              amp * (0.55 * Math.abs(Math.sin(i * f + s)) + 0.3 * Math.abs(Math.sin(i * f * 2.3 + s * 2)) + 0.15 * Math.sin(i * f * 6 + s));
            const g = x.createLinearGradient(0, base - amp, 0, h);
            g.addColorStop(0, col);
            g.addColorStop(1, to);
            x.fillStyle = g;
            x.beginPath();
            x.moveTo(0, h);
            for (let i = 0; i <= w; i += 2) x.lineTo(i, y(i));
            x.lineTo(w, h);
            x.fill();
          };
          const L = [
            (x) => {
              const g = x.createLinearGradient(0, 0, 0, h);
              g.addColorStop(0, '#1a0f33');
              g.addColorStop(0.6, '#6b45b0');
              g.addColorStop(1, '#d9b8f5');
              x.fillStyle = g;
              x.fillRect(0, 0, w, h);
              x.fillStyle = '#fff';
              for (let i = 0; i < 70; i++) {
                x.globalAlpha = 0.3 + q() * 0.7;
                x.fillRect(q() * w, q() * h * 0.5, 1.4, 1.4);
              }
              x.globalAlpha = 1;
            },
            (x) => {
              const g = x.createRadialGradient(262, 72, 20, 262, 72, 88);
              g.addColorStop(0, 'rgba(245,235,255,.75)');
              g.addColorStop(1, 'rgba(245,235,255,0)');
              x.fillStyle = g;
              x.fillRect(150, 0, 234, 170);
              x.fillStyle = '#fdf8ff';
              x.beginPath();
              x.arc(262, 72, 33, 0, 7);
              x.fill();
              x.fillStyle = 'rgba(190,165,225,.45)';
              for (const [a, b, c] of [
                [252, 62, 7],
                [272, 82, 9],
                [268, 58, 4],
              ]) {
                x.beginPath();
                x.arc(a, b, c, 0, 7);
                x.fill();
              }
            },
            (x) => ridge(x, 168, 86, 0.0175, 0.9, '#a98ad8', '#7e5bb8'),
            (x) => ridge(x, 192, 74, 0.021, 2.6, '#6c479f', '#472b74'),
            (x) => {
              const g = x.createLinearGradient(0, 184, 0, h);
              g.addColorStop(0, '#8f6bd0');
              g.addColorStop(1, '#2a1846');
              x.fillStyle = g;
              x.fillRect(0, 186, w, 54);
              x.fillStyle = 'rgba(253,248,255,.75)';
              for (let i = 0; i < 11; i++) {
                const u = 44 - i * 2.6 + Math.sin(i * 3) * 9;
                x.fillRect(262 - u / 2, 190 + i * 4.2, u, 1.7);
              }
            },
            (x) => {
              x.fillStyle = '#150a26';
              x.beginPath();
              x.moveTo(0, h);
              x.lineTo(0, 204);
              x.quadraticCurveTo(70, 206, 150, h);
              x.fill();
              x.beginPath();
              x.moveTo(w, h);
              x.lineTo(w, 212);
              x.quadraticCurveTo(330, 214, 290, h);
              x.fill();
              for (const [a, b, z] of [
                [14, 212, 62],
                [38, 214, 80],
                [62, 217, 54],
                [88, 222, 40],
                [364, 216, 58],
                [342, 220, 40],
              ])
                for (let k = 0; k < 4; k++) {
                  x.beginPath();
                  x.moveTo(a, b - z + k * z * 0.2);
                  x.lineTo(a - z * (0.1 + k * 0.055), b - z * 0.62 + k * z * 0.21);
                  x.lineTo(a + z * (0.1 + k * 0.055), b - z * 0.62 + k * z * 0.21);
                  x.fill();
                }
            },
          ];
          const [, fx, fc] = paper(w, h);
          const planes = L.map((f, i) => {
            const [t, , c] = paper(w * 2, h * 2, (x) => {
              x.scale(2, 2);
              f(x);
            });
            fx.drawImage(c, 0, 0, w, h);
            const p = flat(t, FW, FH, 0, cy, 0);
            p.renderOrder = i + 1;
            p.material.depthWrite = false;
            return p;
          });
          const goal = fx.getImageData(0, 0, w, h).data,
            [nt, nx] = paper(w, h),
            im = nx.createImageData(w, h),
            noise = new Uint8Array(w * h);
          for (let i = 0; i < noise.length; i++) noise[i] = r() * 255;
          /* Averages at three block sizes: the picture appears coarse first, then sharpens. */
          const small = [8, 24, 48].map((k) => {
            const c = document.createElement('canvas');
            c.width = k * 1.6;
            c.height = k;
            const x = c.getContext('2d');
            x.drawImage(fc, 0, 0, c.width, c.height);
            const b = document.createElement('canvas');
            b.width = w;
            b.height = h;
            const y = b.getContext('2d');
            y.drawImage(c, 0, 0, w, h);
            return y.getImageData(0, 0, w, h).data;
          });
          const screen = flat(nt, FW, FH, 0, cy, 0.02);
          screen.renderOrder = 20;
          let was = -1;
          const paint = (u) => {
            const k = Math.round(u * 60);
            if (k === was) return;
            was = k;
            const s = [...small, goal],
              a = clamp(u * 1.1) * 3,
              i = Math.min(2, a | 0),
              f = a - i,
              A = s[i],
              Bb = s[i + 1],
              n = Math.pow(1 - u, 1.25),
              d = im.data,
              sh = (k * 7919) % noise.length;
            for (let p = 0, o = 0; p < noise.length; p++, o += 4) {
              const z = noise[(p + sh) % noise.length];
              d[o] = (A[o] * (1 - f) + Bb[o] * f) * (1 - n) + (40 + z * 0.68) * n;
              d[o + 1] = (A[o + 1] * (1 - f) + Bb[o + 1] * f) * (1 - n) + (24 + z * 0.55) * n;
              d[o + 2] = (A[o + 2] * (1 - f) + Bb[o + 2] * f) * (1 - n) + (70 + z * 0.72) * n;
              d[o + 3] = 255;
            }
            nx.putImageData(im, 0, 0);
            nt.needsUpdate = true;
          };
          for (const [a, b, c, d] of [
            [FW + 0.7, 0.35, 0, cy + FH / 2 + 0.17],
            [FW + 0.7, 0.35, 0, cy - FH / 2 - 0.17],
          ])
            solid(box(a, b, 0.7), stone, c, d, -0.05);
          for (const z of [-1, 1]) solid(box(0.35, FH, 0.7), stone, z * (FW / 2 + 0.17), cy, -0.05);
          solid(box(FW, FH, 0.1), dark, 0, cy, -0.32);
          /* The request, typed letter by letter. */
          const ask = 'a lake under the full moon',
            [pt, px] = paper(1260, 150);
          let cnt = -1;
          const type = (n) => {
            if (n === cnt) return;
            cnt = n;
            px.fillStyle = '#f0eaff';
            px.fillRect(0, 0, 1260, 150);
            px.font = '400 84px Antonio, "Arial Narrow", sans-serif';
            px.textBaseline = 'middle';
            px.textAlign = 'left';
            px.fillStyle = '#1c1228';
            px.fillText(ask.slice(0, n), 50, 80);
            if (n < ask.length) px.fillRect(58 + px.measureText(ask.slice(0, n)).width, 34, 7, 84);
            px.fillStyle = '#7c52e0';
            px.beginPath();
            px.arc(1185, 75, 46, 0, 7);
            px.fill();
            px.strokeStyle = '#fff';
            px.lineWidth = 9;
            px.lineCap = px.lineJoin = 'round';
            px.beginPath();
            px.moveTo(1185, 98);
            px.lineTo(1185, 54);
            px.moveTo(1165, 73);
            px.lineTo(1185, 53);
            px.lineTo(1205, 73);
            px.stroke();
            pt.needsUpdate = true;
          };
          solid(rbox(FW + 0.7, 1.12, 0.5, 0.3, 0.06), pale, 0, 0.72, 0.5);
          flat(pt, FW + 0.3, ((FW + 0.3) * 150) / 1260, 0, 0.72, 0.76);
          aura(0, 4.5, -5, 19, 0.65);
          const depth = [0, 0.12, 0.42, 0.85, 1.0, 1.55];
          this.pop = (k, m = 0) =>
            planes.forEach((p, i) => {
              p.position.z = 0.02 + depth[i] * k;
              const s = 1 + (i > 1 ? depth[i] * 0.02 * k : 0);
              p.scale.set(s, s, 1);
              p.position.x = Math.sin(m / 2600) * depth[i] * 0.09 * k;
            });
          this.set = (t) => {
            type(Math.round(ask.length * clamp(t / 0.26)));
            const u = clamp((t - 0.28) / 0.44);
            paint(u);
            screen.material.opacity = 1 - part(t, 0.73, 0.78);
            screen.visible = t < 0.785;
            planes.forEach((p) => (p.visible = t > 0.72));
            this.pop(part(t, 0.78, 1));
          };
          this.idle = (m) => this.pop(1, m - (this.t0 = this.t0 || m));
          this.rest = () => {
            this.t0 = 0;
          };
        },
      },
      /* A small robot with a goal: it calls one tool after another and ticks each off. */
      agentic: {
        at: [
          [-5.2, 4, 18.6],
          [-3, 2.5, 0],
        ],
        from: [
          [5, 2.2, 7],
          [0, 3, 0],
        ],
        w: 12.4,
        y: 3.6,
        ms: 4600,
        l: [
          [-6, 11, 10, 0, 2.6, 0, 2.2, 0.5],
          [6, 9, -8, 0, 3, 0, 2.2, 0.55, '#a78bfa'],
        ],
        build() {
          const B = new T.Group();
          G.add(B);
          const add = (g, m, x, y, z, p = B) => {
            const k = new T.Mesh(g, m);
            k.position.set(x, y, z);
            k.castShadow = k.receiveShadow = true;
            p.add(k);
            return k;
          };
          const shell = std('#e4dcf6', 0.42, { metalness: 0.05 }),
            joint = std('#5b4580', 0.5),
            lit = lum('#cdb6ff');
          add(rbox(2.1, 1.9, 1.3, 0.5, 0.14), shell, 0, 1.75, 0);
          add(rbox(1.15, 0.78, 0.1, 0.2, 0.03), std('#1b1128', 0.3), 0, 1.85, 0.66);
          const heart = add(new T.CircleGeometry(0.17, 24), lit, 0, 1.85, 0.73);
          heart.castShadow = false;
          add(new T.CylinderGeometry(0.24, 0.24, 0.4, 20), joint, 0, 2.82, 0);
          for (const z of [-1, 1]) {
            add(rbox(0.62, 0.5, 0.95, 0.18, 0.08), joint, z * 0.55, 0.27, 0.1);
            add(new T.CylinderGeometry(0.17, 0.17, 0.5, 16), joint, z * 0.55, 0.68, 0);
          }
          const H = new T.Group();
          H.position.set(0, 3.75, 0);
          B.add(H);
          add(rbox(2.5, 1.65, 1.5, 0.55, 0.16), shell, 0, 0, 0, H);
          add(rbox(2.02, 1.05, 0.12, 0.36, 0.04), std('#140b20', 0.25), 0, -0.02, 0.75, H);
          const eyes = [-1, 1].map((z) => {
            const e = add(new T.SphereGeometry(0.17, 20, 16), lum('#d9c8ff'), z * 0.45, 0.02, 0.82, H);
            e.scale.z = 0.4;
            e.castShadow = false;
            return e;
          });
          for (const z of [-1, 1]) add(new T.CylinderGeometry(0.27, 0.27, 0.22, 24).rotateZ(Math.PI / 2), joint, z * 1.32, 0, 0, H);
          add(new T.CylinderGeometry(0.05, 0.05, 0.5, 10), joint, 0, 1.05, 0, H);
          const bulb2 = add(new T.SphereGeometry(0.15, 16, 12), lit, 0, 1.37, 0, H);
          bulb2.castShadow = false;
          const arms = [-1, 1].map((z) => {
            const a = new T.Group();
            a.position.set(z * 1.2, 2.35, 0);
            B.add(a);
            add(new T.SphereGeometry(0.27, 18, 14), joint, 0, 0, 0, a);
            add(new T.CylinderGeometry(0.16, 0.16, 1.05, 14), shell, 0, -0.6, 0, a);
            add(new T.SphereGeometry(0.25, 18, 14), joint, 0, -1.2, 0, a);
            return a;
          });
          const ico = {
            Search: (x) => {
              x.beginPath();
              x.arc(112, 92, 42, 0, 7);
              x.moveTo(143, 123);
              x.lineTo(178, 158);
              x.stroke();
            },
            Code: (x) => {
              x.beginPath();
              x.moveTo(96, 58);
              x.lineTo(54, 100);
              x.lineTo(96, 142);
              x.moveTo(160, 58);
              x.lineTo(202, 100);
              x.lineTo(160, 142);
              x.moveTo(140, 48);
              x.lineTo(116, 152);
              x.stroke();
            },
            Data: (x) => {
              x.beginPath();
              x.ellipse(128, 60, 54, 20, 0, 0, 7);
              x.moveTo(74, 60);
              x.lineTo(74, 136);
              x.ellipse(128, 136, 54, 20, 0, Math.PI, 0, true);
              x.lineTo(182, 60);
              x.moveTo(74, 98);
              x.ellipse(128, 98, 54, 20, 0, Math.PI, 0, true);
              x.stroke();
            },
            Calendar: (x) => {
              x.strokeRect(68, 58, 120, 94);
              x.beginPath();
              x.moveTo(68, 88);
              x.lineTo(188, 88);
              x.moveTo(98, 42);
              x.lineTo(98, 68);
              x.moveTo(158, 42);
              x.lineTo(158, 68);
              x.stroke();
              x.fillRect(142, 112, 24, 22);
            },
            Email: (x) => {
              x.strokeRect(62, 54, 132, 92);
              x.beginPath();
              x.moveTo(64, 58);
              x.lineTo(128, 108);
              x.lineTo(192, 58);
              x.stroke();
            },
          };
          const at = [
            [-4.9, 2.9],
            [-3.5, 5.4],
            [0, 6.75],
            [3.5, 5.4],
            [4.9, 2.9],
          ];
          const K = Object.keys(ico).map((n, i) => {
            const g = new T.Group();
            g.position.set(at[i][0], at[i][1], -0.2);
            G.add(g);
            const m = std('#2c1b48', 0.6, { emissive: '#7c4df0', emissiveIntensity: 0 });
            add(rbox(1.75, 1.75, 0.36, 0.36, 0.07), m, 0, 0, 0, g);
            const f = new T.Mesh(
              new T.PlaneGeometry(1.7, 1.7),
              new T.MeshBasicMaterial({
                map: paper(256, 256, (x) => {
                  x.strokeStyle = x.fillStyle = '#fff';
                  x.lineWidth = 11;
                  x.lineCap = x.lineJoin = 'round';
                  ico[n](x);
                  text(x, n, 46, 128, 212, '#fff');
                })[0],
                transparent: true,
                toneMapped: false,
              }),
            );
            f.position.z = 0.2;
            g.add(f);
            const ok = new T.Group();
            ok.position.set(0.78, 0.78, 0.26);
            const d = new T.Mesh(new T.CircleGeometry(0.36, 28), white),
              v = new T.Mesh(
                new T.PlaneGeometry(0.62, 0.62),
                new T.MeshBasicMaterial({
                  map: paper(96, 96, (x) => {
                    x.strokeStyle = '#4b2a86';
                    x.lineWidth = 13;
                    x.lineCap = x.lineJoin = 'round';
                    x.beginPath();
                    x.moveTo(24, 50);
                    x.lineTo(42, 68);
                    x.lineTo(74, 30);
                    x.stroke();
                  })[0],
                  transparent: true,
                  toneMapped: false,
                }),
              );
            v.position.z = 0.02;
            ok.add(d, v);
            g.add(ok);
            const a = V(0, 2.2, -0.75),
              b = V(at[i][0], at[i][1], -0.5),
              c = new T.QuadraticBezierCurve3(a, V(at[i][0] * 0.62, 2.2 + (at[i][1] - 2.2) * 0.25, -0.9), b),
              line = glow(new T.TubeGeometry(c, 48, 0.035, 6), lum('#b99cff')),
              dot = glow(new T.SphereGeometry(0.13, 14, 10), white);
            return { g, m, ok, c, line, dot, x: at[i][0], y: at[i][1] };
          });
          aura(0, 3.8, -4, 17, 0.6);
          glow(new T.TorusGeometry(2.1, 0.03, 8, 90).rotateX(Math.PI / 2), lum('#a78bfa'), 0, 0.04, 0);
          /* step counts tools: 2.5 means two are done and the third is half way. */
          const act = (step, m) => {
            const n = Math.min(4, Math.floor(step)),
              f = step - n;
            let look = 0,
              up = 0;
            K.forEach((k, i) => {
              const p = clamp((step - i) / 0.55),
                done = part(step, i + 0.6, i + 0.85),
                on = i === n && step < 5 ? 1 : 0;
              k.line.geometry.setDrawRange(0, Math.floor(48 * p) * 36);
              k.line.visible = p > 0;
              k.dot.visible = !!on && p < 1;
              k.c.getPoint(p, k.dot.position);
              k.m.emissiveIntensity = Math.max(on * part(f, 0.4, 0.6) * 0.75, done * 0.12);
              k.ok.scale.setScalar(Math.max(0.001, done));
              k.ok.visible = done > 0.01;
              const s = 1 + 0.09 * on * Math.sin(clamp((f - 0.45) / 0.5) * Math.PI);
              k.g.scale.setScalar(s);
            });
            const T1 = K[n],
              prev = K[Math.max(0, n - 1)],
              e = part(f, 0, 0.3);
            if (step < 5) {
              look = mix(n ? prev.x : 0, T1.x, e);
              up = mix(n ? prev.y : 3.6, T1.y, e);
            } else {
              const b = part(step, 5, 5.5);
              look = mix(K[4].x, -1.6, b);
              up = mix(K[4].y, 3.9, b);
            }
            H.rotation.y = clamp(look / 10 + 0.5) * 1.3 - 0.65;
            H.rotation.x = -(up - 3.6) * 0.085;
            arms[0].rotation.z = -(look < -0.5 ? mix(0.25, 1.9, clamp((up - 1) / 5)) : 0.22);
            arms[1].rotation.z = look > 0.5 ? mix(0.25, 1.9, clamp((up - 1) / 5)) : 0.22;
            const bl = Math.sin((m / 1000) * 1.3) > 0.985 ? 0.1 : 1;
            eyes.forEach((q) => (q.scale.y = bl));
            bulb2.scale.setScalar(1 + 0.25 * Math.sin(m / 260));
          };
          this.set = (t) => act((Math.max(0, t - 0.14) / 0.86) * 5.6, 0);
          let t0 = 0;
          this.rest = () => {
            t0 = 0;
          };
          this.idle = (m) => {
            t0 = t0 || m;
            const u = ((m - t0) / 1500) % 8;
            act(u < 1.6 ? 5.6 : clamp((u - 1.6) / 6.4) * 5.6, m);
            R.shadowMap.needsUpdate = true;
          };
        },
      },
      /* Two speech bubbles in conversation. A paper plane carries each message across.
   say(side) sends a greeting, tell(app) shows the contact card under the pointer. */
      contact: {
        at: [
          [0, 2.2, 25],
          [0, 1.7, 0],
        ],
        from: [
          [-5, 6.4, 8.5],
          [-4.4, 5.9, 0],
        ],
        w: 10.6,
        y: 6,
        ms: 4200,
        l: [
          [-6, 14, 12, 0, 4.6, 0, 2, 0.6],
          [8, 9, -8, 0, 4, 0, 1.8, 0.6, '#a78bfa'],
        ],
        build() {
          const words = ['Hello', 'أهلاً', 'Bonjour', 'Hola', 'Ciao', 'Merhaba'],
            BW = 6.2,
            BH = 3.3;
          const tailShape = new T.Shape();
          tailShape.moveTo(-0.75, 0.35);
          tailShape.lineTo(0.85, 0.35);
          tailShape.lineTo(-0.95, -1.25);
          const tailGeo = new T.ExtrudeGeometry(tailShape, {
            depth: 0.42,
            bevelEnabled: true,
            bevelThickness: 0.06,
            bevelSize: 0.06,
            bevelSegments: 2,
          });
          tailGeo.translate(0, 0, -0.21);
          const B = [-1, 1].map((side) => {
            const g = new T.Group(),
              light = side < 0,
              m = light
                ? std('#ddd3f3', 0.5, { fog: false, emissive: '#b9a4ea', emissiveIntensity: 0.12 })
                : std('#4b2b82', 0.45, { fog: false, emissive: '#7c4df0', emissiveIntensity: 0.12 });
            G.add(g);
            const body = new T.Mesh(rbox(BW, BH, 0.8, 1.05, 0.14), m),
              tail = new T.Mesh(tailGeo, m);
            tail.position.set(side * 1.7, -BH / 2, 0);
            tail.rotation.y = side > 0 ? Math.PI : 0;
            [body, tail].forEach((k) => {
              k.castShadow = k.receiveShadow = true;
              g.add(k);
            });
            const ink = light ? '#2a1747' : '#ffffff',
              [map, x] = paper(1000, 520),
              face = new T.Mesh(
                new T.PlaneGeometry(BW * 0.92, BW * 0.92 * 0.52),
                new T.MeshBasicMaterial({ map, transparent: true, toneMapped: false, fog: false }),
              );
            face.position.z = 0.42;
            g.add(face);
            const dots = [-1, 0, 1].map((i) => {
              const d = new T.Mesh(
                new T.SphereGeometry(0.27, 20, 14),
                new T.MeshBasicMaterial({ color: new T.Color(ink).convertSRGBToLinear(), toneMapped: false, fog: false }),
              );
              d.position.set(i * 0.95, 0, 0.5);
              g.add(d);
              return d;
            });
            let has = null;
            return {
              g,
              side,
              body,
              face,
              dots,
              born: 0,
              show(v, now = 0) {
                if (v === has) return;
                has = v;
                this.born = now;
                const typing = v === '...';
                dots.forEach((d) => (d.visible = typing));
                face.visible = !typing;
                if (typing) return;
                x.clearRect(0, 0, 1000, 520);
                if (icon[v] && side > 0) {
                  x.save();
                  x.translate(500 - 168, 260 - 168);
                  x.scale(14, 14);
                  const p = new Path2D(icon[v].match(/ d="([^"]+)"/)[1]);
                  if (v === 'Email') {
                    x.strokeStyle = ink;
                    x.lineWidth = 1.7;
                    x.stroke(p);
                  } else {
                    x.fillStyle = ink;
                    x.fill(p);
                  }
                  x.restore();
                } else text(x, v, v.length > 7 ? 205 : 240, 500, 275, ink);
                map.needsUpdate = true;
              },
            };
          });
          aura(0, 5.6, -6, 24, 0.7);
          const wing = new T.BufferGeometry(),
            n = [0, 0, 1.25],
            a = [-0.95, 0.2, -0.95],
            b = [0.95, 0.2, -0.95],
            c = [-0.13, 0, -0.85],
            d = [0.13, 0, -0.85],
            k = [0, -0.5, -0.75];
          wing.setAttribute('position', new T.Float32BufferAttribute([n, a, c, n, d, b, n, c, k, n, k, d].flat(), 3));
          wing.computeVertexNormals();
          const plane = new T.Mesh(
            wing,
            std('#ffffff', 0.6, { fog: false, side: T.DoubleSide, emissive: '#b79cff', emissiveIntensity: 0.45 }),
          );
          plane.scale.setScalar(1.05);
          G.add(plane);
          const trail = glow(new T.BufferGeometry(), lum('#cbb5ff', 0.75));
          let shape = null,
            path = [],
            tubes = [];
          const place = () => {
            const up = tall();
            if (up === shape) return;
            shape = up;
            const at = up
              ? [
                  [-1.9, 8.3],
                  [1.9, 4.9],
                ]
              : [
                  [-4.7, 6],
                  [4.7, 4.5],
                ];
            B.forEach((q, i) => {
              q.x = at[i][0];
              q.y = at[i][1];
            });
            tubes.forEach((t) => t.dispose());
            path = [
              [0, 1],
              [1, 0],
            ].map(
              ([i, j]) =>
                new T.CubicBezierCurve3(
                  ...(up
                    ? [
                        V(i ? 3.6 : 0.9, at[i][1] + (i ? 1 : 0.4), 1.1),
                        V(4.6, at[i][1] + (i ? 2 : 0.6), 1.6),
                        V(4.6, at[j][1] + (j ? 2 : 0.6), 1.6),
                        V(j ? 3.6 : 0.9, at[j][1] + (j ? 1 : 0.4), 1.1),
                      ]
                    : [
                        V(at[i][0], at[i][1] + 1.2, 1.1),
                        V(at[i][0] * 0.7, at[i][1] + 3.6, 2.4),
                        V(at[j][0] * 0.7, at[j][1] + 4.4, 2.4),
                        V(at[j][0], at[j][1] + 1.3, 1.1),
                      ]),
                ),
            );
            tubes = path.map((p) => new T.TubeGeometry(p, 80, 0.045, 6));
          };
          const fly = (i, u) => {
            const on = u > 0 && u < 1;
            plane.visible = trail.visible = on;
            if (!on) return;
            const e = u * u * (3 - 2 * u),
              p = path[i];
            p.getPoint(e, plane.position);
            const q = p.getPoint(Math.min(1, e + 0.02));
            if (e < 0.98) {
              plane.lookAt(G.localToWorld(q));
            }
            plane.rotateZ(Math.sin(u * Math.PI * 2) * 0.5);
            plane.scale.setScalar((shape ? 0.75 : 1.05) * Math.min(1, u * 7, (1 - u) * 7));
            trail.geometry = tubes[i];
            const s = Math.floor(Math.max(0, e - 0.4) * 80),
              f = Math.floor(e * 80);
            trail.geometry.setDrawRange(s * 36, Math.max(0, f - s) * 36);
          };
          const pose = (m, s0 = 1, s1 = 1) =>
            B.forEach((q, i) => {
              const pop = m ? 1 + 0.09 * Math.sin(clamp((m - q.born) / 420) * Math.PI) : 1;
              q.over = (q.over || 0) + ((this.hot === i ? 1 : 0) - (q.over || 0)) * 0.18;
              q.g.position.set(q.x, q.y + (m ? Math.sin(m / 1300 + i * 2) * 0.12 : 0), 0);
              q.g.scale.setScalar(Math.max(0.001, (shape ? 0.8 : 1) * (i ? s1 : s0) * pop * (1 + q.over * 0.06)));
              q.g.rotation.set(-py * 0.45, -q.side * 0.2 + px * 0.75, 0);
              q.dots.forEach((o, z) => (o.position.y = m ? Math.max(0, Math.sin(m / 190 - z * 0.8)) * 0.3 : 0));
            });
          let word = 0,
            job = null,
            next = 0;
          this.hot = -1;
          this.app = null;
          this.set = (t) => {
            place();
            job = null;
            this.app = null;
            B[0].show('Hello');
            B[1].show(t < 0.82 ? '...' : 'أهلاً');
            word = 1;
            fly(0, clamp((t - 0.3) / 0.42));
            pose(0, part(t, 0, 0.2), part(t, 0.5, 0.7));
          };
          this.rest = () => {
            next = performance.now() + 3500;
          };
          this.say = (from = 0) => {
            word = (word + 1) % words.length;
            this.app = null;
            const now = performance.now();
            if (reduced) {
              B.forEach((q) => q.show(words[word]));
              return;
            }
            B[from].show(words[word], now);
            B[1 - from].show('...', now);
            job = { from, w: words[word], t: now };
          };
          this.tell = (app) => {
            if (app === this.app) return;
            this.app = app;
            const now = performance.now();
            job = null;
            if (app) {
              B[0].show(app, now);
              B[1].show(app, now);
              if (!reduced) job = { from: 0, t: now };
            } else {
              B.forEach((q) => q.show(words[word], now));
              next = now + 3500;
            }
          };
          this.idle = (m) => {
            place();
            if (job) {
              const u = (m - job.t) / 1250;
              fly(job.from, clamp(u));
              if (job.w && u > 1.75) B[1 - job.from].show(job.w, m);
              if (u > 1.8) {
                job = null;
                next = m + 4200;
              }
            } else {
              fly(0, 0);
              if (!this.app && m > next) this.say(word % 2);
            }
            pose(m);
          };
          const ray = new T.Raycaster();
          this.hit = (x, y) => {
            ray.setFromCamera({ x: (x / innerWidth) * 2 - 1, y: 1 - (y / innerHeight) * 2 }, cam);
            const h = ray.intersectObjects(B.map((q) => q.body))[0];
            return h ? B.findIndex((q) => q.body === h.object) : -1;
          };
        },
      },
    };
    Object.assign(D2, {
      /* Three article pages, one behind the other. turnTo(i) brings page i to the front. */
      blog: {
        at: [
          [-5.2, 2.45, 9.6],
          [-2.35, 0.72, 0],
        ],
        from: [
          [2.6, 2.6, 11],
          [1, 1.5, 0],
        ],
        w: 8,
        lift: 0.27,
        y: 1.75,
        ms: 2600,
        l: [
          [-3.5, 9, 11, 0.6, 1.4, -1, 1.7, 0.5],
          [7, 7, -6, 1, 1, -1, 1.2, 0.6, '#a78bfa'],
        ],
        build() {
          const ink = '#1c1228',
            vio = '#6b3fd4';
          const plots = [
            (x) => {
              x.fillStyle = vio;
              let q = 9;
              const f = () => (q = (q * 16807) % 2147483647) / 2147483647;
              for (let i = 0; i < 17; i++) {
                x.beginPath();
                x.arc(90 + f() * 300, 40 + f() * 120 + (i % 3) * 8, 11, 0, 7);
                x.fill();
              }
              x.strokeStyle = ink;
              x.lineWidth = 5;
              for (let i = 0; i < 17; i++) {
                x.beginPath();
                x.arc(420 + f() * 300, 130 + f() * 95, 10, 0, 7);
                x.stroke();
              }
              x.lineWidth = 7;
              x.beginPath();
              x.moveTo(300, 248);
              x.lineTo(520, 8);
              x.stroke();
            },
            (x) => {
              x.lineWidth = 4;
              x.strokeStyle = '#1c122855';
              x.beginPath();
              x.moveTo(30, 5);
              x.lineTo(30, 240);
              x.lineTo(790, 240);
              x.stroke();
              x.lineWidth = 9;
              x.strokeStyle = vio;
              x.beginPath();
              for (let i = 0; i <= 100; i++) x.lineTo(40 + i * 7.3, 30 + 185 * (1 - Math.exp(-i / 22)));
              x.stroke();
              x.strokeStyle = ink;
              x.setLineDash([22, 14]);
              x.beginPath();
              for (let i = 0; i <= 100; i++)
                x.lineTo(40 + i * 7.3, 20 + 160 * (1 - Math.exp(-i / 20)) - Math.pow(Math.max(0, i - 45) / 55, 2) * 85);
              x.stroke();
              x.setLineDash([]);
            },
            (x) => {
              const W = ['Plan', 'Act', 'Check'];
              W.forEach((t, i) => {
                const a = 120 + i * 290;
                x.fillStyle = i === 1 ? vio : ink;
                x.beginPath();
                x.arc(a, 95, 82, 0, 7);
                x.fill();
                text(x, t, 56, a, 101, '#fff');
                x.lineCap = 'round';
                x.strokeStyle = ink;
                x.lineWidth = 8;
                if (i < 2) {
                  x.beginPath();
                  x.moveTo(a + 98, 95);
                  x.lineTo(a + 190, 95);
                  x.moveTo(a + 168, 75);
                  x.lineTo(a + 190, 95);
                  x.lineTo(a + 168, 115);
                  x.stroke();
                }
              });
              x.beginPath();
              x.moveTo(700, 192);
              x.quadraticCurveTo(410, 290, 122, 194);
              x.moveTo(126, 226);
              x.lineTo(122, 194);
              x.lineTo(154, 200);
              x.stroke();
            },
          ];
          this.P = S.posts.map((p, n) => {
            const map = paper(960, 1380, (x) => {
              x.fillStyle = ['#f1ecfb', '#e6dcf8', '#dccff4'][n];
              x.fillRect(0, 0, 960, 1380);
              x.textAlign = 'left';
              x.textBaseline = 'alphabetic';
              let y = 92;
              const wrap = (t, f, lh, col) => {
                x.font = f;
                x.fillStyle = col;
                let l = '';
                for (const w of t.split(' ')) {
                  if (x.measureText(l + w).width > 830) {
                    x.fillText(l, 65, y);
                    y += lh;
                    l = '';
                  }
                  l += w + ' ';
                }
                x.fillText(l, 65, y);
                y += lh;
              };
              wrap(p[1], '500 36px "Albert Sans", Arial, sans-serif', 104, vio);
              wrap(p[0], '400 92px Antonio, "Arial Narrow", sans-serif', 106, ink);
              y -= 48;
              x.save();
              x.translate(65, y);
              plots[n](x);
              x.restore();
              y += 320;
              p[2].forEach((t) => {
                wrap(t, '400 46px "Albert Sans", Arial, sans-serif', 59, ink);
                y += 20;
              });
            })[0];
            const side = std('#cdbfe8'),
              m = new T.Mesh(box(2.4, 3.45, 0.07), [
                side,
                side,
                side,
                side,
                std('#ffffff', 0.75, { map, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: 0.22 }),
                side,
              ]);
            m.castShadow = m.receiveShadow = true;
            m.rotation.y = -0.35;
            G.add(m);
            return m;
          });
          aura(1, 2.6, -6, 15, 0.4);
          const slot = [
              [-0.95, 0.35],
              [1.6, -1.15],
              [4.05, -2.65],
            ],
            N = this.P.length;
          let order = [0, 1, 2],
            from = [0, 1, 2],
            t0 = 0;
          const put = (u, t = 1) =>
            this.P.forEach((m, i) => {
              const a = slot[from[i]],
                b = slot[order[i]],
                e = u * u * (3 - 2 * u),
                up = Math.sin(u * Math.PI) * (order[i] === from[i] ? 0 : order[i] ? 0.0 : 0.9),
                k = part(t, 0.1 + order[i] * 0.17, 0.5 + order[i] * 0.17);
              m.position.set(
                mix(a[0], b[0], e) - (order[i] === 0 ? Math.sin(u * Math.PI) * 0.8 : 0),
                1.73 + up - (1 - k) * 4.2,
                mix(a[1], b[1], e) + (order[i] === 0 ? Math.sin(u * Math.PI) * 1.1 : 0),
              );
            });
          this.set = (t) => {
            from = order;
            t0 = 0;
            put(1, t);
          };
          this.turnTo = (i) => {
            if (!order[i]) return;
            from = order;
            order = order.map((o) => (o - from[i] + N) % N);
            t0 = reduced ? 0 : performance.now();
            if (reduced) {
              put(1);
              R.shadowMap.needsUpdate = true;
            }
          };
          this.idle = (m) => {
            if (!t0) return;
            const u = clamp((m - t0) / 850);
            put(u);
            R.shadowMap.needsUpdate = true;
            if (u >= 1) t0 = 0;
          };
          const ray = new T.Raycaster();
          this.hit = (x, y) => {
            ray.setFromCamera({ x: (x / innerWidth) * 2 - 1, y: 1 - (y / innerHeight) * 2 }, cam);
            const h = ray.intersectObjects(this.P)[0];
            return h ? this.P.indexOf(h.object) : -1;
          };
        },
      },
    });
    Object.assign(D2, {
      /* Framed certificates on cords, each sealed in turn, and a graduation cap. Choosing a frame spins it and stamps it again. */
      education: {
        at: [
          [-5, 3.4, 15.6],
          [-2.2, 2.35, 0],
        ],
        from: [
          [2.5, 4.4, 8],
          [0.2, 4.4, 0],
        ],
        w: 11,
        y: 4.2,
        lift: 0.2,
        ms: 3600,
        l: [
          [-5, 11, 12, 0.6, 3.6, 0, 2, 0.55],
          [8, 9, -7, 1, 3, 0, 1.8, 0.6, '#a78bfa'],
        ],
        build() {
          const TOP = 13,
            sheetFor = (cert) =>
              paper(1200, 840, (x, W, H) => {
                x.fillStyle = '#f3eefc';
                x.fillRect(0, 0, W, H);
                x.strokeStyle = '#7c52c8';
                x.lineWidth = 5;
                x.strokeRect(42, 42, W - 84, H - 84);
                x.lineWidth = 2;
                x.strokeRect(58, 58, W - 116, H - 116);
                for (const [a, b, c, d] of [
                  [58, 58, 1, 1],
                  [W - 58, 58, -1, 1],
                  [58, H - 58, 1, -1],
                  [W - 58, H - 58, -1, -1],
                ]) {
                  x.lineWidth = 4;
                  for (const q of [34, 54, 74]) {
                    x.beginPath();
                    x.moveTo(a + c * q, b);
                    x.lineTo(a + c * q, b + d * q);
                    x.lineTo(a, b + d * q);
                    x.stroke();
                  }
                }
                text(x, 'Certificate', 150, W / 2, 215, '#2a1747');
                x.font = '400 44px "Albert Sans", Arial, sans-serif';
                x.fillStyle = '#5b4a78';
                if (cert || S.showPlaceholders) x.fillText(cert ? cert.name : 'Course name to be added', W / 2, 365, 900);
                x.fillStyle = '#bba7e0';
                x.fillRect(W / 2 - 290, 415, 580, 4);
                x.fillStyle = '#5b4a78';
                x.font = '400 36px "Albert Sans", Arial, sans-serif';
                if (cert || S.showPlaceholders) x.fillText(cert ? cert.issuer : 'Issuer', 270, 690, 330);
                if (cert || S.showPlaceholders) x.fillText(cert ? cert.date : 'Date', W - 270, 690, 330);
                x.fillStyle = '#9a86c4';
                x.fillRect(150, 650, 240, 3);
                x.fillRect(W - 390, 650, 240, 3);
              })[0];
          const edge = new T.Shape();
          for (let i = 0; i <= 48; i++) {
            const a = (i / 48) * Math.PI * 2,
              q = i % 2 ? 0.4 : 0.46;
            edge[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q);
          }
          const star = new T.Shape();
          for (let i = 0; i <= 10; i++) {
            const a = (i / 10) * Math.PI * 2 + Math.PI / 2,
              q = i % 2 ? 0.1 : 0.23;
            star[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q);
          }
          const ex = (q, d) =>
              new T.ExtrudeGeometry(q, { depth: d, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 }),
            tail = new T.Shape();
          [
            [-0.15, 0],
            [0.15, 0],
            [0.15, -0.85],
            [0, -0.7],
            [-0.15, -0.85],
          ].forEach((q, i) => tail[i ? 'lineTo' : 'moveTo'](...q));
          const sealM = std('#8a5cf0', 0.35, { emissive: '#7c4df0', emissiveIntensity: 0.25 }),
            ribbon = std('#5a34a8', 0.6),
            wood = std('#4a3470', 0.4),
            paperFor = (cert) => {
              const map = sheetFor(cert);
              return std('#ffffff', 0.8, { map, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: 0.2 });
            };
          this.K = [
            [-0.35, 4.6, 0.8, 1.08],
            [4.55, 5.35, -1.6, 1],
            [-5.2, 5.9, -4.6, 1],
          ].map(([x, y, z, k], n) => {
            const g = new T.Group(),
              f = new T.Group();
            g.position.set(x, TOP, z);
            f.position.y = y - TOP;
            f.scale.setScalar(k);
            g.add(f);
            G.add(g);
            const put = (geo, m, ...p) => {
              const q = new T.Mesh(geo, m);
              q.position.set(...p);
              q.castShadow = q.receiveShadow = true;
              f.add(q);
              return q;
            };
            const back = put(rbox(4.5, 3.25, 0.24, 0.12, 0.05), wood, 0, 0, 0);
            put(new T.PlaneGeometry(4.1, 2.87), paperFor(S.certificates[n]), 0, 0, 0.125).castShadow = false;
            for (const c of [-1, 1]) {
              const l = (TOP - y) / k - 1.6;
              put(new T.CylinderGeometry(0.018, 0.018, l, 6), pale, c * 1.7, 1.6 + l / 2, 0).castShadow = false;
            }
            const s = new T.Group();
            s.position.set(0, -0.86, 0.16);
            f.add(s);
            const add = (geo, m, px, py, pz, rz = 0) => {
              const q = new T.Mesh(geo, m);
              q.position.set(px, py, pz);
              q.rotation.z = rz;
              q.castShadow = true;
              s.add(q);
            };
            add(ex(tail, 0.02), ribbon, -0.14, -0.2, 0, -0.28);
            add(ex(tail, 0.02), ribbon, 0.14, -0.2, 0.01, 0.28);
            add(ex(edge, 0.07), sealM, 0, 0, 0.05);
            add(ex(star, 0.03), white, 0, 0, 0.16);
            return { g, f, s, back, x, n, spin: 0 };
          });
          /* The cap on its stone. */
          const cap = new T.Group();
          G.add(cap);
          const cm = std('#3a2560', 0.5),
            part3 = (geo, m, x, y, z, p = cap) => {
              const q = new T.Mesh(geo, m);
              q.position.set(x, y, z);
              q.castShadow = q.receiveShadow = true;
              p.add(q);
              return q;
            };
          part3(new T.CylinderGeometry(0.86, 0.98, 0.75, 36), cm, 0, 0.38, 0);
          const board = part3(box(2.7, 0.14, 2.7), cm, 0, 0.82, 0);
          part3(new T.SphereGeometry(0.12, 16, 12), sealM, 0, 0.94, 0);
          part3(box(1.35, 0.035, 0.07), sealM, 0.66, 0.91, 0);
          const tas = new T.Group();
          tas.position.set(1.36, 0.9, 0);
          cap.add(tas);
          part3(new T.CylinderGeometry(0.025, 0.025, 0.75, 8), sealM, 0, -0.37, 0, tas);
          part3(new T.CylinderGeometry(0.06, 0.13, 0.42, 12), sealM, 0, -0.9, 0, tas);
          cap.rotation.set(0.16, 0.5, -0.06);
          const plinth = solid(box(3, 0.9, 2.4), stone, 4, 0.45, 0.2, -0.25);
          aura(1, 4.4, -7, 22, 0.55);
          this.set = (t) => {
            this.K.forEach((q, i) => {
              const a = part(t, 0.02 + i * 0.12, 0.42 + i * 0.12),
                z = part(t, 0.55 + i * 0.12, 0.66 + i * 0.12);
              q.g.position.y = TOP + (1 - a) * 8;
              q.g.rotation.z = Math.sin(t * 16 + i) * 0.12 * (1 - clamp(t * 1.05)) * a;
              q.f.rotation.y = -0.24;
              q.spin = 0;
              q.s.visible = z > 0;
              q.s.scale.setScalar(mix(2.2, 1, z));
            });
            const c = part(t, 0.4, 0.68);
            cap.position.set(4, 0.93 + (1 - c) * 6, 0.2);
            cap.rotation.y = 0.5 + (1 - c) * 3;
            /* In small landscape windows the text needs this corner. */ const room = tall() || innerWidth > 1180;
            cap.visible = room && c > 0;
            if (plinth) plinth.visible = room;
          };
          let m0 = 0;
          this.rest = () => {
            m0 = performance.now();
          };
          this.turnTo = (i) => {
            if (!reduced && !this.K[i].spin) this.K[i].spin = performance.now();
          };
          this.idle = (m) => {
            const grow = clamp((m - m0) / 1500);
            this.K.forEach((q, i) => {
              q.g.rotation.z = Math.sin((m - m0) / 1500 + i * 1.7) * 0.018 * grow;
              let y = -0.24 + px * 0.35;
              if (q.spin) {
                const u = clamp((m - q.spin) / 1500),
                  z = part(u, 0.72, 0.9);
                y += Math.PI * 2 * part(u, 0, 0.72);
                q.s.visible = u < 0.02 || z > 0;
                q.s.scale.setScalar(u < 0.72 ? 1 : mix(2.2, 1, z));
                if (u >= 1) {
                  q.spin = 0;
                  q.s.visible = true;
                  q.s.scale.setScalar(1);
                }
                R.shadowMap.needsUpdate = true;
              }
              q.f.rotation.y = y;
            });
            tas.rotation.z = Math.sin((m - m0) / 900) * 0.09 * grow;
          };
          const ray = new T.Raycaster();
          this.hit = (x, y) => {
            ray.setFromCamera({ x: (x / innerWidth) * 2 - 1, y: 1 - (y / innerHeight) * 2 }, cam);
            const h = ray.intersectObjects(this.K.map((q) => q.back))[0];
            return h ? this.K.findIndex((q) => q.back === h.object) : -1;
          };
        },
      },
    });
    Object.assign(D2, {
      /* The portrait starts as a dark outline against the light, then the light comes round to the face. */
      home: {
        at: [
          [-3.5, 4.7, 15],
          [-3.5, 4.35, 0],
        ],
        from: [
          [0.4, 5.6, 8.6],
          [0.7, 5.9, 0],
        ],
        w: 9,
        y: 4.4,
        lift: 0.145,
        side: 0.8,
        ms: 3000,
        l: [
          [0, 11, -8, 0, 0, 3, 2.4, 0.7, '#a78bfa'],
          [-9, 10, 9, 0, 2, 0, 0.8, 0.45],
        ],
        build() {
          const t = new T.Texture(face);
          t.encoding = T.sRGBEncoding;
          t.anisotropy = 8;
          t.needsUpdate = true;
          const disc = paper(512, 512, (x, w) => {
            const g = x.createRadialGradient(256, 256, 30, 256, 256, 254);
            g.addColorStop(0, '#b79bf5');
            g.addColorStop(0.62, '#7a55c4');
            g.addColorStop(0.97, '#432a72');
            g.addColorStop(1, '#432a7200');
            x.fillStyle = g;
            x.fillRect(0, 0, w, w);
          })[0];
          const back = (m, i) => {
            m.renderOrder = i;
            m.material.depthTest = m.material.depthWrite = false;
            m.material.fog = false;
            return m;
          };
          this.halo = back(aura(0.7, 5.5, -3, 17, 0.75), 1);
          this.disc = back(flat(disc, 7.6, 7.6, 0.7, 5.35, -1.8), 2);
          this.ring = back(glow(new T.RingGeometry(4.25, 4.28, 120), lum('#c9b4ff', 0.6), 0.7, 5.35, -1.4), 3);
          this.man = back(
            new T.Mesh(new T.PlaneGeometry(9.6, 9.6), new T.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })),
            4,
          );
          this.man.position.set(0.7, 4, 0);
          G.add(this.man);
          this.set = (k) => {
            const a = part(k, 0, 0.4),
              b = part(k, 0.28, 0.85);
            this.disc.scale.setScalar(mix(0.55, 1, a));
            this.disc.material.opacity = a;
            this.halo.material.opacity = a * 0.75;
            this.ring.scale.setScalar(mix(0.7, 1, part(k, 0.2, 0.8)));
            this.ring.material.opacity = b * 0.6;
            this.man.material.color.setScalar(mix(0.03, 1, b));
            this.man.material.opacity = part(k, 0, 0.12);
            comet.forEach((c) => (c.visible = false));
          };
          /* One lap takes about fourteen seconds. */
          const comet = Array.from({ length: 26 }, (_, i) => {
            const c = back(aura(0, 0, -1.4, i ? 0.42 * (1 - i / 30) : 1.15, 1), 3);
            c.visible = false;
            return c;
          });
          let m0 = 0;
          this.rest = () => {
            m0 = performance.now();
          };
          this.idle = (m) => {
            const u = m - m0,
              on = clamp(u / 1800),
              b = Math.sin(u / 1900);
            comet.forEach((c, i) => {
              const a = 2.5 - u / 2230 + i * 0.03;
              c.visible = true;
              c.position.set(0.7 + 4.265 * Math.cos(a), 5.35 + 4.265 * Math.sin(a), -1.4);
              c.material.opacity = on * (i ? 0.75 * Math.pow(1 - i / 26, 1.6) : 1);
            });
            this.halo.material.opacity = 0.75 + 0.13 * b * on;
            this.disc.scale.setScalar(1 + 0.012 * b * on);
          };
        },
      },
    });
    Object.assign(D2, {
      about: {
        at: [
          [-4, 5.1, 14.6],
          [-2.25, 3.05, 0],
        ],
        from: [
          [1.6, 3.5, 5.2],
          [1.4, 3.1, 0],
        ],
        w: 8.6,
        y: 4.2,
        lift: 0.2,
        ms: 4400,
        l: [
          [-4, 12, 10, 1.2, 2, 0, 1.9, 0.5],
          [8, 9, -6, 1.5, 2.4, 0, 2, 0.55, '#a78bfa'],
        ],
        build() {
          const Y = 1.7,
            X = 1.3,
            wood = std('#4b3472', 0.55),
            metal = std('#b9aed2', 0.35, { metalness: 0.35 });
          solid(rbox(8.7, 0.3, 4.6, 0.12, 0.05), wood, 1.85, Y - 0.15, 0);
          for (const a of [-1, 1]) for (const b of [-1, 1]) solid(box(0.22, Y - 0.3, 0.22), wood, 1.85 + a * 3.95, (Y - 0.3) / 2, b * 1.9);
          /* Laptop */
          solid(rbox(3.9, 0.13, 2.5, 0.06, 0.03), metal, X, Y + 0.07, 0.75);
          const keys = many(box(0.24, 0.05, 0.2), std('#1f1530', 0.6), 48);
          for (let i = 0; i < 48; i++)
            keys.setMatrixAt(i, M.makeTranslation(X - 1.6 + (i % 12) * 0.29, Y + 0.15, 0.1 + Math.floor(i / 12) * 0.27));
          keys.instanceMatrix.needsUpdate = true;
          solid(box(1.1, 0.02, 0.6), std('#a295bf', 0.4), X, Y + 0.14, 1.55);
          const lid = new T.Group();
          lid.position.set(X, Y + 0.12, -0.5);
          G.add(lid);
          const shell = new T.Mesh(rbox(3.9, 2.6, 0.11, 0.12, 0.03), metal);
          shell.position.set(0, 1.3, -0.07);
          shell.castShadow = true;
          lid.add(shell);
          const [map, x] = paper(1200, 780),
            screen = new T.Mesh(new T.PlaneGeometry(3.68, 2.39), new T.MeshBasicMaterial({ map, toneMapped: false }));
          screen.position.set(0, 1.3, 0);
          lid.add(screen);
          const code = [
              'import torch',
              'from torch import nn',
              '',
              'model = nn.Sequential(',
              '    nn.Linear(4, 5),',
              '    nn.ReLU(),',
              '    nn.Linear(5, 3),',
              ')',
              '',
              'for x, y in data:',
              '    loss = loss_fn(model(x), y)',
            ],
            total = code.join('').length;
          let was = '';
          const type = (n, on) => {
            const key = n + '|' + on;
            if (key === was) return;
            was = key;
            x.fillStyle = '#130c20';
            x.fillRect(0, 0, 1200, 780);
            x.fillStyle = '#221635';
            x.fillRect(0, 0, 1200, 56);
            ['#a78bfa', '#6d57a6', '#463568'].forEach((c, i) => {
              x.fillStyle = c;
              x.beginPath();
              x.arc(38 + i * 36, 28, 10, 0, 7);
              x.fill();
            });
            x.textAlign = 'left';
            x.textBaseline = 'alphabetic';
            x.font = '500 40px Consolas, Menlo, "DejaVu Sans Mono", monospace';
            let left = n,
              cx = 100,
              cy = 112;
            code.forEach((l, i) => {
              const y = 112 + i * 60;
              if (left < 0) return;
              x.fillStyle = '#5d4c7e';
              x.fillText(String(i + 1).padStart(2), 24, y);
              const part = l.slice(0, left);
              left -= l.length;
              let px2 = 100;
              for (const w of part.split(/(\b)/)) {
                x.fillStyle = /^(import|from|for|in)$/.test(w)
                  ? '#c39bff'
                  : /^\d+$/.test(w)
                    ? '#ffc9ee'
                    : /^(Linear|ReLU|Sequential|loss_fn)$/.test(w)
                      ? '#9fd0ff'
                      : '#eee8fb';
                x.fillText(w, px2, y);
                px2 += x.measureText(w).width;
              }
              cx = px2;
              cy = y;
              if (left <= 0) left = -1;
            });
            if (on) {
              x.fillStyle = '#c9b4ff';
              x.fillRect(cx + 4, cy - 34, 5, 42);
            }
            map.needsUpdate = true;
          };
          /* The network: 4 inputs, 5 hidden units, 3 outputs, as in the code. */
          const net = new T.Group();
          net.position.set(X, 6, -0.3);
          G.add(net);
          const layers = [4, 5, 3].map((n, l) => Array.from({ length: n }, (_, i) => V((l - 1) * 1.75, (i - (n - 1) / 2) * 0.68, 0))),
            nodes = [],
            wires = [];
          layers.forEach((L, l) =>
            L.forEach((p) => {
              const m = new T.Mesh(
                new T.SphereGeometry(0.17, 22, 16),
                std('#d9ccff', 0.3, { emissive: '#8c5cff', emissiveIntensity: 0.7, fog: false }),
              );
              m.position.copy(p);
              net.add(m);
              nodes.push({ m, l });
            }),
          );
          [0, 1].forEach((l) =>
            layers[l].forEach((a) =>
              layers[l + 1].forEach((b) => {
                const m = rod(
                  a,
                  b,
                  0.012,
                  new T.MeshBasicMaterial({ color: '#a98bf0', transparent: true, opacity: 0.55, toneMapped: false, fog: false }),
                );
                net.add(m);
                wires.push({ m, a, b, l, k: r() });
              }),
            ),
          );
          const sparks = wires.map((w) => {
            const m = new T.Mesh(new T.SphereGeometry(0.05, 10, 8), white);
            net.add(m);
            return m;
          });
          /* Light rising from the screen to the network */
          const [beamMap] = paper(256, 256, (c, W, H) => {
              const g = c.createLinearGradient(0, H, 0, 0);
              g.addColorStop(0, 'rgba(167,139,250,.55)');
              g.addColorStop(1, 'rgba(167,139,250,0)');
              c.fillStyle = g;
              c.beginPath();
              c.moveTo(70, H);
              c.lineTo(W - 70, H);
              c.lineTo(W, 0);
              c.lineTo(0, 0);
              c.fill();
            }),
            beam = glow(
              new T.PlaneGeometry(5.6, 3.6),
              new T.MeshBasicMaterial({
                map: beamMap,
                transparent: true,
                blending: T.AdditiveBlending,
                depthWrite: false,
                toneMapped: false,
                fog: false,
              }),
              X,
              6.05,
              -1.15,
            ),
            haze = aura(X, 5.8, -3.5, 13, 0.6);
          /* Books and a cup */
          const book = (t, w, h, d, c, y, ry) => {
            const g = new T.Group();
            g.position.set(4.75, y, 0.1);
            g.rotation.y = ry;
            G.add(g);
            const add = (geo, m, a, b, e) => {
                const q = new T.Mesh(geo, m);
                q.position.set(a, b, e);
                q.castShadow = q.receiveShadow = true;
                g.add(q);
                return q;
              },
              cv = std(c, 0.6);
            add(box(w, 0.05, d), cv, 0, h - 0.025, 0);
            add(box(w, 0.05, d), cv, 0, 0.025, 0);
            add(box(w, h, 0.06), cv, 0, h / 2, d / 2);
            add(box(w - 0.12, h - 0.1, d - 0.1), std('#e9e2f6', 0.9), 0, h / 2, -0.06);
            const f = new T.Mesh(
              new T.PlaneGeometry(w, h),
              new T.MeshBasicMaterial({
                map: paper(Math.round(w * 220), Math.round(h * 220), (q, W, H) => text(q, t, 62, W / 2, H * 0.54, '#fff'))[0],
                transparent: true,
                toneMapped: false,
              }),
            );
            f.position.set(0, h / 2, d / 2 + 0.032);
            g.add(f);
          };
          book('Data Science', 2.3, 0.46, 1.8, '#3f2a6b', Y, -0.12);
          book('Machine Learning', 2.2, 0.42, 1.7, '#6a48ab', Y + 0.46, 0.08);
          book('Deep Learning', 2.05, 0.42, 1.6, '#4c3385', Y + 0.88, -0.2);
          const cup = std('#e4dcf4', 0.4);
          solid(new T.CylinderGeometry(0.36, 0.29, 0.72, 32, 1, true), std('#e4dcf4', 0.4, { side: T.DoubleSide }), -1.55, Y + 0.36, 1);
          solid(new T.CylinderGeometry(0.29, 0.29, 0.04, 32), cup, -1.55, Y + 0.02, 1);
          solid(new T.CylinderGeometry(0.34, 0.34, 0.02, 32), std('#2b1826', 0.35), -1.55, Y + 0.6, 1);
          const ear = solid(new T.TorusGeometry(0.2, 0.055, 10, 24), cup, -1.98, Y + 0.38, 1);
          const steam = [0, 1, 2].map((i) => {
            const m = aura(-1.55, Y + 1, 1, 0.6, 0);
            return { m, i };
          });
          const flow = (m, k) => {
            wires.forEach((w, i) => {
              const u = ((m / 1500 + (w.l ? 0.5 : 0)) % 1) * 2,
                q = clamp(u),
                v = u < 1 && k > 0.99;
              sparks[i].visible = v;
              if (v) sparks[i].position.lerpVectors(w.a, w.b, q);
            });
            const c = (m / 1500) % 1;
            nodes.forEach((n) => {
              const at = [0, 0.5, 1][n.l],
                d = Math.min(Math.abs(c - at), 1 - Math.abs(c - at));
              n.m.material.emissiveIntensity = 0.55 + Math.max(0, 1 - d * 6) * 1.1;
            });
          };
          this.set = (t) => {
            lid.rotation.x = mix(1.5, -0.2, part(t, 0, 0.2));
            type(Math.round(total * clamp((t - 0.14) / 0.56)), 1);
            const L = (t) => part(t, 0.0, 0.16);
            nodes.forEach((n) => n.m.scale.setScalar(Math.max(0.001, L(t - 0.42 - n.l * 0.14))));
            wires.forEach((w) => {
              w.m.material.opacity = 0.55 * L(t - 0.54 - w.l * 0.14);
            });
            beam.material.opacity = haze.material.opacity = 0;
            beam.material.opacity = part(t, 0.35, 0.6);
            haze.material.opacity = 0.6 * part(t, 0.35, 0.7);
            sparks.forEach((q) => (q.visible = false));
            steam.forEach((q) => (q.m.material.opacity = 0));
          };
          let m0 = 0;
          this.rest = () => {
            m0 = performance.now();
          };
          this.idle = (m) => {
            const u = m - m0;
            flow(u, 1);
            type(total, Math.floor(u / 550) % 2);
            net.rotation.y = Math.sin(u / 2600) * 0.16 + px * 0.9;
            net.rotation.x = -py * 0.4;
            net.position.y = 6 + Math.sin(u / 1500) * 0.07;
            steam.forEach((q) => {
              const k = (u / 3800 + q.i / 3) % 1;
              q.m.position.y = Y + 0.75 + k * 1.3;
              q.m.position.x = -1.55 + Math.sin(k * 5 + q.i) * 0.12;
              q.m.scale.setScalar(0.45 + k * 0.7);
              q.m.material.opacity = Math.sin(k * Math.PI) * 0.22 * clamp(u / 1500);
            });
          };
        },
      },
    });
    const list = scenes.map((s) => D2[s[0]] || D[s[0]]),
      all = list;
    /* Fixed starting numbers keep every scene's scatter the same on each visit. */
    const seeds = [
      11, 11, 208092734, 1015358507, 1015358507, 1015358507, 1220500712, 538891612, 538891612, 1327773410, 1327773410, 1327773410,
      1327773410,
    ];
    /* A scene is built the first time it is needed; the rest follow quietly after the opening. */
    all.forEach((d, i) => {
      d.g = new T.Group();
      d.g.visible = false;
      d.seed = seeds[i];
      d.ms = (d.ms || 2200) * 0.75;
      W.add(d.g);
    });
    const ready = (d) => {
      if (d.built) return;
      d.built = true;
      G = d.g;
      sd = d.seed;
      d.build();
      d.set = d.set || (() => {});
    };

    let mode = '',
      t0 = 0,
      raf = 0,
      door = 0,
      doorTo = 0,
      doorT = 0,
      doorA = 0,
      px = 0,
      py = 0,
      tx = 0,
      ty = 0,
      wait = 0,
      odd = false,
      last = 0,
      live = 0;
    const pos = V(0, 0, 0),
      look = V(0, 0, 0),
      p0 = V(0, 0, 0),
      l0 = V(0, 0, 0),
      p1 = V(0, 0, 0),
      l1 = V(0, 0, 0);
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
      tall = () => innerWidth < innerHeight;
    /* On upright screens the object is fitted to the width and lifted into the top half. */
    const aim = (d, key, P, L) => {
      P.set(...d[key][0]);
      L.set(...d[key][1]);
      if (key === 'inside') {
        P.set(0, d.flat[0], d.flat[1]);
        L.set(0, d.flat[0], 0);
      } else if (tall()) {
        const u = P.clone()
            .sub(V(0, d.y, 0))
            .normalize(),
          z = d.w / 0.46;
        /* The portrait is seen straight on, so the face keeps its true proportions. */
        if (d.side) u.set(0, 0, 1);
        else u.y = Math.max(u.y, 0.05);
        P.set(0, d.y, 0).addScaledVector(u, z);
        L.set(0, d.y - z * (d.lift || 0.21), 0);
        /* side moves the object to the right of the screen. */
        P.x -= d.side || 0;
        L.x -= d.side || 0;
        if (d.side) P.y = (d.y + L.y) / 2;
      }
    };
    const draw = () => {
      cam.position.set(pos.x + px * 0.55 * (1 - door), Math.max(0.4, pos.y + py * 0.25 * (1 - door)), pos.z);
      cam.lookAt(look);
      R.render(W, cam);
    };
    const frame = (now) => {
      raf = 0;
      const d = list[live];
      let go = false;
      if (mode === 'in') {
        const k = clamp((now - t0) / d.ms),
          e = ease(clamp(k * 1.15));
        pos.lerpVectors(p0, p1, e);
        const b = pos.distanceTo(l1),
          want = mix(p0.distanceTo(l1), p1.distanceTo(l1), e);
        if (d.idle && b > 0.1)
          pos
            .sub(l1)
            .multiplyScalar(want / b)
            .add(l1);
        look.lerpVectors(l0, l1, e);
        d.set(k);
        /* On phones the shadows follow every second frame, which keeps the move smooth. */
        if (k >= 1 || !tall() || (odd = !odd)) R.shadowMap.needsUpdate = true;
        if (k >= 1) {
          mode = '';
          d.rest && d.rest();
        }
        go = true;
      } else if (door !== doorTo) {
        const k = clamp((now - doorT) / d.openMs);
        door = mix(doorA, doorTo, k);
        if (now - doorT >= d.openMs) {
          door = doorTo;
          d.idle && doorTo === 0 && (last = 0);
        }
        d.open(door);
        aim(d, 'at', p0, l0);
        aim(d, 'inside', p1, l1);
        const e = ease(clamp(door * 1.25));
        pos.lerpVectors(p0, p1, e);
        look.lerpVectors(l0, l1, e);
        d.idle(now);
        R.shadowMap.needsUpdate = true;
        go = true;
      } else if (d.idle && !reduced && !mode) {
        go = true;
        if (now - last < 30) {
          raf = requestAnimationFrame(frame);
          return;
        }
        last = now;
        d.idle(now);
      }
      px += (tx - px) * 0.06;
      py += (ty - py) * 0.06;
      if (Math.abs(tx - px) + Math.abs(ty - py) > 0.004) go = true;
      draw();
      if (go && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      raf || (raf = requestAnimationFrame(frame));
    };
    const enter = (now) => {
      const d = list[cur];
      ready(d);
      live = cur;
      all.forEach((q) => (q.g.visible = q === d));
      light(d.l);
      door = doorTo = 0;
      d.open && d.open(0);
      aim(d, 'at', p1, l1);
      if (now) {
        mode = '';
        d.set(1);
        pos.copy(p1);
        look.copy(l1);
        R.shadowMap.needsUpdate = true;
        draw();
        if (d.idle) kick();
      } else {
        aim(d, 'from', p0, l0);
        if (tall()) {
          p0.set(...d.from[0]);
          p0.multiplyScalar(1.15);
          p0.y = Math.max(p0.y, 1);
        }
        mode = 'in';
        d.set(0);
        t0 = performance.now();
        kick();
      }
    };
    /* The Contact scene answers the pointer, the cards and the Say hello button. */
    const talk = (f) => {
      const d = list[live];
      if (live !== cur || !(d.say || d.turnTo)) return;
      if (mode) {
        mode = '';
        d.set(1);
        pos.copy(p1);
        look.copy(l1);
        d.rest && d.rest();
      }
      f(d);
      reduced ? draw() : kick();
    };
    gl = {
      page(i) {
        talk((d) => d.turnTo(i));
      },
      say(i) {
        talk((d) => d.say(i));
      },
      tell(a) {
        talk((d) => d.tell(a));
      },
      hit(x, y, early) {
        const d = list[live];
        return live === cur && d.hit && (early || !mode) ? d.hit(x, y) : -1;
      },
      hover(i) {
        const d = list[live];
        if (d.hit) d.hot = i;
      },
      to(now) {
        clearTimeout(wait);
        doorTo = door;
        if (now) {
          document.body.classList.remove('dip');
          enter(true);
          return;
        }
        document.body.classList.add('dip');
        wait = setTimeout(() => {
          document.body.classList.remove('dip');
          enter(false);
        }, 270);
      },
      door(on) {
        if (live !== cur) return;
        if (mode) {
          mode = '';
          list[live].set(1);
        }
        on && list[live].plan();
        doorA = door;
        doorTo = on ? 1 : 0;
        doorT = performance.now();
        if (reduced) {
          door = doorTo;
          list[cur].open(door);
          aim(list[cur], on ? 'inside' : 'at', pos, look);
          R.shadowMap.needsUpdate = true;
          draw();
        } else kick();
      },
      size() {
        R.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth > 1500 ? 1.25 : 1.6));
        R.setSize(innerWidth, innerHeight, false);
        cam.aspect = innerWidth / innerHeight;
        cam.fov = tall() ? 52 : 38;
        W.fog.near = tall() ? 20 : 12;
        W.fog.far = tall() ? 70 : 46;
        cam.updateProjectionMatrix();
        const o = doorTo && live === cur;
        clearTimeout(wait);
        document.body.classList.remove('dip');
        enter(true);
        if (o) {
          door = doorTo = 1;
          list[cur].plan();
          list[cur].open(1);
          aim(list[cur], 'inside', pos, look);
          R.shadowMap.needsUpdate = true;
          draw();
        }
      },
    };
    /* Prepare every scene once, off screen, so the first visit does not stutter. */
    const tiny = new T.WebGLRenderTarget(16, 16);
    tiny.texture.encoding = T.sRGBEncoding;
    let w = 0;
    const warm = () => {
      if (w >= all.length) return;
      if (!mode && !all[w].warm) {
        const v = all.map((d) => d.g.visible);
        ready(all[w]);
        all.forEach((d, i) => (d.g.visible = i === w));
        all[w].set(1);
        R.shadowMap.needsUpdate = true;
        R.setRenderTarget(tiny);
        R.render(W, cam);
        R.setRenderTarget(null);
        all.forEach((d, i) => (d.g.visible = v[i]));
        R.shadowMap.needsUpdate = true;
        if (!list[live].idle) draw();
        w++;
      }
      setTimeout(warm, 90);
    };
    addEventListener('resize', () => gl.size());
    document.addEventListener('visibilitychange', () => document.hidden || kick());
    if (!reduced)
      addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        tx = e.clientX / innerWidth - 0.5;
        ty = 0.5 - e.clientY / innerHeight;
        kick();
      });
    gl.size();
    if (!reduced) enter(false);
    setTimeout(warm, 2300);
  };

  /* ---------- Moving between scenes ---------- */
  let busy = 0,
    opened = false;
  const sec = $('#projects'),
    wg = $('#wg'),
    W = [...wg.querySelectorAll('.w')];
  let at0 = 0;
  /* The widgets stand in a ring: one in front, one each side, one behind. */
  const ring = () => {
    const one = wg.classList.contains('one'),
      on = sec.classList.contains('formed');
    W.forEach((w, i) => {
      let o = (i - at0 + W.length) % W.length;
      if (o > W.length / 2) o -= W.length;
      const back = Math.abs(o) > 1,
        f = o === 0;
      w.classList.toggle('front', f);
      w.inert = !on || back || (one && !f);
      w.style.zIndex = f ? 10 : back ? 1 : 5;
      w.style.opacity = on ? (back ? 0 : 1) : 0;
      w.style.transform = on
        ? f
          ? 'translate(-50%,-50%)'
          : `translate(-50%,-50%) translateX(${back ? 0 : o * 102}%) translateZ(${back ? -700 : -260}px) rotateY(${back ? 0 : o * -28}deg)`
        : '';
      w.style.transitionDelay = ring.first ? Math.abs(o) * 140 + 'ms' : '0ms';
    });
  };
  const spin = (d) => {
    at0 = (at0 + d + W.length) % W.length;
    ring();
  };
  const form = (on) => {
    sec.classList.toggle('formed', on);
    ring.first = on;
    ring();
    ring.first = false;
  };
  const pick = (w) => {
    const f = !!w;
    wg.classList.toggle('one', f);
    ring();
    $('#shut').textContent = f ? 'All projects' : 'Close';
  };
  const turn = (on) => {
    opened = on;
    clearTimeout(turn.t);
    pick();
    if (on) {
      at0 = 0;
      sec.classList.add('open');
      sec.scrollTop = 0;
      gl && gl.door(true);
      turn.t = setTimeout(() => form(true), gl && !reduced ? 860 : 0);
      $('#shut').focus({ preventScroll: true });
    } else {
      const was = sec.classList.contains('open');
      form(false);
      if (cur === PROJECTS && was) {
        gl && gl.door(false);
        turn.t = setTimeout(
          () => {
            sec.classList.remove('open');
            $('#door').focus({ preventScroll: true });
          },
          gl && !reduced ? 560 : 0,
        );
      } else sec.classList.remove('open');
    }
  };
  const tap = (w) => {
    const i = W.indexOf(w);
    if (i !== at0) {
      at0 = i;
      ring();
    } else if (S.projects[i] && !wg.classList.contains('one')) pick(w);
  };
  const show = (i, now = reduced) => {
    i = Math.max(0, Math.min(scenes.length - 1, i));
    if (i === cur && $('.scene.on')) return;
    cur = i;
    turn(false);
    document.querySelectorAll('.scene').forEach((s, k) => {
      s.classList.toggle('on', k === i);
      s.inert = k !== i;
    });
    document
      .querySelectorAll('#reel button')
      .forEach((b, k) => (k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
    document
      .querySelectorAll('header [data-go]')
      .forEach((b) => (b.dataset.go === scenes[i][0] ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
    if (tl.contains(document.activeElement)) tk.focus();
    tracks(false);
    items.some((b) => b.hasAttribute('aria-current')) ? tk.setAttribute('aria-current', 'true') : tk.removeAttribute('aria-current');
    $('#pv').disabled = !i;
    $('#nx').disabled = i === scenes.length - 1;
    $('.scene.on').scrollTop = 0;
    if (!now) {
      busy = performance.now() + 1100;
      document.body.classList.add('cut');
      clearTimeout(show.c);
      show.c = setTimeout(() => document.body.classList.remove('cut'), 680);
    }
    gl && gl.to(now);
    try {
      history.replaceState(null, '', '#' + scenes[i][0]);
    } catch {}
  };
  /* ---------- Tracks menu ---------- */
  const tk = $('#tk'),
    tl = $('#tl'),
    items = [...tl.querySelectorAll('button')];
  const tracks = (on) => {
    tl.hidden = !on;
    tk.setAttribute('aria-expanded', on);
  };
  tk.addEventListener('click', () => tracks(tl.hidden));
  document.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('.tracks')) tracks(false);
  });
  $('.tracks').addEventListener('focusout', (e) => {
    if (e.relatedTarget && !e.relatedTarget.closest('.tracks')) tracks(false);
  });
  $('.tracks').addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !tl.hidden) {
      tracks(false);
      tk.focus();
      e.stopPropagation();
      return;
    }
    const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!d || (tl.hidden && d < 0)) return;
    e.preventDefault();
    e.stopPropagation();
    if (tl.hidden) tracks(true);
    const i = items.indexOf(document.activeElement);
    items[i < 0 ? (d > 0 ? 0 : items.length - 1) : (i + d + items.length) % items.length].focus();
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.i) show(+b.dataset.i);
    else if (b.dataset.go) show(scenes.findIndex((s) => s[0] === b.dataset.go));
    else if (b.id === 'door') turn(true);
    else if (b.id === 'shut') wg.classList.contains('one') ? pick() : turn(false);
    else if (b.id === 'gp') spin(-1);
    else if (b.id === 'gn') spin(1);
    else if (b.classList.contains('w')) tap(b);
  });
  $('#pv').onclick = () => show(cur - 1);
  $('#nx').onclick = () => show(cur + 1);
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && opened) $('#shut').click();
    if (opened && /^Arrow(Left|Right)$/.test(e.key)) {
      if (!wg.classList.contains('one')) spin(e.key === 'ArrowRight' ? 1 : -1);
      return;
    }
    if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key)) show(cur + 1);
    if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) show(cur - 1);
  });
  addEventListener(
    'wheel',
    (e) => {
      if (performance.now() < busy || Math.abs(e.deltaY) < 12) return;
      const s = $('.scene.on'),
        d = Math.sign(e.deltaY);
      if (s.scrollHeight > s.clientHeight + 4 && (d > 0 ? s.scrollTop + s.clientHeight < s.scrollHeight - 4 : s.scrollTop > 4)) return;
      show(cur + d);
    },
    { passive: true },
  );
  let x0 = null,
    y0 = 0;
  addEventListener(
    'touchstart',
    (e) => {
      x0 = e.touches[0].clientX;
      y0 = e.touches[0].clientY;
    },
    { passive: true },
  );
  addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const d = e.changedTouches[0].clientX - x0,
      v = e.changedTouches[0].clientY - y0;
    if (Math.abs(d) > 50 && Math.abs(d) > Math.abs(v) * 1.4) {
      if (opened && wg.contains(e.target)) {
        if (!wg.classList.contains('one')) spin(d < 0 ? 1 : -1);
      } else show(cur + (d < 0 ? 1 : -1));
    }
    x0 = null;
  });
  if (S.showBlog) {
    const desk = $('#blog'),
      leaf = (e) => (gl && !e.target.closest('button') ? gl.hit(e.clientX, e.clientY) : -1);
    desk.addEventListener('click', (e) => {
      const b = e.target.closest('[data-page]'),
        i = b ? +b.dataset.page : leaf(e);
      if (i < 0) return;
      desk.querySelectorAll('[data-page]').forEach((q, k) => q.setAttribute('aria-pressed', k === i));
      gl && gl.page(i);
    });
    desk.addEventListener('pointermove', (e) => {
      desk.style.cursor = leaf(e) < 0 ? '' : 'pointer';
    });
    const wall = $('#education'),
      frameAt = (e) => (gl && !reduced && !e.target.closest('button') ? gl.hit(e.clientX, e.clientY) : -1);
    wall.addEventListener('click', (e) => {
      const i = frameAt(e);
      if (i >= 0) gl.page(i);
    });
    wall.addEventListener('pointermove', (e) => {
      wall.style.cursor = frameAt(e) < 0 ? '' : 'pointer';
    });
  }
  /* Two quick clicks or taps on the brain do the same as Open projects. */
  let tapped = 0;
  const onBrain = (e) => gl && !opened && !e.target.closest('button') && gl.hit(e.clientX, e.clientY, true) === 0;
  sec.addEventListener('click', (e) => {
    if (!onBrain(e)) {
      tapped = 0;
      return;
    }
    const now = performance.now();
    if (now - tapped < 550) {
      tapped = 0;
      turn(true);
    } else tapped = now;
  });
  sec.addEventListener('mousedown', (e) => {
    if (e.detail > 1 && onBrain(e)) e.preventDefault();
  });
  sec.addEventListener('pointermove', (e) => {
    sec.style.cursor = onBrain(e) ? 'pointer' : '';
  });
  const talkRoom = $('#contact'),
    bubble = (e) => (gl && !e.target.closest('button,.lk') ? gl.hit(e.clientX, e.clientY) : -1);
  talkRoom.addEventListener('click', (e) => {
    if (e.target.closest('[data-say]')) {
      gl && gl.say(0);
      return;
    }
    const i = bubble(e);
    if (i >= 0) gl.say(i);
  });
  talkRoom.addEventListener('pointermove', (e) => {
    const i = bubble(e);
    gl && gl.hover(i);
    talkRoom.style.cursor = i < 0 ? '' : 'pointer';
  });
  talkRoom.querySelectorAll('.lk').forEach((c) => {
    c.addEventListener('pointerenter', () => gl && gl.tell(c.dataset.app));
    c.addEventListener('pointerleave', () => gl && gl.tell(null));
  });
  const at = () =>
    Math.max(
      0,
      scenes.findIndex((s) => '#' + s[0] === location.hash),
    );
  addEventListener('hashchange', () => show(at()));
  show(at(), true);
  /* The signs in the scenes are drawn with the title typeface, so wait for it, briefly. */
  const face = new Image();
  face.src = window.PORTRAIT;
  Promise.race([
    Promise.all([
      face.decode(),
      document.fonts.load('400 66px Antonio'),
      document.fonts.load('400 37px "Albert Sans"'),
      document.fonts.load('500 36px "Albert Sans"'),
    ]),
    new Promise((r) => setTimeout(r, 2500)),
  ])
    .catch(() => {})
    .then(() => {
      try {
        start();
      } catch (e) {
        console.warn('3D scene unavailable, using the flat background', e);
        gl = null;
        $('#gl').style.display = 'none';
        document.body.classList.add('flat');
      }
    });
}
