// Guide pages (/guide/<slug>/): plain-English maths behind a series, for people searching the topic.
// Each section can show one of our posters (`piece` = product key) and an equation (`f`).
// Numbers quoted from our pieces come from src/data/math/<key>.json.
export interface GuideSection { h: string; p: string[]; f?: string; piece?: string; caption?: string }
export interface Guide {
  slug: string; series: string; title: string; desc: string; h1: string; kicker: string; lead: string;
  updated: string; sections: GuideSection[]; faq: { q: string; a: string }[];
  // Gift-style guides: a hand-picked shop grid instead of one series (series is then '').
  shop?: string[];
  // Other series this guide explains (their collection and product pages link to it too).
  also?: string[];
}

export const GUIDES: Guide[] = [
  {
    slug: 'what-is-a-strange-attractor',
    series: 'attractor',
    title: 'What Is a Strange Attractor? Lorenz and Chaos',
    desc: 'A strange attractor is the shape chaos settles into. A plain-English guide to the Lorenz, Thomas and Clifford attractors, with their equations.',
    h1: 'What is a strange attractor?',
    kicker: 'Guide // Chaos theory',
    lead: 'A strange attractor is the shape a chaotic system settles into. The motion never repeats and can\'t be predicted for long, yet it always stays on the same delicate shape. Here is what that means, with the equations behind our posters.',
    updated: '2026-11-13',
    sections: [
      {
        h: 'A point that follows a rule',
        p: [
          'Picture a single point moving through space. At every moment its velocity is set by a rule that depends only on where it is right now. Mathematicians call this a dynamical system, and the space it moves in the phase space.',
          'Start the point anywhere and, after a while, it stops wandering and falls onto a particular shape. That shape is the attractor: the place the motion is drawn to and never leaves.',
        ],
        f: 'dx/dt = f(x)',
      },
      {
        h: 'Three kinds of attractor',
        p: [
          'The simplest attractor is a fixed point: a pendulum with friction ends up hanging still. The next is a loop, called a limit cycle: a heartbeat or a ticking clock repeats the same path forever.',
          'The third kind is strange. The path never settles to a point and never closes into a loop, yet it stays inside a bounded shape. The name "strange attractor" was given by the mathematicians David Ruelle and Floris Takens in 1971.',
        ],
      },
      {
        h: 'The Lorenz attractor and the butterfly effect',
        p: [
          'In 1963 the meteorologist Edward Lorenz reduced a model of warm air rising and falling to three equations. With σ = 10, ρ = 28 and β = 8/3, the solution traces the famous two-winged shape: the point loops around one wing, then jumps to the other, with no pattern in how many loops it makes before switching.',
          'Lorenz noticed that two runs starting from almost the same numbers soon looked nothing alike. In 1972 he asked in a talk whether the flap of a butterfly\'s wings in Brazil could set off a tornado in Texas, and the idea got its name: the butterfly effect.',
        ],
        f: 'dx/dt = σ(y − x)\ndy/dt = x(ρ − z) − y\ndz/dt = xy − βz',
        piece: 'lorenc',
        caption: 'Lorenz: σ = 10, ρ = 28, β = 8/3, 260,000 steps.',
      },
      {
        h: 'Why it is called chaos',
        p: [
          'Chaos here has a precise meaning: the system is fully determined by its equations, yet a tiny difference at the start grows exponentially. The rate of that growth is the Lyapunov exponent λ. When λ is positive, small errors double again and again, so long-range prediction is impossible.',
          'For the Lorenz system λ is about 0.9. Our program measures it while drawing each poster: for the Lorenz piece it came out at 0.907, which means a difference between two nearby paths doubles roughly every 0.76 time units.',
        ],
        f: '|δ(t)| ≈ |δ₀|·e^(λt),   λ > 0',
      },
      {
        h: 'A shape with a fractal dimension',
        p: [
          'Paths in phase space can never cross, because from any point the rule allows only one future. So the path keeps folding into ever thinner layers without touching itself. The result is a fractal: the Lorenz attractor has a dimension of about 2.06, a little more than a surface and far less than a solid.',
        ],
      },
      {
        h: 'The Thomas attractor',
        p: [
          'In 1999 the biologist René Thomas wrote down a system where each coordinate is pushed by the sine of the next one and slowed by friction b. The equations are cyclically symmetric: swap x, y and z in a circle and nothing changes.',
          'For large b the motion dies down. Below about b = 0.208 it turns chaotic, and the point drifts through a labyrinth of sine waves. Our Thomas poster uses b = 0.18 and 420,000 steps.',
        ],
        f: 'dx/dt = sin y − bx\ndy/dt = sin z − by\ndz/dt = sin x − bz',
        piece: 'tomas',
        caption: 'Thomas: b = 0.18, 420,000 steps.',
      },
      {
        h: 'Attractors from two lines of code',
        p: [
          'Not every attractor needs calculus. The Clifford attractor (named after Clifford Pickover) and the Peter de Jong attractor are maps: each new point is computed directly from the previous one with a few sines and cosines. Iterate a few million times and the points pile up into silk-like veils.',
          'Change the four constants a, b, c and d slightly and the veil takes a completely different shape, which is why these maps are a favourite of artists who work in code.',
        ],
        f: 'xₙ₊₁ = sin(a·yₙ) + c·cos(a·xₙ)\nyₙ₊₁ = sin(b·xₙ) + d·cos(b·yₙ)',
        piece: 'klifordov-veo',
        caption: 'Clifford: a = 1.7, b = 1.7, c = 0.6, d = 1.2.',
      },
      {
        h: 'How our attractor posters are drawn',
        p: [
          'For the three-dimensional systems the program solves the equations with the fourth-order Runge-Kutta method, a standard way to follow a path accurately in small time steps. It records every step, hundreds of thousands of them, and projects the 3D path onto the page from a chosen angle.',
          'The light in the picture is density. Where the path passes more often, the line glows brighter. Nothing is painted by hand: the shape, the shading and the glow all come from the equations. Every product page lists the exact equations, parameters and measurements behind that piece.',
        ],
      },
    ],
    faq: [
      { q: 'What is a strange attractor in simple terms?', a: 'It is the shape a chaotic system settles into. The motion never repeats and is sensitive to its starting point, but it always stays on the same bounded, fractal shape.' },
      { q: 'What is the difference between an attractor and a strange attractor?', a: 'An ordinary attractor is a point or a closed loop, so the motion becomes still or periodic. On a strange attractor the motion never repeats, nearby paths drift apart, and the shape has a fractal dimension.' },
      { q: 'Is the Lorenz attractor the butterfly effect?', a: 'The butterfly effect is the property the Lorenz attractor made famous: tiny changes at the start grow into completely different outcomes. The two-winged shape of the attractor is often drawn as a butterfly too.' },
      { q: 'Which strange attractors can I get as a poster?', a: 'Our attractor series includes Lorenz, Thomas, Aizawa, Halvorsen, Rössler, Chen, Dadras, Sprott, Rabinovich, Four Wings, Clifford and De Jong, each printed on fine art matte paper.' },
    ],
  },
  {
    slug: 'mandelbrot-set-explained',
    series: 'mandelbrot',
    title: 'Mandelbrot Set Explained: z = z² + c in Plain English',
    desc: 'The Mandelbrot set explained in plain English: one equation, z² + c, the escape radius, seahorse valley, minibrots and how a deep zoom is computed and coloured.',
    h1: 'The Mandelbrot set explained: z = z² + c',
    kicker: 'Guide // Fractals',
    lead: 'The Mandelbrot set is the set of complex numbers c for which z = z² + c, started at z = 0 and repeated forever, never runs off to infinity. It is the most famous fractal, and that one line is its whole definition. Here is how that one line produces an endless coastline of spirals, seahorses and tiny copies of itself, and how our posters are computed from it.',
    updated: '2026-11-02',
    sections: [
      {
        h: 'One equation',
        p: [
          'Take a complex number c, a point on a plane with a real part (left-right) and an imaginary part (up-down). Start with z = 0, square it and add c. Then square the result and add c again, and keep going.',
          'For some values of c the numbers stay small forever. For others they grow without limit. The Mandelbrot set is every c whose numbers stay small. That is the entire definition.',
        ],
        f: 'zₙ₊₁ = zₙ² + c,   z₀ = 0',
      },
      {
        h: 'The escape radius',
        p: [
          'It is proven that once |z| grows past 2, it can never come back, so the point has escaped and c is outside the set. This gives a simple test a computer can run for every pixel: repeat the step until |z| passes 2, or until a maximum number of steps is reached.',
          'Points that never escape within that limit are treated as inside the set. Our posters use between 400 and 1,400 steps per pixel; the deeper the zoom, the more steps are needed to separate the inside from the edge.',
        ],
        f: '|zₙ| > 2  ⇒  c ∉ M',
      },
      {
        h: 'Where the colour comes from',
        p: [
          'The set itself is just one flat region. All the detail lives outside it, in how fast each point escapes. The program counts the steps each point takes to pass the escape radius, and that count becomes its colour and brightness.',
          'Points far from the set escape in one or two steps and stay dark. Points close to the edge hesitate for hundreds of steps and glow. So the bright filaments in the pictures trace the boundary of the set.',
        ],
        piece: 'mandelbrotov-skup',
        caption: 'The whole set, centred at −0.6986 + 0.0016i, 400 steps per pixel.',
      },
      {
        h: 'The shape of the set',
        p: [
          'The large heart-shaped body is the main cardioid: there the numbers settle onto a single value. The round bulb on its left, centred at −1 with radius ¼, is where they settle into a cycle of two. Around them sit smaller bulbs for cycles of three, four and more, each attached at a precise point.',
          'Adrien Douady and John Hubbard proved in 1982 that the set is connected: every piece, however small it looks, is joined to the main body by thin filaments. They also gave it its name, after Benoit Mandelbrot, who made the first detailed computer pictures of it at IBM around 1980.',
        ],
      },
      {
        h: 'Seahorse valley',
        p: [
          'The gap between the main cardioid and the left bulb, near c = −0.75 + 0.1i, is called seahorse valley. Zoom in and the edge curls into rows of spirals with tails like seahorses, and each spiral holds smaller spirals.',
          'Our Seahorse Valley poster is a window 0.0065 wide, centred at −0.7454 + 0.1127i: about 477 times closer than the full view, rotated 15 degrees and computed with 900 steps per pixel.',
        ],
        piece: 'dolina-morskih-konjica',
        caption: 'Seahorse Valley: 477× zoom, 900 steps per pixel.',
      },
      {
        h: 'Minibrots: the set inside itself',
        p: [
          'Follow a filament far enough and you will find a tiny copy of the whole set, complete with its own cardioid and bulbs. These are called minibrots, and there are infinitely many of them. The largest one on the real axis sits near c = −1.75, where the numbers settle into a cycle of three.',
          'The copies are never exact. Each is wrapped in decorations that reflect where it sits, which is why no two deep zooms look the same.',
        ],
        piece: 'mali-mandelbrot',
        caption: 'Minibrot: centred at −1.7574, 46× zoom.',
      },
      {
        h: 'An infinitely detailed edge',
        p: [
          'The boundary of the set is a fractal. However far you magnify it, new detail appears, and the edge is so crumpled that it has Hausdorff dimension 2, as Mitsuhiro Shishikura proved in 1998. In other words, the edge is as complex as a line can be while still being a line.',
          'The area of the set, by contrast, is finite: about 1.506 square units. And the set holds surprises. In 1991 Dave Boll found that counting the escape steps near the neck at −0.75 gives the digits of π.',
        ],
        f: 'dim_H(∂M) = 2',
      },
      {
        h: 'Mandelbrot and Julia sets',
        p: [
          'Every value of c also has its own fractal, the Julia set, drawn by fixing c and varying the starting z instead. The Mandelbrot set is a map of all of them: when c is inside the set, its Julia set is one connected piece; when c is outside, the Julia set shatters into dust.',
        ],
      },
      {
        h: 'How our Mandelbrot posters are made',
        p: [
          'Each poster is a window into the set: a centre point, a width and a rotation. The program tests about 1.5 million points for every image, counts their escape steps and maps the counts to colour. Every product page lists the exact centre, zoom and number of steps, so you can find the same spot yourself.',
        ],
        piece: 'spirala',
        caption: 'Spiral: 886× zoom, 1,400 steps per pixel.',
      },
    ],
    faq: [
      { q: 'What is the Mandelbrot set in simple terms?', a: 'It is the set of points c for which repeating "square it and add c", starting from zero, never grows without limit. Drawn on a plane, it forms the most famous fractal.' },
      { q: 'Why is the Mandelbrot set infinite?', a: 'Its area is finite, but its boundary is infinitely detailed: magnify any part of the edge and new spirals, filaments and smaller copies of the set keep appearing.' },
      { q: 'What is seahorse valley?', a: 'The region between the main cardioid and the left bulb, near −0.75 + 0.1i, where the edge forms spirals shaped like seahorse tails.' },
      { q: 'Who discovered the Mandelbrot set?', a: 'Robert Brooks and Peter Matelski drew an early picture of it in 1978. Benoit Mandelbrot made the first detailed images at IBM around 1980, and Adrien Douady and John Hubbard named it after him.' },
    ],
  },
  {
    slug: 'what-is-a-fractal-flame',
    series: 'flame',
    title: 'What Is a Fractal Flame? The Chaos Game Explained',
    desc: 'How fractal flames are made: the chaos game, iterated function systems, non-linear variations and log-density colour, in plain English.',
    h1: 'What is a fractal flame?',
    kicker: 'Guide // Fractals',
    lead: 'A fractal flame is a picture made by a single point jumping millions of times between a few simple rules picked at random. Where it lands most often, the image glows. Here is how a handful of rules turns into smoke, feathers and petals.',
    updated: '2026-11-02',
    sections: [
      {
        h: 'The chaos game',
        p: [
          'Draw three corners of a triangle and put a point anywhere. Now pick one corner at random and move the point halfway towards it. Repeat. After a few thousand jumps the points form the Sierpinski triangle, a fractal of triangles inside triangles, even though every single jump was random.',
          'This is the chaos game, popularised by the mathematician Michael Barnsley. The randomness only decides the order of the jumps. The shape itself is fixed by the rules.',
        ],
        f: 'xₙ₊₁ = Fᵢ(xₙ),   i chosen at random',
      },
      {
        h: 'Iterated function systems',
        p: [
          'Each rule in the chaos game is a function that shrinks, turns and shifts the plane. A set of such rules is called an iterated function system, or IFS, described by John Hutchinson in 1981. Its fractal is the one shape that every rule maps back onto part of itself.',
          'In 1988 Barnsley showed in his book Fractals Everywhere that just four of these rules draw a fern, down to the smallest leaflet. This is the Barnsley fern, and it made the idea famous.',
        ],
        f: 'A(x, y) = (a·x + b·y + c,  d·x + e·y + f)',
      },
      {
        h: 'From fern to flame',
        p: [
          'Plain IFS rules only use straight-line maps, so their fractals look crisp and geometric. In 1992 the programmer Scott Draves added a bend: after the straight-line step, each rule passes the point through a non-linear function called a variation, such as sine, sphere, swirl, spiral or horseshoe.',
          'The variations curve the plane, and the result no longer looks like geometry. It looks like smoke, silk and fire, which is where the name comes from. Draves later used flames in Electric Sheep, a screensaver started in 1999 that shares flames between thousands of computers.',
        ],
        f: 'F(x) = Σ wⱼ·Vⱼ(A·x)',
        piece: 'dim',
        caption: 'Smoke: a few rules with threefold symmetry, about 10 million points.',
      },
      {
        h: 'Brightness on a log scale',
        p: [
          'A flame is a histogram: the program counts how many times the point lands on each pixel. Some pixels are hit millions of times and others only a few, so a straight count would show a bright blob and nothing else.',
          'Flames use the logarithm of the count instead. That compresses the range, so the dense core still glows while the faintest wisps stay visible. It is the same trick the eye uses to see both a bright window and a dark room.',
        ],
        f: 'L = log(1 + n) / log(1 + nₘₐₓ)',
      },
      {
        h: 'Colour from history',
        p: [
          'Each rule carries its own colour value. Every time the point jumps, its colour moves halfway towards the colour of the rule it just used. A pixel\'s colour is then the average of the colours of all the points that landed on it.',
          'So the colour records where the point has been, not just where it is. Regions built mostly by one rule take its colour, and regions where several rules meet blend them.',
        ],
        piece: 'perje',
        caption: 'Feathers: colour follows which rules each point came through.',
      },
      {
        h: 'Symmetry',
        p: [
          'Add one more rule that simply rotates the point by a fixed angle, and the whole flame gains rotational symmetry. With a rotation of a fifth of a turn, every feature repeats five times around the centre, like the petals of a flower.',
        ],
        piece: 'ruza',
        caption: 'Rose: fivefold symmetry around a warm core.',
      },
      {
        h: 'How our flame posters are made',
        p: [
          'For each piece the program chooses two to four rules, each with its own straight-line map and one or two variations from a set of twelve, and sometimes a rotational symmetry. It tests many candidate sets of rules and keeps one whose flame fills the page well, neither collapsed to a dot nor scattered into dust.',
          'It then runs the chaos game for about ten million points, builds the log-density image and maps the colour history to the palette. The rules are fixed by the piece\'s number, so the same piece always comes out the same.',
        ],
      },
    ],
    faq: [
      { q: 'What is a fractal flame?', a: 'A fractal flame is an image made by the chaos game with non-linear rules: a point jumps millions of times between a few functions picked at random, and the picture shows how often it lands on each pixel, on a log scale, coloured by the rules it passed through.' },
      { q: 'Who invented fractal flames?', a: 'Scott Draves devised the fractal flame algorithm in 1992, building on iterated function systems (John Hutchinson, 1981) and the chaos game popularised by Michael Barnsley.' },
      { q: 'What is the difference between a fractal flame and an IFS fractal?', a: 'A classic IFS fractal like the Barnsley fern uses only straight-line maps and draws points as on or off. A flame adds non-linear variations, log-density brightness and colour from the rules, which gives its soft, smoky look.' },
      { q: 'Are fractal flames really fractals?', a: 'Yes. Each is the attractor of an iterated function system: the shape that the rules map back onto itself, with detail repeating at smaller and smaller scales.' },
    ],
  },
  {
    slug: 'hopf-fibration-explained',
    series: 'hopf',
    title: 'The Hopf Fibration Explained: Circles from 4D',
    desc: 'The Hopf fibration in plain English: the 3-sphere, linked circles, nested tori and stereographic projection, with the maths behind our 4D posters.',
    h1: 'The Hopf fibration explained',
    kicker: 'Guide // 4D geometry',
    lead: 'The Hopf fibration fills a four-dimensional sphere entirely with circles, every one of them linked with every other like the links of a chain. Here is what that means, and how it is brought down into our three dimensions to be drawn.',
    updated: '2026-11-02',
    sections: [
      {
        h: 'A sphere in four dimensions',
        p: [
          'An ordinary circle is all the points at distance 1 from a centre in the flat plane. An ordinary sphere is the same idea in three dimensions. The three-sphere, written S³, is the same idea once more, in four dimensions: all the points (x, y, z, w) with x² + y² + z² + w² = 1.',
          'We can\'t see four dimensions directly, but we can compute in them. A handy way is to pair the four coordinates into two complex numbers, z₁ = x + iy and z₂ = z + iw, so a point of S³ is a pair with |z₁|² + |z₂|² = 1.',
        ],
        f: '|z₁|² + |z₂|² = 1',
      },
      {
        h: 'Hopf\'s map',
        p: [
          'In 1931 the mathematician Heinz Hopf found a map that sends every point of S³ to a point on an ordinary sphere S². Many points of S³ land on the same spot of S², and they always form a circle. So S³ is filled completely with circles, one circle for every point of the ordinary sphere, and no two circles share a point.',
          'A space filled with circles in this tidy way is called a fibration, and each circle is a fibre. Written as symbols, the circle S¹ sits inside the three-sphere S³, which lies over the sphere S².',
        ],
        f: 'S¹ → S³ → S²\n(z₁, z₂) ↦ (2z₁z̄₂,  |z₁|² − |z₂|²)',
      },
      {
        h: 'Every circle linked with every other',
        p: [
          'The surprising part: any two of these circles are linked. They never touch, yet you couldn\'t pull them apart without cutting one, just like two links of a chain. Hopf proved that this linking can\'t be undone by any smooth deformation, which made the fibration a landmark of topology.',
          'Take all the points on one circle of latitude of the ordinary sphere. Their fibres sweep out a torus, a doughnut shape, wound with circles that twist around it. Different latitudes give nested tori, one inside the next.',
        ],
        piece: 'snop',
        caption: 'Fibration: nested tori, each wound with linked circles.',
      },
      {
        h: 'Down into our space',
        p: [
          'To draw S³ we use stereographic projection, the same trick that maps the globe onto flat paper. Pick one point of S³ as the pole, then send every other point along a straight line from the pole into ordinary three-dimensional space.',
          'This projection keeps circles as circles. The only exception is the fibre through the pole itself, which becomes a straight line running off to infinity. Every other fibre becomes an ordinary round circle, still linked with all the rest.',
        ],
        f: 'p ↦ (x, y, z) / (1 − w)',
      },
      {
        h: 'Where it turns up in physics',
        p: [
          'The Hopf fibration appears well beyond pure geometry. The state of a qubit, the basic unit of quantum information, is a point of S³ up to a phase, and the Bloch sphere that physicists draw is exactly the S² at the bottom of the Hopf map. It also shows up in the mathematics of the magnetic monopole and of spinning rigid bodies.',
          'The films Dimensions by Jos Leys, Étienne Ghys and Aurélien Alvarez brought pictures of it to a wide audience.',
        ],
      },
      {
        h: 'How our Hopf posters are made',
        p: [
          'For each piece the program picks between 100 and 320 points on the ordinary sphere, either along several circles of latitude, which gives nested tori, or along a spiral from pole to pole, which gives a vortex. For every point it computes the matching circle in S³ at 260 points around it.',
          'Each circle is projected stereographically, turned to the chosen viewing angle and drawn as a fine line of light, brighter towards the front. Nothing is approximated by hand: every ring on the poster is one exact fibre of the Hopf map.',
        ],
        piece: 'vrtlog',
        caption: 'Vortex: fibres over a spiral on the sphere.',
      },
    ],
    faq: [
      { q: 'What is the Hopf fibration in simple terms?', a: 'It is a way of filling the four-dimensional sphere S³ completely with circles, one for each point of an ordinary sphere, so that every pair of circles is linked like two links of a chain.' },
      { q: 'Why are the circles linked?', a: 'Because of how the Hopf map twists S³ around the sphere below it. Hopf proved in 1931 that the linking is a topological fact: no smooth deformation of the map can undo it.' },
      { q: 'How can you draw something from four dimensions?', a: 'With stereographic projection, which maps the four-dimensional sphere into ordinary 3D space and keeps circles as circles. The 3D picture is then viewed from an angle, like any object.' },
      { q: 'What are the tori in Hopf fibration pictures?', a: 'The circles that lie over one circle of latitude on the ordinary sphere sweep out a torus. Several latitudes give nested tori, each wound with linked circles.' },
    ],
  },
  {
    slug: 'math-gifts',
    series: '',
    shop: ['lorenc', 'mandelbrotov-skup', 'snop', 'klifordov-veo', 'tomas', 'dolina-morskih-konjica', 'metropola', 'dim'],
    title: 'Math Gifts for Mathematicians, Physicists and Coders',
    desc: 'Math gift ideas that look good on a wall: Lorenz, Mandelbrot and Hopf posters drawn from real equations, for mathematicians, physicists and programmers.',
    h1: 'Math gifts for people who love equations',
    kicker: 'Guide // Gifts',
    lead: 'A good math gift is one the person actually puts on the wall. These posters are drawn from real equations, so they read as art to everyone and as maths to the one who knows. Here is which piece suits whom.',
    updated: '2026-11-02',
    sections: [
      {
        h: 'For the physicist: the Lorenz attractor',
        p: [
          'The Lorenz attractor is where chaos theory began: three equations from a 1963 weather model, and the first picture of the butterfly effect. Anyone who has studied physics, meteorology or differential equations will recognise the two wings at once.',
          'The poster is the real solution of the equations, 260,000 steps long, with σ = 10, ρ = 28 and β = 8/3 printed in the corner.',
        ],
        piece: 'lorenc',
        caption: 'Lorenz: the classic chaos theory gift.',
      },
      {
        h: 'For the mathematician: the Mandelbrot set',
        p: [
          'The most famous fractal, defined by one line, z² + c. The full set is the safe choice; a deep zoom such as Seahorse Valley is the one that starts conversations, because only someone who knows the set will recognise where it comes from.',
        ],
        piece: 'mandelbrotov-skup',
        caption: 'The Mandelbrot set: one equation, an infinite coastline.',
      },
      {
        h: 'For the topologist: the Hopf fibration',
        p: [
          'Circles from the fourth dimension, every one linked with every other. The Hopf fibration is a favourite of geometers and topologists, and of physicists too, since it is the shape behind the Bloch sphere of a qubit. It rarely appears on posters, which makes it a gift they won\'t already own.',
        ],
        piece: 'snop',
        caption: 'Fibration: nested tori of linked circles.',
      },
      {
        h: 'For the programmer: the Clifford attractor',
        p: [
          'Two lines of code with four sines and cosines, iterated millions of times. Programmers like the Clifford attractor because they can write it in a minute and still be surprised by what it draws. Every one of our posters is computed this way, by a program written line by line.',
        ],
        piece: 'klifordov-veo',
        caption: 'Clifford\'s Veil: four constants, one silk-like veil.',
      },
      {
        h: 'For the music lover: sound waves',
        p: [
          'Not every math gift has to look like maths. The sound wave series turns signals into landscapes and cities, built from sine waves, envelopes and Perlin noise. It suits engineers, musicians and anyone who works with audio.',
        ],
        piece: 'metropola',
        caption: 'Metropolis: a spectrogram turned into a city.',
      },
      {
        h: 'Choosing a size and frame',
        p: [
          'Every poster comes in 30 × 40 cm (12 × 16 in), 45 × 60 cm (18 × 24 in) or 60 × 80 cm (24 × 32 in). The smallest suits a desk, an office or a gift you aren\'t sure where they will hang. 45 × 60 works above a bed or a desk, and 60 × 80 is the one for above a sofa or a large empty wall.',
          'Framed prints arrive in a black or natural wood frame with plexiglass, ready to hang, which makes them the easiest gift: no trip to a framer. Black suits the darker pieces; natural wood softens them for a warmer room.',
        ],
      },
      {
        h: 'Ordering a gift',
        p: [
          'Each poster is printed to order on fine art matte paper and shipped worldwide with free shipping. Because every print is made when you order, order a little earlier before holidays. You can send it straight to the person\'s address.',
          'Every product page explains the maths behind that exact piece: its equations, parameters and measurements. That makes a good message to go with the gift.',
        ],
      },
    ],
    faq: [
      { q: 'What is a good gift for a mathematician?', a: 'Something that shows real maths rather than a joke about it. A poster of the Mandelbrot set, a strange attractor or the Hopf fibration, drawn from the actual equations, works on any wall and still means something to a mathematician.' },
      { q: 'What is a good gift for a physicist?', a: 'The Lorenz attractor, the original picture of chaos and the butterfly effect, or the Hopf fibration, which appears in quantum mechanics as the geometry of a qubit.' },
      { q: 'Can I ship a poster directly to someone else?', a: 'Yes. Enter their address at checkout. Shipping is free worldwide.' },
      { q: 'Which size should I choose for a gift?', a: '30 × 40 cm is the safe choice when you don\'t know the wall. Choose 45 × 60 cm above a bed, or 60 × 80 cm for a statement piece above a sofa.' },
    ],
  },
  {
    slug: 'perlin-noise-explained',
    series: 'ridges',
    also: ['flux', 'structure'],
    title: 'Perlin Noise Explained: Octaves and Gradients',
    desc: 'Perlin noise explained in plain English: what it is, how gradients and octaves work, and how it turns sound waves into the landscapes on our posters.',
    h1: 'Perlin noise explained',
    kicker: 'Guide // Code',
    lead: 'Perlin noise is the most famous trick in computer graphics: a way to make randomness look natural. Clouds in films, mountains in games and the lines on our sound wave posters all use it. Here is how it works.',
    updated: '2026-11-03',
    sections: [
      {
        h: 'Why plain randomness looks wrong',
        p: [
          'Ask a computer for random numbers and draw them as a line, and you get static: every value jumps with no relation to the one before. Nature doesn\'t look like that. A coastline, a cloud or a mountain ridge changes gradually, with large shapes and small details at the same time.',
          'What we want is randomness that is smooth: nearby points get similar values, distant points get unrelated ones. That is exactly what Perlin noise gives.',
        ],
      },
      {
        h: 'Ken Perlin and Tron',
        p: [
          'Ken Perlin worked on the computer graphics of the film Tron (1982) and was frustrated by how machine-like computer images looked. In 1983 he developed a noise function to give surfaces a natural texture, and published it in 1985. In 1997 he received an Academy Award for Technical Achievement for it.',
          'Since then it has been used for clouds, fire, marble, terrain and water in countless films and games, and it is built into creative coding tools such as Processing and p5.js.',
        ],
      },
      {
        h: 'How it works: gradients on a grid',
        p: [
          'Imagine a grid laid over space. At every grid point the function picks a random direction, a gradient. To get the value at any point in between, it looks at the nearby grid points, measures how far the point lies along each of their directions, and blends those numbers with a smooth curve.',
          'Because the blending is smooth, the result has no jumps. Because the directions are random, it has no visible pattern. And because the same coordinates always give the same value, the noise can be computed again at any time, identically.',
        ],
        f: 'fade(t) = 6t⁵ − 15t⁴ + 10t³',
      },
      {
        h: 'Octaves: large shapes and fine detail',
        p: [
          'One layer of Perlin noise gives gentle hills. Real landscapes have hills, rocks and pebbles at once. So the noise is added up in layers called octaves: each layer twice as fine as the last and, typically, half as strong.',
          'Our program uses four octaves with a falloff of 0.5, so the first layer sets the broad swell of a line and the last adds the slight roughness that makes it look drawn rather than ruled.',
        ],
        f: 'noise(x) = Σₖ 0.5ᵏ · perlin(2ᵏ·x),   k = 0…3',
      },
      {
        h: 'From noise to sound waves',
        p: [
          'On First Signal, from the Ridges series, each of the 56 lines is one waveform. A Gaussian envelope decides where the signal is loud, a carrier wave makes it oscillate, and two noise layers shape it: one for the slow swell, one for the fine texture. Every line samples the noise at a slightly different row, so neighbouring lines look related but never identical.',
          'Stacked one behind another, with each line hiding the ones behind it, the waveforms read as a mountain range at night.',
        ],
        f: 'yᵢ(t) = bᵢ − A·env(t)·(n₁(t)² + |sin(2π·f·t + φᵢ)|³·n₂(t))',
        piece: 'prvi-signal',
        caption: 'First Signal: 56 waveforms shaped by two layers of noise.',
      },
      {
        h: 'Noise around a circle',
        p: [
          'On the Orbit posters the same signal is wound into rings. There is a catch: if you sample noise along a straight line and bend it into a circle, the end won\'t meet the start and the ring breaks. The fix is to sample the noise along a circle in noise space itself, at (cos θ, sin θ), so the values return exactly to where they began.',
        ],
        f: 'rᵢ(θ) = Rᵢ + A·env(θ)·noise(cos θ, sin θ, i)',
        piece: 'nulta-orbita',
        caption: 'Orbit Zero: 40 rings, each a seamless loop of noise.',
      },
      {
        h: 'The same seed, the same picture',
        p: [
          'Perlin noise looks random but is fully determined by its seed. Our programs fix the seed for each piece, so the same equations and the same seed always draw the same lines. That is why every print of a piece is identical to the image you see on its page.',
        ],
      },
    ],
    faq: [
      { q: 'What is Perlin noise in simple terms?', a: 'A function that returns smooth random values: nearby inputs give similar outputs, so it looks like natural variation rather than static. It is used for clouds, terrain, textures and organic lines.' },
      { q: 'What are octaves in Perlin noise?', a: 'Layers of noise added together, each one finer and weaker than the last. A few octaves give both large shapes and small detail, like hills with rocks on them.' },
      { q: 'Who invented Perlin noise?', a: 'Ken Perlin, in 1983, after working on the film Tron. He published it in 1985 and received an Academy Award for Technical Achievement in 1997.' },
      { q: 'What is the difference between Perlin noise and random noise?', a: 'Random noise has no relation between neighbouring values, so it looks like static. Perlin noise changes smoothly, so it looks like something from nature.' },
    ],
  },
  {
    slug: 'fractal-art',
    series: '',
    shop: ['mandelbrotov-skup', 'dolina-morskih-konjica', 'dim', 'perje', 'lorenc', 'klifordov-veo', 'drvo-signala', 'snop'],
    title: 'Fractal Art: Meaning, Types and Examples',
    desc: 'What fractal art is, where it came from and how it is made: the Mandelbrot set, fractal flames, strange attractors and recursive rules, with real examples.',
    h1: 'Fractal art: meaning, types and examples',
    kicker: 'Guide // Fractals',
    lead: 'Fractal art is art made from shapes that repeat at every scale, computed rather than drawn by hand. Here is what makes a shape a fractal, where the art form came from, and the main kinds of fractal art you will see on our walls and elsewhere.',
    updated: '2026-11-13',
    sections: [
      {
        h: 'What a fractal is',
        p: [
          'A fractal is a shape whose parts look like the whole. Zoom into a fern leaf and each leaflet is a small fern; zoom into a coastline and the bays have bays. Mathematically, a fractal has detail at every scale and a dimension that isn\'t a whole number.',
          'The Koch snowflake is the classic example: replace the middle third of every edge with a small triangle, forever. The outline becomes infinitely long while enclosing a finite area, and its dimension is about 1.26, more than a line and less than a surface.',
        ],
        f: 'D = log 4 / log 3 ≈ 1.262',
      },
      {
        h: 'Where fractal art came from',
        p: [
          'Mathematicians found fractal shapes long before anyone could see them properly: Georg Cantor\'s set in 1883, Helge von Koch\'s snowflake in 1904, Wacław Sierpiński\'s triangle in 1915. Without computers, they were mostly seen as curiosities.',
          'In 1975 Benoit Mandelbrot coined the word "fractal", and his 1982 book The Fractal Geometry of Nature showed that clouds, mountains and coastlines follow the same rules. Computer images of the Mandelbrot set spread through magazines in the 1980s, and fractal art became one of the first art forms made entirely with code.',
        ],
      },
      {
        h: 'Escape-time fractals: the Mandelbrot set',
        p: [
          'The best-known kind of fractal art comes from repeating one equation for every point of the plane and colouring each point by how quickly the numbers escape to infinity. The Mandelbrot set, z² + c, is the classic. Its edge holds endless spirals, and deep zooms show places no one has seen before.',
        ],
        piece: 'dolina-morskih-konjica',
        caption: 'Seahorse Valley: a deep zoom into the Mandelbrot set.',
      },
      {
        h: 'Fractal flames',
        p: [
          'A fractal flame is drawn by a single point jumping millions of times between a few random rules. Where it lands most often, the image glows. Invented by Scott Draves in 1992, flames have a soft, smoky look quite unlike the hard edges of the Mandelbrot set.',
        ],
        piece: 'dim',
        caption: 'Smoke: a fractal flame with threefold symmetry.',
      },
      {
        h: 'Strange attractors',
        p: [
          'Strange attractors come from chaos theory: the path of a point moving by a set of equations, like the Lorenz system. The path never repeats and folds into layers within layers, which gives the shape a fractal dimension. The Lorenz attractor\'s is about 2.06.',
        ],
        piece: 'lorenc',
        caption: 'Lorenz: the original strange attractor.',
      },
      {
        h: 'Recursive rules',
        p: [
          'Another family grows from rules that call themselves: "a branch is a line, then two smaller branches". The biologist Aristid Lindenmayer wrote such rules for plant growth in 1968, and artists later turned them into drawing programs. Each rule is simple; applied thousands of times, it builds trees, coral and architecture.',
        ],
        piece: 'drvo-signala',
        caption: 'Signal: blocks of light grown by recursive rules.',
      },
      {
        h: 'Is fractal art real art?',
        p: [
          'The equations are discovered, not invented, but the picture is chosen. Someone decides where to look in the Mandelbrot set, which rules to combine in a flame, which angle to view an attractor from, which colours to use and when a piece is finished. Like photography, the medium does much of the work, and the eye does the rest.',
        ],
      },
      {
        h: 'Fractal art on a wall',
        p: [
          'Fractals suit large prints because they reward a closer look: the detail keeps going. Our posters are printed on fine art matte paper at 300 DPI, so the fine filaments stay sharp up close. Every product page lists the exact equations and parameters behind its piece.',
        ],
      },
    ],
    faq: [
      { q: 'What is fractal art?', a: 'Art made from fractals, shapes with detail that repeats at every scale, computed from mathematical rules rather than drawn by hand. The main kinds are escape-time fractals like the Mandelbrot set, fractal flames, strange attractors and recursive rule systems.' },
      { q: 'How is fractal art made?', a: 'With a program that applies a mathematical rule many times, from thousands to millions of iterations, and turns the results into colour and brightness. The artist chooses the rule, the view, the colours and the final composition.' },
      { q: 'Who invented fractal art?', a: 'No single person. Benoit Mandelbrot coined the word "fractal" in 1975 and made the first detailed images of the Mandelbrot set around 1980; fractal art grew from the computer images that followed in the 1980s.' },
      { q: 'What is the most famous fractal?', a: 'The Mandelbrot set, defined by repeating z² + c. Its boundary is infinitely detailed and full of spirals and small copies of the whole set.' },
    ],
  },
  {
    slug: 'sound-wave-art',
    series: 'ridges',
    also: ['city', 'orbit'],
    title: 'Sound Wave Art: Waveforms, Spectrograms and Prints',
    desc: 'Sound wave art explained: how a waveform and a spectrogram turn sound into a picture, from frequency and harmonics to envelopes, with real wall art examples.',
    h1: 'Sound wave art: waveforms, spectrograms and prints',
    kicker: 'Guide // Sound',
    lead: 'Sound wave art turns something you hear into something you can see. A sound is a pressure wave, and there are two classic ways to draw it: as a waveform, which shows loudness over time, and as a spectrogram, which shows which frequencies are playing at each moment. Here is how both work, and how our sound wave posters are made with code.',
    updated: '2026-11-14',
    sections: [
      {
        h: 'What a sound wave is',
        p: [
          'Sound is air being pushed and pulled. A speaker cone or a guitar string moves back and forth, the air next to it is squeezed and stretched, and that pattern of pressure travels outward at about 343 metres per second.',
          'A microphone turns the pressure at one point into a number that changes over time. Plot that number and you have a waveform. Its height is the amplitude, which we hear as loudness, and how many times it repeats per second is the frequency, measured in hertz, which we hear as pitch. People hear roughly from 20 Hz to 20,000 Hz; the A above middle C is 440 Hz.',
        ],
        f: 'y(t) = A·sin(2π·f·t + φ)',
      },
      {
        h: 'Harmonics: why a violin and a flute sound different',
        p: [
          'A pure sine wave sounds thin, like a tuning fork. Real instruments play many sine waves at once: a fundamental frequency plus partials above it. On a string or a voice the partials sit near whole multiples of the fundamental and are called harmonics.',
          'How strong each partial is gives a sound its colour, or timbre. A violin and a flute playing the same 440 Hz note share the fundamental but mix their partials differently, so their waveforms have different shapes even though the pitch is the same.',
        ],
        f: 'y(t) = Σₖ aₖ·sin(2π·k·f·t + φₖ)',
      },
      {
        h: 'The envelope: how a sound starts and fades',
        p: [
          'A sound also changes over time. A piano note hits hard and fades; a bowed cello note swells and holds. The curve that shapes the loudness over time is the envelope. In a waveform plot it is the outline you see around the fast wiggles inside.',
          'Musicians and synthesiser makers describe it in four parts: attack, decay, sustain and release. A drum is almost all attack; a pad sound is almost all sustain. The envelope is often what makes a waveform picture recognisable at a glance.',
        ],
      },
      {
        h: 'Waveform art: loudness over time',
        p: [
          'The simplest sound wave art is a waveform drawn large: time runs left to right, amplitude goes up and down. A spoken phrase or a few seconds of a song becomes a row of peaks and valleys, loud passages tall and quiet ones flat.',
          'Stack many waveforms and the picture becomes a landscape. Our Silent Storm poster stacks 62 lines. Each one carries a fast carrier wave of 47.6 cycles shaped by smooth envelopes and a little noise, and the lines in front hide the ones behind, so the sound reads as a mountain range.',
        ],
        f: 'yᵢ(t) = bᵢ − A·env(t)·eᵢ·(1.56·n₁(t)² + 0.45·|sin(2π·f·t + φᵢ)|³·n₂(t))',
        piece: 'tiha-oluja',
        caption: 'Silent Storm: 62 stacked waveforms, carrier 47.6, 37,262 samples.',
      },
      {
        h: 'Circular waveforms',
        p: [
          'Wrap the time axis around a circle and a waveform becomes a ring: the angle is time and the radius moves in and out with the amplitude. A loop of sound closes back on itself, which suits a sound that repeats.',
          'Our circular waveform posters nest dozens of these rings. Orbit Zero has 40 rings, 36,000 samples in all, with each ring pushed outward where its envelope is loud.',
        ],
        f: 'rᵢ(θ) = Rᵢ + A·env(θ)·eᵢ·(1.56·n₁(θ)² + 0.45·|sin(f·θ + φᵢ)|³·n₂(θ))',
        piece: 'nulta-orbita',
        caption: 'Orbit Zero: 40 rings, carrier 41, 36,000 samples.',
      },
      {
        h: 'Spectrograms: which frequencies, when',
        p: [
          'A waveform shows how loud a sound is, but not which notes are in it. For that you split the sound into its frequencies. In 1822 Joseph Fourier showed that any repeating signal can be written as a sum of sine waves, and the Fourier transform finds how much of each frequency a signal contains.',
          'A spectrogram applies the transform to one short slice of sound after another and lays the results side by side: time along one axis, frequency along the other, strength as brightness or height. Bell Labs built the first sound spectrograph in the 1940s, and the fast Fourier transform of Cooley and Tukey, published in 1965, made spectrograms quick enough for any computer.',
        ],
        f: 'X(f) = ∫ x(t)·e^(−2πi·f·t) dt',
      },
      {
        h: 'Spectrogram cities',
        p: [
          'Draw a spectrogram in 3D, with strength as height, and every cell of the grid becomes a tower. Low and high frequencies form the streets; loud moments rise into skyscrapers. That is the idea behind our Spectrogram City series.',
          'Metropolis is a 26 × 26 grid, 676 towers. The height of each tower comes from a signal built from four partials and three swells, multiplied across frequency band and time slice, with a little noise so no two neighbouring towers are quite the same height.',
        ],
        f: 'H(i, j) = (0.75·s(i/G)·s(j/G) + 0.25·n(i, j))^2.1 · c(i, j)',
        piece: 'metropola',
        caption: 'Metropolis: 26 × 26 grid, 676 towers.',
      },
      {
        h: 'Recorded sound or written sound?',
        p: [
          'Some sound wave art starts from a recording: a voice message, a first dance song, a heartbeat. The shape is then fixed by the audio. Our posters work the other way round. The sound is written as equations, a sum of partials shaped by envelopes, and the program draws it directly, so every line can be tuned for the picture.',
          'Each product page lists the exact equations, parameters and measurements behind that piece. What you see on the page is exactly the print you get, on fine art matte paper at 300 DPI, framed or unframed.',
        ],
      },
    ],
    faq: [
      { q: 'What is sound wave art?', a: 'Art that turns sound into a picture, usually as a waveform (loudness over time) or a spectrogram (which frequencies play at each moment). It can start from a recording or from a sound written as equations.' },
      { q: 'What is the difference between a waveform and a spectrogram?', a: 'A waveform shows the amplitude of a sound over time, so you see how loud it is. A spectrogram shows the strength of each frequency over time, so you see which notes and tones are in it.' },
      { q: 'How is a spectrogram made?', a: 'The sound is cut into short slices, each slice is split into its frequencies with a Fourier transform, and the results are placed side by side, with strength shown as brightness or height.' },
      { q: 'Is sound wave art a good gift for a musician?', a: 'It suits musicians, sound engineers and anyone who works with audio, because the picture uses the same waveforms and spectrograms they see in their software every day.' },
    ],
  },
  {
    slug: 'clifford-attractor',
    series: '',
    shop: ['klifordov-veo', 'de-zong', 'tomas', 'halvorsen', 'lorenc', 'aizava'],
    title: 'Clifford Attractor: Equation and Parameters',
    desc: 'The Clifford attractor is a two-line map of sines and cosines. See the equation, what a, b, c and d change, how it is plotted, and try it live.',
    h1: 'Clifford attractor: equation and parameters',
    kicker: 'Guide // Strange attractors',
    lead: 'The Clifford attractor is a strange attractor defined by two lines: each new point (x, y) is computed from the previous one with sines and cosines and four constants, a, b, c and d. Here is the equation, what each constant does, how millions of points become a picture, and how to try it yourself.',
    updated: '2026-11-14',
    sections: [
      {
        h: 'The equation',
        p: [
          'The Clifford attractor is a map, not a flow. There are no derivatives and no time steps to integrate. You take a point, apply the rule once to get the next point, and repeat. Every point depends only on the one before it.',
          'The rule uses the point\'s two coordinates crosswise: the new x is built from the old y, and the new y from the old x. The constants a and b set how fast the sine and cosine waves oscillate, and c and d set how strongly the cosine terms push the point.',
        ],
        f: 'xₙ₊₁ = sin(a·yₙ) + c·cos(a·xₙ)\nyₙ₊₁ = sin(b·xₙ) + d·cos(b·yₙ)',
      },
      {
        h: 'Why the points stay in a box',
        p: [
          'A sine and a cosine can never leave the range from −1 to 1. So the new x always lies between −1 − |c| and 1 + |c|, and the new y between −1 − |d| and 1 + |d|. However many steps you take, the point cannot escape this rectangle.',
          'That is why the map needs no scaling tricks: the picture always fits in a known frame. What happens inside the frame depends entirely on the four constants. For many choices the points settle onto a fixed point or a short cycle and the picture is dull. For others they never repeat, and that is the strange attractor.',
        ],
        f: '|xₙ| ≤ 1 + |c|,   |yₙ| ≤ 1 + |d|',
      },
      {
        h: 'What a, b, c and d do',
        p: [
          'There is no single dial for each visual effect, because the terms are tangled together. Still, some rules of thumb hold. Larger a and b make the sine and cosine waves faster, so the veil folds more times and looks finer and more crowded. Values near zero give a smooth, simple sweep.',
          'The constants c and d scale the cosine terms. When both are small the sine terms dominate and the picture is more symmetric. When they grow, the shape stretches and the frame gets wider. Moving any constant by a few hundredths can change the whole shape, which is the sign of a chaotic map. This is also why the same four numbers always reproduce the same picture, and why a slightly different set gives a different one.',
        ],
      },
      {
        h: 'From points to a picture',
        p: [
          'One orbit is a list of points. To see the attractor you iterate for millions of steps and count how many times the orbit lands in each pixel of a grid. Pixels that are visited often are bright, and pixels that are visited rarely are dim. The picture is a density map.',
          'A common practice is to skip the first few hundred points, so the orbit has time to reach the attractor before counting starts. After that, every point lands on or very near the attractor, and the veils appear as the counts build up. Nothing about the picture is random: the same constants and the same starting point always give the same image.',
        ],
        f: 'density(pixel) = number of orbit points inside the pixel',
      },
      {
        h: 'Is it chaotic? The Lyapunov exponent',
        p: [
          'To test whether a choice of constants is chaotic, follow two orbits that start almost together and measure how fast they separate. The average rate of separation is the Lyapunov exponent λ. If λ is positive, nearby orbits drift apart exponentially, and the motion is chaotic. If it is zero or negative, the orbit settles into a cycle.',
          'Our program measures this while it draws. For the Clifford piece Cup, with a = 1.7, b = 1.7, c = 0.6 and d = 1.2, it found λ = 0.349 over 3,372,754 iterations, which is positive. The guide to strange attractors explains why a positive exponent makes long-range prediction impossible.',
        ],
        f: '|δₙ| ≈ |δ₀|·e^(λ·n),   λ > 0',
        piece: 'klifordov-veo',
        caption: 'Cup: Clifford map, a = 1.7, b = 1.7, c = 0.6, d = 1.2, 3,372,754 iterations, λ = 0.349.',
      },
      {
        h: 'The Peter de Jong attractor',
        p: [
          'A close relative is the Peter de Jong attractor. It uses the same ingredients, sines of one coordinate and cosines of the other, but with two sines and two cosines of different constants, and with the cosine terms subtracted and no scaling factors.',
          'Because all four constants sit inside the trigonometric functions, the frame is always the same size, from −2 to 2. Our piece Teardrop uses a = −2.2584, b = 0.4335, c = −0.6238 and d = −2.4105, with λ = 0.397.',
        ],
        f: 'xₙ₊₁ = sin(a·yₙ) − cos(b·xₙ)\nyₙ₊₁ = sin(c·xₙ) − cos(d·yₙ)',
        piece: 'de-zong',
        caption: 'Teardrop: Peter de Jong map, a = −2.2584, b = 0.4335, c = −0.6238, d = −2.4105, λ = 0.397.',
      },
      {
        h: 'Try it yourself',
        p: [
          'The fastest way to understand the four constants is to move them. On the play page you can change a, b, c and d with sliders and watch the Clifford attractor redraw live in your browser, then save your version as a phone wallpaper.',
          'Small steps show the most. Try a = b first, since the two sine waves then run at the same speed, and compare it with a and b far apart. Change one constant by 0.05 and see which parts of the shape move and which stay. You will find regions where the picture changes smoothly, and sudden jumps where it becomes a different shape.',
        ],
      },
      {
        h: 'Our Clifford poster',
        p: [
          'Cup is the Clifford attractor drawn by a program written in JavaScript, with the constants and iteration count listed above. Nothing is painted by hand: the shape, the shading and the glow all come from the equation. The product page lists the exact equations, parameters and measurements.',
          'For attractors defined by differential equations instead of maps, see the Lorenz and Thomas pieces in the attractor series. What you see on the page is exactly the print you get, on fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is the Clifford attractor?', a: 'It is a strange attractor defined by a two-line map. Each new point is computed from the previous one using sines and cosines and four constants a, b, c and d, and millions of iterations draw a veil-like shape.' },
      { q: 'What is the Clifford attractor equation?', a: 'xₙ₊₁ = sin(a·yₙ) + c·cos(a·xₙ) and yₙ₊₁ = sin(b·xₙ) + d·cos(b·yₙ). Starting from any point, you apply both lines again and again and plot every point.' },
      { q: 'What is the difference between the Clifford and Peter de Jong attractors?', a: 'They are close relatives. Clifford uses scaling factors c and d on the cosine terms, while Peter de Jong puts all four constants inside the sines and cosines and subtracts the cosines.' },
      { q: 'Why does the Clifford attractor look different for different parameters?', a: 'The map is chaotic, so small changes to a, b, c or d change how the orbit folds and stretches. Some choices give a cycle, and others give a detailed attractor.' },
    ],
  },
  {
    slug: 'double-pendulum',
    series: 'chaos',
    title: 'Double Pendulum Chaos: Equations and Sensitivity',
    desc: 'Two pendulums joined end to end move chaotically. See the equations, why tiny differences grow, and how we draw 12 million pendulums as pictures.',
    h1: 'Double pendulum chaos: equations and sensitivity',
    kicker: 'Guide // Chaos',
    lead: 'A double pendulum is a pendulum hanging from the end of another pendulum, and its motion is chaotic: two starts that differ by a hair end up in completely different places. Here are the equations, the reason small differences grow, and how we turn millions of pendulums into pictures.',
    updated: '2026-11-15',
    sections: [
      {
        h: 'Two arms, two angles',
        p: [
          'Take a rod that swings from a fixed pivot. At its lower end, attach a second rod that swings freely. That is the whole machine. A single pendulum is regular: it swings back and forth with a steady rhythm. Adding the second arm changes everything.',
          'Two numbers describe the position at any moment: the angle θ₁ of the upper arm and the angle θ₂ of the lower arm, both measured from straight down. Add the two angular speeds and you have four numbers that fully describe the state. Given those four numbers, the future is fixed by the laws of motion. Nothing is random.',
        ],
      },
      {
        h: 'The equations',
        p: [
          'The motion follows from the Lagrangian L, the kinetic energy T minus the potential energy V. The Euler-Lagrange equation gives one equation for each angle. For two arms of equal length l and equal mass, the energy terms have a compact form, where g is the acceleration of gravity.',
          'The resulting equation for the upper arm is below. The lower arm has a similar one. Each angular acceleration depends on both angles and both speeds, with sines, cosines and squared speeds. The two arms push on each other, and that coupling is where the trouble starts.',
        ],
        f: 'L = T − V = ml²(θ̇₁² + ½θ̇₂² + θ̇₁θ̇₂·cos(θ₁ − θ₂)) + mgl(2cos θ₁ + cos θ₂)\nd/dt ∂L/∂θ̇ᵢ = ∂L/∂θᵢ,   i = 1, 2',
      },
      {
        h: 'Why it is chaotic',
        p: [
          'The equations are non-linear: the angles appear inside sines and cosines, and the speeds are squared. For small swings, sin θ is close to θ and the system behaves almost like two simple springs. For large swings that shortcut fails, and the arms can flip over the top.',
          'There is no friction in the ideal model, so the total energy never changes. The pendulum does not settle onto an attractor the way a damped system does. Instead it wanders through all the states its energy allows, and the path never repeats exactly. The guide to strange attractors covers the damped kind of chaos, where motion collapses onto a fractal shape.',
        ],
        f: 'E = T + V = constant',
      },
      {
        h: 'Sensitivity to the starting point',
        p: [
          'Start two pendulums with angles that differ by a millionth of a radian and watch them. At first they move together. Then the gap grows, and after enough time they swing in unrelated ways. The gap grows roughly exponentially, at a rate called the Lyapunov exponent λ. A positive λ is the mathematical sign of chaos.',
          'This has a practical meaning. To predict the pendulum for twice as long, you need the starting angles to far more digits, not merely twice as many. No measurement is exact, so long-range prediction fails, even though every step follows exact laws.',
        ],
        f: '|δ(t)| ≈ |δ₀|·e^(λ·t),   λ > 0',
      },
      {
        h: 'One pixel, one pendulum',
        p: [
          'To see chaos rather than describe it, we let a whole grid of pendulums go. Every pixel is its own pendulum. The horizontal position of the pixel sets the starting angle θ₁, the vertical position sets θ₂, and all pendulums are released from rest. After a fixed time, the colour of the pixel records what that pendulum did.',
          'In Flamingo, the colour shows the height h of the lower arm, with h = −(cos θ₁ + cos θ₂). The starting angles run from 0.2π to 0.9π for θ₁ and from 0.1π to π for θ₂, and every pendulum is followed for 6 seconds. That is 12,000,000 pendulums, one per pixel, with arms of equal length and mass.',
        ],
        f: 'h = −(cos θ₁ + cos θ₂)',
        piece: 'chaos-1',
        caption: 'Flamingo: 12,000,000 pendulums, θ₁ from 0.2π to 0.9π, θ₂ from 0.1π to π, T = 6 s, RK4.',
      },
      {
        h: 'Folds where neighbours part ways',
        p: [
          'In some regions of the picture, neighbouring pixels have almost the same colour. Those pendulums behave alike. In other regions the colour changes from pixel to pixel with no pattern, because tiny differences in the start have already grown into large differences in the outcome.',
          'Watercolor covers a wider range of starts, with θ₁ from 0 to π and θ₂ from 0 to 1.3π, again for 6 seconds. The folds you see are the places where pendulums that start a hair apart end up in completely different places.',
        ],
        piece: 'chaos-2',
        caption: 'Watercolor: 12,000,000 pendulums, θ₁ from 0 to π, θ₂ from 0 to 1.3π, T = 6 s, RK4.',
      },
      {
        h: 'The edge of chaos',
        p: [
          'If you start the pendulum with little energy, it swings calmly and regularly, and nearby starts stay nearby. With more energy, the arms can flip over and the motion turns chaotic. Between the two lies a boundary, and in the picture it appears as a sharp edge between smooth areas and noise.',
          'Brushstroke is drawn along that boundary. Its starting angles run from −π to 0.2π for θ₁ and from −π to 0.5π for θ₂, followed for 5.5 seconds. On one side of the stroke neighbouring pendulums agree, and on the other no two do.',
        ],
        piece: 'chaos-3',
        caption: 'Brushstroke: 12,000,000 pendulums, θ₁ from −π to 0.2π, θ₂ from −π to 0.5π, T = 5.5 s, RK4.',
      },
      {
        h: 'How we solve it: Runge-Kutta',
        p: [
          'There is no general formula that gives θ₁ and θ₂ for any time t. The equations must be solved step by step on a computer. We use the fourth-order Runge-Kutta method, written RK4. It samples the slope four times per step and blends them, which is far more accurate than simply following the slope once.',
          'Chaos makes accuracy matter. Any numerical error acts like a tiny change of the starting point, and chaos amplifies it. The small steps and the careful method keep the picture faithful to the equations.',
        ],
        f: 'yₙ₊₁ = yₙ + (h/6)·(k₁ + 2k₂ + 2k₃ + k₄)',
      },
      {
        h: 'Our pendulum posters',
        p: [
          'The chaos series is made with code: a program written in JavaScript follows each pendulum with RK4 and colours the pixel from the result. The product pages list the equations, the ranges of the starting angles and the number of pendulums for every piece.',
          'Nothing is painted by hand, and no photograph is involved. What you see is exactly the print you get, on fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'Why is a double pendulum chaotic?', a: 'Its equations are non-linear and the two arms push on each other, so tiny differences in the starting angles grow exponentially. After a short time two almost identical starts give completely different motion.' },
      { q: 'What are the equations of a double pendulum?', a: 'They come from the Lagrangian L = T − V with one Euler-Lagrange equation for each angle. The result is two coupled second-order equations for θ₁ and θ₂ with no general closed-form solution.' },
      { q: 'Can the motion of the pendulum be predicted?', a: 'Only for a short time. The laws are exact, but any error in the starting angles grows exponentially, so long-range prediction is impossible in practice.' },
      { q: 'What does a pendulum chaos picture show?', a: 'Each pixel is one pendulum with its own starting angles, coloured by what it did after a fixed time. Smooth areas mean neighbours agree, and noisy areas mean the motion is chaotic.' },
    ],
  },
  {
    slug: 'lorenz-attractor',
    series: '',
    shop: ['lorenc', 'halvorsen', 'aizava', 'tomas', 'klifordov-veo', 'de-zong'],
    title: 'Lorenz Attractor: Equations and Parameters',
    desc: 'The Lorenz attractor comes from three equations with parameters σ, ρ and β. See what each one does, where the two wings come from and how we plot it.',
    h1: 'Lorenz attractor: equations and parameters',
    kicker: 'Guide // Chaos theory',
    lead: 'The Lorenz attractor is the two-winged shape traced by the solution of three coupled equations with the parameters σ, ρ and β. This page goes through the equations line by line, shows what each parameter controls, and explains how we plot the curve as a poster.',
    updated: '2026-11-16',
    sections: [
      {
        h: 'Where the equations come from',
        p: [
          'In 1963 the meteorologist Edward Lorenz published a paper titled "Deterministic Nonperiodic Flow". He started from a model of a fluid layer heated from below and cooled from above, the setting known as Rayleigh-Benard convection, and cut it down to the smallest set of equations that still showed the effect he was after.',
          'What remained is three equations for three numbers that change with time t. The variable x measures how fast the fluid circulates, y measures the temperature difference between the rising and the falling fluid, and z measures how far the vertical temperature profile departs from a straight line.',
        ],
        f: 'dx/dt = σ(y − x)\ndy/dt = x(ρ − z) − y\ndz/dt = xy − βz',
      },
      {
        h: 'Reading the three lines',
        p: [
          'The first line pulls x toward y. If y is larger than x, the circulation speeds up, and the factor σ sets how quickly. The second line has the term x(ρ − z): the temperature difference y grows when the circulation x is strong and z is small, and the −y term damps it.',
          'The third line is where the non-linearity sits. The product xy feeds z, and −βz drains it. Products of two variables, such as x(ρ − z) and xy, are what make the system non-linear, and without them the solution would be simple. The general idea of a point moving under such a rule is covered in the guide to strange attractors.',
        ],
      },
      {
        h: 'What σ, ρ and β do',
        p: [
          'Each parameter has a physical meaning. σ is the Prandtl number, the ratio of how easily the fluid flows to how easily it conducts heat. ρ is the Rayleigh number measured against its critical value, and it describes how hard the layer is heated. β is a geometric factor tied to the shape of the convection cells.',
          'The classic values, chosen by Lorenz, are σ = 10, ρ = 28 and β = 8/3. Of the three, ρ is the one that changes the behaviour most. Raise it from zero and the motion goes through very different regimes, as the next sections show.',
        ],
        f: 'σ = 10,   ρ = 28,   β = 8/3',
      },
      {
        h: 'Fixed points and the road to chaos',
        p: [
          'A fixed point is a place where all three derivatives are zero, so a point put there stays there. For ρ below 1 the only fixed point is the origin, and every path falls into it: the fluid stops moving. At ρ = 1 two more fixed points appear, one for each direction of circulation.',
          'For the classic σ and β, those two points sit at x = y = ±√(β(ρ − 1)) and z = ρ − 1. At ρ = 28 that is x = y = ±8.485 and z = 27. They are stable only up to ρ of about 24.74. Above that value the paths spiral away from both of them and never settle, and chaos begins.',
        ],
        f: 'x = y = ±√(β(ρ − 1)),   z = ρ − 1',
      },
      {
        h: 'Why there are two wings',
        p: [
          'At ρ = 28 the two fixed points are still there, but both repel the path. The point spirals outward around one of them, and when the spiral grows large enough the path crosses over to the other and starts spiralling around that one. Those two spirals are the two wings.',
          'How many loops the path makes on one wing before it switches is the part that cannot be predicted. The sequence of loop counts looks random, even though the equations contain no randomness at all. This is the property that gave rise to the butterfly effect.',
        ],
        piece: 'lorenc',
        caption: 'Tightly Woven: the Lorenz system with σ = 10, ρ = 28, β = 2.666667, 260,000 steps.',
      },
      {
        h: 'Volume shrinks, yet the path never repeats',
        p: [
          'Take a small blob of starting points and follow all of them. The Lorenz system squeezes the blob: its volume shrinks at the constant rate σ + 1 + β, which for the classic values is about 13.67. After a short time the blob has collapsed onto a surface of zero volume, which is the attractor.',
          'A path on that surface still cannot repeat or cross itself, so it folds into ever thinner layers. The attractor therefore has a fractal dimension, a little above 2 and well below 3. Shrinking volume and a never-repeating path are the two properties that together define a strange attractor.',
        ],
        f: '∇·F = −(σ + 1 + β) ≈ −13.67',
      },
      {
        h: 'Sensitivity and the Lyapunov exponent',
        p: [
          'Two paths that start very close together follow each other for a while, then separate. The average rate of separation is the largest Lyapunov exponent λ. A positive value means chaos. Our program estimates it while it draws, and for the Lorenz piece it reports λ = 0.907.',
          'The same idea, with a pendulum instead of convection, is worked out in the guide to double pendulum chaos. There the starting angles play the role that the starting point plays here.',
        ],
        f: '|δ(t)| ≈ |δ₀|·e^(λt)',
      },
      {
        h: 'How the curve is plotted',
        p: [
          'There is no formula that gives x, y and z at any time t, so the program solves the equations in small steps with the fourth-order Runge-Kutta method (RK4). For our piece the time step is dt = 0.004 and the path is followed for 260,000 steps, starting from x = −6.353, y = −4.015, z = 27.645.',
          'The three-dimensional path is then projected onto the page from a chosen viewing angle. Brightness records how often the path passes through each spot, so the busy regions glow and the rare ones stay dark. For a different flow drawn the same way, see the Halvorsen attractor.',
        ],
        piece: 'halvorsen',
        caption: 'Waves: the Halvorsen system with a = 1.4, 260,000 steps, RK4, Lyapunov exponent 0.694.',
      },
      {
        h: 'Our Lorenz poster',
        p: [
          'The Lorenz poster is drawn by a program written in JavaScript from the equations on this page. The product page lists the equations, the parameters, the starting point and the measured values, so the numbers quoted here are the ones behind the picture. You can also try attractor maps live in /play/.',
          'Nothing is painted by hand and no photograph is involved. What you see is exactly the print you get, on fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What are the Lorenz attractor equations?', a: 'They are dx/dt = σ(y − x), dy/dt = x(ρ − z) − y and dz/dt = xy − βz. The classic parameters are σ = 10, ρ = 28 and β = 8/3.' },
      { q: 'What does ρ do in the Lorenz system?', a: 'ρ is the Rayleigh number, a measure of how strongly the fluid layer is heated. Below 1 the motion dies out, and for the classic σ and β chaos appears above about 24.74.' },
      { q: 'Why is the Lorenz attractor shaped like a butterfly?', a: 'The path spirals around two unstable fixed points and jumps between them at unpredictable moments. Each spiral forms one wing.' },
      { q: 'How do you plot the Lorenz attractor?', a: 'Solve the three equations in small time steps, for example with the Runge-Kutta method, store every point, and project the 3D path onto a plane.' },
    ],
  },
  {
    slug: 'algorithmic-art',
    series: '',
    shop: ['drvo-signala', 'aurora', 'metropola', 'lorenc', 'klifordov-veo', 'tiha-oluja'],
    title: 'Algorithmic Art: History, Methods and Examples',
    desc: 'Algorithmic art is art made by following a written procedure. See how it began with Molnar, Nake and Mohr, what plotters did, and how code draws a poster.',
    h1: 'Algorithmic art: history, methods and examples',
    kicker: 'Guide // Art and code',
    lead: 'Algorithmic art is art made by writing down a procedure, a finite list of exact steps, and letting it produce the image. This page covers where the idea comes from, the early artists who used it, what an algorithm adds to a drawing, and three of our own pieces taken apart rule by rule.',
    updated: '2026-11-17',
    sections: [
      {
        h: 'What an algorithm is',
        p: [
          'An algorithm is a finite sequence of unambiguous steps that turns an input into an output. The word comes from the name of the ninth-century mathematician al-Khwarizmi. A recipe is close to one, except that a recipe leaves room for judgement and an algorithm does not.',
          'In art, the input is a set of numbers and rules, and the output is a picture. The artist decides the rules, the starting values and when to stop, and then the procedure does the drawing. That division of work is what separates this kind of art from sketching by hand.',
        ],
      },
      {
        h: 'The early artists',
        p: [
          'Vera Molnar, born in Budapest, began in the 1950s and 1960s by working out systematic variations of simple shapes on paper, a method she called the imaginary machine, before she had access to a computer. She went on to use computers from the late 1960s.',
          'In Germany, the mathematician Frieder Nake and the engineer Georg Nees both showed plotter drawings in Stuttgart in 1965, among the first public exhibitions of computer art. Manfred Mohr, who trained as a jazz musician before turning to art, moved to programs in the late 1960s and spent decades on cubes and their rotations in higher dimensions.',
          'What these artists share is that the program is part of the work. Changing one rule or one number gives a related but different image, so the artist is exploring a family of pictures rather than making one.',
        ],
      },
      {
        h: 'Plotters and screens',
        p: [
          'Early computers had no screens worth drawing on. The output device was a plotter: a pen held over paper that moved to coordinates sent by the program, drew a line to the next coordinates, and lifted. Every picture was a list of line segments.',
          'Today the output is usually pixels, but the idea is unchanged. The program computes positions and colours, and a device draws them. Our posters are rendered by programs written in JavaScript and sent to print as finished images.',
        ],
      },
      {
        h: 'Rules that call themselves',
        p: [
          'One common method is a grammar: a rule says that one shape is replaced by other shapes, and the replacement is applied again and again. The Signal poster is built this way. A "spoke" either continues straight, splits into two smaller spokes, or ends in a node, and a random draw picks which rule applies at each step.',
          'The three rules fire with probabilities of 73%, 20% and 5%. Applied until the program reaches its limit, they produce 5,396 primitives, of which 5,208 are boxes and 188 are nodes, growing from 15 rays. The guide to fractal flames covers another kind of repeated rule.',
        ],
        f: 'spoke → box · spoke(rz + θ, s × 0.8) · spoke(rz − θ, s × 0.8)   p = 20%',
        piece: 'drvo-signala',
        caption: 'Signal: a grammar with 15 rays and 5,396 primitives (5,208 boxes, 188 nodes).',
      },
      {
        h: 'A signal that steers the drawing',
        p: [
          'An algorithm needs inputs, and the input does not have to be a picture. Several of our pieces share one control curve s(t) built from a few sine waves, called partials, multiplied by smooth swells. The curve then sets how tall, wide or bright something is at each point along the drawing.',
          'It is the same sum of sines used to describe sound, which is why these pieces look like recordings. The guide to sound wave art explains waveforms and spectrograms. Here the curve is only a source of controlled variation, written as a formula so that it can be repeated exactly.',
        ],
        f: 's(t) = Σₖ aₖ·(½ + ½·sin(2π·fₖ·t + φₖ)) · Σⱼ bⱼ·e^(−((t − cⱼ)/wⱼ)²)',
      },
      {
        h: 'A ribbon from one formula',
        p: [
          'The Aurora poster is one ribbon of 150 lines. Each point P of the ribbon is a centre line C(t) plus an offset that rotates around it by an angle θ(t). That angle grows steadily with t, so the ribbon twists, and a noise term makes the twists uneven.',
          'The width h(t) depends on the control curve, so the ribbon swells where the signal is strong. The piece twists 2.376 times and is built from 105,150 samples. Nothing else is needed: one formula, a set of numbers and a loop over t.',
        ],
        f: 'θ(t) = 2π·k·t + θ₀ + 1.4·noise(3t)',
        piece: 'aurora',
        caption: 'Aurora: one ribbon, 150 lines, 2.376 twists, 105,150 samples.',
      },
      {
        h: 'A city from a grid',
        p: [
          'The Metropolis poster uses a grid of 26 by 26 cells, which gives 676 towers. The index i is a frequency band and j is a time slice, so each tower is a spot on a spectrogram. Its height H(i, j) multiplies the control curve at i and at j, adds a little noise, and raises the result to the power 2.1, which makes tall towers rarer than short ones.',
          'This is a typical use of an algorithm in art: a small formula evaluated at every cell of a grid. Change the grid size or the exponent and the skyline changes while the method stays the same.',
        ],
        f: 'H(i, j) = (0.75·s(i/G)·s(j/G) + 0.25·n(i, j))^2.1 · c(i, j)',
        piece: 'metropola',
        caption: 'Metropolis: a 26 × 26 grid, 676 towers, height from a formula.',
      },
      {
        h: 'How our posters relate to algorithmic art',
        p: [
          'Every Rezonanca poster is made this way: equations or rules written in JavaScript, numbers chosen, and a program that draws the result. We call it Programmer Art. The product page for each piece lists its equations and parameters, so you can see the procedure behind the picture.',
          'Nothing is painted by hand and no photograph is involved. You can run some of the same maps live in /play/. What you see is exactly the print you get, on fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is algorithmic art?', a: 'It is art produced by following a written procedure of exact steps, usually run by a computer. The artist chooses the rules and the numbers, and the program draws the image.' },
      { q: 'Who were the first algorithmic artists?', a: 'Vera Molnar, Frieder Nake, Georg Nees and Manfred Mohr are among the best known early names. Nake and Nees showed plotter drawings in Stuttgart in 1965.' },
      { q: 'Is algorithmic art the same as computer art?', a: 'Not exactly. Computer art is any art made with a computer, while algorithmic art stresses that the image comes from an explicit procedure written by the artist.' },
      { q: 'Do you need to code to make algorithmic art?', a: 'Most of it is made by writing code, but you can start with a short script in JavaScript or Python that draws lines from a formula. The first results appear after a few lines.' },
    ],
  },
  {
    slug: 'gifts-for-programmers',
    series: '',
    shop: ['klifordov-veo', 'drvo-signala', 'metropola', 'lorenc'],
    title: 'Gifts for Programmers: Art Made With Code',
    desc: 'Gifts for programmers that skip the joke mug: posters drawn by short programs from real equations. See the loop or rule behind four pieces for a desk.',
    h1: 'Gifts for programmers: art made with code',
    kicker: 'Guide // Gifts',
    lead: 'The best gifts for programmers are objects they can read: a poster where the picture is the output of a short program, and the rules are small enough to follow. This page takes four of our pieces and shows the loop, the rule or the formula behind each one, so you can pick the one that suits the person and say why.',
    updated: '2026-11-18',
    sections: [
      {
        h: 'What a programmer sees in a poster',
        p: [
          'Most programmer gifts are jokes about bugs, coffee or semicolons. They wear out fast. A picture that comes out of a real algorithm lasts longer, because the person can look at it and think about how it was computed.',
          'Our posters are written in JavaScript. Each one starts from a few numbers and a rule, runs a loop, and draws the result. Four of them are described below by the rule that makes them, in the order of how much code you would need to reproduce them.',
          'None of them needs a library or a trick. Each is a loop, a rule and a handful of constants, and the constants are listed on the product page. If the person you are buying for likes to take things apart, that is the part they will enjoy most.',
          'The pieces also differ in kind. One is an iterated map, one is a numerical simulation, one is a recursive grammar and one is a formula evaluated over a grid. Together they cover most of the ways a program can draw, so the choice is really a question of which style of programming the person likes.',
        ],
      },
      {
        h: 'Cup: a two-line loop',
        p: [
          'Cup is a Clifford attractor. The whole program is a loop that takes a point (x, y), computes the next point from the two lines below, and plots it. The poster contains 3,372,754 iterations with a = 1.7, b = 1.7, c = 0.6 and d = 1.2.',
          'Nothing in the loop is random. The same four constants always give the same picture, which is why the poster can be checked against the numbers printed on its product page. A small change to any constant gives a different fabric, so the person who receives it may want to try other values.',
          'It suits the programmer who likes small programs with surprising output. The guide to the Clifford attractor explains what each constant does, and the /play/ page lets the person change them live.',
        ],
        f: 'xₙ₊₁ = sin(a·yₙ) + c·cos(a·xₙ)   yₙ₊₁ = sin(b·xₙ) + d·cos(b·yₙ)',
        piece: 'klifordov-veo',
        caption: 'Cup: a Clifford map, 3,372,754 iterations.',
      },
      {
        h: 'Tightly Woven: a simulation stepped forward',
        p: [
          'Tightly Woven is the Lorenz system, three coupled differential equations. A program cannot solve them in closed form, so it steps forward in small time increments. This poster uses the fourth-order Runge-Kutta method (RK4) with a step of 0.004 and 260,000 steps, starting from a point near x = −6.353, y = −4.015, z = 27.645.',
          'The step size matters. A crude method such as Euler drifts away from the true path quickly, and RK4 is the usual upgrade because it samples the slope four times per step. That is the kind of detail a numerical programmer will notice and enjoy.',
          'It is the right gift for someone who has written a physics simulation, or wishes to. The guide to the Lorenz attractor covers the three parameters σ = 10, ρ = 28 and β = 8/3.',
        ],
        f: 'dx/dt = σ(y − x)   dy/dt = x(ρ − z) − y   dz/dt = xy − βz',
        piece: 'lorenc',
        caption: 'Tightly Woven: the Lorenz system, RK4, 260,000 steps.',
      },
      {
        h: 'Signal: rules that call themselves',
        p: [
          'Signal is a recursive grammar. A "spoke" draws a box and then calls itself in one of three ways, chosen by a random draw: 73% continue straight, 20% split into two smaller spokes, and 5% end in a node and curl. Fifteen rays start the process and it produces 5,396 primitives.',
          'The rules are listed in full on the product page, together with the control curve that sets the size of each box, so the structure can be traced by hand. The random draw is what stops the tree from looking like a template: the rules stay the same, and the choices vary along the way.',
          'Anyone who has written a recursive function will see the structure straight away: a base case, a branch and a scale factor of 0.8 on each split. It is a good fit for the programmer who prefers algorithms to maths.',
        ],
        f: 'spoke → box · spoke(rz + θ, s × 0.8) · spoke(rz − θ, s × 0.8)   p = 20%',
        piece: 'drvo-signala',
        caption: 'Signal: 15 rays, 5,396 primitives from three rules.',
      },
      {
        h: 'Metropolis: a nested loop over a grid',
        p: [
          'Metropolis is a double loop over a 26 by 26 grid, which gives 676 towers. For each cell the program evaluates one formula for the height, where i is a frequency band, j is a time slice, s is a control curve built from sine waves and n is noise.',
          'It will feel familiar to anyone who has filled a 2D array. It also suits people who work with audio or data visualisation, since each tower is a cell of a spectrogram. The guide to sound wave art explains that idea.',
        ],
        f: 'H(i, j) = (0.75·s(i/G)·s(j/G) + 0.25·n(i, j))^2.1 · c(i, j)',
        piece: 'metropola',
        caption: 'Metropolis: a 26 × 26 grid, 676 towers.',
      },
      {
        h: 'Choosing for a desk or an office wall',
        p: [
          'Dark pieces with bright lines, such as Cup and Tightly Woven, look sharp next to a monitor and do not compete with the screen. Metropolis is the most graphic of the four and reads well from across a room, which helps in an open office or a shared study. Signal is the most detailed, with thousands of small boxes, and rewards a closer look.',
          'Sizes, frames and shipping are covered in the maths gifts guide, which also has picks for mathematicians and physicists. If you are unsure which piece to choose, take the one whose rule the person would most like to explain to a visitor.',
        ],
      },
      {
        h: 'How our posters relate to gifts for programmers',
        p: [
          'Every Rezonanca poster is a program written line by line in Novi Sad, with its numbers chosen by hand. We call it Programmer Art. The product page for each piece lists its equations, parameters and measurements, so the recipient can check the picture against the rule that made it.',
          'Nothing is photographed or painted. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is a good gift for a programmer who has everything?', a: 'Something they can read rather than use: a print of the output of a short program, such as a Clifford attractor or a recursive grammar, with its equations listed so they can see how it was made.' },
      { q: 'What should I give a software engineer for their desk or office?', a: 'A poster is easier to place than a gadget and does not need a power outlet. A dark piece with fine lines sits well beside a monitor.' },
      { q: 'Is there art that a programmer can understand and reproduce?', a: 'Yes. The Clifford attractor is two lines of iteration, and the Lorenz system is three equations stepped forward in time. Both can be drawn in a short script in JavaScript or Python.' },
      { q: 'Which piece suits a programmer who does not like maths?', a: 'Signal. It is built from a recursive rule with a base case and a branch, which reads like code rather than like an equation.' },
    ],
  },
  {
    slug: 'circle-inversion',
    series: 'inversion',
    title: 'Circle Inversion: How It Works and Why It Draws Fractals',
    desc: 'Circle inversion swaps the inside and outside of a circle. See the formula, how lines become circles, and how repeating it draws lace-like fractals.',
    h1: 'Circle inversion: how it works and why it draws fractals',
    kicker: 'Guide // Inversion',
    lead: 'Circle inversion is a map of the plane that turns a circle inside out: points near the centre fly far away, far points come close, and the circle itself stays put. Here is the rule, what it does to lines and circles, and how repeating it millions of times draws lace.',
    updated: '2026-11-20',
    sections: [
      {
        h: 'The rule',
        p: [
          'Draw a circle with centre O and radius r. Take any point P except O itself. Draw the ray from O through P. The inverse of P is the point P\' on that same ray whose distance from O satisfies one condition: the two distances multiply to r².',
          'So the rule needs only a centre and a radius. Nothing else is chosen, and every point of the plane except the centre gets exactly one partner.',
        ],
        f: '|OP| · |OP\'| = r²',
      },
      {
        h: 'Inside goes out, outside goes in',
        p: [
          'If P is close to O, then |OP| is small, so |OP\'| must be large. A point at a tenth of the radius lands at ten times the radius. A point at twice the radius lands at half the radius. The points on the circle itself have |OP| = r, so they map to themselves.',
          'Apply the rule twice and you get the start back, because the partner of P\' is P. A map that undoes itself is called an involution. The centre O has no inverse at all: as P approaches O, P\' runs off to infinity, which is why mathematicians add a single point at infinity to make the picture complete.',
        ],
        f: '(P\')\' = P',
      },
      {
        h: 'The formula with complex numbers',
        p: [
          'Put the centre at the origin and write each point as a complex number z = x + iy. The inverse keeps the direction of z and changes its length from |z| to r²/|z|. That is the formula below, where |z|² = x² + y².',
          'In coordinates this reads x\' = r²x / (x² + y²) and y\' = r²y / (x² + y²). It is a rational formula with a single division, cheap enough to evaluate for millions of points. If you have met the complex plane in the Mandelbrot set guide, this is another simple rule on the same plane.',
        ],
        f: 'z → r²·z / |z|²\nx\' = r²x / (x² + y²),   y\' = r²y / (x² + y²)',
      },
      {
        h: 'Lines become circles',
        p: [
          'Inversion does not keep straight lines straight. A line that does not pass through the centre becomes a circle that does pass through the centre. A circle through the centre becomes a line. A circle that avoids the centre becomes another circle.',
          'A small example with r = 1: the vertical line x = 1 maps to the circle below, which has centre (½, 0), radius ½, and passes through the origin. Lines through the centre are the only ones that stay lines, because they map onto themselves.',
        ],
        f: 'x = 1   →   (u − ½)² + v² = ¼',
      },
      {
        h: 'Angles survive',
        p: [
          'Although lines bend into circles, the angle at which two curves cross is unchanged by inversion. A map with this property is called conformal. Tiny shapes keep their form and are only scaled and mirrored, so a small square stays a small square and does not shear into a parallelogram.',
          'That is why patterns made with inversion look orderly rather than smeared. Round shapes meet round shapes at the same angles they had before, and the result keeps the look of soft, tidy curves.',
        ],
      },
      {
        h: 'Repeating the map',
        p: [
          'One inversion is a simple move. Repeating inversions in several circles is where it gets rich. In the 1880s Henri Poincaré and Felix Klein studied shapes built from repeated inversions in circles, and found that their edges are endlessly detailed. In 2002 David Mumford, Caroline Series and David Wright published the book Indra\'s Pearls, which draws these fractals by computer.',
          'Each pass maps a copy of the picture into the gaps left by the last pass, so the same pattern shows up inside itself at smaller and smaller scales. The fractal art guide explains more about shapes with detail at every scale.',
        ],
      },
      {
        h: 'Our recipe: fold, invert, repeat',
        p: [
          'Our inversion series uses three steps for every pixel. First the point is folded back into the square from −1 to 1, like folding a sheet of paper until it fits. Then it is inverted in the unit circle and scaled by a number s. These two moves are repeated 14 times, and the colour of the pixel records how much the point was stretched along the way.',
          'In Flower the scale is s = 1.18, the offset is 0.3, 0.3, the rotation is 0.3 and the zoom is 1.6. Blue lace grows wherever the stretch piles up. Lines are drawn only until the detail gets smaller than one pixel, so the lace stays sharp on paper.',
        ],
        f: 'x, y → fold into [−1, 1]\nz → s·z / |z|²\ncolour = total stretch',
        piece: 'inversion-1',
        caption: 'Flower: s = 1.18, offset 0.3, 0.3, rotation 0.3, zoom 1.6, 14 repeats, 12,000,000 pixels.',
      },
      {
        h: 'Changing the numbers',
        p: [
          'The scale s decides how strongly each pass stretches the plane. Eternity uses s = 1.3, with offset 0.2, 0.1, no rotation and zoom 1. The change of numbers gives a very different image: a cross of cream and blue where the pattern repeats inside itself, scale after scale.',
          'The fold and the inversion are the same as in Flower, and so is the count of 14 repeats. Only four numbers moved, and the picture changed completely. That sensitivity to the parameters is typical of repeated maps.',
        ],
        piece: 'inversion-2',
        caption: 'Eternity: s = 1.3, offset 0.2, 0.1, rotation 0, zoom 1, 14 repeats, 12,000,000 pixels.',
      },
      {
        h: 'Same maths, different colour',
        p: [
          'Holes is computed with the same numbers as Flower: s = 1.18, offset 0.3, 0.3, rotation 0.3, zoom 1.6 and 14 repeats. Only the colouring differs. Gold lace surrounds deep navy pools, which are the regions where the stretch stays small.',
          'This shows what the colour stands for. The geometry is fixed by the equations, and the palette is a choice about how to show the total stretch.',
        ],
        piece: 'inversion-3',
        caption: 'Holes: s = 1.18, offset 0.3, 0.3, rotation 0.3, zoom 1.6, 14 repeats, 12,000,000 pixels.',
      },
      {
        h: 'Our inversion posters',
        p: [
          'The inversion series is made with code: a program written in JavaScript applies the fold and the inversion 14 times to each of 12,000,000 pixels and colours the pixel from the result. The product pages list the equations and the parameters of every piece.',
          'Nothing is painted by hand, and no photograph is involved. What you see is exactly the print you get, on fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is inversion in a circle?', a: 'It is a map that sends each point P to the point on the same ray from the centre whose distance satisfies |OP|·|OP\'| = r². Points inside the circle go outside, points outside go inside, and points on the circle stay where they are.' },
      { q: 'What is the formula for inversion?', a: 'With the centre at the origin and z = x + iy, the inverse is r²·z / |z|². In coordinates, x\' = r²x / (x² + y²) and y\' = r²y / (x² + y²).' },
      { q: 'What does inversion do to a line?', a: 'A line that does not pass through the centre becomes a circle through the centre, and a circle through the centre becomes a line. A line through the centre maps to itself.' },
      { q: 'How can inversion make a fractal?', a: 'Repeating inversions and folds maps copies of the picture into its own gaps, so the same pattern appears at smaller and smaller scales. Poincaré and Klein studied such shapes in the 1880s.' },
    ],
  },
  {
    slug: 'chaos-theory-art',
    series: '',
    shop: ['lorenc', 'tomas', 'chaos-1', 'chaos-2', 'chaos-3', 'halvorsen', 'resler', 'klifordov-veo'],
    title: 'Chaos Theory Art: Maths You Can Hang on a Wall',
    desc: 'Chaos theory art draws systems that follow exact equations yet cannot be predicted. See three kinds of chaos we plot: flows, maps and pendulums.',
    h1: 'Chaos theory art: maths you can hang on a wall',
    kicker: 'Guide // Chaos theory art',
    lead: 'Chaos theory art is made by drawing a system that follows exact rules but whose long-term behaviour cannot be predicted, so the picture is the rules made visible. This page explains what chaos means in maths, then shows three kinds we draw: flows, maps and pendulums.',
    updated: '2026-11-21',
    sections: [
      {
        h: 'What chaos means in maths',
        p: [
          'In everyday speech chaos means mess. In maths it means something narrower: a system with fixed rules and no randomness, whose future depends so sharply on its starting point that the smallest change grows into a large one. The system is deterministic, but in practice unpredictable.',
          'A picture of such a system is not random noise. It has structure, often a very particular one. That is why the topic suits art: the rules are simple, and the result is rich and still exact. For the theory of the shapes these systems settle onto, see the guide on strange attractors.',
        ],
      },
      {
        h: 'The three ingredients',
        p: [
          'A system needs three things to be chaotic. It must be non-linear, so the effect of a change is not proportional to the change. It must stay bounded, so the path does not simply run off to infinity. And it must be sensitive: two paths that start close together must separate.',
          'The speed of separation is measured by the Lyapunov exponent λ. If λ is positive, a gap between two paths grows roughly like e^(λt). A positive value is the usual test for chaos, and our program estimates it while it draws.',
        ],
        f: '|δ(t)| ≈ |δ₀|·e^(λ·t),   λ > 0',
      },
      {
        h: 'Kind one: flows',
        p: [
          'A flow is a system where a point moves continuously through space, and the equations give its velocity at every position. A program follows the point in tiny time steps and draws the path. After many steps the path fills out a shape called an attractor.',
          'The Lorenz system is the best known flow. Its three equations, with σ = 10, ρ = 28 and β = 8/3, were written down by Edward Lorenz in 1963 as a simple model of convection. The full line-by-line explanation is in the guide to the Lorenz attractor.',
        ],
        f: 'dx/dt = σ(y − x)\ndy/dt = x(ρ − z) − y\ndz/dt = xy − βz',
      },
      {
        h: 'A flow on paper: Tightly Woven',
        p: [
          'Tightly Woven is the Lorenz system drawn with σ = 10, ρ = 28 and β = 2.666667. The path starts at x, y, z = −6.353, −4.015, 27.645 and is followed for 260,000 steps of size 0.004 with the RK4 method. The program measures a Lyapunov exponent of 0.907.',
          'The path winds around two centres and switches between them in an order that never repeats. The thickness of the weave comes from one curve looping back over itself, not from many curves.',
        ],
        piece: 'lorenc',
        caption: 'Tightly Woven: the Lorenz system, σ = 10, ρ = 28, β = 2.666667, 260,000 steps, RK4, Lyapunov exponent 0.907.',
      },
      {
        h: 'Another flow with a different feel: Together',
        p: [
          'Not every chaotic flow looks like wings. Together is drawn from the Thomas system, where each coordinate is driven by the sine of the next one, and a single damping number b pulls the path back toward the centre.',
          'Here b = 0.18, the path starts at 4.107, 0.76, −1.164 and runs for 420,000 steps of size 0.03. The measured Lyapunov exponent is 0.034, far gentler than the Lorenz value, so nearby paths separate slowly. Chaos comes in degrees, and the picture shows a calmer kind.',
        ],
        f: 'dx/dt = sin y − bx\ndy/dt = sin z − by\ndz/dt = sin x − bz',
        piece: 'tomas',
        caption: 'Together: the Thomas system, b = 0.18, 420,000 steps, RK4, Lyapunov exponent 0.034.',
      },
      {
        h: 'Kind two: maps',
        p: [
          'A map has no continuous motion. It is a rule that takes a point and gives the next point, applied again and again. The result is a cloud of dots rather than a smooth curve, and the cloud has a structure of its own.',
          'The Clifford attractor is a famous example, built from sines and cosines of the previous coordinates. The guide to the Clifford attractor shows the two-line rule and lets you try the parameters live, and the play page does the same in the browser. Maps are the cheapest chaos to compute, so they can be drawn with very many points.',
        ],
        f: 'xₙ₊₁ = f(xₙ, yₙ)\nyₙ₊₁ = g(xₙ, yₙ)',
      },
      {
        h: 'Kind three: a pendulum for every pixel',
        p: [
          'The third kind turns the picture inside out. Instead of one path drawn many times, every pixel is its own experiment. In Flamingo each pixel is a double pendulum released from rest with its own pair of starting angles, θ₁ from 0.2π to 0.9π and θ₂ from 0.1π to π. After 6 seconds the colour records the height of the lower arm.',
          'There are 12,000,000 pendulums, one per pixel. Where neighbouring pixels share a colour, the pendulums behave alike. Where the colour jumps from pixel to pixel, tiny differences in the start have already grown large. The chaos is visible as texture. The guide to the double pendulum has the equations.',
        ],
        f: 'h = −(cos θ₁ + cos θ₂)',
        piece: 'chaos-1',
        caption: 'Flamingo: 12,000,000 double pendulums, θ₁ from 0.2π to 0.9π, θ₂ from 0.1π to π, T = 6 s, RK4.',
      },
      {
        h: 'Why chaos looks good',
        p: [
          'Chaotic systems are bounded but never repeat, so a long path covers its shape densely without crossing itself exactly. That gives fine detail at every scale, from the overall form down to single lines.',
          'The shapes are also not chosen by a person. Once the equations and the numbers are set, the picture is fixed. A change of one parameter can turn a loop into a tangle, and the artist works by searching for the numbers where this happens, then choosing the view and the colours.',
        ],
      },
      {
        h: 'Our chaos posters',
        p: [
          'Our attractors, maps and pendulum pictures are made with code: a program written in JavaScript follows the equations step by step and draws the result. The product pages list the equations, the parameters and the measured numbers for every piece, such as the Lyapunov exponent.',
          'Nothing is painted by hand, and no photograph is involved. What you see is exactly the print you get, on fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is chaos theory in simple terms?', a: 'It studies systems with exact rules whose long-term behaviour cannot be predicted, because tiny differences in the start grow exponentially. Nothing in them is random.' },
      { q: 'Is chaos the same as randomness?', a: 'No. A chaotic system is fully determined by its equations and starting point. It looks unpredictable only because any error in the start grows very fast.' },
      { q: 'How is chaos theory turned into art?', a: 'A program follows the equations step by step and draws the path or colours each pixel by what its starting point did. The picture is the rules made visible.' },
      { q: 'What does a positive Lyapunov exponent mean?', a: 'It means two nearby paths separate exponentially fast. A positive value is the standard sign that a system is chaotic.' },
    ],
  },
  {
    slug: 'julia-set',
    series: '',
    shop: ['mandelbrotov-skup', 'dolina-morskih-konjica', 'spirala', 'mali-mandelbrot', 'vitica', 'morska-zvezda'],
    title: 'Julia Set vs Mandelbrot Set: How They Connect',
    desc: 'A Julia set fixes c and varies the start z; the Mandelbrot set varies c and fixes z at 0. See how the two fractals relate and why one is a map of the other.',
    h1: 'Julia set vs Mandelbrot set: how they connect',
    kicker: 'Guide // Julia set',
    lead: 'A Julia set is the boundary between starting points z that escape to infinity and those that stay bounded, when the rule zₙ₊₁ = zₙ² + c is repeated with one fixed value of c. The Mandelbrot set uses the same rule but fixes the start and varies c, and this page shows how the two pictures fit together.',
    updated: '2026-11-22',
    sections: [
      {
        h: 'Same rule, different question',
        p: [
          'Both fractals come from one rule: square a complex number and add a constant c. Repeat it and watch whether the numbers stay small or grow without limit. The only difference is which quantity you hold still and which one you vary.',
          'For the Julia picture you pick one c and test every possible starting point z. For the Mandelbrot picture you always start at z = 0 and test every possible c. One image has a fixed rule and many starts. The other has a fixed start and many rules.',
        ],
        f: 'zₙ₊₁ = zₙ² + c',
      },
      {
        h: 'Fixed c, varying z',
        p: [
          'Choose a value of c, for example c = −0.4 + 0.6i. Every pixel of the image is a starting value z₀. The program repeats the rule for that pixel and counts how many steps it takes for |z| to pass 2, the same escape radius used for the Mandelbrot set.',
          'The pixels that never escape form the filled set. Its edge is the curve named after Gaston Julia, who studied the iteration of such functions in a long paper published in 1918. Pierre Fatou worked on the same problems at the same time. Colouring the escaping pixels by their step count gives the glowing filaments around the edge.',
        ],
        f: 'z₀ = pixel,   c fixed,   |zₙ| > 2  ⇒  z₀ escapes',
      },
      {
        h: 'Fixed z, varying c',
        p: [
          'The Mandelbrot set turns this around. Each pixel is a value of c, and the start is always z₀ = 0. The point z = 0 matters because it is the critical point of the rule: the one place where the squaring step folds the plane onto itself. Its fate decides the shape of every Julia picture.',
          'So the Mandelbrot set is one image about one starting point, while there is a separate Julia picture for every single c. The full explanation of the Mandelbrot side is in the Mandelbrot set guide.',
        ],
        f: 'z₀ = 0,   c = pixel,   |zₙ| > 2  ⇒  c ∉ M',
        piece: 'mandelbrotov-skup',
        caption: 'Brot: the whole Mandelbrot set, centred at −0.6986 + 0.0016i, 400 steps per pixel.',
      },
      {
        h: 'The dichotomy: connected or dust',
        p: [
          'Here is the link between the two. If c is inside the Mandelbrot set, the Julia picture for that c is one connected piece. If c is outside, the picture falls apart into infinitely many separate points, a cloud often called Cantor dust.',
          'The reason is the critical point. When the path of z = 0 stays bounded, the Julia curve cannot break up. When that path escapes, the curve shatters. This is why the Mandelbrot set is sometimes described as a map of all the Julia pictures: it records, for every c, which of the two cases holds.',
        ],
        f: 'c ∈ M  ⇔  connected\nc ∉ M  ⇔  dust',
      },
      {
        h: 'Simple examples',
        p: [
          'Take c = 0. The rule is then just squaring, so any start with |z| below 1 shrinks toward 0 and any start above 1 grows. The Julia curve is the unit circle, a plain smooth loop.',
          'Take c = −2, at the far left tip of the Mandelbrot set. The curve becomes the straight line segment from −2 to 2. Take c = i and you get a thin, branching tree with no inside at all, still connected because i lies in the Mandelbrot set. Between these cases the curves wrinkle, pinch and spiral.',
        ],
        f: 'c = 0: unit circle\nc = −2: segment from −2 to 2',
      },
      {
        h: 'Reading the map: where c sits',
        p: [
          'Inside the main heart-shaped body of the Mandelbrot set, the Julia curve is a slightly deformed circle. In the round bulb on its left, it pinches into two lobes touching at a point. Each smaller bulb gives a Julia curve with more lobes, matching the length of the cycle the numbers fall into.',
          'Near the edge of the Mandelbrot set the Julia curves become the most intricate, with spirals and branches. The two pictures are tied: zoom into the edge of the Mandelbrot set near a given c, and the local shape resembles the Julia curve for that c.',
        ],
        piece: 'dolina-morskih-konjica',
        caption: 'Seahorse Valley: centred at −0.7454 + 0.1127i, 477× zoom, 900 steps per pixel.',
      },
      {
        h: 'Edge detail you can compare',
        p: [
          'The deep Mandelbrot zooms are windows onto the boundary where the two pictures meet. The Far Out There piece is a window 0.0035 wide, centred at −0.7616 − 0.0848i, about 886 times closer than the full view, with 1,400 steps per pixel.',
          'Spirals like these are the same kind of structure that appear in the Julia curves for values of c at that place. To see a rule with a fixed shape rather than a fixed constant, the guide to fractal art and the live /play/ page are good next stops.',
        ],
        piece: 'spirala',
        caption: 'Far Out There: 886× zoom, centred at −0.7616 − 0.0848i, 1,400 steps per pixel.',
      },
      {
        h: 'How we draw them',
        p: [
          'Our Mandelbrot posters are drawn by a program written in JavaScript. It tests about 1.5 million points for each image, repeats the rule for every point and maps the escape count to colour. The product page lists the centre, zoom and steps used, so you can find the same window yourself.',
          'Because each image is one fixed start with many values of c, our posters show the Mandelbrot side of the pair. The Julia pictures for any c in those windows follow from the same rule, with the roles of z and c swapped.',
        ],
      },
      {
        h: 'Our posters and this maths',
        p: [
          'The Mandelbrot series puts the boundary of the set on paper, from the full view to deep zooms of its spirals and tendrils. Each page lists the exact numbers used, with nothing painted by hand. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is the difference between the Julia set and the Mandelbrot set?', a: 'Both use zₙ₊₁ = zₙ² + c. A Julia set fixes c and tests every starting z, while the Mandelbrot set fixes the start at 0 and tests every c.' },
      { q: 'How many Julia sets are there?', a: 'There is one for every complex number c, so infinitely many. The Mandelbrot set shows which c give a connected one.' },
      { q: 'When is a Julia set connected?', a: 'It is connected exactly when c lies inside the Mandelbrot set. For any c outside, it breaks into disconnected dust.' },
      { q: 'Who discovered Julia sets?', a: 'Gaston Julia published his work on iterating functions in 1918, and Pierre Fatou studied the same problems at the same time. The pictures came much later, with computers.' },
    ],
  },
  {
    slug: 'fractal-dimension',
    series: '',
    shop: ['vitica', 'lorenc', 'perje', 'mandelbrotov-skup', 'dolina-morskih-konjica', 'dim'],
    title: 'Fractal Dimension: What It Is and How to Measure It',
    desc: 'Fractal dimension tells how fast a shape fills space as you zoom in. See the scaling formula, the box counting method and why a curve can have dimension 1.26.',
    h1: 'Fractal dimension: what it is and how to measure it',
    kicker: 'Guide // Fractal dimension',
    lead: 'Fractal dimension is a number that says how quickly a shape fills space as you look at it in finer detail, and for a fractal it is not a whole number. A smooth line has dimension 1, a flat surface has 2, and a crinkled curve can land anywhere between, such as 1.26. This page shows the formula, the box counting method, and the values for some well-known shapes and for our own pieces.',
    updated: '2026-11-23',
    sections: [
      {
        h: 'Dimension as a scaling rule',
        p: [
          'For ordinary shapes, dimension is the number of independent directions you can move in. A line has one, a sheet has two, a solid has three. There is a second way to see the same number: how the size of a shape changes when you scale it.',
          'Double the length of a line and you need 2 copies of the old one to cover it. Double the sides of a square and you need 4 copies. Double the edges of a cube and you need 8. The count of copies is 2 raised to the dimension, so the dimension is the exponent.',
        ],
        f: 'N = sⁿ   ⇒   D = log N / log s',
      },
      {
        h: 'When the exponent is a fraction',
        p: [
          'Now apply the rule to a shape built from smaller copies of itself. The Koch curve is made of 4 copies of itself, each one third the size. So the scale factor is 3 and the copy count is 4, and the exponent is not a whole number.',
          'The Sierpinski triangle is made of 3 copies at half size, which gives a dimension near 1.58. The Cantor set, made of 2 copies at one third size, has dimension near 0.63 and is thinner than a line. These shapes are exactly self-similar, so the formula gives their dimension in one step.',
        ],
        f: 'Koch curve: D = log 4 / log 3 ≈ 1.262\nSierpinski: D = log 3 / log 2 ≈ 1.585\nCantor set: D = log 2 / log 3 ≈ 0.631',
      },
      {
        h: 'Box counting for shapes that are not exact copies',
        p: [
          'Most real shapes, and most pictures from a computer, are not made of neat smaller copies. For those, the standard method is box counting. Lay a grid of square boxes of side ε over the shape and count how many boxes touch it. Then shrink the boxes and count again.',
          'For a fractal the count grows as a power of 1/ε. Plot log N against log(1/ε) for several box sizes, and the points fall close to a straight line. The slope of that line is the box counting dimension. A line gives slope 1, a filled area gives slope 2, and a fractal gives something in between.',
        ],
        f: 'N(ε) ∝ ε⁻ᴰ   ⇒   D = lim log N(ε) / log(1/ε)',
      },
      {
        h: 'A boundary with dimension 2',
        p: [
          'The Mandelbrot set shows how far the idea can go. Its boundary is a curve, yet it is so crumpled that its dimension is 2, the same as a filled area. Mitsuhiro Shishikura proved this in 1998 for the Hausdorff dimension, a close relative of box counting that Felix Hausdorff introduced in 1918.',
          'That does not mean the boundary fills the plane. It means that no matter how far you zoom, it never smooths out into a simple line. The full story of the set is in the Mandelbrot set guide, and the zoom below shows the kind of edge detail involved.',
        ],
        f: 'zₙ₊₁ = zₙ² + c',
        piece: 'vitica',
        caption: 'Snowflake: a window 0.006 wide on the Mandelbrot boundary, centred at −0.1012 + 0.9563i, 517× zoom, 1,200 steps per pixel.',
      },
      {
        h: 'Strange attractors sit between 2 and 3',
        p: [
          'A path in three dimensions that never repeats and never crosses itself can fill out a shape that is more than a surface and less than a solid. The Lorenz attractor has a dimension of about 2.06, so it is a surface that has been folded into thin layers.',
          'The equations and the meaning of each parameter are in the Lorenz attractor guide. Our Tightly Woven piece uses the classic values and follows the path for 260,000 steps with the fourth-order Runge-Kutta method.',
        ],
        f: 'dx/dt = σ(y − x)\ndy/dt = x(ρ − z) − y\ndz/dt = xy − βz',
        piece: 'lorenc',
        caption: 'Tightly Woven: σ = 10, ρ = 28, β = 2.666667, 260,000 RK4 steps, Lyapunov exponent 0.907.',
      },
      {
        h: 'Coastlines and measuring length',
        p: [
          'Benoit Mandelbrot asked in a 1967 paper how long the coast of Britain is. His point was that the answer depends on the ruler. A shorter ruler follows more bays and gives a longer total, and the length keeps growing as the ruler shrinks.',
          'This is the same scaling law again. The measured length grows as the ruler gets smaller at a rate set by the dimension of the coast. A smooth curve gives a fixed length, and a fractal one does not. Real coastlines are only fractal over a limited range of scales, so the number describes that range and not an infinite process.',
        ],
        f: 'L(ε) ∝ ε^(1 − D)',
      },
      {
        h: 'What the number can and cannot tell you',
        p: [
          'Dimension measures roughness, or how much detail a shape packs into a region. It does not say what the shape looks like. Very different pictures can share a dimension, and the same picture can give slightly different values with different methods.',
          'Two practical cautions follow. A picture has a smallest scale, its pixel, so box counting on an image only works over the range between the pixel size and the picture size. And a fit needs several box sizes, because two sizes always make a straight line.',
        ],
      },
      {
        h: 'Our posters and this maths',
        p: [
          'Each of our posters shows a shape with detail at many scales. The Feathers piece is a fractal flame, drawn by a program that plays about 10 million points through a set of randomly chosen rules, and the Mandelbrot and attractor pieces are drawn by the equations above. The product pages list the numbers behind each one.',
          'We do not print a dimension on any poster, because none of these images is infinitely fine. What you see is exactly the print you get, fine art matte paper.',
        ],
        piece: 'perje',
        caption: 'Feathers: a fractal flame, about 10,000,000 particles, seed 1.',
      },
    ],
    faq: [
      { q: 'What is fractal dimension in simple terms?', a: 'It is a number that says how much space a shape fills as you zoom in. A line is 1, a surface is 2, and a fractal falls between whole numbers.' },
      { q: 'How do you calculate the fractal dimension?', a: 'For exact copies, divide log of the copy count by log of the scale factor. For other shapes, count the boxes of side ε that touch it and fit the slope of log N against log(1/ε).' },
      { q: 'What is the fractal dimension of the Koch snowflake?', a: 'Its edge is made of 4 copies at one third size, so D = log 4 / log 3, about 1.262.' },
      { q: 'Can a fractal dimension be a whole number?', a: 'Yes. The boundary of the Mandelbrot set has dimension 2, and a smooth curve has dimension 1. The number is not required to be a fraction.' },
    ],
  },
  {
    slug: 'fractals-in-nature',
    series: '',
    shop: ['perje', 'vitica', 'dolina-morskih-konjica', 'drvo-signala', 'mandelbrotov-skup', 'lorenc'],
    title: 'Fractals in Nature: Examples and Why They Form',
    desc: 'Ferns, coastlines, lightning and rivers repeat their pattern across scales. See the best-known natural fractals, the rules behind them and their limits.',
    h1: 'Fractals in nature: examples and why they form',
    kicker: 'Guide // Fractals in nature',
    lead: 'Fractals in nature are natural shapes, such as ferns, coastlines, lightning and river networks, whose pattern repeats at smaller and smaller scales. This page goes through the best-known examples, the simple rules that produce them, and where the comparison with maths stops being exact.',
    updated: '2026-11-24',
    sections: [
      {
        h: 'What counts as a fractal in nature',
        p: [
          'A mathematical fractal repeats forever. A natural one cannot: a fern leaflet is made of cells, and cells are not small ferns. What nature offers instead is a shape that looks similar over several orders of size, from a whole branch down to a twig.',
          'Natural fractals are also statistical rather than exact. The small part resembles the whole in how rough and how branched it is, not point for point. The definition of fractal dimension and how it is measured are covered in the fractal dimension guide, and the wider idea is in the fractal art guide.',
        ],
      },
      {
        h: 'Ferns and the rule of a few maps',
        p: [
          'A fern frond is a stem with leaflets, and each leaflet is a smaller copy of the frond. That is easy to describe as a program. The Barnsley fern, named after the mathematician Michael Barnsley, draws a fern with four affine maps: one for the stem, one for the main body and one each for the lowest left and right leaflets.',
          'A point starts anywhere and is moved by one of the maps, picked at random with fixed probabilities. Repeat this many thousands of times and the points settle onto a fern shape. The rule is tiny, and the whole detail comes from applying it again and again.',
        ],
        f: '(x, y) → (a·x + b·y + e, c·x + d·y + f)',
      },
      {
        h: 'Trees, lightning, rivers and blood vessels',
        p: [
          'Branching is the most common natural fractal. A trunk splits into limbs, limbs into branches, branches into twigs. Lightning, river deltas, and the vessels in a lung or a retina follow the same pattern: one channel splits into smaller ones to reach more space.',
          'The reason is practical. A branching network can carry something, whether water, air, blood or charge, to or from a large area at low cost. A rule such as "split into two thinner branches at an angle" is enough to build one, and a little randomness makes it look natural.',
          'Our Signal piece is drawn this way, with a grammar that grows spokes. It is a made-up structure, not a tree, but its rules are the same kind as a plant\'s: a spoke continues straight most of the time and sometimes splits in two at a smaller size.',
        ],
        f: 'spoke → box · spoke(rz + θ, s × 0.8) · spoke(rz − θ, s × 0.8)   p = 20%',
        piece: 'drvo-signala',
        caption: 'Signal: 15 rays and 5,396 primitives (5,208 boxes, 188 nodes), grown by rules that continue or split.',
      },
      {
        h: 'Coastlines and rivers',
        p: [
          'Lewis Fry Richardson noticed that the length of a border depends on the length of the ruler used to measure it. Benoit Mandelbrot made the point famous in his 1967 paper on the coast of Britain: a shorter ruler follows more of the inlets and gives a longer total.',
          'For a smooth curve the measured length settles down. For a coastline it keeps growing as the ruler shrinks, at a rate set by the fractal dimension D. The west coast of Britain gives a value of about 1.25. Rivers behave similarly: a basin is drained by streams, which are fed by smaller streams, all the way down to tiny gullies.',
        ],
        f: 'L(ε) ∝ ε^(1 − D)',
      },
      {
        h: 'Romanesco, clouds and mountains',
        p: [
          'Romanesco broccoli is the plant people most often show as a fractal. Its florets are cones made of smaller cones in a spiral pattern, repeated over about three or four levels you can see with the eye. Clouds and mountain ranges are rough at every scale you look at, which is why Mandelbrot used them in his 1982 book The Fractal Geometry of Nature.',
          'None of these has an exact scaling rule. They are rough in a consistent way, and that consistency is what the fractal dimension captures.',
        ],
      },
      {
        h: 'Where nature stops being a fractal',
        p: [
          'Be careful with the claim that everything in nature is a fractal. Each example above has a smallest and a largest scale, and the fractal description only works between them. A coastline stops being rough at the size of a grain of sand, and a tree stops branching at its buds.',
          'An exact fractal has no such limits. The Mandelbrot set is defined by repeating one equation, and zooming in never reaches a smallest detail. Our Seahorse Valley piece looks into the boundary of that set and shows spirals made of smaller spirals.',
        ],
        f: 'zₙ₊₁ = zₙ² + c',
        piece: 'dolina-morskih-konjica',
        caption: 'Seahorse Valley: a window 0.0065 wide on the Mandelbrot boundary, centred at −0.7454 + 0.1127i, 477× zoom, 900 steps per pixel.',
      },
      {
        h: 'Random rules that grow organic shapes',
        p: [
          'The fern rule above hints at a wider method: pick a few transformations, apply them at random, and let a picture build up. Fractal flames take this much further, adding curved transformations and colouring by how often each pixel is hit. The fractal flame guide explains the method.',
          'The result often looks soft and organic, with feather, smoke or flame shapes, even though no one drew a curve. That is the same effect as in nature: a short rule repeated many times gives detail that nobody placed by hand.',
        ],
        f: 'F(x) = Σ wⱼ·Vⱼ(Ax + b)',
        piece: 'perje',
        caption: 'Feathers: a fractal flame, about 10,000,000 particles, seed 1.',
      },
      {
        h: 'How our posters relate to natural fractals',
        p: [
          'We do not draw ferns or coastlines. Our posters are made with code from equations: Mandelbrot zooms, strange attractors, fractal flames and rule-based structures. They share with natural fractals the property of having detail at many scales, so you can step close and keep finding something.',
          'The product page of each piece lists its equations and parameters. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What are examples of fractals in nature?', a: 'Ferns, trees, lightning, river networks, coastlines, blood vessels, Romanesco broccoli, clouds and mountain ranges. Each shows similar structure over several scales.' },
      { q: 'Are fractals in nature really fractals?', a: 'Only over a limited range of scales and only in a statistical sense. A coastline or a tree is rough and branched in a consistent way between a smallest and a largest size, unlike a mathematical fractal that continues forever.' },
      { q: 'Why do fractals appear in nature?', a: 'Simple repeated rules, such as splitting a branch into two thinner ones, produce shapes that cover a large area at low cost. Growth, erosion and electrical discharge all repeat such rules at every scale.' },
      { q: 'What is the most famous fractal in nature?', a: 'Romanesco broccoli and the fern are the most cited, because their repeated pattern is easy to see. Coastlines are the classic example in maths, from Mandelbrot\'s 1967 paper.' },
    ],
  },
  {
    slug: 'seahorse-valley',
    series: '',
    shop: ['dolina-morskih-konjica', 'mandelbrotov-skup', 'morska-zvezda', 'spirala', 'mali-mandelbrot', 'vitica'],
    title: 'Seahorse Valley: Where It Is in the Mandelbrot Set',
    desc: 'Seahorse Valley is the gap between the two largest parts of the Mandelbrot set, near −0.75 + 0.1i. Coordinates, why spirals form there, and how to zoom in.',
    h1: 'Seahorse valley: where it is in the Mandelbrot set',
    kicker: 'Guide // Seahorse valley',
    lead: 'Seahorse Valley is the narrow gap in the Mandelbrot set between the main heart-shaped body and the round bulb to its left, centred near c = −0.75 + 0.1i. This page gives its coordinates, explains why the edge curls into spirals there and shows what a window into it looks like.',
    updated: '2026-11-25',
    sections: [
      {
        h: 'The rule behind the map',
        p: [
          'The Mandelbrot set is the set of complex numbers c for which the rule below, started at z = 0 and repeated, never escapes to infinity. In practice a program repeats it for each pixel and stops when |z| passes 2, because after that the numbers can only grow.',
          'Everything on this page is a location on that map. The full definition is in the Mandelbrot set guide, and the guide on the Julia set shows how each point of the map is linked to a second fractal.',
        ],
        f: 'zₙ₊₁ = zₙ² + c,   z₀ = 0,   |zₙ| > 2  ⇒  c ∉ M',
      },
      {
        h: 'Where the valley is',
        p: [
          'The set has two large parts on the real axis. The main body is a cardioid, and just to its left sits a round bulb, a disc of radius 1/4 centred at −1. The two touch at exactly one point, c = −3/4.',
          'The valley is the V-shaped gap above (and, by symmetry, below) that touching point. Its centre is usually quoted as about −0.75 + 0.1i. The set is symmetric about the real axis, so there is a mirror valley at −0.75 − 0.1i.',
          'On the full view of the set the gap looks like a small notch. It only becomes a valley when you zoom in, because the notch is lined with hundreds of tiny bulbs that are too small to see at normal size. Each of them is a copy of the idea of the main body, shrunk and attached at a different angle.',
        ],
        f: 'cardioid: c = λ/2 − λ²/4,  |λ| < 1\nbulb: |c + 1| < 1/4\ntouching point: c = −3/4',
      },
      {
        h: 'Why the edge curls into spirals',
        p: [
          'Along the edge of the cardioid, each point has its own number: how far the numbers rotate around a fixed point on each step. Where that rotation is a simple fraction, a bulb is attached. The bulb to the left, where the numbers alternate between two values, belongs to the fraction 1/2.',
          'Near the touching point, many smaller bulbs crowd into the gap, with ever longer cycles. Each one has its own antenna and its own filaments. Their positions shift steadily as you move along the gap, and that steady shift is what bends the boundary into a spiral. Two arms of the gap wind around the same centre and give the pair of curls that looks like a seahorse tail.',
        ],
      },
      {
        h: 'A window into the valley',
        p: [
          'Our piece Seahorse Valley is a window 0.0065 wide on the complex plane, centred at −0.7454 + 0.1127i. That is about 477 times closer than the full view of the set, rotated about 15 degrees, with up to 900 steps per pixel.',
          'The window is only 0.0046 to the right of the touching point and about 0.11 above the real axis. About 5.4 percent of its pixels never escape within 900 steps, and the average pixel escapes after about 156 steps. Those are the black and slowly escaping regions inside the curls.',
        ],
        f: 'centre = −0.7454 + 0.1127i\nwidth = 0.0065\nzoom ≈ 477,   steps ≤ 900',
        piece: 'dolina-morskih-konjica',
        caption: 'Seahorse Valley: centred at −0.7454 + 0.1127i, 477× zoom, 900 steps per pixel.',
      },
      {
        h: 'A strange fact: pi in the gap',
        p: [
          'Pick points on the vertical line above the touching point, c = −0.75 + εi, where ε is a small positive number. Count how many steps the rule needs before |z| passes 2. The smaller ε is, the longer it takes, and the count multiplied by ε gets closer and closer to π.',
          'That means the number of steps grows like π divided by ε. It is a checkable result you can reproduce with a few lines of code, and it is one reason the valley is a popular place to test deep zoom software: the cost of each pixel rises quickly as you approach the point.',
        ],
        f: 'c = −0.75 + εi:   steps × ε → π   as ε → 0',
      },
      {
        h: 'Spirals in other places',
        p: [
          'The valley is not the only place with spirals. Spirals appear wherever the boundary turns around a point where a cycle changes, and the set has endless such points.',
          'Our Starfish piece looks at a different region, centred at −0.3740 + 0.6598i with a window 0.0025 wide, about 1,240 times closer than the full view and 1,500 steps per pixel. Every pixel in that window escapes, so the picture is made of the escape count alone. Compare it with the valley and you see the same family of shapes at a different address. For the full set, the Mandelbrot set guide shows where the tendrils and minibrots sit, and our Mini piece looks at one of those minibrots near −1.757 on the real axis, at 46 times zoom and 900 steps per pixel.',
        ],
        piece: 'morska-zvezda',
        caption: 'Starfish: centred at −0.3740 + 0.6598i, 1,240× zoom, 1,500 steps per pixel.',
      },
      {
        h: 'How to zoom in yourself',
        p: [
          'Choose a centre, a width and a step limit. Divide the width by the number of pixels to get the size of one pixel, run the rule for each pixel, and colour it by the step count at which it escapes. A deeper zoom needs a higher step limit, because the detail near the edge takes longer to settle.',
          'There is also a hard limit. Ordinary double precision numbers carry about 16 digits, so below a width of roughly 10⁻¹³ neighbouring pixels start to share the same value and the image turns blocky. Deeper zooms need higher precision arithmetic. The live /play/ page lets you try the same kind of rule with your own parameters, and the fractal dimension guide explains why the edge keeps its detail at every scale.',
        ],
        f: 'pixel size = width / image width\nc = centre + (x, y) · pixel size',
      },
      {
        h: 'Our posters and this place',
        p: [
          'The valley poster is drawn by a program written in JavaScript from the numbers in the equation block above, and its product page lists the same centre, width and step limit. Nothing is painted by hand and the colours come only from the escape counts.',
          'The other Mandelbrot posters in the shop are windows at other addresses on the same map. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'Where is seahorse valley in the Mandelbrot set?', a: 'It is the gap between the main cardioid and the round bulb on its left, near c = −0.75 + 0.1i. A mirror copy lies below the real axis.' },
      { q: 'Why is it called seahorse valley?', a: 'The spirals along the gap have curled tails that resemble seahorses, and the gap itself forms a valley between the two largest parts of the set.' },
      { q: 'Why does pi appear near c = −0.75?', a: 'For c = −0.75 + εi, the number of steps before escape multiplied by ε approaches π as ε shrinks to zero.' },
      { q: 'How deep can you zoom into the Mandelbrot set?', a: 'There is no smallest detail in the maths, but ordinary 64-bit numbers run out of precision near a width of about 10⁻¹³, so deeper zooms need higher precision arithmetic.' },
    ],
  },
  {
    slug: 'mandelbrot-zoom',
    series: '',
    shop: ['spirala', 'morska-zvezda', 'mali-mandelbrot', 'mandelbrotov-skup', 'dolina-morskih-konjica', 'vitica'],
    title: 'Mandelbrot Zoom: How Deep Zooms Work and Where They End',
    desc: 'A Mandelbrot zoom recomputes the set in a smaller window. See how zoom is measured, why deeper views need more steps and where 64-bit precision runs out.',
    h1: 'Mandelbrot zoom: how deep zooms work and where they end',
    kicker: 'Guide // Mandelbrot zoom',
    lead: 'A Mandelbrot zoom is a new calculation of the set in a smaller window, not an enlarged picture: the program picks a centre and a width and repeats z² + c for every pixel again. This page explains how zoom is measured, why deeper views need more steps and where ordinary computer numbers stop being precise enough.',
    updated: '2026-11-26',
    sections: [
      {
        h: 'A zoom is a window, not a magnifier',
        p: [
          'To zoom, you do not stretch an existing image. You choose a new window on the complex plane, given by a centre and a width, and the program runs the rule for each pixel of that window. Because the rule can be evaluated at any point, the new image has real detail that the old one never showed.',
          'The full view of the set is about 3.1 units wide, so the zoom factor is that width divided by the width of the window. Our Starfish piece uses a window 0.0025 wide, which is a zoom of about 1,240.',
        ],
        f: 'zoom = 3.1 / width\n0.0025 → 3.1 / 0.0025 ≈ 1,240',
      },
      {
        h: 'Why the detail never ends',
        p: [
          'The boundary of the set is a fractal, so a smaller window on it always contains new structure: spirals, filaments and tiny copies of the whole set called minibrots. There is no deepest level in the mathematics. The only end is the one set by the computer.',
          'The Mandelbrot set guide covers the shapes themselves, and the fractal dimension guide explains why the edge cannot be smoothed out by zooming.',
        ],
      },
      {
        h: 'Why deeper views need more steps',
        p: [
          'Each pixel is tested by repeating the rule until |z| passes 2, or until a step limit is reached. Pixels close to the boundary take the longest to escape, and in a deep window almost every pixel is close to the boundary. A low limit marks them all as inside the set and the image fills with flat black.',
          'So deeper zooms use a higher limit. The full view of the set in our shop uses 400 steps per pixel. The 477 times zoom of Seahorse Valley uses 900, the 886 times zoom below uses 1,400 and the 1,240 times Starfish uses 1,500.',
          'The numbers also show that depth is not the only factor. The Far Out There window has a mean escape count of 147.6 steps and 2.22 percent of its pixels never escape. Starfish is deeper, yet its mean is 90.8 and none of its pixels stay inside. Location on the boundary matters as much as the zoom factor.',
        ],
        f: 'step limit reached  ⇒  pixel treated as inside\n|zₙ| > 2 first at n  ⇒  colour from n',
        piece: 'spirala',
        caption: 'Far Out There: 886× zoom, centred at −0.7616 − 0.0848i, 1,400 steps per pixel, mean escape 147.6 steps.',
      },
      {
        h: 'Where 64-bit numbers run out',
        p: [
          'Most programs store numbers as 64-bit floating point values. These carry 53 binary digits, which is about 16 decimal digits. Near 1, the gap between one representable number and the next is about 2.2 × 10⁻¹⁶.',
          'As the window shrinks, the distance between neighbouring pixels shrinks with it. When that distance approaches the gap between representable numbers, several pixels receive the same value of c and the image turns into blocks. For a window about 1,500 pixels wide this happens near a width of 10⁻¹³, which is a zoom of roughly 10¹³. Our pieces stay far inside that limit, with the deepest at about 1,240.',
        ],
        f: 'pixel spacing ≈ width / image width\nlimit: spacing ≈ 2⁻⁵² ≈ 2.2 × 10⁻¹⁶',
        piece: 'morska-zvezda',
        caption: 'Starfish: centred at −0.3740 + 0.6598i, 1,240× zoom, 1,500 steps per pixel, no pixel inside the set.',
      },
      {
        h: 'Going deeper: more digits and perturbation',
        p: [
          'The direct fix is arbitrary precision arithmetic, where numbers have as many digits as the zoom needs. It works, but every multiplication gets slower as the number grows, and it must be done for every pixel and every step.',
          'Deep zoom programs avoid most of that cost with perturbation. They compute one reference orbit at high precision. Every other pixel is then described by a small difference from that orbit, and the small differences can be stored in ordinary numbers. The update below follows from expanding (zₙ + δₙ)² + c + δc.',
          'The method can produce glitches in pixels whose behaviour differs from the reference orbit, and programs then choose another reference for those pixels. Deep zooms also need far more steps, so even with this trick they take long to render.',
        ],
        f: 'orbit:  zₙ₊₁ = zₙ² + c\ndifference:  δₙ₊₁ = 2·zₙ·δₙ + δₙ² + δc',
      },
      {
        h: 'Smooth colour from step counts',
        p: [
          'A whole number of steps gives hard bands of colour. A common remedy is to use a fractional count, which uses how far past 2 the last value of |z| landed, so that neighbouring pixels blend instead of jumping from one band to the next. The count grows by one for each extra step and varies smoothly in between.',
          'This is only about colour. The zoom itself and its limits do not change.',
        ],
        f: 'ν = n + 1 − log₂( ln |zₙ| )',
      },
      {
        h: 'Where to point the zoom',
        p: [
          'Zooms are interesting only where the boundary is. A window placed deep inside the set or far outside it shows a flat colour at every depth. Good targets are places where bulbs meet the main body, such as the gap in the Seahorse Valley guide, and the tips of filaments, where minibrots sit.',
          'Our Mini piece is a window 0.068 wide near −1.7574 on the real axis, at about 46 times zoom and 900 steps per pixel. About 10.6 percent of its pixels never escape, because a window that wide still contains most of a minibrot. The live /play/ page lets you try a related escape-time rule with your own parameters.',
        ],
        piece: 'mali-mandelbrot',
        caption: 'Mini: centred at −1.7574, 46× zoom, 900 steps per pixel, 10.62 percent of pixels inside.',
      },
      {
        h: 'Our posters and these limits',
        p: [
          'Each Mandelbrot poster is one window, drawn by a program written in JavaScript. It tests about 1.5 million points, repeats the rule for each and maps the escape counts to colour. The product page lists the centre, the zoom and the step limit, so you can reproduce the same view yourself.',
          'Nothing is painted by hand. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'How does a Mandelbrot zoom work?', a: 'The program chooses a smaller window on the complex plane and runs z² + c again for every pixel in it, so the zoomed image holds new detail instead of enlarged pixels.' },
      { q: 'Can you zoom into the Mandelbrot set forever?', a: 'In mathematics, yes: the boundary has detail at every scale. In practice you are limited by number precision and by the time needed for the extra steps.' },
      { q: 'Why does a Mandelbrot zoom turn blocky?', a: 'Ordinary 64-bit numbers hold about 16 digits. When neighbouring pixels differ by less than that, they share one value and the image becomes blocks.' },
      { q: 'Why do deep zooms need more iterations?', a: 'Points near the boundary take many steps to escape, and a deep window is almost all boundary, so a low step limit would mark them as inside and leave the image flat.' },
    ],
  },
  {
    slug: 'barnsley-fern',
    series: '',
    shop: ['perje', 'dim', 'ruza', 'vetrenjaca', 'vitica', 'drvo-signala'],
    title: 'Barnsley Fern: Four Maps That Draw a Fern',
    desc: 'The Barnsley fern is a fractal drawn by four affine maps and a random choice. See the four maps, their probabilities and why the points land on a fern.',
    h1: 'Barnsley fern: four maps that draw a fern',
    kicker: 'Guide // Iterated function systems',
    lead: 'The Barnsley fern is a fractal fern drawn by repeating one of four fixed maps, picked at random, on a single point. This page lists the four maps with their numbers, shows what each one draws and explains why the result is a fern and not a cloud.',
    updated: '2026-11-27',
    sections: [
      {
        h: 'The idea in one paragraph',
        p: [
          'Start with a point at (0, 0). Pick one of four rules at random, move the point with it, and mark the new position. Repeat a hundred thousand times. The marks form a detailed fern, with a stem, a main frond and smaller leaflets that look like the whole.',
          'The shape is named after the mathematician Michael Barnsley, who described it in his 1988 book Fractals Everywhere. The method behind it is an iterated function system, or IFS, which the guide to fractal flames introduces together with the chaos game.',
        ],
      },
      {
        h: 'What an affine map does',
        p: [
          'Each of the four rules is an affine map: it takes a point (x, y) and returns a new point by a linear change plus a shift. Such a map can scale, rotate, shear and move the plane, but it always sends straight lines to straight lines.',
          'Six numbers define a map. The first four (a, b, d, e) set the scaling and turning, and the last two (c, f) set the shift. The fern uses four sets of these six numbers.',
        ],
        f: 'x′ = a·x + b·y + c\ny′ = d·x + e·y + f',
      },
      {
        h: 'The four maps',
        p: [
          'These are the standard values from Barnsley\'s book. Each map has a probability, the chance that it is picked on a given step. The numbers are small, so a short table in text is enough.',
          'Map 1 is the stem. Map 2 shrinks the whole fern slightly and lifts it, so it builds the main body. Maps 3 and 4 make the lowest left and right leaflets.',
        ],
        f: 'f₁ (1%):   x′ = 0,   y′ = 0.16·y\nf₂ (85%):  x′ = 0.85·x + 0.04·y,   y′ = −0.04·x + 0.85·y + 1.6\nf₃ (7%):   x′ = 0.20·x − 0.26·y,   y′ = 0.23·x + 0.22·y + 1.6\nf₄ (7%):   x′ = −0.15·x + 0.28·y,   y′ = 0.26·x + 0.24·y + 0.44',
      },
      {
        h: 'Why the points land on a fern',
        p: [
          'Look at map 2. It maps the whole fern onto a copy that is 85 percent as large, turned slightly and moved up the stem. Maps 3 and 4 map the whole fern onto a leaflet on the left and on the right. Map 1 squashes the fern onto the stem line.',
          'The fern is the one shape that is exactly the union of these four smaller copies of itself. Starting from any point, the first few jumps may land anywhere, but later ones are pulled onto this shape, so the early points hardly matter. John Hutchinson proved this kind of result for iterated function systems in 1981.',
        ],
        f: 'F = f₁(F) ∪ f₂(F) ∪ f₃(F) ∪ f₄(F)',
      },
      {
        h: 'Why the probabilities are uneven',
        p: [
          'Map 2 is picked 85 percent of the time because it builds the long main frond, where most of the points belong. Maps 3 and 4 are picked 7 percent of the time each, and map 1 only 1 percent, since the stem has very little area.',
          'The probabilities change how fast the picture fills in, not which shape appears. If you set all four to 25 percent, the same fern appears, but the leaflets fill in early and the long frond stays sparse for far longer. The weights are chosen to match the area each part covers.',
        ],
        piece: 'perje',
        caption: 'Feathers: a fractal flame, seed 1, about 10 million points. A related method, not a fern.',
      },
      {
        h: 'Size and shape of the result',
        p: [
          'With these numbers the fern spreads from about −2.2 to 2.7 across and from 0 to about 10 in height, so it is roughly twice as tall as it is wide. To fit it on a screen, a program scales those ranges to the pixel grid.',
          'Changing a single number changes the plant. A larger turning angle in map 3 curls the left leaflets, and a smaller scale in map 2 gives a short, wide fern. This is why the same few lines of code can draw many species of fern, and why the Barnsley fern is a popular first fractal program.',
        ],
      },
      {
        h: 'Drawing it yourself',
        p: [
          'The whole program is short: set a point, loop many times, draw a random number, pick the map by comparing the number with 0.01, 0.86 and 0.93, apply it, and plot the point. A hundred thousand steps already show the leaflets, and a million show the fine veins.',
          'Because the rule is so small, the fern is a good starting point before more complex maps. The live /play/ page lets you try other rule-based pictures with your own parameters.',
        ],
        f: 'r = random(0, 1)\nr < 0.01 → f₁;   r < 0.86 → f₂;   r < 0.93 → f₃;   otherwise f₄',
      },
      {
        h: 'From fern to flame',
        p: [
          'A flame keeps the same loop but changes three things. The maps gain a curved step after the affine one, the picture counts hits on each pixel instead of marking them, and colour follows the rule used. The result looks like smoke and feathers, not leaves.',
          'Our Rose piece shows this. It uses seed 4 and about 10 million points, with a rotation that repeats the pattern around the centre. The fractals in nature guide looks at how real ferns compare with this maths.',
        ],
        piece: 'ruza',
        caption: 'Rose: a fractal flame, seed 4, about 10 million points.',
      },
      {
        h: 'How our posters relate to the fern',
        p: [
          'We do not sell a Barnsley fern. Our flame posters use the same loop, a point jumping between random rules, with curved maps and log-density brightness. Each is drawn by a program written in JavaScript, and the product page lists its equations.',
          'What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is the Barnsley fern?', a: 'It is a fractal shaped like a fern, drawn by applying one of four affine maps, chosen at random with fixed probabilities, to a point many thousands of times.' },
      { q: 'What are the Barnsley fern equations?', a: 'Four maps of the form x′ = a·x + b·y + c, y′ = d·x + e·y + f, with probabilities 1, 85, 7 and 7 percent. The standard values are listed on this page.' },
      { q: 'Who invented the Barnsley fern?', a: 'Michael Barnsley described it in his 1988 book Fractals Everywhere, building on the iterated function systems of John Hutchinson from 1981.' },
      { q: 'Why does the fern look like a real fern?', a: 'A real frond is made of smaller copies of itself, and the four maps encode exactly that: a stem, a main body and two lower leaflets, each a reduced copy of the whole.' },
    ],
  },
  {
    slug: 'mandelbox',
    series: '',
    shop: ['diskont-01-diskont', 'diskont-02-plaza', 'diskont-03-furnace', 'diskont-04-portal', 'diskont-05-orchid', 'diskont-06-altar', 'diskont-08-coral', 'diskont-12-chapel'],
    title: 'Mandelbox Fractal: Formula, Folds and Scale Explained',
    desc: 'The Mandelbox is a 3D fractal built from a box fold, a sphere fold and a scale. See the formula step by step and what the scale parameter does to the shape.',
    h1: 'Mandelbox fractal: formula, folds and scale explained',
    kicker: 'Guide // Mandelbox',
    lead: 'The Mandelbox is a three-dimensional fractal made by repeating three operations on a point in space: a box fold, a sphere fold, and a scaling followed by adding the starting point. This page writes out each step as an equation, explains what the scale parameter does and shows how the Mandelbox differs from the Mandelbrot set.',
    updated: '2026-11-28',
    sections: [
      {
        h: 'A 3D fractal built from folds',
        p: [
          'The Mandelbrot set lives on a flat plane and uses complex numbers. People looked for a true 3D version for years, and in 2010 Tom Lowe published one that works differently: the Mandelbox. It does not use complex numbers at all. A point in space is a triple (x, y, z), and the rule moves that triple by folding space over itself.',
          'The rule has three steps, applied in the same order every time: fold into a box, fold through a sphere, then scale and shift. The next three sections take them one at a time.',
        ],
      },
      {
        h: 'Step 1: the box fold',
        p: [
          'Each coordinate is treated separately. If it lies between −1 and 1, it stays. If it lies outside, it is reflected back across the nearest wall of the cube, like paper folded over an edge. A value of 1.3 becomes 0.7, and a value of −1.8 becomes −0.2.',
          'The fold is what produces the flat walls, straight edges and right angles you see in the pictures.',
        ],
        f: 'x → 2·clamp(x, −1, 1) − x\n(the same for y and z)',
      },
      {
        h: 'Step 2: the sphere fold',
        p: [
          'Now the distance r from the centre matters. A point outside the unit sphere is left alone. A point inside it is inverted: its distance from the centre is replaced by 1 divided by that distance, so a point at half the radius moves to twice the radius. The idea is the same as in the circle inversion guide, in one dimension more.',
          'Inversion alone would send points near the centre to infinity, so the sphere fold uses a fixed push inside a small radius. Below r² = 0.25 every point is simply multiplied by 4. This is what produces the round arches and lace among the straight walls.',
        ],
        f: 'z → z / clamp(|z|², 0.25, 1)\n|z|² < 0.25:  z → 4·z\n0.25 ≤ |z|² < 1:  z → z / |z|²\n|z|² ≥ 1:  z → z',
        piece: 'diskont-02-plaza',
        caption: 'Plaza: isometric view of the top face, scale −3, 12 repeats. Straight walls come from the box fold, the arches from the sphere fold.',
      },
      {
        h: 'Step 3: scale and add the starting point',
        p: [
          'After both folds, the point is multiplied by a number s, the scale, and the original point c is added back. The last part is the same idea as the Mandelbrot set, where c is also added on every step. Each point in space is its own c, and the result is tested to see whether the sequence of points stays close or flies away.',
          'Written as one formula, a single Mandelbox step is the box fold, then the sphere fold, then the scaling. The folds are the same for every point, so all of the variety in the shape comes from s and from the position of c.',
        ],
        f: 'zₙ₊₁ = s · sphere( box( zₙ ) ) + c\nsphere(z) = z / clamp(|z|², 0.25, 1)\nbox(z) = 2·clamp(z, −1, 1) − z',
      },
      {
        h: 'What the scale parameter does',
        p: [
          'The scale s sets how strongly each step stretches space before the starting point is added. The shape of the Mandelbox changes a lot with s, and the sign matters too. A negative scale mirrors space through the origin on every step, which is why the structure looks symmetric from every side.',
          'Our pieces use two values. Diskont and Portal use s = −2.5, and the other pieces in the collection listed here use s = −3. All of them use 12 repeats of the rule. Both values are negative and larger than 1 in size, so each step expands space as it folds it.',
          'The same loop at a different scale gives a different building. The corridors and plazas of one set of values do not appear at another, and the live /play/ page lets you try other rule-based pictures with your own numbers.',
        ],
        piece: 'diskont-04-portal',
        caption: 'Portal: isometric view of the left face, scale −2.5, 12 repeats.',
      },
      {
        h: 'How it differs from the Mandelbrot set',
        p: [
          'The Mandelbrot set repeats z² + c on complex numbers, so every step squares a number. The Mandelbox never squares anything. Its steps are folds, which are reflections and inversions, plus one multiplication by a constant. A fold is a piecewise simple operation, but repeating it twelve times builds structure at every scale.',
          'The Mandelbrot set is also drawn as a flat map of colours on a plane. The Mandelbox is a solid: a set of points in space whose sequences stay bounded, with a surface where staying turns into escaping. The Mandelbrot set explained guide covers the flat case, and the Mandelbrot zoom guide shows how a deep window is computed.',
        ],
        f: 'Mandelbrot:  zₙ₊₁ = zₙ² + c      (complex numbers, a plane)\nMandelbox:   zₙ₊₁ = s·sphere(box(zₙ)) + c      (points in space)',
      },
      {
        h: 'How a Mandelbox is drawn',
        p: [
          'A 3D set has no list of pixels to colour, so the picture is built from rays. Each pixel sends a ray into space. The fold gives an estimate of how far the ray is from the nearest surface, so the ray steps forward by that distance and repeats until it is closer than one pixel. This technique is called ray marching, and no polygons are involved.',
          'Each pixel needs the rule applied twelve times at every step of its ray, which is why a single large render takes far longer than a flat Mandelbrot window. Our renders are made in tiles and joined afterwards, and the parallel camera lets the tiles meet without a seam. The close-up views also matter: seen whole, a Mandelbox looks like a small cube, and the corridors and plazas only appear when the camera moves in.',
          'Light and colour then come from the maths. While a point is folded, the program remembers how close it came to the centre, and that value decides the colour. The step-by-step account of how our prints were made is in the journal at /journal/mandelbox/.',
        ],
        piece: 'diskont-03-furnace',
        caption: 'Furnace: 24 mm lens, inside the near corner, scale −3, 12 repeats.',
      },
      {
        h: 'Our posters and the Mandelbox',
        p: [
          'The Diskont collection is 13 close-ups of one Mandelbox, drawn by one shader. Some are isometric views of a face or corner, and three use a 24 mm lens from inside a corridor. The product page for each lists the equations above and its own scale and view.',
          'Nothing is painted or retouched by hand. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is a Mandelbox?', a: 'It is a 3D fractal defined by repeating a box fold, a sphere fold and a scaling on a point in space. The set is the points whose sequence stays bounded.' },
      { q: 'What is the Mandelbox formula?', a: 'One step is zₙ₊₁ = s · sphere(box(zₙ)) + c, where box folds each coordinate into [−1, 1], sphere inverts points inside the unit sphere and s is the scale.' },
      { q: 'Who discovered the Mandelbox?', a: 'Tom Lowe published it in 2010 as a 3D relative of the Mandelbrot set.' },
      { q: 'How is a Mandelbox different from the Mandelbrot set?', a: 'The Mandelbrot set squares complex numbers on a plane. The Mandelbox works on points in space and uses folds and a scale instead of squaring.' },
    ],
  },
  {
    slug: 'koch-snowflake',
    series: '',
    shop: ['vitica', 'perje', 'drvo-signala', 'mandelbrotov-skup', 'dolina-morskih-konjica', 'lorenc'],
    title: 'Koch Snowflake: Perimeter, Area and Construction',
    desc: 'The Koch snowflake has infinite perimeter but finite area. See how it is built, the perimeter and area formulas, and why the area is 8/5 of the triangle.',
    h1: 'Koch snowflake: perimeter, area and construction',
    kicker: 'Guide // Fractal curves',
    lead: 'The Koch snowflake is a fractal shape made by repeatedly adding smaller triangles to the edges of an equilateral triangle, so its outline grows without limit while the area it encloses stays finite. This page shows the construction, derives the perimeter and the area, and explains why both facts hold at once.',
    updated: '2026-11-29',
    sections: [
      {
        h: 'Where the shape comes from',
        p: [
          'The curve was described by the Swedish mathematician Helge von Koch in 1904. He was looking for a curve that is continuous everywhere but has no tangent line at any point, something that had seemed strange until then. A construction that can be explained in one sentence turned out to do it.',
          'The snowflake is the closed version: the same rule applied to all three sides of a triangle. The open version, applied to one line segment, is called the Koch curve.',
        ],
      },
      {
        h: 'The construction, step by step',
        p: [
          'Start with an equilateral triangle. Take every edge, cut out its middle third, and put in its place two segments of the same length as the piece you removed, leaning together like the sides of a small equilateral triangle. The triangle becomes a six-pointed star with 12 edges.',
          'Now repeat the rule on each of those 12 edges, then on the 48 edges that result, and so on. Every step multiplies the number of edges by 4 and divides the length of each edge by 3. The snowflake is the shape this process approaches.',
        ],
        f: 'edges: Nₙ = 3 · 4ⁿ\nedge length: sₙ = s₀ / 3ⁿ',
      },
      {
        h: 'Why the perimeter is infinite',
        p: [
          'Multiply the number of edges by their length. With a starting side of 1, the perimeter after one step is 3 · 4 · (1/3) = 4, and after two steps it is 16/3. Each step multiplies the perimeter by 4/3.',
          'Because 4/3 is greater than 1, repeated multiplication grows past any number you name. The limit of the outline is infinite, even though the curve never leaves a small region of the page.',
        ],
        f: 'Pₙ = 3 · s₀ · (4/3)ⁿ   →   ∞',
      },
      {
        h: 'Why the area is finite',
        p: [
          'The area behaves differently, because the new triangles get small quickly. Take the starting triangle to have area A. The first step adds 3 triangles, each with one ninth of the area, so it adds A/3. The next step adds 12 triangles, each one ninth of the previous size, and so on.',
          'The areas added form a geometric series with ratio 4/9, which is less than 1, so the sum settles to a fixed number. The total is 8/5 of the starting triangle. For a triangle with side 1 that is 2√3/5, about 0.693, and the whole snowflake fits inside a circle through the three original corners.',
        ],
        f: 'A∞ = A · (1 + (1/3) · 1 / (1 − 4/9)) = 8A / 5',
      },
      {
        h: 'The dimension of the edge',
        p: [
          'Each side of the curve is made of 4 copies of itself at one third of the size. The scaling rule then gives a dimension between 1 and 2, which fits a curve that is more than a line but never fills a region. The fractal dimension guide explains the formula and the box counting method in full.',
          'The number also explains the two results above. Length grows as the ruler shrinks because the dimension is above 1, and the area stays finite because the curve is still far from a surface.',
        ],
        f: 'D = log 4 / log 3 ≈ 1.262',
      },
      {
        h: 'A different kind of infinite edge',
        p: [
          'The Koch curve is exactly self-similar, so one rule built from straight pieces describes all of it. Nature and the plane of complex numbers offer edges that are rougher and less regular. The boundary of the Mandelbrot set is one, and the piece below is a window onto it.',
          'In the Koch curve every part is an exact scaled copy of the whole. In the Mandelbrot boundary, small copies of the whole set appear but each is distorted. For the full story, see the Mandelbrot set guide.',
        ],
        f: 'zₙ₊₁ = zₙ² + c',
        piece: 'vitica',
        caption: 'Snowflake: a window 0.006 wide on the Mandelbrot boundary, centred at −0.1012 + 0.9563i, 517× zoom, 1,200 steps per pixel. It is not a Koch curve, but its edge also shows new detail at every scale.',
      },
      {
        h: 'Other ways to draw a shape from copies of itself',
        p: [
          'The snowflake is built by replacing pieces with smaller pieces. A second approach is to play a set of maps on a point again and again, which is how the Barnsley fern and the fractal flame below are drawn. The chaos game and the iterated function system behind it are introduced in the fractal flame guide.',
          'Both approaches give a shape with detail at every scale, and both are easy to run on a computer. The Koch curve needs a few lines of code, since each step only splits segments, while a flame needs millions of points before the shape appears.',
        ],
        piece: 'perje',
        caption: 'Feathers: a fractal flame, about 10,000,000 particles, seed 1.',
      },
      {
        h: 'Our posters and the snowflake',
        p: [
          'We do not sell a Koch snowflake poster. The related pieces in the shop are drawn by a program from other equations, and each product page lists the numbers behind it. If you like shapes whose edge never smooths out, the Mandelbrot and fractal flame pieces are the closest relatives.',
          'Every image on the site is the exact image that is printed. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is the Koch snowflake?', a: 'It is a fractal made by repeatedly replacing the middle third of each edge of a triangle with two edges of the same length, leaning together like a small triangle.' },
      { q: 'Why does the Koch snowflake have infinite perimeter but finite area?', a: 'Each step multiplies the perimeter by 4/3, so it grows without limit. The added triangles shrink fast enough that their areas sum to a fixed 8/5 of the starting triangle.' },
      { q: 'What is the fractal dimension of the Koch snowflake?', a: 'It is log 4 / log 3, about 1.262, because each edge is made of 4 copies at one third size.' },
      { q: 'Who invented the Koch snowflake?', a: 'The Swedish mathematician Helge von Koch described the curve in 1904.' },
    ],
  },
  {
    slug: 'complex-numbers-mandelbrot',
    series: '',
    shop: ['mandelbrotov-skup', 'spirala', 'dolina-morskih-konjica', 'mali-mandelbrot', 'morska-zvezda', 'vitica'],
    title: 'Complex Numbers Explained: The Math Behind Mandelbrot',
    desc: 'Complex numbers explained: the complex plane, adding and squaring, and how the arithmetic of z² + c decides which points are in the Mandelbrot set.',
    h1: 'Complex numbers explained: the math behind Mandelbrot',
    kicker: 'Guide // Complex numbers',
    lead: 'A complex number is a number with two parts, a real part and an imaginary part, written a + bi, where i is defined by i² = −1. That is all the arithmetic you need to follow the Mandelbrot set. This page covers the complex plane, adding, multiplying and squaring, and then does the z² + c steps by hand.',
    updated: '2026-11-30',
    sections: [
      {
        h: 'Two parts in one number',
        p: [
          'An ordinary number sits on a line. A complex number needs two ordinary numbers, so it has a real part a and an imaginary part b, and it is written a + bi. The symbol i is a number defined by one rule: i times i is −1.',
          'No ordinary number squares to a negative, which is why i was added as a new kind of number. Everything else follows from treating i like any other symbol and replacing i² with −1 whenever it appears.',
        ],
        f: 'i² = −1\nz = a + bi',
      },
      {
        h: 'The complex plane',
        p: [
          'Because a complex number has two parts, it is a point on a plane. The real part is the horizontal position and the imaginary part is the vertical position. So 2 + 3i is the point two to the right and three up, and 0 + 0i is the origin.',
          'This is the picture behind every Mandelbrot image. Each pixel is one complex number c, and the picture colours the plane by what happens to that c under one rule.',
        ],
      },
      {
        h: 'Adding is moving',
        p: [
          'To add two complex numbers, add the real parts and add the imaginary parts separately. On the plane this is a shift: adding c to z moves the point z by the same distance and direction that c lies from the origin.',
          'The "+ c" in z² + c is therefore a shift, and the squaring is where the interesting change happens.',
        ],
        f: '(a + bi) + (c + di) = (a + c) + (b + d)i',
      },
      {
        h: 'Multiplying and squaring',
        p: [
          'To multiply, expand the brackets as usual and replace i² with −1. The imaginary-times-imaginary term bd becomes −bd and joins the real part. Squaring is the special case where both numbers are the same.',
          'Writing z = x + yi, the square has a real part x² − y² and an imaginary part 2xy. This is exactly what a program computes for each pixel, using only ordinary multiplication and addition.',
        ],
        f: '(a + bi)(c + di) = (ac − bd) + (ad + bc)i\n(x + yi)² = (x² − y²) + 2xy·i',
      },
      {
        h: 'Size and angle',
        p: [
          'Every point on the plane has a distance from the origin, called its modulus, and an angle measured from the positive real axis. For z = x + yi the modulus is the square root of x² + y², from the Pythagorean theorem.',
          'Multiplication has a clean geometric meaning in these terms: the moduli multiply and the angles add. So squaring a number squares its distance and doubles its angle. A point inside the unit circle is pulled toward the origin, and a point outside it is thrown further out.',
        ],
        f: '|z| = √(x² + y²)\n|z²| = |z|²,   angle(z²) = 2 · angle(z)',
      },
      {
        h: 'Doing z² + c by hand',
        p: [
          'The Mandelbrot rule starts at z = 0, squares, adds c, and repeats. Take c = 1. The values are 0, 1, 2, 5, 26 and keep growing, so c = 1 is outside the set.',
          'Take c = −1. The values are 0, −1, 0, −1 and repeat forever, so c = −1 is inside. Take c = i. The values are 0, i, −1 + i, −i, then −1 + i and −i again, a cycle that never grows, so c = i is inside too. Three small examples already show the three behaviours the picture is built from: escaping, repeating and settling into a cycle.',
          'Once |z| passes 2 the numbers can never return, which is the escape test from the Mandelbrot set guide. A program applies it to every pixel and counts the steps.',
        ],
        f: 'c = 1:   0 → 1 → 2 → 5 → 26 → …\nc = −1:  0 → −1 → 0 → −1 → …',
      },
      {
        h: 'From arithmetic to an image',
        p: [
          'Our Brot poster is the whole set, centred at −0.6986 + 0.0016i, with a window 3.1 units wide. It tests about 1.5 million points with up to 400 steps each. In the data, 15.07 percent of those points never escape, and the mean escape count of the others is 5.9 steps.',
          'Most points leave within a few steps, exactly like c = 1 above. The bright edge is made of points that take much longer to decide.',
        ],
        piece: 'mandelbrotov-skup',
        caption: 'Brot: centred at −0.6986 + 0.0016i, 3.1 wide, 400 steps per pixel, 15.07 percent of pixels inside.',
      },
      {
        h: 'Zooming is choosing a smaller window',
        p: [
          'A zoom picks a new centre c and a smaller width, then repeats the same arithmetic for every pixel. Nothing about the rule changes. Far Out There is a window 0.0035 wide centred at −0.7616 − 0.0848i, rotated −15.1 degrees, about 886 times closer than the full view, with 1,400 steps per pixel.',
          'In this window only 2.22 percent of the points stay inside and the mean escape count is 147.6 steps. The Mandelbrot zoom guide explains why such windows need more steps, and the Julia set guide shows what happens when c is fixed and the starting z varies instead.',
        ],
        piece: 'spirala',
        caption: 'Far Out There: centred at −0.7616 − 0.0848i, 886× zoom, 1,400 steps per pixel, 2.22 percent of pixels inside.',
      },
      {
        h: 'How our posters relate to complex numbers',
        p: [
          'Each Mandelbrot poster is one window on the complex plane, drawn by a program written in JavaScript that repeats the squaring rule above for every pixel. The product page lists the centre, the width and the step limit, so you can repeat the calculation yourself, and the /play/ page lets you try a related rule with your own numbers.',
          'What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is a complex number in simple terms?', a: 'It is a number of the form a + bi, where a and b are ordinary numbers and i is defined by i² = −1. It can be drawn as a point on a plane.' },
      { q: 'What is the complex plane?', a: 'It is a plane where the horizontal axis holds the real part and the vertical axis holds the imaginary part of a complex number, so each number is one point.' },
      { q: 'How do you square a complex number?', a: 'For x + yi, the square is (x² − y²) + 2xy·i. Geometrically, the distance from the origin is squared and the angle is doubled.' },
      { q: 'Why does the Mandelbrot set need complex numbers?', a: 'The rule z² + c is applied to points of a plane, and complex arithmetic gives every point a square and a sum, so each pixel can be tested with the same two operations.' },
    ],
  },
  {
    slug: 'benoit-mandelbrot',
    series: '',
    shop: ['mandelbrotov-skup', 'dolina-morskih-konjica', 'spirala', 'mali-mandelbrot', 'morska-zvezda', 'vitica'],
    title: 'Benoit Mandelbrot: Life, IBM and Fractal Geometry',
    desc: 'Benoit Mandelbrot (1924-2010) was the mathematician who coined the word fractal. His life, his years at IBM, the coastline paper and the 1982 book.',
    h1: 'Benoit Mandelbrot: life, IBM and fractal geometry',
    kicker: 'Guide // Benoit Mandelbrot',
    lead: 'Benoit Mandelbrot (1924-2010) was a Polish-born French and American mathematician who coined the word "fractal" in 1975 and showed that rough shapes such as coastlines follow measurable rules. This page follows his life, his work at IBM, the coastline paper, the 1982 book and the set that carries his name.',
    updated: '2026-12-02',
    sections: [
      {
        h: 'Warsaw, Paris and an unusual education',
        p: [
          'Mandelbrot was born in Warsaw on 20 November 1924. His family moved to France in 1936, and he later studied at the Ecole Polytechnique in Paris. He received his doctorate from the University of Paris in 1952.',
          'His uncle Szolem Mandelbrojt was a well known mathematician in Paris. Mandelbrot himself said he preferred to think in pictures and shapes rather than in long chains of symbols, a habit that shaped everything he did later.',
        ],
      },
      {
        h: 'IBM and the study of rough data',
        p: [
          'In 1958 Mandelbrot joined the IBM research centre in New York State, where he worked for decades and became an IBM Fellow in 1974. Working in a company lab let him move between fields: he studied the variation of cotton prices, the noise in telephone lines and the distribution of incomes.',
          'In each case the data was rough at every scale. A graph of prices over a day looked statistically like a graph over a year. This repeating roughness is the idea he later named, and it is the link between his early work and the pictures that made him famous.',
        ],
      },
      {
        h: 'How long is the coast of Britain?',
        p: [
          'In 1967 Mandelbrot published a paper in the journal Science with the title "How Long Is the Coast of Britain?". He built on measurements by Lewis Fry Richardson, who had found that the measured length of a border depends on the ruler. A shorter ruler follows more inlets, so the total grows.',
          'Mandelbrot read this as a property of the shape, not an error: a coastline has a dimension between 1 and 2. For the west coast of Britain the exponent from Richardson\'s data gives a dimension of about 1.25. The fractal dimension guide shows how to measure it by box counting.',
        ],
        f: 'L(ε) ∝ ε^(1 − D)\nL = measured length, ε = ruler size, D = dimension',
      },
      {
        h: 'The word fractal and the 1982 book',
        p: [
          'In 1975 Mandelbrot introduced the word "fractal" in a French book, taking it from the Latin fractus, meaning broken. An English version followed in 1977, and the expanded edition The Fractal Geometry of Nature appeared in 1982.',
          'The book collected examples of shapes that are rough at every scale, from the Koch snowflake to clouds, mountains and river networks, and gave them one language. Self-similar shapes such as the Koch curve have a dimension that follows from how many copies appear at what scale.',
        ],
        f: 'D = log N / log(1/r)\nKoch curve: N = 4, r = 1/3, D = log 4 / log 3 ≈ 1.2619',
      },
      {
        h: 'The set that carries his name',
        p: [
          'Around 1980 Mandelbrot used IBM computers to draw the set of complex numbers c for which the rule below stays bounded. His interest came partly from the earlier work of Gaston Julia and Pierre Fatou on iterating functions, which had been hard to picture before computers could plot them.',
          'The mathematicians Adrien Douady and John Hubbard studied the set in detail and named it after him. The Mandelbrot set guide covers the escape test, and the complex numbers guide does the arithmetic by hand.',
        ],
        f: 'zₙ₊₁ = zₙ² + c,   z₀ = 0\nc is in the set if |zₙ| never exceeds 2',
      },
      {
        h: 'Reading the picture',
        p: [
          'The Brot poster shows the whole set, centred at −0.6986 + 0.0016i in a window 3.1 units wide. Each of its 1,533,070 pixels is one value of c, tested for up to 400 steps. In the data, 15.07 percent of the pixels never escape, and the others escape after 5.9 steps on average.',
          'The set is a single rule applied to a plane, yet its edge has structure at every scale. That is the property Mandelbrot had described in coastlines and prices, now drawn by a program.',
        ],
        piece: 'mandelbrotov-skup',
        caption: 'Brot: centred at −0.6986 + 0.0016i, 3.1 wide, 400 steps per pixel, 15.07 percent of pixels inside.',
      },
      {
        h: 'Yale and later years',
        p: [
          'Mandelbrot left IBM and became a professor of mathematics at Yale University in 1987, and he received the Wolf Prize in Physics in 1993. He kept writing about fractals, markets and roughness, including a book on financial markets in 2004 and an autobiography, The Fractalist, published in 2012.',
          'He died on 14 October 2010 in Cambridge, Massachusetts, at the age of 85.',
          'His central claim stayed the same throughout: smooth shapes are the exception in nature, and roughness can be measured with a number. Fractal methods are now used to describe terrain, signals, networks and market data, as well as to make images.',
        ],
      },
      {
        h: 'A window he could not have drawn by hand',
        p: [
          'Zooming into the set shows how much a computer adds. Seahorse Valley is a window 0.0065 wide centred at −0.7454 + 0.1127i, about 477 times closer than the full view, and it needs 900 steps per pixel. Only 5.44 percent of its pixels stay inside, and the rest take 156.3 steps on average to escape.',
          'The Mandelbrot zoom guide explains why such windows need more steps, and the Seahorse Valley guide gives the coordinates.',
        ],
        piece: 'dolina-morskih-konjica',
        caption: 'Seahorse Valley: centred at −0.7454 + 0.1127i, 476.9× zoom, 900 steps per pixel, 5.44 percent of pixels inside.',
      },
      {
        h: 'How our posters relate to his work',
        p: [
          'Every Mandelbrot poster in the shop is one window on the complex plane, drawn by a program written in JavaScript from the rule above. The product page lists the centre, the width and the step limit, so the picture can be checked against the equation. The /play/ page lets you try a related rule yourself.',
          'What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'Who was Benoit Mandelbrot?', a: 'He was a mathematician born in Warsaw in 1924 who worked at IBM and later at Yale. He coined the word fractal and wrote The Fractal Geometry of Nature. He died in 2010.' },
      { q: 'What did Benoit Mandelbrot discover?', a: 'He did not discover one theorem but a way of seeing: shapes that are rough at every scale have a measurable dimension. He named them fractals and made the first detailed computer pictures of the set that carries his name.' },
      { q: 'When did Mandelbrot write The Fractal Geometry of Nature?', a: 'It was published in 1982, an expanded version of his earlier books from 1975 in French and 1977 in English.' },
      { q: 'Why is the Mandelbrot set named after him?', a: 'He made the first detailed computer images of it around 1980, and the mathematicians Adrien Douady and John Hubbard named it in his honour when they studied its properties.' },
    ],
  },
  {
    slug: 'flow-field-art',
    series: '',
    shop: ['aurora', 'svila', 'vodopad', 'drvo-signala', 'metropola', 'klifordov-veo'],
    title: 'Flow Field Art: Vector Fields, Noise and Particles',
    desc: 'Flow field art explained: a vector field gives every point a direction, particles follow it, and noise makes the paths curve. The maths and the code.',
    h1: 'Flow field art: vector fields, noise and particles',
    kicker: 'Guide // Flow fields',
    lead: 'A flow field is a rule that gives every point of the plane a direction, and flow field art is made by letting thousands of particles follow those directions and drawing the paths they leave. This page explains the vector field, the stepping rule, how noise shapes the curves and where our own ribbon posters differ.',
    updated: '2026-12-03',
    sections: [
      {
        h: 'A direction at every point',
        p: [
          'A vector field assigns one vector, an arrow with a direction and a length, to every point of a space. Weather maps use the idea for wind: at each place on the map there is an arrow showing where the air is moving and how fast.',
          'For drawing, only the direction matters most of the time. The field is a function that takes a position and returns an angle, and everything else follows from that one function.',
        ],
        f: 'F(x, y) = (cos θ(x, y), sin θ(x, y))\nθ(x, y) = angle of the arrow at the point (x, y)',
      },
      {
        h: 'From arrows to paths',
        p: [
          'A particle placed in the field moves in the direction of the arrow under it. The path it traces is called a streamline, and it solves a differential equation: the velocity of the particle equals the field at its position.',
          'Computers cannot follow a curve continuously, so the program takes small steps. Each step reads the field at the current position and moves a short distance along it. This is the Euler method, the simplest way to solve such an equation, and it is enough for drawing.',
        ],
        f: 'dp/dt = F(p)\npₙ₊₁ = pₙ + h·F(pₙ)\nh = step length',
      },
      {
        h: 'Why the lines never cross',
        p: [
          'Where the field is smooth, one position has exactly one arrow, so two streamlines cannot cross. They can run side by side, bunch together or spread apart, but they do not intersect. This is why such pictures look like combed hair or flowing water rather than a tangle.',
          'Near a point where the field is not smooth, or where the arrows spin around a centre, lines can spiral or collect. The look of the final image depends mostly on how the angle function is built.',
        ],
      },
      {
        h: 'Noise as the angle',
        p: [
          'The usual choice is to feed position into a noise function and turn the result into an angle. Because noise changes smoothly, nearby points get similar angles, and the paths bend gently instead of jumping. The Perlin noise guide explains how that smoothness is made from gradients and octaves.',
          'The scale of the noise sets the mood of the picture. A small scale gives many tight swirls, a large scale gives long, slow curves. Adding octaves puts fine wiggles on top of the broad sweep.',
        ],
        f: 'θ(x, y) = 2π · noise(s·x, s·y)\ns = noise scale, noise in [0, 1]',
      },
      {
        h: 'Fields without divergence',
        p: [
          'A field built straight from noise has a quirk: particles pile up in some places and thin out in others, which leaves bright knots and empty patches. For fluid-like images a different construction is common. Take a smooth scalar noise function ψ and use its rotated gradient as the field. This is called curl noise, and Robert Bridson and colleagues described it for animated fluids in 2007.',
          'Such a field has zero divergence, which means particles neither gather nor spread on average, so the density of lines stays even across the image.',
        ],
        f: 'F(x, y) = (∂ψ/∂y, −∂ψ/∂x)\ndiv F = ∂²ψ/∂x∂y − ∂²ψ/∂y∂x = 0',
      },
      {
        h: 'Simple fields you can write in one line',
        p: [
          'Noise is not required. A field can be any function of position, and a few plain ones already give clear pictures. The rotation field turns every point around the origin, so the streamlines are circles. A field that points away from the origin gives straight rays. Adding two or three sine waves of different frequencies gives tidy, wavy lattices.',
          'Mixing a simple field with noise is common: the simple part sets the large layout and the noise adds irregularity. The same idea of one rule plus one source of variation appears in the strange attractor guide, where a short formula is applied again and again.',
        ],
        f: 'rotation: F(x, y) = (−y, x)\nradial: F(x, y) = (x, y)\nwaves: θ(x, y) = sin(a·x) + cos(b·y)',
      },
      {
        h: 'Step length and line count',
        p: [
          'Two numbers control the drawing quality. The step length h sets how closely a path follows the true curve: large steps cut corners and make the lines look angular, small steps are smooth but cost more computation. The number of steps sets how long each line becomes.',
          'The number of particles sets the density. Too few and the field is hard to read, too many and the lines merge into a flat tone. Most programs choose these values by eye, then keep them fixed so the result can be repeated exactly.',
        ],
      },
      {
        h: 'Drawing the picture',
        p: [
          'A typical program starts many particles at random or regular positions, moves each for a few hundred steps and draws a thin line through the positions. Using low opacity lets overlapping lines add up into soft density. Colour can come from the angle, the speed or the starting point.',
          'Everything is determined by the field and the seed of the random starting positions, so the same program always draws the same image. That is a useful property when the result is going to be printed.',
        ],
      },
      {
        h: 'How our ribbon posters differ',
        p: [
          'Our Flux series is related but not the same thing. Each piece is a ribbon: one centre curve with 150 lines (210 for three ribbons on Waterfall) drawn around it, and the twist of the ribbon is perturbed by noise, with the term 1.4·noise(3t) in its equation. There are no free particles following a field.',
          'Aurora has one ribbon of 150 lines and 2.376 twists, sampled 105,150 times. The noise decides how the ribbon turns along its length, which is the same job noise does in a field of arrows, applied to one curve.',
        ],
        f: 'θ(t) = 2π·k·t + θ₀ + 1.4·noise(3t)',
        piece: 'aurora',
        caption: 'Aurora: one ribbon, 150 lines, 2.376 twists, 105,150 samples.',
      },
      {
        h: 'Two more ribbons, two more settings',
        p: [
          'Silk uses the same equations with other numbers: 150 lines, 2.094 twists and a peak of 0.41. Waterfall has three ribbons side by side, 210 lines in total, 1.841 twists and 147,210 samples.',
          'Changing these parameters changes the picture while the rule stays the same. The Clifford attractor guide shows a different way of getting a drawing from a short rule, by repeating a map instead of following a field, and /play/ lets you try one live.',
        ],
        piece: 'vodopad',
        caption: 'Waterfall: three ribbons, 210 lines, 1.841 twists, 147,210 samples.',
      },
      {
        h: 'Where our posters fit',
        p: [
          'This kind of art and our prints share a method: write a short rule, let a program apply it thousands of times and draw what it produces. The Silk poster is the simplest example, a single ribbon, with the equation printed on its product page.',
          'What you see is exactly the print you get, fine art matte paper.',
        ],
        piece: 'svila',
        caption: 'Silk: one ribbon, 150 lines, 2.094 twists, peak 0.41.',
      },
    ],
    faq: [
      { q: 'What is a flow field in art made with code?', a: 'It is a function that gives every point of the plane a direction. Particles move along those directions in small steps, and the lines they leave make the picture.' },
      { q: 'How do you make a vector field picture with noise?', a: 'Pick a noise function, use its value at each point as an angle, then move many particles a short step along that angle again and again, drawing each path as a thin line.' },
      { q: 'What is the difference between a vector field and its streamlines?', a: 'The vector field is the rule, an arrow at every point. Streamlines are the paths a particle traces when it follows those arrows.' },
      { q: 'What is curl noise?', a: 'It is a vector field made from the rotated gradient of a noise function. It has zero divergence, so particles stay evenly spread and the lines look like fluid.' },
    ],
  },
  {
    slug: 'de-jong-attractor',
    series: '',
    shop: ['de-zong', 'klifordov-veo', 'tomas', 'halvorsen', 'lorenc', 'aizava'],
    title: 'De Jong Attractor: Equations and Parameters',
    desc: 'The De Jong attractor is a two-line map of sines and cosines. See the equations, what a, b, c and d do, why it stays in a square, and the Clifford map.',
    h1: 'De Jong attractor: equations and parameters',
    kicker: 'Guide // Strange attractors',
    lead: 'The Peter de Jong attractor is a strange attractor drawn by repeating a two-line map: each new point (x, y) comes from the previous one through sines and cosines of four constants, a, b, c and d. This page gives the equations, shows why the points never leave a fixed square, explains what the constants do and compares the map with Clifford\'s.',
    updated: '2026-12-04',
    sections: [
      {
        h: 'The two equations',
        p: [
          'The map takes a point and returns the next point. Nothing else is involved: no time step, no derivative, no randomness. Start at any point, apply the two lines, plot the result, and apply them again to the new point.',
          'In the first line the new x is a sine of a times the old y, minus a cosine of b times the old x. In the second line the new y is a sine of c times the old x, minus a cosine of d times the old y. Each coordinate feeds the other, which is what folds the plane back on itself.',
        ],
        f: 'xₙ₊₁ = sin(a·yₙ) − cos(b·xₙ)\nyₙ₊₁ = sin(c·xₙ) − cos(d·yₙ)',
      },
      {
        h: 'Why the points stay in a square',
        p: [
          'Sines and cosines are always between −1 and 1. A sine minus a cosine is therefore between −2 and 2, whatever the four constants are. Every point after the first lies inside the square from −2 to 2 in both directions.',
          'This is a useful property for drawing. The frame is known before the first step, so the program can map that square straight onto the image. The constants only decide what happens inside it.',
        ],
        f: '−2 ≤ xₙ ≤ 2,   −2 ≤ yₙ ≤ 2   for every n ≥ 1',
      },
      {
        h: 'What a, b, c and d do',
        p: [
          'All four constants sit inside the trigonometric functions, so each one acts as a frequency. The constant a sets how fast the sine in the x line oscillates as y changes, b does the same for the cosine as x changes, and c and d do the equivalent job in the y line. Larger values mean more oscillations across the square, so the map folds the plane more times and the picture becomes finer.',
          'The signs matter too. Changing a to −a flips the sine term in the first line, which mirrors part of the motion and gives a different shape. For this reason published sets of constants often include negative values, and the exact signs are part of the recipe.',
        ],
      },
      {
        h: 'When the map is boring',
        p: [
          'If the constants are small, the sines and cosines change slowly, and the map pulls every point toward one spot. A sufficient test: the rows of the Jacobian matrix, which holds the slopes of the map, are bounded by |a| + |b| and |c| + |d|. When both sums are below 1, the map is a contraction, and every orbit converges to a single fixed point.',
          'To get something interesting the constants must be larger, typically of order 1 to 3, so that the folds can overcome the shrinking. Even then many choices end in a closed loop or a short cycle. Only some give an orbit that never repeats.',
        ],
        f: 'max(|a| + |b|, |c| + |d|) < 1   ⇒   one fixed point',
      },
      {
        h: 'Checking for chaos',
        p: [
          'To tell a cycle from a strange attractor, follow two orbits that start very close together and measure how fast they separate. The average exponential rate of separation is the Lyapunov exponent λ. A positive λ means chaos: tiny differences grow until the two orbits are unrelated. The strange attractor guide explains the idea in more detail.',
          'Our program computes this while it draws. For the piece Teardrop, with a = −2.2584, b = 0.4335, c = −0.6238 and d = −2.4105, it measured λ = 0.397 over 3,372,754 iterations. The value is positive, so the shape is a genuine strange attractor and not a decorated cycle.',
        ],
        f: '|δₙ| ≈ |δ₀|·e^(λ·n)',
        piece: 'de-zong',
        caption: 'Teardrop: Peter de Jong map, a = −2.2584, b = 0.4335, c = −0.6238, d = −2.4105, 3,372,754 iterations, λ = 0.397.',
      },
      {
        h: 'From points to a picture',
        p: [
          'A single orbit is only a list of numbers. To see the attractor, the program divides the square into a grid of pixels, runs millions of iterations and counts how many points land in each pixel. Frequently visited pixels are bright, and rarely visited ones stay dark.',
          'The first few hundred points are usually skipped so the orbit has time to reach the attractor. The same constants and the same start always draw the same image, which is why a set of four numbers is enough to describe the whole picture.',
        ],
        f: 'brightness(pixel) = number of orbit points inside the pixel',
      },
      {
        h: 'How it differs from the Clifford map',
        p: [
          'The two maps are close relatives and look alike, but the formulas differ in three ways. In the Clifford map the same constant a appears in both terms of the x line, and b in both terms of the y line. In the De Jong map all four constants are independent. Clifford also multiplies its cosine terms by c and d, which makes its frame wider than 2, while the De Jong frame is fixed.',
          'The Clifford attractor guide gives that formula and a live experiment, and /play/ lets you move the sliders yourself. For our Cup piece the Clifford constants are a = 1.7, b = 1.7, c = 0.6 and d = 1.2, with λ = 0.349.',
        ],
        f: 'Clifford: xₙ₊₁ = sin(a·yₙ) + c·cos(a·xₙ)\nClifford: yₙ₊₁ = sin(b·xₙ) + d·cos(b·yₙ)',
        piece: 'klifordov-veo',
        caption: 'Cup: Clifford map, a = 1.7, b = 1.7, c = 0.6, d = 1.2, 3,372,754 iterations, λ = 0.349.',
      },
      {
        h: 'Our poster and the code behind it',
        p: [
          'Teardrop is this map drawn by a program written in JavaScript, with the constants and iteration count listed above. The shape, the shading and the glow all come from the equations, and the product page lists them with the measurements.',
          'Other pieces in the attractor series come from differential equations instead of maps, such as the Lorenz and Thomas pieces. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is the Peter de Jong attractor?', a: 'It is a strange attractor made by repeating a two-line map of sines and cosines with four constants a, b, c and d, and plotting every point it visits.' },
      { q: 'What are the De Jong attractor equations?', a: 'xₙ₊₁ = sin(a·yₙ) − cos(b·xₙ) and yₙ₊₁ = sin(c·xₙ) − cos(d·yₙ). You apply both lines to each point to get the next one.' },
      { q: 'What is the difference between the De Jong and Clifford attractors?', a: 'The De Jong map has four independent constants inside its sines and cosines and a fixed frame from −2 to 2. The Clifford map reuses a and b in two terms and scales its cosines by c and d.' },
      { q: 'Which values of a, b, c and d give a good De Jong attractor?', a: 'Values of roughly 1 to 3 in size, with mixed signs, work best, because small values collapse to a point. Check by measuring a positive Lyapunov exponent.' },
    ],
  },
  {
    slug: 'physics-posters',
    series: '',
    shop: ['lorenc', 'chaos-1', 'snop', 'metropola', 'chaos-2', 'dvojstvo'],
    title: 'Physics Posters: The Real Physics Behind Each',
    desc: 'Physics posters drawn from real equations: convection, a double pendulum, the 3-sphere and sound. See the physics behind each piece and what the numbers mean.',
    h1: 'Physics posters: the real physics behind each',
    kicker: 'Guide // Physics',
    lead: 'A physics poster can be a diagram, a portrait or a plot of the actual equations, and ours are the third kind: each image is drawn by a program from a law or model of physics. This page goes through four of them, convection, a double pendulum, the 3-sphere and sound, and says what physics sits behind each one.',
    updated: '2026-12-05',
    sections: [
      {
        h: 'What makes a poster physics',
        p: [
          'A physical law is an equation that predicts how something changes. Give the equation a starting state and it says where the system goes next. If a program follows that rule step by step and plots the result, the picture is the system\'s behaviour, not an illustration of it.',
          'The four pieces below use this idea in four areas: fluid flow, mechanics, quantum theory and acoustics. For each one the numbers shown come from the program that drew it.',
        ],
      },
      {
        h: 'Convection: the Lorenz equations',
        p: [
          'Heat a layer of fluid from below and it starts to circulate: warm fluid rises, cool fluid sinks. The Lorenz equations, published by Edward Lorenz in 1963, reduce this flow to three variables. The variable x is the rate of circulation, y is the temperature difference between rising and sinking fluid, and z is how far the vertical temperature profile departs from a straight line.',
          'The constant σ is the Prandtl number of the fluid, ρ measures how strongly it is heated, and β is a geometric factor. With σ = 10, ρ = 28 and β = 8/3 the circulation never settles and never repeats, and the path traces the two-winged shape known as the Lorenz attractor. The Lorenz attractor guide covers the three constants in detail.',
        ],
        f: 'dx/dt = σ(y − x)\ndy/dt = x(ρ − z) − y\ndz/dt = xy − βz',
        piece: 'lorenc',
        caption: 'Tightly Woven: Lorenz system, σ = 10, ρ = 28, β = 2.666667, RK4 with dt = 0.004 over 260,000 steps, λ = 0.907.',
      },
      {
        h: 'Chaos is a physical property',
        p: [
          'The positive number λ = 0.907 in the caption is a Lyapunov exponent. It says that two nearby states drift apart roughly like e raised to 0.907 times the elapsed time, measured in the same time units as the equations. Weather forecasts have a limited range for the same reason: small errors in the starting state grow exponentially.',
          'This is why chaos is a statement about physics and not only about pictures. The equations are exact and fully determined, yet long-term prediction fails in practice. The butterfly effect and the double pendulum show the same thing from two directions.',
        ],
        f: '|δ(t)| ≈ |δ(0)|·e^(λ·t)',
      },
      {
        h: 'Mechanics: the double pendulum',
        p: [
          'A double pendulum is a classic problem in mechanics. Its motion follows from the Lagrangian L = T − V, the kinetic energy minus the potential energy, through the Euler-Lagrange equation for each angle θᵢ. For two equal arms the height of the lower mass is h = −(cos θ₁ + cos θ₂), measured in units of the arm length.',
          'The equations are solved numerically with the Runge-Kutta method of fourth order (RK4). Our piece Flamingo releases 12,000,000 double pendulums at once, one per pixel, with the starting angles θ₁ from 0.2π to 0.9π and θ₂ from 0.1π to π. After 6 seconds each pixel is coloured by how high its lower arm has swung. The double pendulum guide explains why neighbouring pixels can end up so different.',
        ],
        f: 'd/dt ∂L/∂θ̇ᵢ = ∂L/∂θᵢ',
        piece: 'chaos-1',
        caption: 'Flamingo: 12,000,000 double pendulums released from rest, one per pixel, coloured after 6 s.',
      },
      {
        h: 'Quantum physics and the 3-sphere',
        p: [
          'The Hopf fibration maps the three-sphere S³ onto an ordinary sphere S², and each point of S² is the image of a whole circle. In physics the same map appears in quantum theory: the state of a two-level system is a pair of complex numbers (z₁, z₂) with |z₁|² + |z₂|² = 1, which is a point on S³, and the sphere it maps to is the Bloch sphere of states. Circles in S³ that differ only by an overall phase land on the same point.',
          'To draw the circles in 3D space, the program uses stereographic projection from the fourth coordinate. Our piece Fiber shows between 100 and 320 of these circles, called fibres, nested on tori. The Hopf fibration guide explains the geometry step by step.',
        ],
        f: '(z₁, z₂) ↦ (2z₁z̄₂, |z₁|² − |z₂|²)\np ↦ (x, y, z) / (1 − w)',
        piece: 'snop',
        caption: 'Fiber: Hopf fibration S¹ → S³ → S², seed 3, projected from the 3-sphere into 3D.',
      },
      {
        h: 'Acoustics: sound as a spectrogram',
        p: [
          'Sound is a pressure wave, and any steady tone is a sum of sine waves. A spectrogram splits a sound into frequency bands and shows how the strength of each band changes over time. The Fourier transform is the tool that does the splitting.',
          'The piece Metropolis builds a grid of 26 × 26 bands and time slices, which gives 676 towers. The height of each tower comes from a model of sine partials shaped by smooth swells in time, with added noise, and not from a recording. Its tallest peaks are 21 and 11 units high. The sound wave art guide compares waveforms and spectrograms.',
        ],
        f: 's(t) = Σₖ aₖ·(½ + ½·sin(2π·fₖ·t + φₖ)) · Σⱼ bⱼ·e^(−((t − cⱼ)/wⱼ)²)',
        piece: 'metropola',
        caption: 'Metropolis: 26 × 26 grid, 676 towers, built from sine partials and Gaussian swells.',
      },
      {
        h: 'How to choose between them',
        p: [
          'The four pieces suit four kinds of interest. Tightly Woven is for fluid dynamics and weather, Flamingo for classical mechanics, Fiber for quantum theory and geometry, and Metropolis for acoustics and signals. If you want to try the equations before choosing, /play/ lets you move the parameters of a strange attractor and watch the shape change.',
          'The pieces can also be read as a set: three of them depend on sensitive, nonlinear behaviour, while the Hopf fibration is perfectly regular. That contrast between order and chaos is itself a topic of the chaos theory art guide.',
        ],
      },
      {
        h: 'Our physics posters',
        p: [
          'Every piece on this page is written in JavaScript and drawn by a program from the equations above, and each product page lists the equations and measured numbers. Nothing is traced or retouched afterwards, and the design is original.',
          'Each poster is made to order, unframed or framed, and ships worldwide. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What are physics posters?', a: 'They are posters that show a physical system or law, such as fluid convection, a pendulum, quantum states or sound. Ours are drawn by a program from the real equations.' },
      { q: 'What physics is behind the Lorenz attractor?', a: 'It comes from a three-variable model of convection in a fluid layer heated from below. The variables describe the circulation speed and two temperature differences.' },
      { q: 'Why is a double pendulum chaotic?', a: 'Its two joined arms make the equations of motion nonlinear, so two starting angles that differ slightly separate exponentially fast. The motion is exactly determined but cannot be predicted for long.' },
      { q: 'What does a spectrogram show?', a: 'A spectrogram shows how strong each frequency is at each moment in time. It is made by splitting the sound into short slices and applying the Fourier transform to each.' },
    ],
  },
  {
    slug: 'cyberpunk-wall-art',
    series: '',
    shop: ['metropola', 'orbitalni-grad', 'ponoc', 'predajnik', 'galaksija'],
    title: 'Cyberpunk Wall Art: City Skylines Drawn From Sound',
    desc: 'Cyberpunk wall art explained: what the style is, why dark grounds and glowing lines suit it, and how city skylines can be drawn from sound with code.',
    h1: 'Cyberpunk wall art: city skylines drawn from sound',
    kicker: 'Guide // Cyberpunk',
    lead: 'Cyberpunk wall art shows a dense, high-tech city, usually lit against a dark sky, in the visual language of science fiction about technology and urban life. This page explains what defines the style, how a skyline can be drawn from a spectrogram instead of a sketch, and how to choose and hang such a piece in a room.',
    updated: '2026-12-06',
    sections: [
      {
        h: 'What defines the cyberpunk look',
        p: [
          'The word cyberpunk was the title of a 1983 short story by Bruce Bethke, and William Gibson\'s novel Neuromancer followed in 1984. Ridley Scott\'s film Blade Runner, from 1982, gave the genre much of its look: tall dense cities, night, and light as the main subject.',
          'In picture terms that comes down to three things. The ground is dark. The light is concentrated in thin lines and small points. And the city is crowded, so the eye reads many small structures at once instead of one large shape.',
        ],
      },
      {
        h: 'Why dark grounds make glowing lines work',
        p: [
          'On a light background a thin line is just a mark. On a near-black background the same line reads as a source of light, because the contrast is high and the eye has nothing else to compare it with. This is why neon-style art is almost always drawn on dark paper or screens.',
          'The effect can be measured. Contrast ratio compares the luminance of the lighter colour with the darker one, and a very dark ground pushes this ratio up even for a modest line colour.',
        ],
        f: 'contrast = (L₁ + 0.05) / (L₂ + 0.05)',
      },
      {
        h: 'A skyline from a spectrogram',
        p: [
          'A spectrogram lays a sound out on a grid: one axis is frequency band, the other is time slice, and the strength of each cell is how much of that frequency is playing then. Draw the strength as height and every cell becomes a tower. The sound wave art guide explains spectrograms and the Fourier transform in detail.',
          'The result looks like a city for a simple reason: strengths vary smoothly in places and sharply in others, as building heights do. Our Metropolis poster is a 26 × 26 grid, 676 towers, in a cyan palette. Its tallest peaks are 21 and 11 units high, and the mean height is only 0.111, so a few skyscrapers stand over a low, even city.',
        ],
        f: 'H(i, j) = (0.75·s(i/G)·s(j/G) + 0.25·n(i, j))^2.1 · c(i, j)',
        piece: 'metropola',
        caption: 'Metropolis: 26 × 26 grid, 676 towers, tallest peaks 21 and 11, mean height 0.111.',
      },
      {
        h: 'The sound behind the signal',
        p: [
          'The strength s(t) is not a recording. It is written as a sum of sine partials, each shaped by smooth swells in time, which are Gaussian bumps. Because the partials have different frequencies, their peaks fall in different places, and the product across the two axes gives the clusters of tall towers.',
          'The exponent 2.1 in the height formula stretches the range: small values shrink and large values stand out, which is what makes a few towers dominate the skyline instead of every building being similar.',
        ],
        f: 's(t) = Σₖ aₖ·(½ + ½·sin(2π·fₖ·t + φₖ)) · Σⱼ bⱼ·e^(−((t − cⱼ)/wⱼ)²)',
      },
      {
        h: 'A city in orbit and a city at night',
        p: [
          'The same idea works on other layouts. Orbital City swaps the square grid for a ring: height depends on the angle α around the ring and on the distance r from the centre, with a Gaussian band centred at r = 0.62 and a width of 0.16. That leaves a quiet plaza in the middle and the towers in a circle around it. It has 716 towers on a 30 × 30 grid, and its tallest peaks are 15 and 14.',
          'Midnight goes the other way and packs the city. It uses a 44 × 44 grid, 1,936 towers, and a mean height of 0.031, so it is a field of very small buildings with only a few tall ones, tallest 26 and 10.',
        ],
        f: 'H(r, α) = s(α)^1.5 · e^(−((r − 0.62)/0.16)²) + 0.12·n',
        piece: 'orbitalni-grad',
        caption: 'Orbital City: 30 × 30 grid, 716 towers, tallest peaks 15 and 14.',
      },
      {
        h: 'Dense city, small buildings',
        p: [
          'More towers means each one is smaller on the print, and the picture shifts from a few landmarks to a texture. Midnight is the dense end of the series. At 1,936 towers it asks to be looked at closely, and it reads differently from across a room than from a metre away.',
        ],
        piece: 'ponoc',
        caption: 'Midnight: 44 × 44 grid, 1,936 towers, tallest peaks 26 and 10, mean height 0.031.',
      },
      {
        h: 'Beyond cities: structures built from rules',
        p: [
          'Not every cyberpunk image is a skyline. Antennas, relays and grids of light belong to the same visual world. Our Transmitter poster is built from a grammar, a small set of rewrite rules. A spoke places a box and then continues, most of the time with a small turn and a slightly larger scale, and sometimes it splits in two or ends in a node with arcs.',
          'The piece has 170 rays from one core and 6,705 primitives, of which 6,509 are boxes and 196 are nodes. The Galaxy piece uses the same grammar with 120 rays and a curl of 3.4, so the rays bend into a spiral. The recursion and fractal guides cover how a few rules can give this much detail.',
        ],
        f: 'spoke → box · spoke(x + 2, rz ± 1.2°, s × 1.045)   p = 84%',
        piece: 'predajnik',
        caption: 'Transmitter: 170 rays from one core, 6,705 primitives (6,509 boxes, 196 nodes).',
      },
      {
        h: 'How to style a room with cyberpunk art',
        p: [
          'Because the pieces are dark with thin bright lines, they work best on a wall with some distance from strong light, such as a desk area, a hallway or a room lit mostly in the evening. A plain wall in a neutral colour lets the print carry the colour. If you want to try how a shape reacts to its parameters before you choose, /play/ lets you change a strange attractor live.',
          'A single large piece reads as a window onto a city, while two or three smaller ones in a row read as a skyline of their own. Matching the colour of the palette to a lamp or a screen nearby ties the print to the room.',
        ],
      },
      {
        h: 'Our cyberpunk wall art',
        p: [
          'Every piece on this page is written in JavaScript and drawn by a program from the equations shown, and each product page lists the exact numbers behind it. Nothing is traced or retouched afterwards, and the design is original.',
          'Each poster is made to order, unframed or framed, and ships worldwide. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is cyberpunk wall art?', a: 'It is art in the style of cyberpunk science fiction: dense futuristic cities, night scenes and thin bright lines on a dark ground. It can be painted, rendered or drawn by a program.' },
      { q: 'How can a city be drawn from sound?', a: 'A spectrogram gives a strength for every frequency band and time slice. Using that strength as a height turns each cell of the grid into a tower, and the grid becomes a skyline.' },
      { q: 'Where does the word cyberpunk come from?', a: 'It was the title of a 1983 short story by Bruce Bethke. The term then spread to the genre of science fiction that includes William Gibson\'s 1984 novel Neuromancer.' },
      { q: 'Which wall suits dark art prints best?', a: 'A wall away from direct, strong light works well, because glare reduces the contrast of a dark print. A plain, neutral wall lets the glowing lines carry the colour.' },
    ],
  },
  {
    slug: 'butterfly-effect',
    series: '',
    shop: ['lorenc', 'chaos-2', 'chaos-1', 'chaos-3', 'halvorsen', 'tomas'],
    title: 'Butterfly Effect: Meaning, Maths and Chaos',
    desc: 'The butterfly effect means a tiny change at the start can grow into a large difference later. See the maths, the Lyapunov exponent and common myths.',
    h1: 'Butterfly effect: meaning, maths and chaos',
    kicker: 'Guide // Chaos theory',
    lead: 'The butterfly effect is the idea that a very small change in the starting state of a system can grow into a large difference in its later behaviour. This page explains where the phrase comes from, what the maths behind it says, how the Lyapunov exponent measures it, and which common ideas about it are wrong.',
    updated: '2026-12-07',
    sections: [
      {
        h: 'What the phrase means',
        p: [
          'In everyday speech the phrase is used for any small event with a big result. In maths and physics it has a narrower meaning: a system is sensitive to its starting state if two runs that begin almost the same drift far apart as time passes. The technical name is sensitive dependence on initial conditions.',
          'The phrase goes back to Edward Lorenz, a meteorologist, who gave a talk in 1972 to the American Association for the Advancement of Science. Its title asked whether the flap of a butterfly\'s wings in one place could set off a tornado somewhere else. The question was a way of making a point about weather models, and it was not a claim that a butterfly causes a storm.',
        ],
      },
      {
        h: 'Where it came from: Lorenz\'s convection model',
        p: [
          'The result behind the talk is from Lorenz\'s 1963 paper "Deterministic Nonperiodic Flow". He reduced the flow of a fluid layer heated from below to three equations for three variables. The word deterministic matters: nothing in the equations is random, and the same start always gives the same path.',
          'Even so, Lorenz found that two starts that differ by a tiny amount give paths that agree at first and then separate completely. The full line-by-line reading of the equations is in the guide to the Lorenz attractor.',
        ],
        f: 'dx/dt = σ(y − x)\ndy/dt = x(ρ − z) − y\ndz/dt = xy − βz',
        piece: 'lorenc',
        caption: 'Tightly Woven: the Lorenz system with σ = 10, ρ = 28, β = 2.666667, RK4 with dt = 0.004 over 260,000 steps, λ = 0.907.',
      },
      {
        h: 'Sensitive dependence in one line',
        p: [
          'Let δ₀ be the distance between two starting states, and δ(t) the distance between the two paths after time t. In a chaotic system the distance does not grow in proportion to time. It grows exponentially, at least until it reaches the size of the whole attractor.',
          'Exponential growth is what makes the effect so strong. A distance that doubles every fixed interval of time becomes a thousand times larger after ten doublings, and a million times larger after twenty.',
        ],
        f: '|δ(t)| ≈ |δ₀|·e^(λt)',
      },
      {
        h: 'The Lyapunov exponent in plain words',
        p: [
          'The number λ in that line is the largest Lyapunov exponent. It is the average rate, per unit of time, at which nearby paths separate on a logarithmic scale. If λ is positive, nearby paths separate exponentially and the system is chaotic. If λ is zero or negative, they stay together or come closer.',
          'Our program estimates λ while it draws the Lorenz piece, and reports 0.907 in the time units of the equations. Doubling a gap takes ln 2 divided by λ, which is about 0.76 time units. After 10 time units a gap has grown by a factor of e^9.07, about 8,700, so a start that was right to six decimal places has lost most of its accuracy.',
        ],
        f: 'λ = lim (1/t) · ln( |δ(t)| / |δ₀| )',
      },
      {
        h: 'Seeing it in a double pendulum',
        p: [
          'A double pendulum, one arm hanging from the end of another, shows the effect in a mechanical system. Release it from two angles that differ by a hair and the arms swing in step for a moment, then go to completely different places. The double pendulum guide gives the equations of motion.',
          'The piece Watercolor turns this into a picture. It releases 12,000,000 pendulums at once, one per pixel, with the starting angle θ₁ from 0 to π and θ₂ from 0 to 1.3π. After 6 seconds each pixel is coloured by where its pendulum is. Where the colour changes smoothly, nearby starts end up nearby. Where the image breaks into folds, tiny differences in the start have been stretched into large ones.',
        ],
        piece: 'chaos-2',
        caption: 'Watercolor: 12,000,000 double pendulums, one per pixel, start θ₁ from 0 to π, θ₂ from 0 to 1.3π, time 6 s, RK4.',
      },
      {
        h: 'Why forecasts have a limit',
        p: [
          'Weather models start from measurements, and measurements always have some error. If a forecast is useful only while the error stays below a tolerance Δ, then the useful time is set by how long the starting error δ₀ takes to grow to Δ.',
          'That time depends on δ₀ only through a logarithm. With λ = 0.907, making the starting measurement a thousand times more accurate adds only ln(1000) / 0.907, about 7.6 time units, to the useful range. This is why better instruments extend forecasts by days and not by months.',
        ],
        f: 't ≈ (1/λ) · ln( Δ / δ₀ )',
      },
      {
        h: 'Common misunderstandings',
        p: [
          'First, the effect is not randomness. The equations are exact, and a computer run twice from the same digits gives the same result. What fails is long-term prediction from imperfect knowledge of the start.',
          'Second, it does not say that a butterfly causes a tornado. It says that a model cannot tell, from a slightly wrong start, which of many futures will happen. Third, chaotic does not mean shapeless. Paths of the Lorenz system are unpredictable in detail yet always stay on the same two-winged attractor, so the overall pattern is stable. The chaos theory art guide shows how that mix of order and unpredictability looks in a picture, and the strange attractor guide explains the shapes.',
        ],
      },
      {
        h: 'Our butterfly effect posters',
        p: [
          'Two of our series draw the effect directly. The Lorenz piece plots the path of the convection equations, and the pendulum series plots millions of starting angles at once. Each product page lists the equations and the measured numbers, and you can change an attractor\'s parameters live in /play/.',
          'Every piece is written in JavaScript and drawn by a program, and the design is original. Each poster is made to order, unframed or framed, and ships worldwide. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is the butterfly effect in simple words?', a: 'It is the idea that a tiny difference at the start of a chaotic process can grow into a large difference later. The system follows exact rules, but small errors in the starting state are stretched exponentially.' },
      { q: 'Who discovered it?', a: 'The meteorologist Edward Lorenz found the behaviour in a simple weather model in the early 1960s. The phrase itself comes from his 1972 talk.' },
      { q: 'Is chaos the same as randomness?', a: 'No. A chaotic system has no random input, and the same start always gives the same result. It looks random because tiny changes in the start lead to very different paths.' },
      { q: 'What is the Lyapunov exponent?', a: 'It is the average exponential rate at which two nearby paths separate. A positive value means the system is chaotic, and a larger value means predictions fail sooner.' },
    ],
  },
  {
    slug: 'aizawa-attractor',
    series: '',
    shop: ['aizava', 'lorenc', 'tomas', 'halvorsen', 'resler', 'sprot'],
    title: 'Aizawa Attractor: Equations and Parameters',
    desc: 'The Aizawa attractor is a three-equation flow with six parameters. See the equations, what a to f do, the spin in x and y and the sphere-with-tube shape.',
    h1: 'Aizawa attractor: equations and parameters',
    kicker: 'Guide // Strange attractors',
    lead: 'The Aizawa attractor is a strange attractor defined by three differential equations and six parameters, a, b, c, d, e and f, whose path winds over a sphere-like surface with a tube running through its middle. This page writes out the equations, splits them into a spin and a height, explains what each parameter does and shows the numbers behind our poster.',
    updated: '2026-12-08',
    sections: [
      {
        h: 'The three equations',
        p: [
          'The system follows a point (x, y, z) through space. At every position the equations give the velocity of the point, and a program steps the point forward in small increments of time. Plotting the whole path draws the attractor.',
          'The first two equations look alike. They mix x and y with a factor that depends on the height z. The third equation sets how z changes and is the longest of the three, with a cubic term and terms that couple z to the distance from the vertical axis.',
        ],
        f: 'dx/dt = (z − b)x − dy\ndy/dt = dx + (z − b)y\ndz/dt = c + az − z³/3 − (x² + y²)(1 + ez) + fzx³',
      },
      {
        h: 'A spin around the vertical axis',
        p: [
          'Look at x and y alone. The terms −dy and +dx are a rotation: they turn the point around the z axis at a constant angular speed d. The terms (z − b)x and (z − b)y are a scaling of the same two coordinates, either outward or inward.',
          'In polar form, with r the distance from the z axis and θ the angle, the two equations become simple. The angle grows at the steady rate d, and the radius changes at a rate set by z − b. So the path always circles the axis, and the height decides whether the circle grows or shrinks.',
        ],
        f: 'dr/dt = (z − b)·r\ndθ/dt = d',
      },
      {
        h: 'What the parameter b does',
        p: [
          'The parameter b is a threshold for the height. When z is above b, the radius grows and the point spirals outward. When z is below b, the radius shrinks and the point spirals inward toward the axis.',
          'This is the mechanism that builds the shape. The point rises and spreads out over a wide surface, then falls and is drawn back toward the middle, where the tube is. The shape of the path comes from these two phases alternating, and the third equation controls when the change happens.',
        ],
      },
      {
        h: 'What the height equation does',
        p: [
          'The equation for z has a polynomial part, c + az − z³/3, which on its own pushes z toward a balance between the linear growth a·z and the cubic limit. The cubic term keeps z from running away: for large z it is negative and strong.',
          'The remaining terms depend on r², since x² + y² is the squared distance from the axis. The term −r²(1 + ez) pulls z down when the point is far from the axis, so a wide orbit lowers the height, which then shrinks the radius through z − b. The last term, f·z·x³, is not symmetric around the axis, so it breaks the pure rotation and makes the surface uneven.',
        ],
        f: 'dz/dt = c + az − z³/3 − r²(1 + ez) + f·z·x³',
      },
      {
        h: 'The six parameters in one place',
        p: [
          'Our Aizawa piece uses a = 0.95, b = 0.7, c = 0.6, d = 3.5, e = 0.25 and f = 0.1. Of these, d is the easiest to read: the point turns by 3.5 radians per unit of time, so one full turn takes 2π / 3.5, about 1.8 time units.',
          'The others act together and are best learned by experiment. Changing b moves the height at which the orbit switches from growing to shrinking. Changing c shifts the balance of the z equation up or down. The values of e and f are small, and they tune the coupling and the asymmetry. The /play/ page lets you move the sliders of attractors and watch the picture change.',
        ],
        f: 'a = 0.95   b = 0.7   c = 0.6\nd = 3.5   e = 0.25   f = 0.1',
      },
      {
        h: 'How the path is computed',
        p: [
          'The equations cannot be solved with a formula, so the program integrates them numerically. For this piece it uses the fourth-order Runge-Kutta method, RK4, with a time step of 0.006, over 300,000 steps from the start (1.204, 0.204, 0.099). That is a total time of 1,800 units, or about 1,000 turns around the axis.',
          'RK4 takes four slope measurements per step and combines them, which keeps the path accurate over many turns. A cruder method would drift off the true attractor. The Lorenz attractor guide describes the same idea for another system.',
        ],
        f: 'x(t + Δt) = x(t) + (Δt/6)·(k₁ + 2k₂ + 2k₃ + k₄)',
      },
      {
        h: 'Is it really chaotic?',
        p: [
          'Our program measures the Lyapunov exponent while it draws. For the Aizawa piece it is λ = 0.088. A positive value means two paths that start close together separate exponentially, so the motion is chaotic. The strange attractor guide and the butterfly effect guide explain what that means in practice.',
          'The value is small compared with the Lorenz piece, which has λ = 0.907. A gap between two Aizawa paths doubles in about ln 2 / 0.088, or 7.9 time units, which is several turns around the axis. The motion looks smooth and regular for a while, which fits the calm look of the shape.',
        ],
        f: 'λ = 0.088   ⇒   doubling time ≈ ln 2 / λ ≈ 7.9',
        piece: 'aizava',
        caption: 'Whirlwind: the Aizawa system with a = 0.95, b = 0.7, c = 0.6, d = 3.5, e = 0.25, f = 0.1, RK4 with dt = 0.006 over 300,000 steps, λ = 0.088.',
      },
      {
        h: 'Our poster and the code behind it',
        p: [
          'Whirlwind is the Aizawa system drawn by a program written in JavaScript, using exactly the parameters and the integrator listed above. The view angles are 85.1°, −13.5° and 0.2°, and the path covers 30.3 percent of the image area. Everything else, shading and glow included, comes from the path.',
          'The attractor series also has the Lorenz, Thomas, Halvorsen and Rössler pieces, each from its own equations. The product page lists the numbers for every piece. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What are the Aizawa attractor equations?', a: 'They are dx/dt = (z − b)x − dy, dy/dt = dx + (z − b)y and dz/dt = c + az − z³/3 − (x² + y²)(1 + ez) + fzx³, with six parameters a to f.' },
      { q: 'What shape does it have?', a: 'The path winds around the vertical axis over a surface like a sphere, with a narrow tube along the axis through the middle.' },
      { q: 'Which parameter values give the usual picture?', a: 'A common set is a = 0.95, b = 0.7, c = 0.6, d = 3.5, e = 0.25 and f = 0.1, which is the set used for our Whirlwind piece.' },
      { q: 'Is the system chaotic?', a: 'Yes for these values: the measured Lyapunov exponent is 0.088, which is positive, so nearby paths separate exponentially, though slowly.' },
    ],
  },
  {
    slug: 'math-wall-art',
    series: '',
    shop: ['mandelbrotov-skup', 'lorenc', 'snop', 'perje', 'dolina-morskih-konjica', 'metropola'],
    title: 'Math Wall Art: How to Choose Prints for a Room',
    desc: 'Math wall art explained: four kinds of maths pictures, what equation each one comes from, and how to pick size, colour and frame for a home or office.',
    h1: 'Math wall art: how to choose prints for a room',
    kicker: 'Guide // Choosing',
    lead: 'Math wall art is a picture drawn from a real equation, so that the shape on the wall is the answer to a mathematical question. Most maths art falls into four families, and knowing which one you are looking at makes it easy to choose for a home or an office. This page explains the families, what to check on a print, and how to pick size, colour and frame.',
    updated: '2026-12-09',
    sections: [
      {
        h: 'What makes a picture math art',
        p: [
          'A picture counts as maths art when you can write down the rule that produced it. A photograph of a formula on a blackboard is decoration. A curve that a program computed from three equations is the maths itself, drawn out.',
          'That difference is easy to test. Ask what the equation is and whether the picture follows it exactly. On our product pages every piece lists its equations and the numbers used, so the check takes a minute.',
        ],
      },
      {
        h: 'Family one: escape-time fractals',
        p: [
          'The Mandelbrot set is the best known maths picture. A program takes each point c of the plane, repeats one step again and again, and colours the point by how fast the value runs away. Points that never escape form the black shape in the middle.',
          'It suits a room where you want one clear focal image. The shape is recognisable from across the room and rewards a closer look. The Mandelbrot set explained guide covers the rule in full, and the Seahorse Valley guide shows what a deep zoom looks like.',
        ],
        f: 'zₙ₊₁ = zₙ² + c,   z₀ = 0',
        piece: 'mandelbrotov-skup',
        caption: 'Brot: the full Mandelbrot set, centred at −0.69863131 + 0.00157804i, width 3.1, up to 400 iterations; 15.07 percent of pixels are inside the set.',
      },
      {
        h: 'Family two: strange attractors',
        p: [
          'A strange attractor is the path of a point that follows a set of differential equations forever and never repeats. The Lorenz attractor is the classic case, three equations from a 1963 weather model, and the two-winged shape is known far outside maths.',
          'These prints are made of one long thin line, so they work well in a study, an office or a hallway, where a viewer stands close and follows the line. The strange attractor guide and the Lorenz attractor guide give the theory.',
        ],
        f: 'dx/dt = σ(y − x)\ndy/dt = x(ρ − z) − y\ndz/dt = xy − βz',
        piece: 'lorenc',
        caption: 'Tightly Woven: the Lorenz system with σ = 10, ρ = 28 and β = 2.666667, RK4 with dt = 0.004 over 260,000 steps, λ = 0.907.',
      },
      {
        h: 'Family three: geometry from higher dimensions',
        p: [
          'The Hopf fibration describes the 3-sphere, a shape in four dimensions, as a family of circles. Projected into three dimensions, the circles nest into tori and every circle links with every other. It appears in topology and also in quantum physics, as the geometry of a qubit.',
          'This family is the least common on posters, so it suits a person who already knows the standard pictures and wants something different. It is symmetric and calm, and works in a bedroom or a living room. The Hopf fibration guide explains the construction.',
        ],
        f: '(z₁, z₂) ↦ (2z₁z̄₂, |z₁|² − |z₂|²)',
        piece: 'snop',
        caption: 'Fiber: the Hopf fibration drawn as 100 to 320 circles (fibres).',
      },
      {
        h: 'Family four: random rules that build an image',
        p: [
          'A fractal flame starts from a few functions and a point that jumps between them at random. After millions of jumps the places visited most often glow brightest, and a soft, feathered shape appears. The brightness follows a logarithmic scale so that thin, faint regions stay visible.',
          'These pieces look the most like conventional abstract art and fit almost any interior, while still being a result of exact rules. The fractal flame guide covers how they are built.',
        ],
        f: 'xₙ₊₁ = Fᵢ(xₙ)\nL = log(1 + n) / log(1 + nₘₐₓ)',
        piece: 'perje',
        caption: 'Feathers: a fractal flame built from about 10,000,000 particles.',
      },
      {
        h: 'Choosing the size',
        p: [
          'Every poster comes in 30 × 40 cm (12 × 16 in), 45 × 60 cm (18 × 24 in) or 60 × 80 cm (24 × 32 in), all in a 3:4 shape. A common rule is that the print should cover about half to two thirds of the width of the furniture under it.',
          'The smallest size suits a desk, a shelf or a narrow wall. 45 × 60 works above a desk or a bed. 60 × 80 is the choice for above a sofa or on a large empty wall, where fine detail such as the thin lines of an attractor can be seen from a distance.',
        ],
      },
      {
        h: 'Choosing colour and frame',
        p: [
          'Our pieces are drawn on dark grounds with bright lines, so they read best on walls that are light to medium. A dark wall gives a more dramatic look, and a light wall gives the strongest contrast.',
          'Framed prints arrive in a black or natural wood frame with plexiglass, ready to hang. Black suits the darker pieces. Natural wood is warmer and suits a living room. If you are building a group of several prints, keep the frame the same and vary the pictures, using one piece from each family.',
        ],
      },
      {
        h: 'How our posters relate to math wall art',
        p: [
          'Each of our posters is drawn by a program written in JavaScript from the equations shown on its product page. The lines, the glow and the colour all come from the numbers. The product page lists the parameters, so you can check that the picture is the maths.',
          'If you want to try an equation before choosing, the /play/ page lets you change the parameters of an attractor live. For a gift, the math gifts guide matches pieces to people. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is math wall art?', a: 'It is art drawn from a real mathematical rule, such as a fractal, a strange attractor or a geometric construction, so that the picture is a direct result of the equations.' },
      { q: 'What math art looks best in a living room?', a: 'Calm, symmetric pieces such as the Hopf fibration or a full Mandelbrot set work well as a single focal image, and larger sizes such as 60 × 80 cm suit a wall above a sofa.' },
      { q: 'What size math poster should I choose?', a: 'Choose 30 × 40 cm for a desk or a shelf, 45 × 60 cm above a desk or a bed, and 60 × 80 cm for a large wall or the space above a sofa.' },
      { q: 'Is math art a good gift?', a: 'Yes, if you pick a piece that matches the person. The Lorenz attractor suits a physicist, the Mandelbrot set a mathematician, and a short iterated map such as the Clifford attractor suits a programmer.' },
    ],
  },
  {
    slug: 'recursive-art',
    series: '',
    shop: ['drvo-signala', 'predajnik', 'galaksija', 'perje', 'vitica'],
    title: 'Recursive Art: L-Systems and Rules That Call Themselves',
    desc: 'Recursive art is drawn by rules that apply themselves to their own output. See how L-systems, base cases and scale factors build trees, curves and spirals.',
    h1: 'Recursive art: L-systems and rules that call themselves',
    kicker: 'Guide // Recursion',
    lead: 'Recursive art is a picture built by a rule that is applied to its own result, again and again, until a simple start grows into a detailed shape. The best known form is the L-system, a set of rewriting rules for growth. This page explains recursion with one rule, shows two classic L-systems, and then looks at three of our pieces that are grown from recursive rules.',
    updated: '2026-12-11',
    sections: [
      {
        h: 'Recursion in one rule',
        p: [
          'A recursive rule defines a thing in terms of a smaller copy of itself. "A branch is a line followed by two smaller branches" is a complete example. It says what to draw and then says to draw the same thing again, smaller.',
          'Every working recursion needs a base case, a point where the rule stops calling itself. In a drawing program that is usually a minimum size or a depth limit. Without it the program would never finish, and with a good one the output has detail at every scale from the trunk to the twig.',
        ],
        f: 'branch(s) → line(s) · branch(0.8·s) · branch(0.8·s)',
      },
      {
        h: 'What an L-system is',
        p: [
          'The biologist Aristid Lindenmayer introduced L-systems in 1968 to describe how plant cells divide. An L-system has an alphabet of symbols, a start string called the axiom, and rewriting rules. At each step every symbol is replaced at the same moment by its rule.',
          'His first example modelled a simple alga with two symbols. After each step the string grows, and its length follows the Fibonacci numbers: 1, 2, 3, 5, 8, 13. The rule is tiny, but the growth it describes is exact.',
        ],
        f: 'A → AB\nB → A\naxiom: A',
      },
      {
        h: 'From strings to pictures',
        p: [
          'To draw an L-system, read the final string as turtle commands. F means move forward and draw a line, + and − mean turn left or right by a fixed angle, and the brackets [ and ] mean save the position and come back to it later. The brackets are what make branches possible.',
          'This reading was developed by Przemyslaw Prusinkiewicz, who worked with Lindenmayer and published The Algorithmic Beauty of Plants in 1990. A few lines of rules and an angle of about 25 degrees are enough to give a convincing plant.',
        ],
        f: 'F → F[+F]F[−F]F',
      },
      {
        h: 'The Koch curve as an L-system',
        p: [
          'The same method draws classic fractals. The Koch curve replaces every straight segment by four segments, with turns of 60 degrees. After each step the curve is longer by a factor of 4/3, and the limit has infinite length. The Koch snowflake guide covers its perimeter and area.',
          'Recursive art and fractal art overlap here. A recursive rule with a fixed scale factor produces self-similarity, which is the defining property of a fractal. The fractal art guide and the fractals in nature guide show the wider picture.',
        ],
        f: 'F → F+F−−F+F\nangle = 60°',
      },
      {
        h: 'Adding chance: stochastic rules',
        p: [
          'A strict L-system always gives the same drawing. Add probabilities and the same rules give a different branching each time, much like real trees, where no two branches are the same but all follow one growth habit.',
          'In a stochastic rule each option has a weight, and the program draws a random number to choose. The rules and weights are fixed, so the result has a clear statistical character, even if the path through it varies.',
        ],
        f: 'spoke → option₁   p = 73%\nspoke → option₂   p = 20%\nspoke → option₃   p = 5%',
      },
      {
        h: 'Signal: a spoke that calls itself',
        p: [
          'Signal is grown from a recursive grammar. A "spoke" draws a box and then calls itself in one of three ways: 73 percent continue with a small turn, 20 percent split into two spokes at 0.8 of the size, and 5 percent end in a node. Fifteen rays start the process and it produces 5,396 primitives, of which 5,208 are boxes and 188 are nodes.',
          'The scale factor of 0.993 on the straight step makes each box slightly smaller than the one before, so the line tapers. The 0.8 factor on a split shrinks both children, which is the base case at work: small spokes eventually run out.',
        ],
        f: 'spoke → box · spoke(rz + θ, s × 0.8) · spoke(rz − θ, s × 0.8)   p = 20%',
        piece: 'drvo-signala',
        caption: 'Signal: 15 rays, 5,396 primitives, a straight step with s × 0.993.',
      },
      {
        h: 'Transmitter: the same rule, growing outward',
        p: [
          'Transmitter uses the same three rules with different numbers. The straight step now has a scale factor of 1.045 instead of 0.993, so each box is larger than the last and the rays flare out. The straight step is chosen 84 percent of the time and the split 9 percent.',
          'With 170 rays from one core the grammar produces 6,705 primitives: 6,509 boxes and 196 nodes. It shows how much one number changes in a recursive system: the rules are the same, and the picture goes from a tapering tree to a burst.',
        ],
        f: 'spoke → box · spoke(x + 2, rz ± 1.2°, s × 1.045)   p = 84%',
        piece: 'predajnik',
        caption: 'Transmitter: 170 rays, 6,705 primitives, a straight step with s × 1.045.',
      },
      {
        h: 'Galaxy: a small bend that accumulates',
        p: [
          'In Galaxy the straight step turns by only 0.4 degrees and is chosen 90 percent of the time, with a scale factor of 1.035. A curl parameter of 3.4 bends the rays. A tiny turn repeated by recursion adds up, and the rays curve into a spiral.',
          'This is the most useful idea in recursive art: small local rules, repeated, give large global shape. 120 rays produce 3,358 primitives here, fewer than in the other two because the branching is rare. Related ideas appear in the Barnsley fern guide, where four rules draw a whole fern.',
        ],
        f: 'spoke → box · spoke(x + 2, rz ± 0.4°, s × 1.035)   p = 90%',
        piece: 'galaksija',
        caption: 'Galaxy: 120 rays, curl 3.4, 3,358 primitives.',
      },
      {
        h: 'How our posters relate to recursive art',
        p: [
          'Signal, Transmitter and Galaxy are drawn by a program written in JavaScript from the rules shown above, and the full rules are listed on each product page. The size of every box is set by a control curve, so you can trace the structure by hand.',
          'The /play/ page lets you change the parameters of an attractor live, which shows the same idea of a few numbers controlling a whole picture. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is recursive art?', a: 'Art made by a rule that is applied to its own output, so that a simple start grows into a detailed pattern. Trees, spirals and fractal curves are typical results.' },
      { q: 'What is an L-system?', a: 'An L-system is a set of rewriting rules, introduced by Aristid Lindenmayer in 1968, in which every symbol of a string is replaced by its rule at each step. Read as drawing commands, the string gives a plant or a fractal.' },
      { q: 'Is recursive art the same as fractal art?', a: 'Not exactly. Recursive rules with a fixed scale factor often give fractals, but fractal art also includes escape-time sets such as the Mandelbrot set and attractors, which do not use recursion.' },
      { q: 'How do you make recursive art with code?', a: 'Write a function that draws a shape and then calls itself with a smaller size or a turned direction, and stop when the size or the depth reaches a limit. Adding random choices between rules makes the result look more natural.' },
    ],
  },
  {
    slug: 'abstract-line-art',
    series: '',
    shop: ['aurora', 'dvostruka-spirala', 'beskonacnost', 'horizont', 'svila', 'vodopad'],
    title: 'Abstract Line Art: Drawing Lines From Equations',
    desc: 'Abstract line art uses lines alone. See how one equation draws a curve, how many lines build a surface and why line density reads as brightness.',
    h1: 'Abstract line art: drawing lines from equations',
    kicker: 'Guide // Line art',
    lead: 'Abstract line art is a picture made only of lines, with no filled areas and no subject to recognise, where the form comes from how the lines run and how close they sit. This page shows how one equation gives one line, how a family of lines builds a surface, and how four of our ribbon posters apply the same idea.',
    updated: '2026-12-12',
    sections: [
      {
        h: 'What the term means',
        p: [
          'Line art uses lines as the only material. There is no shading by fill, so every tone in the picture comes from line thickness, spacing and overlap. The abstract kind adds that the lines do not outline an object: the subject is the movement of the lines themselves.',
          'This makes the style a natural fit for maths. A curve is already a precise object, and a program can draw thousands of them without a tremor. The algorithmic art guide covers the history of artists who worked this way with plotters.',
        ],
      },
      {
        h: 'One equation, one line',
        p: [
          'The simplest way to describe a curve for a program is a parametric equation: a parameter t runs along the curve, and two functions give the x and y position for each t. The program computes many points and joins them with short segments.',
          'A classic example is the Lissajous curve, which uses two sine waves of different frequencies. Changing the frequency ratio a : b gives a knot, a loop or a braid, and the shape is fully fixed by three numbers.',
        ],
        f: 'x(t) = sin(a·t + δ)\ny(t) = sin(b·t)',
      },
      {
        h: 'Many lines make a surface',
        p: [
          'A single curve is a line. A hundred curves that follow each other with a small offset read as a surface, like the folds of a cloth. This is the central trick of most abstract line art: the eye joins neighbouring lines into one form.',
          'Our Flux series builds its pieces this way. One centre curve C(t) is drawn, and every other line is that curve displaced by an offset that rotates around it. The angle φ chooses which line of the family is drawn, so a fixed number of values of φ gives a fixed number of lines.',
        ],
        f: 'P(t, φ) = C(t) + h(t)·sin φ·(cos θ(t)·N + 0.35·sin θ(t)·T)',
      },
      {
        h: 'Aurora: 150 lines, one swelling form',
        p: [
          'In Aurora the ribbon has 150 lines and makes 2.376 twists along its length. Where the lines cross over each other during a twist they bunch together, and where the ribbon faces you they spread out. The same lines look dense or open depending on the angle of the ribbon.',
          'The width h(t) is not constant. It follows a control curve s(t) built from sine waves and Gaussian swells, and its peak value for this piece is 0.605. The ribbon is wide where the control curve is high and narrow where it is low.',
        ],
        f: 'h(t) = w₀ + w₁·s(t)^1.1',
        piece: 'aurora',
        caption: 'Aurora: one ribbon, 150 lines, 2.376 twists, peak 0.605.',
      },
      {
        h: 'Why thin lines read as light',
        p: [
          'A thin line covers very little of the page, so most of the picture is the background. On a dark ground, a bright thin line is read by the eye as something that glows, because the contrast is high and the line has no visible body.',
          'Tone then comes from density. A region with many lines close together looks brighter and more solid than a region with a few, even though every single line has the same thickness. Controlling the spacing is therefore the same as controlling brightness, which is why line count is a main parameter in each piece.',
        ],
      },
      {
        h: 'Twist and noise: Double Helix',
        p: [
          'The angle θ(t) turns steadily with t, which gives the twist, and a noise term makes the turning uneven. The noise is the smooth kind explained in the Perlin noise guide, and the flow field art guide shows how noise decides direction in a different drawing method.',
          'Double Helix has two ribbons with 180 lines in total, 1.841 twists and a meander value of 2.049. Two ribbons wound around each other make a pattern that a single ribbon cannot, since the lines of one ribbon pass in front of and behind the other.',
        ],
        f: 'θ(t) = 2π·k·t + θ₀ + 1.4·noise(3t)',
        piece: 'dvostruka-spirala',
        caption: 'Double Helix: two ribbons, 180 lines, 1.841 twists, 126,180 samples.',
      },
      {
        h: 'Closed curves: Infinity',
        p: [
          'A curve can also end where it starts. The lemniscate, the figure eight studied by Jacob Bernoulli, is a closed curve with a standard parametric form, and it is the simplest picture of a path with no beginning and no end.',
          'Infinity is a ribbon that returns to itself in a figure eight. It has one ribbon of 130 lines, 1.841 twists and 91,130 samples. The equation below is the classic lemniscate, shown only as an example of a closed figure eight: the centre curve of the piece is its own rule.',
        ],
        f: 'x(t) = a·cos t / (1 + sin² t)\ny(t) = a·sin t·cos t / (1 + sin² t)',
        piece: 'beskonacnost',
        caption: 'Infinity: one ribbon, 130 lines, 1.841 twists, 91,130 samples.',
      },
      {
        h: 'Same rule, different density: Horizon',
        p: [
          'Horizon uses the same twist count (1.841) and meander (2.049) as Infinity, but draws 150 lines instead of 130, and has 105,150 samples. With the shape of the twist unchanged, the extra lines give a denser surface.',
          'This shows how to read a piece of this kind: separate the path from the number of lines. The path decides the form, and the line count decides how solid it looks. The maths wall art guide uses this when it compares kinds of prints for a room.',
        ],
        piece: 'horizont',
        caption: 'Horizon: one ribbon, 150 lines, 1.841 twists, 105,150 samples.',
      },
      {
        h: 'How our posters relate to abstract line art',
        p: [
          'Aurora, Double Helix, Infinity and Horizon are drawn by a program written in JavaScript from the equations shown above, and the numbers on each product page are the numbers the program used. Nothing is traced by hand and nothing is added afterwards.',
          'The thin lines need sharp output, and the posters are made at 300 DPI. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is abstract line art?', a: 'It is art made only of lines, without filled shapes, where the lines do not outline a real object. The form comes from the direction, spacing and overlap of the lines.' },
      { q: 'How do you make line art with code?', a: 'Write a parametric equation that gives a point for each value of t, compute many points and join them with segments. Repeating the curve with small offsets gives a family of lines that reads as a surface.' },
      { q: 'What is a parametric curve?', a: 'A curve in which a parameter t gives the x and y position, for example x(t) = sin(a·t + δ) and y(t) = sin(b·t). It is a precise way to tell a program where to draw.' },
      { q: 'Why does line density change how bright a drawing looks?', a: 'Each line covers little area, so where many lines sit close together more of the page is covered by line. On a dark background that region looks brighter.' },
    ],
  },
  {
    slug: 'gifts-for-physicists',
    series: '',
    shop: ['lorenc', 'chaos-1', 'snop', 'metropola', 'chaos-2', 'dvojstvo'],
    title: 'Gifts for Physicists: Posters Drawn From Real Equations',
    desc: 'Gifts for physicists that suit a wall: Lorenz convection, a double pendulum, the Hopf fibration and sound, each drawn from the real equations by a program.',
    h1: 'Gifts for physicists: posters drawn from real equations',
    kicker: 'Guide // Gifts',
    lead: 'A good gift for a physicist is a poster of a system they know, drawn from the actual equations rather than a joke or a slogan. This page matches four posters to four fields of physics, so you can pick by what the person studies or teaches.',
    updated: '2026-12-13',
    sections: [
      {
        h: 'What a physicist notices',
        p: [
          'Physicists tend to check the details. A picture labelled with a famous name but drawn by hand, or a formula printed with a wrong sign, is easy to spot and hard to forgive. A poster that is computed from the law itself passes that test, because the picture is the result of the equations and not a decoration beside them.',
          'Each piece below is drawn by a program written in JavaScript, and its product page lists the equations and the numbers used. That also gives you something to say when you hand it over: you can name the equation, the constants and the number of steps, and the person can check them. For the physics behind each piece in more depth, the physics posters guide goes through them one by one.',
        ],
      },
      {
        h: 'For fluid dynamics and weather: Lorenz',
        p: [
          'Edward Lorenz published his three-variable model of convection in 1963. It describes a layer of fluid heated from below, and it was the first clear example of what became known as chaos: exact equations whose long-term behaviour cannot be predicted in practice.',
          'In our piece Tightly Woven the constants are σ = 10, ρ = 28 and β = 2.666667, and the path is followed for 260,000 steps with the fourth-order Runge-Kutta method. Its Lyapunov exponent is 0.907. This suits anyone in fluid dynamics, meteorology, climate or nonlinear dynamics. The Lorenz attractor guide explains each constant.',
        ],
        f: 'dx/dt = σ(y − x)\ndy/dt = x(ρ − z) − y\ndz/dt = xy − βz',
        piece: 'lorenc',
        caption: 'Tightly Woven: Lorenz system, σ = 10, ρ = 28, β = 2.666667, 260,000 steps, λ = 0.907.',
      },
      {
        h: 'For mechanics: the double pendulum',
        p: [
          'The double pendulum is a standard problem in classical mechanics, solved by writing the Lagrangian as kinetic minus potential energy and applying the Euler-Lagrange equation to each angle. It is also a favourite demonstration of sensitivity to starting conditions, which makes it a natural gift for a lecturer or a teacher of mechanics.',
          'Flamingo releases 12,000,000 double pendulums at once, one for each pixel. The arms have equal length and mass, the starting angle θ₁ runs from 0.2π to 0.9π, θ₂ runs from 0.1π to π, and the colour shows the state after 6 seconds. Where the image is smooth the motion is regular, and where it turns to fine grain the motion is chaotic.',
        ],
        f: 'L = T − V\nd/dt ∂L/∂θ̇ᵢ = ∂L/∂θᵢ',
        piece: 'chaos-1',
        caption: 'Flamingo: 12,000,000 double pendulums released from rest, one per pixel, equal arms, RK4, T = 6 s.',
      },
      {
        h: 'For quantum theory: the Hopf fibration',
        p: [
          'A two-level quantum system, such as a spin or a qubit, has a state described by two complex numbers with |z₁|² + |z₂|² = 1. That is a point on the 3-sphere. The Hopf map sends it to a point on the Bloch sphere, and every circle of states that differ only by an overall phase lands on the same point.',
          'Fiber draws between 100 and 320 of these circles, called fibres, nested on tori after a stereographic projection into 3D. It suits someone in quantum mechanics, quantum information or geometry, and it is rare enough that they are unlikely to own it already. The Hopf fibration guide walks through the construction.',
        ],
        f: '(z₁, z₂) ↦ (2z₁z̄₂, |z₁|² − |z₂|²)',
        piece: 'snop',
        caption: 'Fiber: Hopf fibration S¹ → S³ → S², seed 3, 100 to 320 fibres.',
      },
      {
        h: 'For acoustics and signals: sound',
        p: [
          'Anyone who has worked with a signal knows the Fourier transform, which splits a signal into the frequencies it contains. A spectrogram applies it to short slices of time and shows how each frequency band changes. Metropolis turns such a grid into a city of towers.',
          'The grid is 26 × 26, which gives 676 towers, and the tallest peaks are 21 and 11 units high. The heights come from a model of sine partials and smooth swells with noise added, not from a recording. It is a good choice for an acoustics researcher, an audio engineer or a physicist who plays music. The sound wave art guide explains how to read it.',
        ],
        f: 'X(f) = ∫ x(t)·e^(−2πift) dt',
        piece: 'metropola',
        caption: 'Metropolis: 26 × 26 grid, 676 towers, tallest peaks 21 and 11 units.',
      },
      {
        h: 'Choosing for the person',
        p: [
          'If you do not know the field, Tightly Woven is the safest choice, because the Lorenz attractor is recognised well beyond fluid dynamics. For a student, a smaller poster on a desk wall works well. For a department office or a study, a larger one reads from across the room.',
          'A note helps. A single line such as "this is the Lorenz system with σ = 10, ρ = 28, β = 8/3" tells a physicist you chose it on purpose, and the product page gives the full list of equations and parameters to copy from. Retired physicists, graduate students and teachers all tend to enjoy a gift that starts a conversation about the model behind it.',
          'Three sizes are available: 30 × 40 cm, 45 × 60 cm and 60 × 80 cm, unframed or in a frame. The math gifts guide covers gifts for mathematicians and programmers if the person sits between fields.',
        ],
      },
      {
        h: 'How our posters relate to physics',
        p: [
          'Every piece here is computed from a law or model of physics, and the numbers on the product pages are the numbers the program used. Nothing is traced or retouched afterwards, and the design is original. You can also try an attractor yourself on /play/ before you choose.',
          'Each poster is made to order and ships worldwide, so it can go straight to the person\'s address. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is a good gift for a physicist?', a: 'A poster drawn from real equations, such as the Lorenz attractor for fluid dynamics, a double pendulum for mechanics or the Hopf fibration for quantum theory. It looks like art and still holds up to a physicist\'s scrutiny.' },
      { q: 'What is a good gift for a physics teacher?', a: 'A double pendulum or Lorenz poster works well in a classroom, because each shows sensitivity to starting conditions and can start a discussion about chaos and prediction.' },
      { q: 'What gift suits a quantum physicist?', a: 'The Hopf fibration, which is the geometry behind the Bloch sphere of a two-level quantum system. Most people do not own a poster of it.' },
      { q: 'Can I send the poster directly to the recipient?', a: 'Yes. Enter their address at checkout and the poster ships there. Each one is made to order.' },
    ],
  },
  {
    slug: 'thomas-attractor',
    series: '',
    shop: ['tomas', 'lorenc', 'aizava', 'halvorsen', 'resler', 'sprot'],
    title: 'Thomas Attractor: Equations and the b Parameter',
    desc: 'The Thomas attractor is a flow where each coordinate is driven by the sine of the next. See the equations, how b sets the chaos and the numbers in our poster.',
    h1: 'Thomas attractor: equations and the b parameter',
    kicker: 'Guide // Strange attractors',
    lead: 'The Thomas attractor is a chaotic flow in which each coordinate is pushed by the sine of the next coordinate and slowed by a friction term bx, with a single parameter b. This page writes out the equations, explains the cyclic symmetry, shows what b controls and gives the numbers behind our poster.',
    updated: '2026-12-15',
    sections: [
      {
        h: 'The three equations',
        p: [
          'The Thomas system follows a point (x, y, z) through space. At every position the equations give its velocity, and a program steps the point forward in small increments of time. The whole path is the picture.',
          'The equations are short. Each coordinate has a driving term, the sine of the next coordinate, and a damping term, minus b times itself. There is no product of variables and no power higher than one, so the only nonlinearity is the sine.',
        ],
        f: 'dx/dt = sin y − bx\ndy/dt = sin z − by\ndz/dt = sin x − bz',
      },
      {
        h: 'Cyclic symmetry',
        p: [
          'Replace x by y, y by z and z by x, and the three equations map onto each other. The system is cyclically symmetric, so no axis is special. The shape it draws has the same symmetry: a rotation by a third of a turn around the diagonal x = y = z leaves it unchanged.',
          'The system also has a second symmetry. Flip the sign of all three coordinates and the equations stay the same, because sine is an odd function. The picture is therefore balanced around the origin. The biologist René Thomas published the system in 1999 while studying feedback circuits, and the pattern of one variable driving the next is the feedback loop in its simplest form.',
        ],
        f: '(x, y, z) → (y, z, x)\n(x, y, z) → (−x, −y, −z)',
      },
      {
        h: 'What b does',
        p: [
          'The parameter b is a friction. Each coordinate loses a share b of its value per unit of time, while the sine terms keep pushing it. A large b wins and the motion dies down to a point. A small b lets the sine terms keep the path moving.',
          'Volume in the state space shrinks at a steady rate. Add the three diagonal terms of the Jacobian and the divergence is −3b, so a small blob of starting points contracts like e^(−3bt). When b is close to zero, the contraction almost stops and the path wanders over a very wide region.',
        ],
        f: 'div = ∂(dx/dt)/∂x + ∂(dy/dt)/∂y + ∂(dz/dt)/∂z = −3b',
      },
      {
        h: 'From rest to chaos',
        p: [
          'The origin is a fixed point of the system, since sin 0 = 0. Its stability follows from the Jacobian there, which is the cyclic shift matrix minus b times the identity. Its eigenvalues are 1 − b and −b plus a rotation, with real part −b − 1/2. For b below 1 the first one is positive, so the origin repels the path.',
          'Between large and small b the system goes through a sequence of changes, from steady states to periodic loops to chaos. The commonly quoted threshold for chaos is near b = 0.208. Below it the path never settles and never repeats. Our piece uses b = 0.18, which is inside the chaotic range.',
        ],
        f: 'J(0) = C − b·I,   eigenvalues 1 − b,  −b + e^(±2πi/3)',
      },
      {
        h: 'A path through a labyrinth',
        p: [
          'Thomas called this behaviour labyrinth chaos. The sine terms divide space into a lattice of cells, and the path passes from cell to cell, lingering near some points and swinging past others, with no fixed route. It is a different look from the Lorenz attractor, which circles two clear wings. The Lorenz attractor guide covers that one.',
          'The path fills a large volume with no centre of attraction, so it reads as a tangle of loops. Our program sets the view angles and the scale so that the tangle fills the frame.',
        ],
        piece: 'tomas',
        caption: 'Together: the Thomas system, b = 0.18, 420,000 steps, RK4 with dt = 0.03, Lyapunov exponent 0.034.',
      },
      {
        h: 'How the path is computed',
        p: [
          'The equations have no closed-form solution, so the program integrates them numerically with the fourth-order Runge-Kutta method, RK4. For Together the time step is 0.03 and the run is 420,000 steps from the start (4.107, 0.76, −1.164), a total time of 12,600 units.',
          'RK4 takes four slope measurements per step and combines them. That keeps the path on the true attractor over a long run. The step is larger than the one for the Lorenz piece, 0.03 against 0.004.',
        ],
        f: 'x(t + Δt) = x(t) + (Δt/6)·(k₁ + 2k₂ + 2k₃ + k₄)',
      },
      {
        h: 'Measuring the chaos',
        p: [
          'Our program measures the Lyapunov exponent while it draws. For Together it is λ = 0.034. A positive value means two paths that start close together separate exponentially, so the motion is chaotic. The butterfly effect guide explains what that means in practice.',
          'The value is small. For comparison the Lorenz piece, Tightly Woven, has λ = 0.907. A gap between two Thomas paths doubles in about ln 2 / 0.034, or 20.4 time units, while the same gap in the Lorenz system doubles in 0.8. The Thomas system is chaotic but slow to forget its start.',
        ],
        f: 'λ = 0.034   ⇒   doubling time ≈ ln 2 / λ ≈ 20.4',
        piece: 'lorenc',
        caption: 'Tightly Woven: the Lorenz system, σ = 10, ρ = 28, β = 2.667, RK4 with dt = 0.004 over 260,000 steps, λ = 0.907.',
      },
      {
        h: 'Where the exponents add up',
        p: [
          'A three-dimensional flow has three Lyapunov exponents, and their sum equals the average divergence. Here that is −3b = −0.54 for b = 0.18. One exponent is positive, 0.034. A flow always has one exponent equal to zero, along the direction of the path. The third must then be −0.54 − 0.034, or about −0.574.',
          'So the path stretches slowly in one direction and is squeezed in another, and the squeeze is far stronger than the stretch. That is the mark of a strange attractor: a set of zero volume that still never repeats. The strange attractor guide gives the general picture.',
        ],
        f: 'λ₁ + λ₂ + λ₃ = −3b\n0.034 + 0 + λ₃ = −0.54   ⇒   λ₃ ≈ −0.574',
      },
      {
        h: 'Our poster and the code behind it',
        p: [
          'Together is the Thomas system drawn by a program written in JavaScript, with b = 0.18, the RK4 integrator and the start point listed above. The view angles are 85.3°, −4.1° and −14.3°, and the path covers 19.4 percent of the image area. The glow and shading come from the path alone.',
          'The attractor series also has Lorenz, Aizawa, Halvorsen and Rössler pieces, each from its own equations. The product page lists the numbers for each one. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What are the Thomas attractor equations?', a: 'They are dx/dt = sin y − bx, dy/dt = sin z − by and dz/dt = sin x − bz, with one parameter b that acts as friction.' },
      { q: 'What value of b makes it chaotic?', a: 'The system is chaotic for b below about 0.208. Our poster uses b = 0.18, and for large b the motion dies down to a point.' },
      { q: 'Who discovered it?', a: 'The biologist René Thomas described it in 1999 as a model of feedback loops, which is why it is also called the cyclically symmetric attractor.' },
      { q: 'Why is it called labyrinth chaos?', a: 'The sine terms split space into cells, and the path wanders from cell to cell with no repeating route, like a walk through a maze.' },
    ],
  },
  {
    slug: 'space-wall-art',
    series: '',
    shop: ['stanica', 'anomalija', 'supernova', 'dvojna-zvezda', 'crvotocina'],
    title: 'Space Wall Art: Sci-Fi Scenes Drawn From Maths',
    desc: 'Space wall art in a sci-fi style, drawn from equations instead of photos: planets, a supernova, a binary star and a wormhole, with the numbers behind each.',
    h1: 'Space wall art: sci-fi scenes drawn from maths',
    kicker: 'Guide // Space and sci-fi',
    lead: 'Space wall art shows planets, stars and deep space on a wall, and the sci-fi kind imagines scenes that no telescope has photographed. This page explains how such scenes can be drawn from equations instead of photos, what the maths is for a planet, a star, a binary and a wormhole, and how to choose a piece.',
    updated: '2026-12-16',
    sections: [
      {
        h: 'Photo or drawing: two kinds of space art',
        p: [
          'Most space posters are one of two things. Some are astronomical photographs, where the subject is real and the picture records light that arrived at a sensor. Others are illustrations of scenes that nobody has seen, such as a ringed planet at the edge of an orbit or a passage to another place.',
          'Sci-fi space art belongs to the second kind, and a program can draw it as well as a painter can. The difference is that every shape comes from a rule that can be written down. Nothing here is a photograph, and nothing is traced from one.',
        ],
      },
      {
        h: 'A planet is a sphere and a projection',
        p: [
          'A planet starts as a sphere: every point at distance r from the centre. To put it on flat paper, a program uses a perspective projection, which divides by depth. Points far away (large z) land closer to the middle of the image, which is why the picture reads as deep.',
          'Our Station poster is built this way. It shows a hexagonal world in blue light, with an amber ring of dust and moons at the edge of its orbit. The program places about 2,000,000 particles in 9 layers, projects each one with a focal length of 1.25 times the shorter side of the image, and sums the light that lands on every pixel.',
        ],
        f: 'x² + y² + z² = r²\nx\' = f·x / (z + d)',
        piece: 'stanica',
        caption: 'Station: about 2,000,000 particles in 9 layers, seed 8, focal length f = 1.25·min(W, H).',
      },
      {
        h: 'Light is a sum',
        p: [
          'Where particles overlap, their light adds. A pixel in a thick part of the ring is brighter than one in thin dust, and a bright core gets the soft glow that a long exposure would give. The brightness of one pixel is simply the sum of the weights wᵢ of the particles that fall on it.',
          'Anomaly uses the same method with a different seed and palette: a neon planet inside a magenta ring, caught in the reticle of an instrument. It has the same 9 layers and about 2,000,000 particles, so the two pieces share their equations and differ only in the numbers that set the scene. The product page lists them.',
        ],
        f: 'L(p) = Σ wᵢ',
      },
      {
        h: 'A star burst from a small set of rules',
        p: [
          'A supernova is the explosive end of a star, and the picture of one is usually a centre with rays going outward. A program can build that with a grammar, a few rewrite rules that call themselves. A spoke places a box and then continues, most of the time with a small turn and a slightly larger scale. Sometimes it splits into two smaller spokes, and sometimes it ends in a node with arcs.',
          'Our Supernova poster has 170 rays from one core and 5,878 primitives, of which 5,692 are boxes and 186 are nodes. The recursive art guide explains how a few rules can build a structure this large.',
        ],
        f: 'spoke → box · spoke(x + 2, rz ± 1.2°, s × 1.045)   p = 84%',
        piece: 'supernova',
        caption: 'Supernova: 170 rays from one core, 5,878 primitives (5,692 boxes, 186 nodes).',
      },
      {
        h: 'Two cores: a binary star',
        p: [
          'In a binary star two stars orbit their common centre of mass. Kepler\'s third law links the time of one orbit to the size of the orbit: the square of the period is proportional to the cube of the semi-major axis. That is the physics behind the idea of two bodies bound to each other.',
          'Our Binary Star poster draws the idea with the same grammar as Supernova, but with 2 cores and 190 rays, so the field lines run from one core to the other. It has 3,604 primitives, 3,479 boxes and 125 nodes. The rule is nearly the same, with a turn of 1.4° and a scale of 1.05 per step.',
        ],
        f: 'T² ∝ a³',
        piece: 'dvojna-zvezda',
        caption: 'Binary Star: 2 cores, 190 rays, 3,604 primitives (3,479 boxes, 125 nodes).',
      },
      {
        h: 'A wormhole as rings in depth',
        p: [
          'The word wormhole comes from general relativity. Albert Einstein and Nathan Rosen described a bridge between two regions of spacetime in 1935, and no wormhole has been observed. A picture of one is therefore always an idea, which is where drawn art has its place.',
          'Our Wormhole poster draws it as 64 rings that recede into depth. Each ring i has a base radius Rᵢ, and an envelope env(θ) made of Gaussian bumps changes its shape around the circle, so the passage looks pulled to one side. The carrier frequency is 70 and the poster has 57,600 samples. Gaussian envelopes are also used in the sound wave art guide.',
        ],
        f: 'rᵢ(θ) = Rᵢ + A·env(θ)·eᵢ·(1.56·n₁(θ)² + 0.45·|sin(f·θ + φᵢ)|³·n₂(θ))',
        piece: 'crvotocina',
        caption: 'Wormhole: 64 rings, carrier 70, 57,600 samples.',
      },
      {
        h: 'Choosing space art for a wall',
        p: [
          'These pieces are dark with bright detail, so they suit a wall that is not in strong direct light, such as a desk area, a bedroom or a hallway. A single large piece can serve as a window onto a scene, and a pair, for example the planet and the star burst, sets up a contrast between a calm shape and a burst of lines.',
          'If you like seeing how a shape reacts to its numbers before you choose, /play/ lets you change a strange attractor live. For other dark pieces, the cyberpunk wall art guide covers city skylines drawn from sound.',
        ],
      },
      {
        h: 'Our space and sci-fi posters',
        p: [
          'Each piece on this page is written in JavaScript and drawn by a program from the equations shown, and the product page lists the exact numbers behind it. The design is original and nothing is retouched afterwards.',
          'Each poster is made to order, unframed or framed, and ships worldwide. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is space wall art?', a: 'It is art showing planets, stars, nebulae or deep space, either as astronomical photographs or as illustrations of imagined scenes.' },
      { q: 'What is sci-fi wall art?', a: 'It is art that shows scenes from science fiction, such as other worlds, space stations or wormholes. The scenes are imagined, so they are drawn rather than photographed.' },
      { q: 'How is a planet drawn with code?', a: 'A program places points on a sphere, projects them onto the flat image by dividing by depth, and adds up the light that lands on each pixel.' },
      { q: 'Has a wormhole ever been observed?', a: 'No. Einstein and Rosen described the idea in 1935, but no wormhole has been observed, so every picture of one is an imagined scene.' },
    ],
  },
  {
    slug: 'dark-wall-art',
    series: '',
    shop: ['ponoc', 'lorenc', 'dim', 'oreol'],
    title: 'Dark Wall Art: Styling Glowing Lines on Black',
    desc: 'Dark wall art explained: how light lines on a near-black ground are drawn from equations, how light in a room changes them, and how to hang a dark print.',
    h1: 'Dark wall art: styling glowing lines on black',
    kicker: 'Guide // Dark art',
    lead: 'Dark wall art is art on a black or near-black ground, where the subject is a few bright lines or soft areas of light instead of filled colour. This page explains how four such pieces are drawn from equations, why light behaves differently on dark paper than on a screen, and how to hang a dark print so it works in a room.',
    updated: '2026-12-17',
    sections: [
      {
        h: 'What makes a piece dark art',
        p: [
          'A dark print is not simply a picture with a low brightness. Most of the paper is close to black, and the image is made of thin strokes, points or soft glows that carry all the information. The eye reads those marks as light because nothing around them competes.',
          'For the contrast formula and how it applies to neon-style cities, see the cyberpunk wall art guide. This page is about the other side: how the dark pieces are built, and how to live with them on a wall.',
        ],
      },
      {
        h: 'Midnight: a quiet city from a sound',
        p: [
          'Our Midnight poster is a city in near-silence. It is drawn from a spectrogram of a made-up sound, with frequency band along one axis and time slice along the other, and the strength in each cell becomes the height of a tower. The sound wave art guide explains spectrograms.',
          'The grid is 44 × 44, so there are 1,936 towers. The tallest peaks are 26 and 10 units, but the mean height is only 0.031, so almost every tower is tiny and a few stand out. On a dark ground that gives a silver field with a handful of bright points.',
        ],
        f: 'H(i, j) = (0.75·s(i/G)·s(j/G) + 0.25·n(i, j))^2.1 · c(i, j)',
        piece: 'ponoc',
        caption: 'Midnight: 44 × 44 grid, 1,936 towers, tallest peaks 26 and 10, mean height 0.031.',
      },
      {
        h: 'Tightly Woven: one line, drawn for a long time',
        p: [
          'The Tightly Woven poster draws a single trajectory of the Lorenz system, the three equations Edward Lorenz published in 1963 for a simplified model of convection. The values are σ = 10, ρ = 28 and β = 8/3. The program steps through the equations 260,000 times with a fourth-order Runge-Kutta integrator and a time step of 0.004, and plots every point.',
          'The path never repeats and never settles, so the line keeps weaving over itself. The largest Lyapunov exponent of this drawing is 0.907, which measures how fast two nearby starts pull apart. A thin line is all it takes: on black the weave reads as a glowing knot. The Lorenz attractor guide covers the system in detail.',
        ],
        f: 'dx/dt = σ(y − x)\ndy/dt = x(ρ − z) − y\ndz/dt = xy − βz',
        piece: 'lorenc',
        caption: 'Tightly Woven: Lorenz system, σ = 10, ρ = 28, β = 2.667, 260,000 RK4 steps, step 0.004, Lyapunov 0.907.',
      },
      {
        h: 'Smoke: light as a count',
        p: [
          'Smoke is a fractal flame with a threefold symmetry, drawn from about 10,000,000 particles. Each particle is moved again and again by a set of functions, and the program counts how many land on each pixel. A flame has no lines at all: a pixel is bright because many points visited it.',
          'The raw count would be dominated by a few very hot pixels, so the brightness is compressed with a logarithm. That is what gives a flame its soft edges and a bright core, and it is why this kind of image needs a dark ground, because the faintest wisps are only a few visits above zero. The fractal flame guide explains the iteration itself.',
        ],
        f: 'L = log(1 + n) / log(1 + nₘₐₓ)',
        piece: 'dim',
        caption: 'Smoke: fractal flame with threefold symmetry, seed 3, about 10,000,000 particles.',
      },
      {
        h: 'Halo: rings and envelopes',
        p: [
          'Halo is made of 15 rings. Each ring i has a base radius Rᵢ, and an envelope env(θ) changes its shape around the circle. The envelope is a sum of Gaussian bumps, here three of them, so the rings swell in some directions and stay calm in others. The carrier frequency is 48 and the drawing has 13,500 samples.',
          'Fine lines like these are where a dark ground helps most. A light line on dark paper stays legible even when it is thin, because the gaps between the rings stay black and the rings do not merge.',
        ],
        f: 'rᵢ(θ) = Rᵢ + A·env(θ)·eᵢ·(1.56·n₁(θ)² + 0.45·|sin(f·θ + φᵢ)|³·n₂(θ))',
        piece: 'oreol',
        caption: 'Halo: 15 rings, carrier 48, 13,500 samples, three Gaussian envelopes.',
      },
      {
        h: 'Print is not a screen',
        p: [
          'On a screen black is the absence of emitted light, and the bright lines are lamps. On paper nothing emits light. A dark ink still reflects a little of the light in the room, and a bright line is just paper or ink that reflects more. The picture is therefore always lit by your room, not by itself.',
          'That is the main practical difference. A dark print looks best under soft, indirect light, and it loses depth under a strong lamp or in a spot that catches glare, because the reflection lifts the dark areas toward grey. A matte surface helps because it scatters the reflection instead of showing a mirror image of the window.',
        ],
      },
      {
        h: 'How to hang a dark print',
        p: [
          'Choose a wall that does not face a window directly. A hallway, a desk area, a reading corner and a bedroom wall are all good places. A pale or neutral wall around a dark print gives a strong frame by contrast, while a dark wall makes the print feel like a lit opening.',
          'One large print works as a single focal point. Two or three of the same size in a row work as a set, and mixing a dense piece such as Midnight with a calm one such as Halo balances the detail. If you want to see how a shape changes with its numbers first, /play/ lets you change a strange attractor live.',
        ],
      },
      {
        h: 'Our dark posters',
        p: [
          'Every piece on this page is written in JavaScript and drawn by a program from the equations shown, and each product page lists the exact numbers behind it. The design is original and nothing is retouched afterwards.',
          'Each poster is made to order, unframed or framed, and ships worldwide. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is dark wall art?', a: 'It is art on a black or very dark ground, where bright lines or glows carry the image. It suits rooms with soft light and can be painted, photographed or drawn by a program.' },
      { q: 'Do dark prints work in a bright room?', a: 'They work best away from direct light, because glare lifts the dark areas toward grey and reduces the contrast. A wall that does not face a window is usually a better choice.' },
      { q: 'Why do thin lines look like light on a dark background?', a: 'The eye judges brightness by comparison, and a near-black surround leaves nothing to compare a line with except the darkness. That makes even a thin line read as bright.' },
      { q: 'What colour wall suits a dark poster?', a: 'A neutral or pale wall frames a dark print strongly, while a dark wall makes it look like a lit opening. Both work, so it depends on the effect you want in the room.' },
    ],
  },
  {
    slug: 'halvorsen-attractor',
    series: '',
    shop: ['halvorsen', 'lorenc', 'tomas', 'aizava', 'resler', 'cen'],
    title: 'Halvorsen Attractor: Equations and the a Parameter',
    desc: 'The Halvorsen attractor is a three-equation flow with one parameter a and a cyclic symmetry. See the equations, what a does and the numbers in our poster.',
    h1: 'Halvorsen attractor: equations and the a parameter',
    kicker: 'Guide // Strange attractors',
    lead: 'The Halvorsen attractor is a chaotic flow of three equations with a single parameter a, in which each coordinate is damped by a, pulled by the other two and pushed by the square of the next one. This page writes out the equations, explains the cyclic symmetry behind the three lobes, shows what a controls and gives the numbers behind our poster.',
    updated: '2026-12-18',
    sections: [
      {
        h: 'The three equations',
        p: [
          'The system follows a point (x, y, z) through space. At every position the equations give its velocity, and a program steps the point forward in small increments of time. The whole path is the picture.',
          'Each equation has a damping term, minus a times the coordinate, a linear pull of minus 4 times each of the other two coordinates, and one square. The squares are the only nonlinear terms, and each one belongs to a different variable: y² in the first equation, z² in the second and x² in the third.',
        ],
        f: 'dx/dt = −ax − 4y − 4z − y²\ndy/dt = −ay − 4z − 4x − z²\ndz/dt = −az − 4x − 4y − x²',
      },
      {
        h: 'Cyclic symmetry',
        p: [
          'Replace x by y, y by z and z by x, and the first equation turns into the second, the second into the third and the third into the first. The system is cyclically symmetric, so no axis is special, and the picture it draws repeats three times around the diagonal x = y = z.',
          'Unlike the Thomas system, there is no sign flip symmetry here. The squares do not change sign when a coordinate does, so the picture is not balanced around the origin. The Thomas attractor guide covers the other cyclic flow in our series.',
        ],
        f: '(x, y, z) → (y, z, x)',
      },
      {
        h: 'What a does',
        p: [
          'The parameter a is a friction. Each coordinate loses a share a of its value per unit of time, while the coupling terms keep pushing it. Add the three diagonal terms of the Jacobian and the divergence is −3a, so a small blob of starting points contracts like e^(−3at).',
          'For a = 1.4 the contraction rate is 4.2 per unit of time. That is fast, and it is why the path lies on a thin sheet-like set instead of filling space. The set has zero volume but the path on it still never repeats.',
        ],
        f: 'div = ∂(dx/dt)/∂x + ∂(dy/dt)/∂y + ∂(dz/dt)/∂z = −3a',
      },
      {
        h: 'Fixed points and the diagonal',
        p: [
          'On the diagonal x = y = z = s all three equations become the same one, ds/dt = −s(a + 8 + s). It is zero at s = 0 and at s = −(a + 8). For a = 1.4 that gives the origin and the point (−9.4, −9.4, −9.4).',
          'The Jacobian at the origin has −a on the diagonal and −4 everywhere else. Its eigenvalues are −a − 8 along the diagonal and −a + 4 twice. For a = 1.4 these are −9.4 and 2.6, so the origin pulls the path in along the diagonal and pushes it away in the plane across it. That mix of pulling in and pushing out is what folds the path around the centre.',
        ],
        f: 'ds/dt = −s(a + 8 + s)\nλ = −a − 8,   −a + 4,   −a + 4',
      },
      {
        h: 'Three lobes around the diagonal',
        p: [
          'The path circles the diagonal and flings out along three directions that are a third of a turn apart, which comes straight from the cyclic symmetry. Each lobe is folded over its neighbour, and the path moves from lobe to lobe in an order that never repeats.',
          'The Lorenz attractor has two wings and a pair of fixed points that the path circles. The Halvorsen system has three lobes tied to one symmetry axis, so the look is different even though both are drawn from three coupled equations.',
        ],
        piece: 'halvorsen',
        caption: 'Waves: the Halvorsen system with a = 1.4, 260,000 steps, RK4 with dt = 0.004, Lyapunov exponent 0.694.',
      },
      {
        h: 'How the path is computed',
        p: [
          'The equations have no closed-form solution, so the program integrates them numerically with the fourth-order Runge-Kutta method, RK4. For Waves the time step is 0.004 and the run is 260,000 steps from the start (−8.73, −3.56, 1.404), a total time of 1,040 units.',
          'RK4 takes four slope measurements per step and combines them. That keeps the path on the true attractor over a long run, which matters here because the contraction is strong and the motion is fast.',
        ],
        f: 'x(t + Δt) = x(t) + (Δt/6)·(k₁ + 2k₂ + 2k₃ + k₄)',
      },
      {
        h: 'Measuring the chaos',
        p: [
          'Our program measures the Lyapunov exponent while it draws. For Waves it is λ = 0.694. A positive value means two paths that start close together separate exponentially, so the motion is chaotic. The butterfly effect guide explains what that means in practice.',
          'A gap between two Halvorsen paths doubles in about ln 2 / 0.694, or 1.0 time unit. The Lorenz piece, Tightly Woven, has λ = 0.907 and a doubling time of about 0.8, so the two systems forget their starting point at a similar pace, while the slower Thomas piece takes about 20 units.',
        ],
        f: 'λ = 0.694   ⇒   doubling time ≈ ln 2 / λ ≈ 1.0',
        piece: 'lorenc',
        caption: 'Tightly Woven: the Lorenz system, σ = 10, ρ = 28, β = 2.667, RK4 with dt = 0.004 over 260,000 steps, λ = 0.907.',
      },
      {
        h: 'Where the exponents add up',
        p: [
          'A three-dimensional flow has three Lyapunov exponents, and their sum equals the average divergence. Here that is −3a = −4.2. One exponent is positive, 0.694. A flow always has one exponent equal to zero, along the direction of the path, so the third is −4.2 − 0.694, or about −4.894.',
          'The path stretches in one direction at rate 0.694 and is squeezed in another about seven times faster. A strong squeeze with a weaker stretch is the mark of a strange attractor, and the strange attractor guide gives the general picture.',
        ],
        f: 'λ₁ + λ₂ + λ₃ = −3a\n0.694 + 0 + λ₃ = −4.2   ⇒   λ₃ ≈ −4.894',
      },
      {
        h: 'Our poster and the code behind it',
        p: [
          'Waves is the Halvorsen system drawn by a program written in JavaScript, with a = 1.4, the RK4 integrator and the start point listed above. The view angles are 85.3°, −4.1° and −14.3°, and the path covers 35.5 percent of the image area. The glow and shading come from the path alone, and you can change a strange attractor live on /play/.',
          'The attractor series also has Lorenz, Thomas, Aizawa and Rössler pieces, each from its own equations. The product page lists the numbers for each one. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What are the Halvorsen attractor equations?', a: 'They are dx/dt = −ax − 4y − 4z − y², dy/dt = −ay − 4z − 4x − z² and dz/dt = −az − 4x − 4y − x², with one parameter a, commonly set to 1.4.' },
      { q: 'What does the parameter a do?', a: 'It is a friction. The divergence of the flow is −3a, so a larger a squeezes the path harder, and for large enough a the motion dies down to a fixed point.' },
      { q: 'Why does it have three lobes?', a: 'The equations are cyclically symmetric: swapping x to y, y to z and z to x gives the same system, so the picture repeats three times around the diagonal.' },
      { q: 'Is the system chaotic?', a: 'Yes for a = 1.4: the measured Lyapunov exponent is 0.694, which is positive, so nearby paths separate exponentially, doubling their gap about every 1.0 time unit.' },
    ],
  },
  {
    slug: 'lyapunov-exponent',
    series: '',
    shop: ['lorenc', 'tomas', 'halvorsen', 'aizava', 'resler', 'chaos-1'],
    title: 'Lyapunov Exponent Explained: Formula and Meaning',
    desc: 'The Lyapunov exponent is the average rate at which nearby paths separate. See the formula, what its sign means, how it is computed and values in our posters.',
    h1: 'Lyapunov exponent explained: formula and meaning',
    kicker: 'Guide // Chaos theory',
    lead: 'The Lyapunov exponent is the average exponential rate at which two nearby paths of a system move apart or together, and a positive value is the standard test for chaos. This page gives the formula, explains what a positive, zero and negative value mean, shows how the number is computed and compares the exponents of two of our posters.',
    updated: '2026-12-19',
    sections: [
      {
        h: 'The definition',
        p: [
          'Start two copies of a system at points that differ by a tiny distance δ₀. Follow both and measure the distance δ(t) between them as time passes. If the distance behaves like an exponential, the exponent in that exponential is the Lyapunov exponent λ, named after the Russian mathematician Aleksandr Lyapunov.',
          'Because the exponent is an average over a long time, it is defined as a limit. Taking the logarithm turns the exponential growth into a straight line, and λ is the slope of that line.',
        ],
        f: 'λ = lim (1/t) · ln( |δ(t)| / |δ₀| )',
      },
      {
        h: 'What the sign tells you',
        p: [
          'A negative λ means nearby paths come together. This is a system that settles, such as a damped pendulum that comes to rest. A zero λ means the gap stays about the same size, as for a point moving steadily around a circle. A positive λ means nearby paths separate exponentially, which is the sensitivity to the starting state described in the butterfly effect guide.',
          'A positive λ alone is not the whole definition of chaos, since the motion must also stay bounded. A path that simply flies off to infinity can separate from its neighbour too. A bounded path with a positive exponent, one that never settles and never repeats, is what we call chaotic.',
        ],
        f: 'λ < 0: paths converge\nλ = 0: gap stays the same\nλ > 0: paths separate like e^(λt)',
      },
      {
        h: 'An exponent you can compute by hand',
        p: [
          'For the simple flow dx/dt = −x, two starts at distance δ₀ stay at distances δ₀·e^(−t), so λ = −1. Every gap shrinks by a factor e each time unit, and the system forgets its start.',
          'For maps, where the state jumps from step to step, the exponent is the average of ln |f\'(x)| along the orbit, because the derivative says how much a tiny gap is stretched in one step. For the logistic map with r = 4 this average equals ln 2, about 0.693, so a gap doubles with every step.',
        ],
        f: 'dx/dt = −x   ⇒   δ(t) = δ₀·e^(−t)   ⇒   λ = −1\nλ = average of ln |f\'(xₙ)| over the orbit',
      },
      {
        h: 'Why a flow has several exponents',
        p: [
          'A system with three variables can stretch or squeeze in three independent directions, so it has three exponents, ordered λ₁ ≥ λ₂ ≥ λ₃. They are called the Lyapunov spectrum. The number people usually quote is the largest one, λ₁, because it controls how fast the first small error grows.',
          'Two facts fix the others for a flow. One exponent is zero, because two points on the same path just slide along it and their gap does not grow. And the three exponents add up to the average divergence of the equations, which is the rate at which a small volume of starting points shrinks.',
        ],
        f: 'λ₁ + λ₂ + λ₃ = average divergence\nchaotic flow: λ₁ > 0,  λ₂ = 0,  λ₃ < 0',
      },
      {
        h: 'How it is computed',
        p: [
          'There is no formula for λ that works for most chaotic systems, so it is estimated. A common method follows the main path and a second path started a tiny distance away. After a short time the gap is measured and its logarithmic growth is added to a running total. The second path is then pulled back to the original small distance, along the same direction, and the process repeats. The total divided by the elapsed time is the estimate.',
          'The pulling back is the key step. Without it the gap would grow to the size of the attractor, where it can no longer grow, and the estimate would fall to zero. Our program estimates the exponent while it draws each attractor and prints it on the product page.',
        ],
        f: 'λ ≈ (1/(N·Δt)) · Σ ln( dₖ / d₀ )',
      },
      {
        h: 'The Lorenz poster: λ = 0.907',
        p: [
          'Tightly Woven draws the Lorenz system with σ = 10, ρ = 28 and β = 2.666667, using the fourth-order Runge-Kutta method with a step of 0.004 for 260,000 steps. Its measured exponent is 0.907. A gap doubles in ln 2 / 0.907, about 0.76 time units.',
          'The divergence of the Lorenz equations is the constant −(σ + 1 + β), which is −13.667. With the zero exponent and λ₁ = 0.907, the third exponent must be about −14.574. The path is stretched slowly in one direction and squeezed about sixteen times faster in another, which is why it lies on a thin surface with the two-winged shape covered in the Lorenz attractor guide.',
        ],
        f: 'λ₁ + 0 + λ₃ = −(σ + 1 + β) = −13.667\nλ₃ ≈ −13.667 − 0.907 = −14.574',
        piece: 'lorenc',
        caption: 'Tightly Woven: the Lorenz system, σ = 10, ρ = 28, β = 2.666667, 260,000 RK4 steps, step 0.004, λ = 0.907.',
      },
      {
        h: 'The Thomas poster: λ = 0.034',
        p: [
          'Together draws the Thomas system with b = 0.18, for 420,000 steps of size 0.03, so the total time is 12,600 units. Its exponent is 0.034, about twenty-seven times smaller than the Lorenz value. A gap doubles only after ln 2 / 0.034, about 20.4 time units.',
          'The divergence here is −3b = −0.54, so the third exponent is about −0.574. Both the stretching and the squeezing are gentle, and the path is a slow tangle instead of a fast fold. The Thomas attractor guide shows how changing b moves between order and chaos.',
        ],
        f: 'λ₁ + 0 + λ₃ = −3b = −0.54\nλ₃ ≈ −0.54 − 0.034 = −0.574',
        piece: 'tomas',
        caption: 'Together: the Thomas system, b = 0.18, 420,000 RK4 steps, step 0.03, λ = 0.034.',
      },
      {
        h: 'Lyapunov time and what the number is good for',
        p: [
          'The reciprocal 1/λ is the Lyapunov time, the time over which a small error grows by a factor of e, about 2.7. For Tightly Woven it is about 1.1 time units and for Together about 29. It gives a rough horizon beyond which a prediction made from an imperfect start is no longer reliable.',
          'The exponent also has limits. It is an average, so it hides how the stretching varies along the path. It also depends on the time units of the equations, so only systems measured in the same units can be compared directly. And an estimate from a finite run is a number with some error, not an exact value.',
        ],
        f: 'T = 1/λ',
      },
      {
        h: 'Our posters and the exponent',
        p: [
          'Each of our attractor pieces is written in JavaScript and drawn by a program from its equations. The product page for each one lists the parameters, the integrator and the measured exponent, and you can change a flow\'s parameters live in /play/ to watch the picture move between order and chaos. The strange attractor guide covers the shapes in general.',
          'The design of each poster is original and made to order, unframed or framed, shipped worldwide. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What does the Lyapunov exponent measure?', a: 'It measures the average exponential rate at which two nearby paths of a system separate or approach each other, per unit of time.' },
      { q: 'What does a positive value mean?', a: 'It means nearby paths separate exponentially fast. If the motion also stays bounded and never repeats, the system is chaotic.' },
      { q: 'How do you calculate it?', a: 'For a map, average ln |f\'(x)| along an orbit. For a flow, follow two nearby paths, add up the logarithm of how much their gap grows, rescale the gap often and divide by the elapsed time.' },
      { q: 'What is the Lyapunov time?', a: 'It is 1/λ, the time over which a small error grows by a factor of e. It gives a rough limit on how far ahead a prediction stays useful.' },
    ],
  },
  {
    slug: 'rossler-attractor',
    series: '',
    shop: ['resler', 'lorenc', 'cen', 'aizava', 'tomas', 'halvorsen'],
    title: 'Rössler Attractor: Equations and the c Parameter',
    desc: 'The Rössler attractor is a chaotic flow with one nonlinear term. See the three equations, what a, b and c do, the fixed points and the numbers in our poster.',
    h1: 'Rössler attractor: equations and the c parameter',
    kicker: 'Guide // Strange attractors',
    lead: 'The Rössler attractor is a chaotic flow of three equations with just one nonlinear term, a product of z and x, and it draws a flat spiral that is thrown up into a fin and folded back. This page writes out the equations, explains what a, b and c do, finds the fixed points and gives the numbers behind our poster.',
    updated: '2026-12-20',
    sections: [
      {
        h: 'The three equations',
        p: [
          'Otto Rössler published the system in 1976 as a chaotic flow simpler than the Lorenz system. A point (x, y, z) moves through space, the equations give its velocity at every position, and a program steps the point forward in small increments of time. The whole path is the picture.',
          'The first two equations are linear. Only the third has a nonlinear term, the product z·x. That single product is enough to make the motion chaotic. The usual parameter values are a = 0.2, b = 0.2 and c = 5.7.',
        ],
        f: 'dx/dt = −y − z\ndy/dt = x + ay\ndz/dt = b + z(x − c)',
      },
      {
        h: 'One nonlinear term',
        p: [
          'The Lorenz equations have two nonlinear terms, xz and xy. The Rössler system has one. Everything that makes the path fold and return comes from the product in the third equation, which switches the z coordinate on and off depending on x.',
          'The Lorenz attractor guide covers the older system, and the strange attractor guide gives the general picture. Here the point is how little is needed: three equations, seven numbers and one product.',
        ],
      },
      {
        h: 'The flat spiral',
        p: [
          'When z is close to zero, the first two equations decouple from the third and form a plain linear system in the xy plane. Its matrix has the eigenvalues λ = 0.1 ± 0.995i for a = 0.2, so the path spirals outward from the centre, growing by a factor of about e^0.1 per unit of time, and turns once in roughly 6.3 time units.',
          'A pure outward spiral would escape to infinity. The third equation prevents that, and it does so only when the spiral gets wide enough.',
        ],
        f: 'x\' = −y,   y\' = x + ay\nλ = (a ± √(a² − 4)) / 2 = 0.1 ± 0.995i',
      },
      {
        h: 'The fin and the fold',
        p: [
          'In the third equation, z grows when x is larger than c and decays when x is smaller. While the spiral is narrow, x stays below 5.7 and z stays near zero. Once the spiral reaches x > c, z is pushed up, and the term −z in the first equation then pulls x back down.',
          'The path rises into a fin above the plane, folds over, and falls back onto the spiral at a smaller radius. Spiralling out, climbing, folding and falling back repeat forever without the path ever repeating, which is the stretching and folding behind chaos.',
        ],
        piece: 'resler',
        caption: 'Bullseye: the Rössler system with a = 0.2, b = 0.2 and c = 5.7, integrated with RK4 for 340,000 steps from seed 1.',
      },
      {
        h: 'Fixed points',
        p: [
          'Setting all three velocities to zero gives y = −z and x = −ay = az, and then a quadratic in z. For a = b = 0.2 and c = 5.7 it has two solutions, so the system has two fixed points. One lies very near the origin, at about (0.007, −0.035, 0.035), and the other far out at about (5.69, −28.46, 28.46).',
          'The inner point sits in the middle of the spiral and repels the path, which is why the picture has a hole in the centre. The outer point lies far from the attractor and the path never gets near it.',
        ],
        f: 'a z² − c z + b = 0\nz = (c ± √(c² − 4ab)) / (2a)',
      },
      {
        h: 'Volume shrinks almost everywhere',
        p: [
          'The divergence of the flow is a + x − c. The first equation contributes 0, the second a and the third x − c. With a = 0.2 and c = 5.7 the divergence is x − 5.5, which is negative while x is below 5.5.',
          'A small blob of starting points therefore shrinks in volume while the path is on the spiral and expands only briefly during the climb up the fin. On average the flow contracts, so the path lies on a thin set of zero volume, which is the mark of a strange attractor.',
        ],
        f: 'div = 0 + a + (x − c) = x − 5.5',
      },
      {
        h: 'What a, b and c do',
        p: [
          'The parameter c matters most. For small c, with a = b = 0.2, the path settles onto a single closed loop. As c increases, the loop splits into a loop that closes after two turns, then four, and so on in a period-doubling cascade that ends in chaos. The value 5.7 lies in the chaotic range.',
          'The parameters a and b set the shape and the pace. The value a controls how fast the flat spiral grows, and b sets a small constant push on z that keeps it from sticking at zero. The same road from order to chaos appears in the Thomas attractor guide, with the parameter b there.',
        ],
        f: 'small c: one loop\nlarger c: 2, 4, 8 ... turns, then chaos',
      },
      {
        h: 'Comparing it with the Lorenz system',
        p: [
          'Both systems have three equations and a path that never repeats, but the shapes differ. The Lorenz path circles two fixed points, switching between two wings. The Rössler path makes one wide turn on a single band and occasionally lifts into a fin.',
          'In the Lorenz system the divergence is a constant, so the volume contracts at the same rate everywhere. In the Rössler system the divergence depends on x, so the contraction is uneven along the path.',
        ],
        piece: 'lorenc',
        caption: 'Tightly Woven: the Lorenz system, drawn by the same kind of program, with 260,000 RK4 steps.',
      },
      {
        h: 'Our poster and the code behind it',
        p: [
          'Bullseye is the Rössler system drawn by a program written in JavaScript. The equations are the ones above with a = 0.2, b = 0.2 and c = 5.7, the path is followed with the fourth-order Runge-Kutta method, RK4, for 340,000 steps, and the glow comes from the path alone. You can try a strange attractor live on /play/.',
          'The attractor series also has Lorenz, Aizawa, Thomas and Halvorsen pieces, each from its own equations. The product page lists the numbers for each one. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What are the Rössler attractor equations?', a: 'They are dx/dt = −y − z, dy/dt = x + ay and dz/dt = b + z(x − c), usually with a = 0.2, b = 0.2 and c = 5.7.' },
      { q: 'Why is the Rössler attractor simpler than the Lorenz attractor?', a: 'It has only one nonlinear term, the product z·x, while the Lorenz equations have two. The other terms are linear.' },
      { q: 'What does the parameter c do?', a: 'It controls the route to chaos. A small c gives a single loop, a larger c doubles the loop again and again, and c = 5.7 lies in the chaotic range.' },
      { q: 'How many fixed points does it have?', a: 'Two. For a = b = 0.2 and c = 5.7, one lies close to the origin at the centre of the spiral and the other lies far away at about (5.69, −28.46, 28.46).' },
    ],
  },
  {
    slug: 'office-wall-art',
    series: '',
    shop: ['metropola', 'lorenc', 'svila', 'klifordov-veo', 'drvo-signala'],
    title: 'Office Wall Art: Posters Drawn From Maths',
    desc: 'Office wall art for a desk, a home office or a video call background: three pieces drawn from equations, with the numbers behind them and how to pick a size.',
    h1: 'Office wall art: posters drawn from maths',
    kicker: 'Guide // Art for the office',
    lead: 'Office wall art is a picture chosen for a place where you work, so it has to read from a desk, sit quietly behind you on a video call and still reward a second look. This page covers what to check in a piece, three posters drawn from equations that suit a desk wall, and how to choose size and frame.',
    updated: '2026-12-21',
    sections: [
      {
        h: 'What a work wall needs from a picture',
        p: [
          'A wall in a workspace is seen in two ways. You see it from your chair for hours, usually at a distance of two or three metres, and other people see it behind you in a camera frame. A good piece therefore needs a clear overall shape that reads from far away, and fine detail that you discover when you look closer.',
          'It also should not fight the screen. Dark pieces with thin bright lines tend to sit calmly next to a monitor, because they add no large bright area that competes with it. The three posters below were chosen with these points in mind, and each is drawn by a program from a short set of equations.',
        ],
      },
      {
        h: 'Metropolis: a city that is a sound',
        p: [
          'A spectrogram is a picture of sound over time: one axis is frequency, the other is time, and the height at each point is how loud that frequency is. Our Metropolis poster turns that grid into a city, so each tower is one frequency band at one moment.',
          'The height H of the tower at band i and time slice j mixes a smooth signal s with a little noise n, raised to a power so that the tallest towers stand out. The signal s itself is a sum of sine waves, shaped by Gaussian swells that rise and fall once. The grid is 26 × 26, which makes 676 towers. The sound wave art guide explains the same building blocks.',
        ],
        f: 'H(i, j) = (0.75·s(i/G)·s(j/G) + 0.25·n(i, j))^2.1 · c(i, j)',
        piece: 'metropola',
        caption: 'Metropolis: a 26 × 26 grid, 676 towers, four partials, three Gaussian swells.',
      },
      {
        h: 'Tightly Woven: three equations on a desk wall',
        p: [
          'Tightly Woven is the Lorenz system, which Edward Lorenz published in 1963 as a simple model of air rising and falling in the atmosphere. Three coupled equations give the speed of a point in three dimensions, and the point never repeats its path, yet stays inside a butterfly-shaped region.',
          'Our poster uses the classic values σ = 10, ρ = 28 and β = 8/3. The program starts at x = -6.353, y = -4.015, z = 27.645 and takes 260,000 steps of size 0.004 with the Runge-Kutta 4 method, then draws the path as one thin line. For the theory, read the Lorenz attractor guide, and for the idea behind the shape, the strange attractor guide.',
        ],
        f: 'dx/dt = σ(y − x)\ndy/dt = x(ρ − z) − y\ndz/dt = xy − βz',
        piece: 'lorenc',
        caption: 'Tightly Woven: Lorenz system, σ = 10, ρ = 28, β = 2.667, 260,000 RK4 steps, dt = 0.004.',
      },
      {
        h: 'Silk: a ribbon of lines for a quiet corner',
        p: [
          'Silk is a different kind of picture. It is one ribbon in space, drawn as 150 thin lines that twist as they travel. At each point along the centre curve C(t), the cross-section is spread by a height h(t) and turned by an angle θ(t), so the ribbon widens and narrows in time.',
          'The twist angle grows by 2π·k per unit of t, where k is 2.094 for this piece, with a little noise added for a natural drift. The width h follows the same kind of swell signal as in Metropolis. The poster has 105,150 samples in total.',
        ],
        f: 'θ(t) = 2π·k·t + θ₀ + 1.4·noise(3t)',
        piece: 'svila',
        caption: 'Silk: one ribbon, 150 lines, 2.094 twists, 105,150 samples.',
      },
      {
        h: 'Behind you on a video call',
        p: [
          'On camera, fine lines can blur or shimmer after video compression, so a piece with a bold overall shape is safer. A wall that is slightly to the side of the camera, with a plain colour around the frame, also keeps the picture from competing with your face.',
          'Metropolis suits this because its towers form a clear silhouette. Tightly Woven is better for the wall you face, where the thin line can be followed with the eye. Silk sits well in a corner or beside a window, where the ribbon is seen at an angle.',
        ],
      },
      {
        h: 'Choosing size and frame for an office',
        p: [
          'Every poster comes in 30 × 40 cm (12 × 16 in), 45 × 60 cm (18 × 24 in) or 60 × 80 cm (24 × 32 in). The smallest suits a desk, a shelf or a narrow gap between windows. 45 × 60 works above a desk or a monitor, and 60 × 80 is the choice for a larger wall that people see from across the room.',
          'A frame helps in a shared office, where a loose print can bend or tear. The maths wall art guide goes further into frames and colours, and the maths gifts guide covers sizes and shipping if the poster is a gift for a colleague.',
        ],
      },
      {
        h: 'Our posters for the office',
        p: [
          'Each piece on this page is written in JavaScript and drawn by a program from the equations shown, and the product page lists the exact numbers behind it. The design is original and nothing is retouched afterwards. If you want to see how a shape reacts to its numbers before choosing, /play/ lets you change a strange attractor live.',
          'Each poster is made to order, unframed or framed, and ships worldwide. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is good wall art for an office?', a: 'A piece with a clear overall shape that reads from a distance and fine detail that rewards a closer look. Dark pieces with thin bright lines sit calmly beside a monitor.' },
      { q: 'What size art should I hang above a desk?', a: 'A 45 × 60 cm print works above a desk or a monitor, and 30 × 40 cm suits a shelf or a small gap. Choose 60 × 80 cm for a larger wall seen from across the room.' },
      { q: 'What art looks good behind you on a video call?', a: 'Choose a piece with a bold silhouette and a plain wall around it, because very fine lines can blur or shimmer after video compression.' },
      { q: 'Is maths art suitable for a professional office?', a: 'Yes. Pictures drawn from real equations are abstract and quiet, and they start conversations without being loud or personal.' },
    ],
  },
  {
    slug: 'four-dimensional-art',
    series: '',
    shop: ['snop', 'dvojstvo', 'vrtlog', 'caura'],
    title: '4D Art: How to See Four-Dimensional Geometry',
    desc: '4D art shows shapes with four space dimensions through shadows, slices and projections. How each method works, with four posters drawn from the 3-sphere.',
    h1: '4D art: how to see four-dimensional geometry',
    kicker: 'Guide // 4D geometry',
    lead: '4D art is a picture of an object that needs four space directions, brought down to a flat surface by projecting or slicing it. This page explains how that works, from the hypercube to the 3-sphere, and how to read four posters drawn this way.',
    updated: '2026-12-22',
    sections: [
      {
        h: 'What the fourth dimension means here',
        p: [
          'In physics the fourth dimension often means time. In geometry it usually means something else: a fourth direction at right angles to length, width and height. We cannot point to it, but we can write it down. A point gets four coordinates instead of three, and distance is measured by the same rule as before, with one more square under the root.',
          'That is enough to define shapes, turn them and measure them exactly. The only hard part is looking at them. A screen or a sheet of paper has two directions, so every picture of a four-dimensional object has to give up two. The choice of what to give up is where the art begins.',
        ],
        f: 'r = √(x² + y² + z² + w²)',
      },
      {
        h: 'Learning from one dimension down',
        p: [
          'The usual way in is by analogy. Edwin Abbott\'s book Flatland, from 1884, describes beings who live in a plane and cannot imagine "up". When a ball passes through their world, they see a dot that grows into a circle, shrinks and vanishes. They never see the ball, only its cross-sections.',
          'We are in the same position one step higher. A four-dimensional ball passing through our space would appear as a small sphere that swells and then shrinks away. For a ball of radius 1, the slice at height w in the fourth direction is an ordinary sphere whose radius follows from the Pythagorean theorem.',
        ],
        f: 'x² + y² + z² = 1 − w²,   −1 ≤ w ≤ 1',
      },
      {
        h: 'The hypercube',
        p: [
          'Move a point and it traces a segment. Move the segment sideways and you get a square. Lift the square and you get a cube. Move the cube in a fourth direction and the result is a hypercube, or tesseract, a word used by Charles Howard Hinton in 1888.',
          'Each step doubles the corners and joins every old corner to its copy. That is why the counting stays simple even when the picture does not. A tesseract has 16 corners, 32 edges, 24 square faces and 8 cubes as its cells.',
          'Salvador Dalí used an unfolded tesseract in his 1954 painting Crucifixion (Corpus Hypercubus). Eight cubes form a cross, the way six squares can be unfolded from a cube.',
        ],
        f: 'corners = 2ⁿ,   edges = n·2ⁿ⁻¹',
      },
      {
        h: 'Projection: the shadow of a shape',
        p: [
          'A slice shows one thin part at a time. A projection shows the whole object at once, like a shadow. Hold a wire cube under a lamp and you can get a small square inside a large one, joined at the corners. The small square is the face farther from the lamp.',
          'The same rule in four dimensions divides by the distance in the fourth direction. Cells that are near in w come out large and far ones small, so a tesseract appears as a cube inside a cube. The inner cube is not really smaller. It is only farther away in a direction we cannot see.',
          'Every projection loses something. Edges seem to cross where the real object has no crossing, and equal lengths look unequal. Reading such a picture means remembering which distortions came from the method.',
        ],
        f: '(x, y, z, w) ↦ (x, y, z) · d / (d − w)',
      },
      {
        h: 'The 3-sphere, ring by ring',
        p: [
          'Flat-faced solids are one family. The round one is the 3-sphere, all points at distance 1 from a centre in four dimensions. It can be filled with circles in a regular pattern called the Hopf fibration, which gives an artist something fine to draw: not a solid surface, but hundreds of separate lines.',
          'Our piece Fiber shows this as nested tori, with between 100 and 320 circles in the drawing. Any two of them are linked, even where they look merely close. The Hopf fibration guide explains why, and how the circles are projected into ordinary space.',
        ],
        f: '|z₁| = cos η,   |z₂| = sin η,   0 ≤ η ≤ π/2',
        piece: 'snop',
        caption: 'Fiber: nested tori of linked circles, projected from the 3-sphere.',
      },
      {
        h: 'Turning an object in four dimensions',
        p: [
          'In a plane you turn around a point, and in space around a line. In four dimensions a simple rotation leaves a whole plane fixed. You can also turn in two separate planes at once, each with its own angle, which has no counterpart in ordinary space.',
          'This matters for pictures. A turn that mixes x with w before projecting can push an inner part outwards and pull an outer part in, so the shape seems to turn inside out. Nothing has stretched: the object is rigid, and only its shadow changes.',
        ],
        f: 'x\' = x·cos θ − w·sin θ\nw\' = x·sin θ + w·cos θ',
        piece: 'dvojstvo',
        caption: 'Duality: two vortices joined by one bundle of circles.',
      },
      {
        h: 'How to look at a 4D picture',
        p: [
          'Start with one line and follow it all the way round. Then pick its neighbour and see where the two pass in front of and behind each other. After a few circles the flat drawing starts to read as depth.',
          'Next, separate size from distance. A large ring in a projection may simply lie closer to the point the projection is made from. Finally, look for repetition: families of similar curves usually show a symmetry of the original object, which survives even when lengths do not.',
        ],
      },
      {
        h: 'Our 4D posters',
        p: [
          'Four pieces in our shop start from the 3-sphere: Fiber, Duality, Vortex and Cocoon. Vortex is a spiral of circles drawn into its own centre, and Cocoon stands upright as a shell of bright rings. All four use the same map with different choices of circles, so they sit well together as a set or a pair.',
          'Each is written in JavaScript and drawn by a program from the equations, with every ring computed as one circle in four dimensions. The design is original, and what you see is exactly the print you get, fine art matte paper.',
        ],
        piece: 'vrtlog',
        caption: 'Vortex: a spiral of circles from the 3-sphere.',
      },
    ],
    faq: [
      { q: 'What is 4D art?', a: 'In geometry, it is a picture of an object with four space dimensions, made by projecting or slicing it. The term is also used for works that add time, such as moving installations.' },
      { q: 'Can humans visualize the fourth dimension?', a: 'Not directly, since we see in three-dimensional space. We can build a working sense of it from shadows, slices and analogies with lower dimensions.' },
      { q: 'What is a tesseract?', a: 'It is the four-dimensional version of a cube, with 16 corners, 32 edges, 24 square faces and 8 cubic cells.' },
      { q: 'What is a 3-sphere?', a: 'It is the set of all points at the same distance from a centre in four-dimensional space, the next step after a circle and an ordinary sphere.' },
    ],
  },
  {
    slug: 'stereographic-projection',
    series: '',
    shop: ['snop', 'dvojstvo', 'vrtlog', 'caura', 'inversion-2', 'inversion-1'],
    title: 'Stereographic Projection: Formula and Properties',
    desc: 'Stereographic projection maps a sphere onto a flat plane from one point. See the formula, why circles stay circles, and where the method is used.',
    h1: 'Stereographic projection: formula and properties',
    kicker: 'Guide // Geometry',
    lead: 'Stereographic projection is a way of mapping a sphere onto a flat plane by drawing a straight line from one point of the sphere through every other point and marking where it meets the plane. This page gives the formula and its inverse, shows what the map keeps and what it distorts, and follows it into circle inversion and four dimensions.',
    updated: '2026-12-23',
    sections: [
      {
        h: 'A lamp at the north pole',
        p: [
          'Picture a clear globe with a flat sheet through its equator, and a tiny lamp at the north pole. Light travels from the lamp through a point of the globe and lands on the sheet. That landing spot is the image of the point. Some rays cross the globe first and then the sheet, others reach the sheet first and the globe afterwards, but each line meets both exactly once.',
          'The south pole lands in the centre of the sheet. The equator is already on the sheet, so it does not move. The southern half of the globe fills the disc inside the equator, and the northern half covers everything outside it. The closer a point is to the lamp, the farther away its image falls. Only the north pole itself has no image, so mathematicians pair it with a single point at infinity.',
        ],
      },
      {
        h: 'The formula',
        p: [
          'Take the sphere of radius 1 centred at the origin, so that x² + y² + z² = 1, and project from the point (0, 0, 1) onto the plane z = 0. The line from the pole through (x, y, z) reaches height zero after being stretched by the factor 1/(1 − z). The first two coordinates, multiplied by that factor, are the answer.',
          'A quick check: the south pole has z = −1 and x = y = 0, so it goes to the origin. A point on the equator has z = 0, so its factor is 1 and it stays where it is. As z approaches 1 the divisor approaches zero and the image runs off without limit.',
        ],
        f: '(X, Y) = ( x / (1 − z),  y / (1 − z) )',
      },
      {
        h: 'Going back to the sphere',
        p: [
          'The map can be undone. Start with any point (X, Y) of the plane, draw the line back to the north pole and find where it pierces the sphere. Writing R² for X² + Y², the result is the formula below. Every point of the plane gives exactly one point of the sphere, and the only point never reached is the pole.',
          'This is the idea behind the Riemann sphere. Read (X, Y) as a complex number, add one point called infinity, and the whole complex plane closes up into a ball. Functions that blow up to infinity then simply pass through the north pole.',
        ],
        f: '(x, y, z) = (2X, 2Y, R² − 1) / (R² + 1),   R² = X² + Y²',
      },
      {
        h: 'Circles stay circles',
        p: [
          'A circle on the sphere is what you get by cutting it with a flat plane, ax + by + cz = d. Put the inverse formula into that equation and clear the denominator. What comes out is the equation below, which describes a circle on the sheet whenever c differs from d.',
          'When c equals d the squared terms vanish and a straight line is left. That happens exactly when the cutting plane passes through the north pole. So circles that avoid the pole become circles, and circles through the pole become lines, which can be thought of as circles that close at infinity. The centre of a circle, however, is generally not sent to the centre of its image.',
        ],
        f: '(c − d)(X² + Y²) + 2aX + 2bY − (c + d) = 0',
      },
      {
        h: 'True angles, false sizes',
        p: [
          'Two curves that cross on the sphere cross at the same angle on the plane. A map with this property is called conformal, and it means that very small shapes keep their form. Edmond Halley published a proof of it in the 1690s.',
          'Sizes are another matter. Near a point whose image lies at distance R from the centre, lengths are multiplied by (1 + R²)/2. At the south pole the factor is one half, on the equator it is 1, and at height z = 0.8 it is 5, so a small patch there covers 25 times its area on the sphere. No flat map of a sphere can keep both all angles and all areas, so every map maker has to choose.',
        ],
        f: 'length factor = 1 / (1 − z) = (1 + R²) / 2',
      },
      {
        h: 'From star charts to crystals',
        p: [
          'The method is ancient. Ptolemy described it in the second century in a work known as the Planisphaerium, and it is the geometry behind the astrolabe, where the circles of the sky have to be drawn on a flat brass plate. Circles that stay circles can be drawn with a compass, which is a great practical advantage. The name itself comes from François d\'Aguilon, who used it in 1613.',
          'It is still in daily use. Maps of the polar regions are often drawn this way, with the opposite pole as the lamp. Crystallographers plot the directions of crystal faces on a flat net, and geologists use a similar net to read the orientation of faults and rock layers.',
        ],
      },
      {
        h: 'A close relative of circle inversion',
        p: [
          'The projection is a slice of a larger map. Take inversion in the three-dimensional sphere centred at the north pole with radius √2. It moves every point of our unit sphere, apart from the pole, to exactly the spot on the plane given by the formula above. That is why the two share their habits: angles survive, and circles become circles or lines.',
          'There is a second link. Flip the sphere top to bottom, swapping north and south, and the picture on the plane is inverted in the unit circle: a point at distance R moves to distance 1/R along the same ray. The piece below is not a projection of a sphere. It repeats a fold and an inversion on a flat plane, and the circle inversion guide describes the method.',
        ],
        f: 'flip z → −z on the sphere   ⇔   R → 1/R on the plane',
        piece: 'inversion-2',
        caption: 'Eternity: repeated folding and inversion with s = 1.3, offset 0.2, 0.1, 14 repeats.',
      },
      {
        h: 'One dimension higher',
        p: [
          'Nothing in the construction depends on having three coordinates. The 3-sphere lives in four dimensions, with points (x, y, z, w), and it can be projected from the point where w = 1 into ordinary space. The same division appears, now with w in place of z, and circles are still carried to circles or lines.',
          'This is how the Hopf fibration, a filling of the 3-sphere by linked circles, becomes something we can look at. The result is a family of rings in space, which can then be viewed from any angle. The Hopf fibration guide explains where those circles come from.',
        ],
        f: 'p ↦ (x, y, z) / (1 − w)',
        piece: 'snop',
        caption: 'Fiber: between 100 and 320 circles of the 3-sphere, projected into ordinary space.',
      },
      {
        h: 'Our posters and the projection',
        p: [
          'Four pieces in our shop use this step: Fiber, Duality, Vortex and Cocoon. A program written in JavaScript builds circles on the 3-sphere, projects them into three dimensions and draws them as fine lines. The inversion pieces, Flower and Eternity among them, are the flat relatives, made by inverting again and again.',
          'When you look at the ring posters, remember the length factor: a large loop may just have passed close to the point of projection. The design is original, and what you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What is stereographic projection in simple terms?', a: 'It is a way of flattening a sphere: from one point on it, draw a line through any other point and mark where the line hits a flat plane. The opposite side of the sphere lands near the centre and the area around the starting point spreads far outwards.' },
      { q: 'What does this projection preserve?', a: 'It preserves angles and turns circles on the sphere into circles or straight lines on the plane. It does not preserve lengths or areas.' },
      { q: 'What is the formula for projecting a unit sphere?', a: 'Projecting from the north pole onto the equatorial plane, a point (x, y, z) goes to (x/(1 − z), y/(1 − z)). Some books put the plane below the sphere instead, which doubles the result for a sphere of radius 1.' },
      { q: 'Where is it used?', a: 'In astrolabes and star charts, maps of the polar regions, crystallography, structural geology and complex analysis, where it gives the Riemann sphere.' },
    ],
  },
  {
    slug: 'fourier-transform',
    series: '',
    shop: ['metropola', 'tiha-oluja', 'orbitalni-grad', 'nulta-orbita', 'severni-signal', 'ponoc'],
    title: 'Fourier Transform Explained: Sines That Add Up',
    desc: 'How sine waves add up to build any repeating signal, what the Fourier series and its transform calculate, and why the fast version matters.',
    h1: 'Fourier transform explained: sines that add up',
    kicker: 'Guide // Signals',
    lead: 'The Fourier transform is a calculation that takes a signal and tells you how much of each frequency is in it, as a list of sine waves with their strengths and starting points. This page builds the idea from adding two waves, moves through the Fourier series to the transform itself, and shows where sums of sines appear in our posters.',
    updated: '2026-12-24',
    sections: [
      {
        h: 'Adding two waves',
        p: [
          'Take a slow sine wave and a second one that wiggles three times as fast at a third of the height. At every moment, add the two values. The result is still periodic, repeating as often as the slow wave does, but it is no longer a sine: its rounded peaks have flattened and picked up a ripple.',
          'This adding is called superposition, and it is what happens when two sounds reach your ear together: the air pressure changes simply sum. Going in this direction is easy. The interesting question runs backwards. Given only the bumpy total, can you find which waves went into it? That is the question Fourier analysis answers.',
        ],
        f: 'y(t) = sin(t) + (1/3)·sin(3t)',
      },
      {
        h: 'Building a square wave',
        p: [
          'Keep going with the same pattern: add the fifth multiple at one fifth of the height, the seventh at one seventh, and so on through the odd numbers. The ripples get smaller and more crowded, the flanks get steeper, and the shape closes in on a square wave that jumps between −1 and 1.',
          'Smooth curves can therefore add up to something with sharp steps, provided there are infinitely many of them. Close to each jump the partial sums always overshoot, by about 9% of the size of the jump. Adding more terms squeezes the overshoot into a narrower spike but does not remove it. This is known as the Gibbs phenomenon.',
        ],
        f: 'square(t) = (4/π)·(sin t + sin 3t/3 + sin 5t/5 + sin 7t/7 + …)',
      },
      {
        h: 'The Fourier series',
        p: [
          'Joseph Fourier developed this idea while studying how heat spreads through solid bodies, and set it out in his book on the theory of heat in 1822. A function that repeats with period 2π, and is reasonably well behaved, can be written as a constant plus sines and cosines whose frequencies are whole numbers. That sum is its Fourier series.',
          'Each coefficient is found by multiplying the function by the matching wave and averaging over one period. It works because two different waves from this family average to zero when multiplied together, while a wave multiplied by itself does not. Each multiplication therefore picks out one ingredient and ignores all the others.',
        ],
        f: 'aₙ = (1/π)·∫ f(t)·cos(n·t) dt,   bₙ = (1/π)·∫ f(t)·sin(n·t) dt',
      },
      {
        h: 'From series to transform',
        p: [
          'A series needs a signal that repeats. For one that does not, such as a single clap, imagine the period growing longer and longer. The allowed frequencies crowd closer together until they form a continuum, and the sum turns into an integral. Its value at each frequency f is a complex number.',
          'That complex number holds two facts. Its size says how strong that frequency is, and its angle, the phase, says where in its cycle the wave starts. Euler\'s formula is what packs a cosine and a sine into one exponential. Nothing is lost on the way: a second integral, nearly the same with the sign flipped, rebuilds the original signal from its frequencies.',
        ],
        f: 'e^(iθ) = cos θ + i·sin θ',
      },
      {
        h: 'Samples and the fast version',
        p: [
          'A computer does not hold a continuous curve. It holds N samples, and it uses the discrete form of the transform, which returns N frequency values. Samples taken at a given rate can only describe frequencies up to half that rate. Audio on a CD is sampled 44,100 times a second, which covers frequencies up to 22,050 Hz.',
          'Computed directly, the sum costs about N² operations. The fast Fourier transform, or FFT, splits the samples into smaller groups, reuses the partial results and needs about N·log₂N. For 1,024 samples that is roughly ten thousand steps instead of a million. Cooley and Tukey published the method in 1965, although Gauss had used a similar trick in unpublished work around 1805.',
        ],
        f: 'Xₖ = Σₙ xₙ·e^(−2πi·k·n/N),   k = 0 … N − 1',
      },
      {
        h: 'Where it is used',
        p: [
          'Equalisers and noise filters think in frequencies: change the strength of some and rebuild the signal. Close relatives of the transform, built from cosines, sit inside JPEG pictures and MP3 audio, where small coefficients can be stored roughly or dropped. MRI scanners collect their data as spatial frequencies and use an inverse transform to get the image.',
          'Cut a recording into short slices, transform each one and you have a spectrogram. There is a trade to make: a short slice tells you when something happened but blurs which frequency it was, and a long slice does the opposite. Our sound wave art guide covers waveforms and spectrograms as pictures.',
        ],
      },
      {
        h: 'A city made from sums of sines',
        p: [
          'Our Metropolis poster starts from the other end. No recording is analysed and no transform is run. Instead the signal is written down as a sum: four partials, with frequencies of about 5.80, 14.46, 12.19 and 14.07, shaped by three bell-shaped swells.',
          'That one function is read twice, once along the frequency bands and once along the time slices, and the two values are multiplied, with a little noise mixed in. The result sets the height of each of 676 towers on a 26 × 26 grid. It has the layout of a spectrogram, built by putting waves together instead of taking them apart.',
        ],
        f: 's(t) = Σₖ aₖ·(½ + ½·sin(2π·fₖ·t + φₖ)) · Σⱼ bⱼ·e^(−((t − cⱼ)/wⱼ)²)',
        piece: 'metropola',
        caption: 'Metropolis: 26 × 26 grid, 676 towers, built from four partials and three swells.',
      },
      {
        h: 'A hidden series in a storm',
        p: [
          'Silent Storm draws 62 lines, each carrying a sine with a carrier of 47.6. In the equation the absolute value of that sine is cubed. Folding the negative halves upwards makes the pattern repeat twice as often, so its own Fourier series contains a constant and even multiples of the carrier only.',
          'This is a general habit of anything that bends a sine: clipping, squaring or folding it creates new frequencies. Guitar distortion relies on the same effect. In the poster the folded wave is further shaped by envelopes and noise, which spread its frequencies into bands.',
        ],
        f: 'g(t) = |sin(2π·f·t + φ)|³',
        piece: 'tiha-oluja',
        caption: 'Silent Storm: 62 lines, carrier 47.6, 37,262 samples.',
      },
      {
        h: 'Our posters and sums of waves',
        p: [
          'Several of our series treat sound as something you write before you draw it. A program in JavaScript adds sines, shapes them with envelopes and turns the numbers into ridges, rings or towers. The equations and parameters are listed on each product page.',
          'If you know a little signal processing, you can read the recipe and find it again in the lines. The design is original, and what you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What does Fourier analysis do in simple terms?', a: 'It takes a signal that changes over time and reports how much of each frequency it contains, and where in its cycle each one starts.' },
      { q: 'What is the difference between a Fourier series and a Fourier integral?', a: 'A series writes a repeating signal as a sum of waves at whole multiples of one frequency. The integral form, or transform, handles signals that do not repeat, using a continuous range of frequencies.' },
      { q: 'What is the FFT?', a: 'The FFT, or fast Fourier transform, is an efficient way to compute the discrete transform. It gives the same result as the direct sum, apart from rounding, in about N·log₂N steps instead of N².' },
      { q: 'Why are sine waves used?', a: 'A linear system that does not change over time, such as an ideal filter, turns a sine into a sine of the same frequency, only stronger or weaker and shifted. That makes each frequency easy to treat on its own.' },
    ],
  },
  {
    slug: 'edward-lorenz',
    series: '',
    shop: ['lorenc', 'resler', 'halvorsen', 'aizava', 'tomas', 'cen'],
    title: 'Edward Lorenz: The Man Who Found Chaos in Weather',
    desc: 'Edward Lorenz (1917-2008) was the meteorologist behind the Lorenz system. His life, the rounding error story, the 1963 paper and the butterfly talk.',
    h1: 'Edward Lorenz: the man who found chaos in weather',
    kicker: 'Guide // Edward Lorenz',
    lead: 'Edward Lorenz (1917-2008) was an American mathematician and meteorologist who showed that a system following exact rules can still be impossible to forecast far ahead. This page covers his training, the rounding error that caught his attention, the 1963 paper and what came after it.',
    updated: '2026-12-25',
    sections: [
      {
        h: 'From mathematics to weather',
        p: [
          'Lorenz was born on 23 May 1917 in West Hartford, Connecticut. He studied mathematics at Dartmouth College and then at Harvard. During the Second World War he worked as a weather forecaster for the United States Army Air Corps, and that turned a mathematician toward the atmosphere.',
          'After the war he studied meteorology at the Massachusetts Institute of Technology, took his doctorate there in 1948 and stayed, later as a professor. His question was a practical one with a mathematical core: how far ahead can the weather be predicted, even in principle?',
        ],
      },
      {
        h: 'The rounding error story',
        p: [
          'Around 1961 Lorenz was running a small weather model with twelve variables on a Royal McBee LGP-30 computer. He wanted to look at one run for longer, so instead of starting again from the beginning he typed in numbers from the middle of an earlier printout and let the machine continue.',
          'The new run followed the old one for a while and then drifted into entirely different weather. The computer was not faulty. It stored six decimal places but printed only three, so he had typed 0.506 where the machine had held 0.506127. The difference, a little over one part in ten thousand, had grown until it was as large as the signal itself.',
        ],
        f: '0.506127 − 0.506 = 0.000127',
      },
      {
        h: 'Why a small error did not stay small',
        p: [
          'It is natural to expect a tiny error in the start to give a tiny error in the result. In a chaotic system the gap instead grows roughly exponentially, until it is as large as the range of the motion. The rate is called the largest Lyapunov exponent, λ.',
          'For a feel of the scale, take the three-variable Lorenz system that came later, not his twelve-variable model. Our program measures λ = 0.907 for it. At that rate a gap of 0.000127 would grow to 1 after about ln(1 / 0.000127) / 0.907, close to 10 time units. This is an estimate of average growth, and single runs vary. The butterfly effect guide works through what this means for forecasts.',
        ],
        f: 't ≈ (1/λ) · ln( Δ / δ₀ )',
      },
      {
        h: 'The 1963 paper: three equations',
        p: [
          'Lorenz wanted the smallest model that still behaved this way. Starting from work by Barry Saltzman on convection, a fluid heated from below, he kept just three variables. The result appeared in 1963 in the Journal of the Atmospheric Sciences under the title "Deterministic Nonperiodic Flow". He thanked Ellen Fetter for carrying out the numerical computations.',
          'The title states the finding. The flow is deterministic, with no chance anywhere in it, and nonperiodic, never returning to repeat itself. The guide to the Lorenz attractor explains each term and parameter.',
        ],
        f: 'dx/dt = σ(y − x)\ndy/dt = x(ρ − z) − y\ndz/dt = xy − βz',
        piece: 'lorenc',
        caption: 'Tightly Woven: the Lorenz system with σ = 10, ρ = 28, β = 2.666667, started at −6.353, −4.015, 27.645 and followed for 260,000 steps.',
      },
      {
        h: 'Finding order in the peaks',
        p: [
          'The paper did more than report disorder. Lorenz took each successive maximum of the variable z and plotted it against the next one. The points fell close to a single curve shaped like a tent, so one peak gives a good guess for the following peak.',
          'That is short-range order inside long-range unpredictability. Because the curve is steep everywhere, a small error in one peak becomes a larger error in the next, and after enough peaks the guess is worthless. A three-variable flow had been reduced to a rule with one variable that can be studied step by step.',
        ],
        f: 'Mₙ₊₁ ≈ F(Mₙ),   |F′(Mₙ)| > 1\nMₙ = the n-th maximum of z',
      },
      {
        h: 'The butterfly and wider attention',
        p: [
          'The work was published in a meteorology journal, and mathematicians and physicists took it up mainly from the 1970s, as the study of chaos grew. In 1972 Lorenz gave a talk to the American Association for the Advancement of Science titled "Predictability: Does the Flap of a Butterfly\'s Wings in Brazil Set Off a Tornado in Texas?". The title was suggested by the meteorologist Philip Merilees.',
          'Others built on the idea of simple flows with complex paths. In 1976 Otto Rössler published a system with only one product of two variables, designed to be simpler than the Lorenz equations. The Rössler attractor has its own guide.',
        ],
        f: 'dx/dt = −y − z\ndy/dt = x + ay\ndz/dt = b + z(x − c)',
        piece: 'resler',
        caption: 'Resonance: the Rössler system with a = 0.2, b = 0.2, c = 5.7.',
      },
      {
        h: 'Later honours and writing',
        p: [
          'Lorenz received the Crafoord Prize in 1983, shared with the oceanographer Henry Stommel, and the Kyoto Prize in 1991. In 1993 he published The Essence of Chaos, a book for general readers that tells the story of his computer runs in his own words.',
          'He died on 16 April 2008 in Cambridge, Massachusetts, at the age of 90. His results did not say that forecasting is hopeless. They say that its useful range is limited, which is why modern forecasts are often run many times from slightly different starts to see how far the results spread.',
        ],
      },
      {
        h: 'Our posters and his equations',
        p: [
          'The poster Tightly Woven is the Lorenz system drawn by a program written in JavaScript. It takes 260,000 steps of dt = 0.004 with the fourth-order Runge-Kutta method, and the measured Lyapunov exponent is 0.907. The product page lists the equations and these values.',
          'The design is original, made with code from the equations above. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'Who was Edward Lorenz?', a: 'He was an American mathematician and meteorologist at MIT, born in 1917 and died in 2008. He is known as a founder of chaos theory.' },
      { q: 'What did Lorenz discover?', a: 'He found that simple deterministic equations can give paths that never repeat and that depend very sensitively on where they start. This limits how far ahead such a system can be predicted.' },
      { q: 'What was the rounding error Lorenz made?', a: 'He restarted a computer run using a printed value of 0.506 instead of the stored 0.506127. The two runs gradually became completely different.' },
      { q: 'Did Lorenz coin the term butterfly effect?', a: 'The image comes from the title of his 1972 talk, which another meteorologist suggested. The idea of sensitive dependence is what his 1963 work demonstrated.' },
    ],
  },
  {
    slug: 'chen-attractor',
    series: '',
    shop: ['cen', 'lorenc', 'resler', 'halvorsen', 'aizava', 'cetiri-krila'],
    title: 'Chen Attractor: Equations and the Lorenz Dual',
    desc: 'The Chen attractor comes from three equations close to the Lorenz system. See the parameters, the fixed points and why the two systems are called dual.',
    h1: 'Chen attractor: equations and the Lorenz dual',
    kicker: 'Guide // Strange attractors',
    lead: 'The Chen attractor is the chaotic shape traced by three differential equations that look much like the Lorenz system, with two wings that the path winds around and switches between. This page writes out the equations, finds the fixed points, explains in what sense the two systems are dual and gives the numbers behind our poster.',
    updated: '2026-12-26',
    sections: [
      {
        h: 'The three equations',
        p: [
          'Guanrong Chen and Tetsushi Ueta published the system in 1999. It has three variables and three parameters, a, b and c. The equations give the velocity of a point (x, y, z) at every position in space, and the path the point follows is the picture.',
          'The usual chaotic values are a = 35, b = 3 and c = 28. With these numbers the factor c − a in the second equation equals −7. There are two nonlinear terms, the products xz and xy, and everything else is linear.',
        ],
        f: 'dx/dt = a(y − x)\ndy/dt = (c − a)x − xz + cy\ndz/dt = xy − bz',
      },
      {
        h: 'What changes from Lorenz',
        p: [
          'The first and third equations have the same form as in the Lorenz system, with a in the place of σ and b in the place of β. The difference is in the second one. Lorenz has ρx − xz − y, so y always damps itself. Here the term is +cy, so y feeds its own growth, and the coefficient of x is negative.',
          'The Lorenz attractor guide explains σ, ρ and β one by one, and the strange attractor guide covers what makes such a shape strange.',
        ],
        f: 'Lorenz: dy/dt = ρx − xz − y\nChen: dy/dt = (c − a)x − xz + cy',
        piece: 'lorenc',
        caption: 'Tightly Woven: the Lorenz system with σ = 10, ρ = 28 and β = 2.667, 260,000 RK4 steps.',
      },
      {
        h: 'Why it is called the dual',
        p: [
          'One way to sort systems of this family is to look at the linear part of the first two equations. Write its four coefficients as a₁₁, a₁₂, a₂₁ and a₂₂, and take the product of the two that couple x and y. This test comes from the work of Vaněček and Čelikovský on such systems.',
          'For Lorenz with its classic values the product is σρ = 280, which is positive. For Chen it is a(c − a) = −245, which is negative. The two sit on opposite sides of zero, and that is the sense in which they are called dual. The Lü system, described in 2002, lies on the boundary where the product is zero.',
        ],
        f: 'Lorenz: a₁₂·a₂₁ = σρ > 0\nChen: a₁₂·a₂₁ = a(c − a) < 0',
      },
      {
        h: 'A hidden link between the two',
        p: [
          'The duality does not mean the systems are unrelated. Run time backwards by setting τ = −ct, and rescale all three variables by x = −cX, y = −cY and z = −cZ. The Chen equations then turn into the Lorenz equations exactly, but with unusual parameters.',
          'For a = 35, b = 3 and c = 28 this gives σ = −1.25, ρ = 0.25 and β = −3/28. Negative values of σ and β are far outside the range Lorenz studied as a model of convection. So the Chen system can be read as a part of the Lorenz family seen with the clock reversed.',
        ],
        f: 'σ = −a/c,   ρ = (a − c)/c,   β = −b/c',
      },
      {
        h: 'Three fixed points',
        p: [
          'A fixed point is a place where all three velocities are zero. The origin is one. The other two have x = y = ±√(b(2c − a)) and z = 2c − a, which for the usual values are about (7.94, 7.94, 21) and (−7.94, −7.94, 21). They exist because 2c is larger than a.',
          'The two outer points are the centres of the wings. The equations do not change when x and y both flip sign, so the two wings mirror each other through a half turn about the z axis.',
        ],
        f: 'x = y = ±√(b(2c − a)) = ±√63\nz = 2c − a = 21',
      },
      {
        h: 'Fast spirals around each wing',
        p: [
          'Near a wing centre the motion is described by the eigenvalues of the linearised system. They are about −18.4 and 4.2 ± 14.9i. The negative one pulls the path quickly onto a sheet, and the complex pair makes it spiral outward on that sheet.',
          'The spiral opens fast: in one turn the distance from the centre grows about sixfold. The same calculation for the classic Lorenz values gives a growth of only about 6 percent per turn. This estimate holds close to the centre, and it shows why the two paths are wound so differently there.',
        ],
        f: 'λ³ + (a + b − c)λ² + bcλ + 2ab(2c − a) = 0\nλ³ + 10λ² + 84λ + 4410 = 0',
        piece: 'cen',
        caption: 'Tears: the Chen system with a = 35, b = 3 and c = 28, integrated with RK4 for 340,000 steps from seed 2.',
      },
      {
        h: 'Shrinking volume',
        p: [
          'The divergence of the flow, the sum of the three diagonal derivatives, is −a + c − b. With the usual values it is −10 everywhere. A small blob of starting points therefore loses volume at a constant rate, while it is stretched in one direction and folded back.',
          'That is why the long path settles onto a set of zero volume. It stays in a bounded region, never settles into a loop in the chaotic regime, and two starts that are very close drift apart until their positions have nothing in common. The butterfly effect guide describes this sensitivity in plain words.',
        ],
        f: 'div = −a + c − b = −35 + 28 − 3 = −10',
      },
      {
        h: 'Our poster and the code behind it',
        p: [
          'Tears is our poster of this system, drawn by a program written in JavaScript. It uses the three equations above with a = 35, b = 3 and c = 28, follows the path with the fourth-order Runge-Kutta method for 340,000 steps and draws the result as a glowing line. You can try a strange attractor live on /play/.',
          'The attractor series also has pieces drawn from the Lorenz, Rössler, Halvorsen, Aizawa and four-wing systems, so related shapes can hang side by side. What you see is exactly the print you get, fine art matte paper.',
        ],
      },
    ],
    faq: [
      { q: 'What are the Chen system equations?', a: 'They are dx/dt = a(y − x), dy/dt = (c − a)x − xz + cy and dz/dt = xy − bz, usually with a = 35, b = 3 and c = 28.' },
      { q: 'What is the difference between the Chen and Lorenz systems?', a: 'The main difference is the second equation. The product of the coefficients that couple x and y is negative for Chen and positive for Lorenz.' },
      { q: 'Who discovered the Chen system?', a: 'Guanrong Chen and Tetsushi Ueta published it in 1999.' },
      { q: 'Is the Chen system chaotic?', a: 'Yes, for the usual values a = 35, b = 3 and c = 28. Nearby starting points separate quickly while both paths stay in the same bounded region.' },
    ],
  },
];

export const guideFor = (series: string) => GUIDES.find((g) => (g.series && g.series === series) || g.also?.includes(series));
