// Product catalogue - single source of truth for the shop and for scripts/render-assets.mjs.
// `style` + `variant` + `palette` + `seed` reproduce each artwork exactly in ../waveform-poster.

// slug = the public address (/collection/<slug>/), English for search since 2026-11-02; old = the Serbian address it
// replaced, which now forwards (astro.config.mjs).
export const SERIES = [
  { key: 'attractor', slug: 'strange-attractors', old: 'atraktori' },
  { key: 'mandelbrot', slug: 'mandelbrot', old: 'mandelbrot' },
  { key: 'flame', slug: 'fractal-flames', old: 'plamen' },
  { key: 'structure', slug: 'recursive-structures', old: 'struktura' },
  { key: 'flux', slug: 'flux', old: 'tok' },
  { key: 'city', slug: 'city', old: 'grad' },
  { key: 'ridges', slug: 'ridges', old: 'grebeni' },
  { key: 'orbit', slug: 'orbit', old: 'orbita' },
  { key: 'hopf', slug: 'hopf-fibrations', old: 'hopf' },
  { key: 'chaos', slug: 'double-pendulum', old: 'double-pendulum' },
  { key: 'inversion', slug: 'circle-inversion', old: 'circle-inversion' },
  { key: 'mandelbox', slug: 'mandelbox', old: 'mandelbox' }, // @release:diskont
  { key: 'attractor3d', slug: 'strange-attractors-3d', old: 'strange-attractors-3d' }, // @release:attractors3d
  { key: 'object', slug: 'objects', old: 'objekti' },
];

const p = (slug, style, seed, variant, palette, sr, en, lineSr, lineEn) =>
  ({ slug, style, seed, variant, palette, name: { sr, en }, line: { sr: lineSr, en: lineEn } });
// pa(): artwork rendered by explore/apstrakt/apstrakt.html instead of the poster generator.
const pa = (slug, style, seed, variant, palette, render, sr, en, lineSr, lineEn) => ({ ...p(slug, style, seed, variant, palette, sr, en, lineSr, lineEn), render });

// pr(): artwork rendered outside the shop scripts (explore/kaos, explore/klein). Images come from the Gelato print
// sheets via scripts/prerendered-assets.mjs; scripts/render-assets.mjs skips them.
const pr = (slug, style, seed, variant, palette, en, lineEn) => ({ ...p(slug, style, seed, variant, palette, en, en, lineEn, lineEn), pre: true });

export const PRODUCTS = [
  // ---- Структура
  p('predajnik', 'structure', 2, 'burst', 'cyan', 'Предајник', 'Transmitter',
    'Хиљаде зрака из једног језгра - сигнал који емитује у свим правцима одједном.',
    'Thousands of rays from a single core - a signal broadcasting in every direction at once.'),
  p('galaksija', 'structure', 4, 'spiral', 'violet', 'Галаксија', 'Galaxy',
    'Сваки зрак се увија у истом смеру, док се звук не претвори у спиралну галаксију.',
    'Every ray curls the same way, until the sound becomes a spiral galaxy.'),
  p('drvo-signala', 'structure', 4, 'tree', 'aurora', 'Дрво сигнала', 'Signal',
    'Из једног корена, сигнал расте и грана се као живо биће од светлости.',
    'From a single root, the signal grows and branches like a living thing made of light.'),
  p('dvojna-zvezda', 'structure', 7, 'twin', 'cyan', 'Двојна звезда', 'Binary Star',
    'Два језгра, једна фреквенција. Поља силе што их вежу једно за друго.',
    'Two cores, one frequency. Field lines binding them to each other.'),
  p('dajsonova-sfera', 'structure', 4, 'shell', 'ember', 'Дајсонова сфера', 'Sphere',
    'Прстенови светлости саграђени око звезде - архитектура цивилизације која слуша.',
    'Rings of light built around a star - the architecture of a civilisation that listens.'),
  p('supernova', 'structure', 8, 'burst', 'ice', 'Супернова', 'Supernova',
    'Тренутак пре тишине. Сребрни бљесак замрзнут у милисекунди експлозије.',
    'The instant before silence. A silver flash frozen in the millisecond of the blast.'),

  // ---- Ток
  p('aurora', 'flux', 5, 'column', 'aurora', 'Аурора', 'Aurora',
    'Поларна светлост ухваћена у покрету - завеса таласа што се спушта кроз ноћ.',
    'Polar light caught in motion - a curtain of waves falling through the night.'),
  p('dvostruka-spirala', 'flux', 4, 'helix', 'cyan', 'Двострука спирала', 'Double Helix',
    'Две нити сигнала уплетене једна око друге - ДНК звука.',
    'Two strands of signal wound around each other - the DNA of sound.'),
  p('horizont', 'flux', 4, 'horizon', 'violet', 'Хоризонт', 'Horizon',
    'Трака светлости развучена преко целог неба, као линија где звук додирује тишину.',
    'A ribbon of light stretched across the sky, where sound meets silence.'),
  p('beskonacnost', 'flux', 4, 'loop', 'ice', 'Бесконачност', 'Infinity',
    'Сигнал који се враћа сам у себе. Осмица без почетка и краја.',
    'A signal that returns to itself. A figure eight with no beginning and no end.'),
  p('vodopad', 'flux', 4, 'cascade', 'cyan', 'Водопад', 'Waterfall',
    'Три тока светлости падају упоредо, свака у свом ритму.',
    'Three streams of light falling side by side, each in its own rhythm.'),
  p('svila', 'flux', 9, 'column', 'ember', 'Свила', 'Silk',
    'Ћилибарна нит кроз плаву ноћ - топлина звука у хладном простору.',
    'An amber thread through a blue night - the warmth of sound in cold space.'),

  // ---- Град
  p('metropola', 'city', 3, 'grid', 'cyan', 'Метропола', 'Metropolis',
    'Спектрограм претворен у град.',
    'A spectrogram turned into a city.'),
  p('orbitalni-grad', 'city', 4, 'round', 'violet', 'Орбитални град', 'Orbital City',
    'Кружни град око тихог трга и једне куле у средишту - станица у орбити.',
    'A circular city around a quiet plaza and one central spire - a station in orbit.'),
  p('kanjon', 'city', 4, 'canyon', 'aurora', 'Кањон', 'Canyon',
    'Два зида звука и долина између њих која води право ка теби.',
    'Two walls of sound and the valley between them, leading straight to you.'),
  p('kula', 'city', 4, 'spire', 'ember', 'Кула', 'Tower',
    'Једна фреквенција надвисује све остале и светли изнад града.',
    'One frequency towers over the rest and shines above the city.'),
  p('talas', 'city', 4, 'wave', 'cyan', 'Талас', 'Wave',
    'Град који се таласа као звук - улице што се дижу и спуштају у ритму.',
    'A city that ripples like sound - streets rising and falling in rhythm.'),
  p('ponoc', 'city', 6, 'dense', 'ice', 'Поноћ', 'Midnight',
    'Хиљаде малих зграда у сребрној тишини. Град у три ујутру.',
    'Thousands of small buildings in silver silence. The city at 3 a.m.'),

  // ---- Атрактори
  p('lorenc', 'attractor', 1, 'lorenz', 'cyan', 'Лоренц', 'Tightly Woven',
    'Лептир који је изазвао олују. Три једначине за атмосферу, и ниједна путања се никад не понови.',
    'The butterfly that started a storm. Three equations for the atmosphere, and no path ever repeats.'),
  p('aizava', 'attractor', 1, 'aizawa', 'violet', 'Аизава', 'Whirlwind',
    'Сфера исплетена из једне нити, пробијена цеви кроз средину. Кретање које никад не стаје на исто место.',
    'A sphere woven from a single thread, pierced by a tube through its heart. Motion that never lands in the same place.'),
  p('tomas', 'attractor', 2, 'thomas', 'aurora', 'Томас', 'Together',
    'Честица у лавиринту синусних таласа. Најједноставније могуће једначине, најсложенији могући пут.',
    'A particle in a labyrinth of sine waves. The simplest possible equations, the most tangled possible path.'),
  p('halvorsen', 'attractor', 2, 'halvorsen', 'ember', 'Халворсен', 'Waves',
    'Три крила савијена једно око другог, симетрија која се руши сваког тренутка.',
    'Three wings folded around each other, a symmetry breaking in every instant.'),
  p('klifordov-veo', 'attractor', 1, 'clifford', 'ice', 'Клифордов вео', 'Cup',
    'Милиони тачака, свака израчуната из претходне. Заједно цртају тканину коју нико није дизајнирао.',
    'Millions of points, each computed from the last. Together they draw a fabric no one designed.'),
  p('de-zong', 'attractor', 3, 'dejong', 'cyan', 'Де Жонг', 'Teardrop',
    'Четири броја и две једначине. Петља светлости која се враћа, а никад не затвара.',
    'Four numbers and two equations. A loop of light that keeps returning but never closes.'),

  // ---- Манделброт
  p('mandelbrotov-skup', 'mandelbrot', 1, 'full', 'cyan', 'Манделбротов скуп', 'Brot',
    'z² + c. Најпознатији облик у математици, бесконачна обала око једног острва.',
    'z² + c. The most famous shape in mathematics, an infinite coastline around a single island.'),
  p('dolina-morskih-konjica', 'mandelbrot', 1, 'seahorse', 'violet', 'Долина морских коњица', 'Seahorse Valley',
    'Хиљаду пута увеличано. Спирале које се увијају у спирале, док се не изгубиш.',
    'Magnified a thousand times. Spirals curling into spirals until you lose your way.'),
  p('spirala', 'mandelbrot', 1, 'spiral', 'aurora', 'Спирала', 'Far Out There',
    'Дубоко у пукотини скупа, вртлог који никад не стиже до дна.',
    'Deep in a crack of the set, a whirlpool that never reaches the bottom.'),
  p('mali-mandelbrot', 'mandelbrot', 1, 'minibrot', 'ember', 'Мали Манделброт', 'Mini',
    'На крају дугачке антене, савршена копија целог скупа. Бесконачност у малом.',
    'At the end of the long antenna, a perfect copy of the whole set. Infinity in miniature.'),
  p('vitica', 'mandelbrot', 1, 'tendril', 'ice', 'Витица', 'Snowflake',
    'Танке гране леда што расту из севера скупа, свака са истим обликом као цела.',
    'Thin branches of ice growing from the north of the set, each one shaped like the whole.'),
  p('morska-zvezda', 'mandelbrot', 1, 'starfish', 'cyan', 'Морска звезда', 'Starfish',
    'Увеличано четиристо пута. Звезда од спирала, рођена из једне једначине.',
    'Magnified four hundred times. A star made of spirals, born from a single equation.'),
  p('dvaput', 'mandelbrot', 1, 'julia-twice', 'violet', 'Двапут', 'Twice',
    'Јулијин скуп за c = -0,8 + 0,156i. Исти облик, окренут око средине, два пута.',
    'A Julia set for c = -0.8 + 0.156i. One shape, turned half a circle around its centre, so it appears twice.'),

  // ---- Гребени (first signals)
  p('prvi-signal', 'ridges', 3, 'classic', 'cyan', 'Први сигнал', 'First Signal',
    'Рад број један. Где је Резонанца почела - планински венац звука у плавој ноћи.',
    'Piece number one. Where Rezonanca began - a mountain range of sound in a blue night.'),
  p('tiha-oluja', 'ridges', 12, 'storm', 'cyan', 'Тиха олуја', 'Silent Storm',
    'Олуја што се види, али не чује. Шум преплављује сваку линију, од ивице до ивице.',
    'A storm you can see but not hear. Noise floods every line, edge to edge.'),
  p('severni-signal', 'ridges', 14, 'drift', 'ice', 'Северни сигнал', 'Northern Signal',
    'Пријем са далеког севера - линије савијене као слојеви леда под притиском.',
    'A transmission from the far north - lines bent like layers of ice under pressure.'),
  p('magla', 'ridges', 4, 'dense', 'violet', 'Магла', 'Fog',
    'Стотину линија тако густих да постају магла - пејзаж који се назире.',
    'A hundred lines so dense they become fog - a landscape just coming into view.'),
  p('blizanci', 'ridges', 4, 'twin', 'aurora', 'Близанци', 'Twin Peaks',
    'Два врха, два гласа, исти сигнал. Дует у светлости.',
    'Two peaks, two voices, one signal. A duet in light.'),
  p('svitanje', 'ridges', 5, 'horizon', 'ember', 'Свитање', 'Dawn',
    'Врхови се дижу из ниске равнице док прво светло пада на хоризонт.',
    'Peaks rise from a low plain as the first light falls on the horizon.'),

  // ---- Орбита (first signals)
  p('nulta-orbita', 'orbit', 3, 'classic', 'cyan', 'Нулта орбита', 'Orbit Zero',
    'Други рад икада. Прстен таласа око празнине - око које гледа назад.',
    'The second piece ever. A ring of waves around the void - an eye that looks back.'),
  p('prsten-tisine', 'orbit', 16, 'turbulent', 'ice', 'Прстен тишине', 'Ring of Silence',
    'Прстенови изобличени шумом у топографску мапу тишине - земља које нема ни на једној карти.',
    'Rings warped by noise into a topographic map of silence - land found on no chart.'),
  p('magnetar', 'orbit', 21, 'shatter', 'cyan', 'Магнетар', 'Magnetic',
    'Поље толико јако да кида сопствене прстенове у лукове светлости.',
    'A field so strong it tears its own rings into arcs of light.'),
  p('pomracenje', 'orbit', 4, 'eclipse', 'ember', 'Помрачење', 'Eclipse',
    'Тренутак када сунце нестане, а остане само ватрени обод.',
    'The moment the sun disappears and only a fiery rim remains.'),
  p('crvotocina', 'orbit', 4, 'tunnel', 'violet', 'Црвоточина', 'Wormhole',
    'Прстенови што се увлаче у дубину - пролаз ка другом месту у свемиру.',
    'Rings receding into depth - a passage to somewhere else in the universe.'),
  p('oreol', 'orbit', 5, 'halo', 'aurora', 'Ореол', 'Halo',
    'Неколико светлих прстенова, мирних као ореол око месеца.',
    'A few bright rings, calm as a halo around the moon.'),
  // Rendered by explore/apstrakt/apstrakt.html (render: [mode, seed, pal]), not by waveform-poster.
  pa('resler', 'attractor', 1, 'sistem', 'aurora', ['atraktor', 1, 'aurora'], 'Реслер', 'Bullseye',
    'Спирала која се увија у пераје, најједноставнији хаос: само једна нелинеарна чланица у три једначине.',
    'A spiral that curls into a fin, the simplest chaos: a single non-linear term in three equations.'),
  pa('cen', 'attractor', 2, 'sistem', 'ember', ['atraktor', 2, 'zar'], 'Чен', 'Tears',
    'Оштра крила која се савијају једно око другог, рођак Лоренцовог атрактора.',
    'Sharp wings folding around each other, a cousin of the Lorenz attractor.'),
  pa('dadras', 'attractor', 3, 'sistem', 'aurora', ['atraktor', 3, 'aurora'], 'Дадрас', 'Hold me',
    'Вртлог који се на средини пресавија, као трака светлости ухваћена у ветру.',
    'A vortex that folds in the middle, like a ribbon of light caught in the wind.'),
  pa('sprot', 'attractor', 4, 'sistem', 'violet', ['atraktor', 4, 'ponoc'], 'Спрот', 'Helmet',
    'Облик медузе са таласом кроз средину, из каталога најједноставнијих хаотичних система.',
    'A jellyfish shape with a wave through its middle, from a catalogue of the simplest chaotic systems.'),
  pa('rabinovic', 'attractor', 5, 'sistem', 'ember', ['atraktor', 5, 'zar'], 'Рабинович', 'Sandwich',
    'Шкољка од хиљада петљи, систем Рабиновича и Фабриканта из физике плазме.',
    'A shell of thousands of loops, the Rabinovich-Fabrikant system from plasma physics.'),
  pa('cetiri-krila', 'attractor', 6, 'sistem', 'aurora', ['atraktor', 6, 'aurora'], 'Четири крила', "We're a Company",
    'Четири вртлога која се преплићу у једну фигуру, као лептир у огледалу.',
    'Four vortices woven into one figure, like a butterfly in a mirror.'),
  pa('snop', 'hopf', 3, 'snop', 'ember', ['hopf', 3, 'zar'], 'Сноп', 'Fiber',
    'Угнежђени торуси од стотина кругова, где је сваки круг уланчан са сваким другим.',
    'Nested tori of hundreds of circles, where every circle is linked with every other.'),
  pa('dvojstvo', 'hopf', 2, 'snop', 'aurora', ['hopf', 2, 'aurora'], 'Двојство', 'Duality',
    'Два вртлога спојена једним снопом кругова, слика из четврте димензије.',
    'Two vortices joined by one bundle of circles, an image from the fourth dimension.'),
  pa('vrtlog', 'hopf', 4, 'snop', 'violet', ['hopf', 4, 'ponoc'], 'Вртлог', 'Vortex',
    'Спирала кругова која се увлачи у своју средину, мирна као цвет који се отвара.',
    'A spiral of circles drawn into its own centre, calm as a flower opening.'),
  pa('caura', 'hopf', 6, 'snop', 'aurora', ['hopf', 6, 'aurora'], 'Чаура', 'Cocoon',
    'Усправна чаура од светлих прстенова, сваки прстен један круг из четврте димензије.',
    'An upright cocoon of bright rings, each ring one circle from the fourth dimension.'),
  pa('perje', 'flame', 1, 'plamen', 'aurora', ['plamen', 1, 'aurora'], 'Перје', 'Feathers',
    'Светлост која се шири као перје, израчуната из неколико правила која се бирају насумично.',
    'Light that spreads like feathers, computed from a few rules chosen at random.'),
  pa('dim', 'flame', 3, 'plamen', 'ember', ['plamen', 3, 'zar'], 'Дим', 'Smoke',
    'Троструки облак дима око светлог средишта, са симетријом троугла.',
    'A threefold cloud of smoke around a bright core, with the symmetry of a triangle.'),
  pa('ruza', 'flame', 4, 'plamen', 'violet', ['plamen', 4, 'ponoc'], 'Ружа', 'Rose',
    'Латице од милиона тачака око топлог језгра, са петоструком симетријом.',
    'Petals of millions of points around a warm core, with fivefold symmetry.'),
  pa('vetrenjaca', 'flame', 6, 'plamen', 'aurora', ['plamen', 6, 'aurora'], 'Ветрењача', 'Windmill',
    'Четири крака светлости која се окрећу око средишта, као ветрењача у тами.',
    'Four arms of light turning around a centre, like a pinwheel in the dark.'),
  // Liquid: double pendulum (explore/kaos/final, approved 2026-11-14). Names by Filip.
  pr('chaos-1', 'chaos', 1, 'pendulum', 'ember', 'Flamingo',
    'Each pixel is a double pendulum let go from rest; blue and amber show how high its lower arm swings after six seconds.'),
  pr('chaos-2', 'chaos', 2, 'pendulum', 'violet', 'Watercolor',
    'Violet and mint folds where pendulums that start a hair apart end up in completely different places.'),
  pr('chaos-3', 'chaos', 3, 'pendulum', 'gold', 'Brushstroke',
    'A gold stroke along the edge of chaos: on one side neighbouring pendulums agree, on the other no two do.'),
  // Deep Inside: circle inversion fractal (explore/klein/final, approved 2026-11-14).
  pr('inversion-1', 'inversion', 1, 'inversion', 'ember', 'Flower',
    'Fold into a square, turn inside out in a circle, fourteen times over: blue lace grows wherever the stretch piles up.'),
  pr('inversion-2', 'inversion', 2, 'inversion', 'ember', 'Eternity',
    'A cross of cream and blue where the pattern repeats inside itself, scale after scale.'),
  pr('inversion-3', 'inversion', 3, 'inversion', 'gold', 'Holes',
    'The same fourteen folds as Flower, in gold lace around deep navy pools.'),
  // @release:diskont:begin (generated from collections/diskont.json, edit it there)
  { ...pr('diskont-01-diskont', 'mandelbox', 1, 'mandelbox', 'ember', 'Diskont',
    'The near corner of the box up close: blue halls and stairs folding into each other, with amber light deep inside.') },
  { ...pr('diskont-02-plaza', 'mandelbox', 2, 'mandelbox', 'violet', 'Plaza',
    'The top face from above: a square plaza inside a ring of violet arches, pink light rising from below.') },
  { ...pr('diskont-03-furnace', 'mandelbox', 3, 'mandelbox', 'red', 'Furnace',
    'Inside the near corner through a 24 mm lens: three arcs of light cross over a glowing core.') },
  { ...pr('diskont-04-portal', 'mandelbox', 4, 'mandelbox', 'ember', 'Portal',
    'The left face: a blue oval gate around a grid of smaller boxes, amber light behind it.') },
  { ...pr('diskont-05-orchid', 'mandelbox', 5, 'mandelbox', 'violet', 'Orchid',
    'The near corner in violet and pink, petals of lace opening around the centre.') },
  { ...pr('diskont-06-altar', 'mandelbox', 6, 'mandelbox', 'red', 'Altar',
    'The top face in red: a raised square inside a ring of arches, lit from within.') },
  { ...pr('diskont-07-hallway', 'mandelbox', 7, 'mandelbox', 'ember', 'Hallway',
    'Down the corridor in pale gold and blue: three bright arcs meet over a small cube at the centre.') },
  { ...pr('diskont-08-coral', 'mandelbox', 8, 'mandelbox', 'violet', 'Coral',
    'Very close on the near corner: violet branches and pink light, folded over and over.') },
  { ...pr('diskont-09-vault', 'mandelbox', 9, 'mandelbox', 'ember', 'Vault',
    'The left face from deeper in: a blue gate turned on its side, a lattice of rooms behind it.') },
  { ...pr('diskont-10-ember', 'mandelbox', 10, 'mandelbox', 'red', 'Ember',
    'The near corner in red and amber, like coals with rooms inside them.') },
  { ...pr('diskont-11-basement', 'mandelbox', 11, 'mandelbox', 'ember', 'Basement',
    'The bottom corner: blue towers hang over a warm glow in the dark below.') },
  { ...pr('diskont-12-chapel', 'mandelbox', 12, 'mandelbox', 'violet', 'Chapel',
    'The corridor in pink and violet: arcs of light like a rose window around the core.') },
  { ...pr('diskont-13-rooftop', 'mandelbox', 13, 'mandelbox', 'ember', 'Rooftop',
    'The top face in blue: a square courtyard in a ring of terraces, amber light in the gaps.') },
  // @release:diskont:end
  // @release:attractors3d:begin (generated from collections/attractors3d.json, edit it there)
  { ...pr('attractors3d-01-tangled', 'attractor3d', 1, 'attractor3d', 'violet', 'Tangled',
    'Six turns of the Aizawa path wound into a tight knot of blue, violet, red and ice tubes, with fine dust around it.') },
  { ...pr('attractors3d-02-ball', 'attractor3d', 2, 'attractor3d', 'violet', 'Ball',
    'Eight copies of the Aizawa path packed into a dense ball, gold strands running through the red.') },
  { ...pr('attractors3d-03-threads', 'attractor3d', 3, 'attractor3d', 'violet', 'Threads',
    'Five tilted Aizawa loops crossing like threads pulled tight, blue on one side and red on the other.') },
  { ...pr('attractors3d-04-quadrant', 'attractor3d', 4, 'attractor3d', 'violet', 'Quadrant',
    'The Three-Scroll path turned four times into a square frame, nested loops around a bright core.') },
  { ...pr('attractors3d-05-pentagon', 'attractor3d', 5, 'attractor3d', 'violet', 'Pentagon',
    'Five-fold Three-Scroll rosette: a pentagon of rings around a glowing centre, dust drifting outward.') },
  { ...pr('attractors3d-06-swirl', 'attractor3d', 6, 'attractor3d', 'violet', 'Swirl',
    'Three Three-Scroll copies tilted into a loose swirl, ice-blue loops sweeping over red.') },
  { ...pr('attractors3d-07-fan', 'attractor3d', 7, 'attractor3d', 'violet', 'Fan',
    'The Four-Wing path turned four times: flat spirals open like a fan, every petal its own colour.') },
  { ...pr('attractors3d-08-star-2', 'attractor3d', 8, 'attractor3d', 'violet', 'Star 2',
    'Five Dadras wings around one point, each one a spiral of grooved tubes.') },
  { ...pr('attractors3d-09-rotator', 'attractor3d', 9, 'attractor3d', 'violet', 'Rotator',
    'The Lorenz butterfly turned six times into a snowflake, its wings open around a dark centre.') },
  { ...pr('attractors3d-10-repetitor', 'attractor3d', 10, 'attractor3d', 'violet', 'Repetitor',
    'Six Halvorsen loops linked in a ring, red and ice tubes passing over and under each other.') },
  { ...pr('attractors3d-11-target', 'attractor3d', 11, 'attractor3d', 'violet', 'Target',
    'Four Chen paths crossed into a sharp diamond, cold blue light at the core.') },
  { ...pr('attractors3d-12-netherworld', 'attractor3d', 12, 'attractor3d', 'violet', 'Netherworld',
    'Inside six turns of the Aizawa path: tubes crossing in every direction, red sweeping through the foreground.') },
  { ...pr('attractors3d-13-point', 'attractor3d', 13, 'attractor3d', 'violet', 'Point',
    'Close up on the dense Aizawa ball, gold strands meeting at one point in the middle.') },
  { ...pr('attractors3d-14-inside', 'attractor3d', 14, 'attractor3d', 'violet', 'Inside',
    'Close up on the tilted Aizawa threads: long straight runs of violet, ice and red.') },
  { ...pr('attractors3d-15-screen', 'attractor3d', 15, 'attractor3d', 'violet', 'Screen',
    'Close up on the square Three-Scroll frame: grooved loops nested inside each other.') },
  { ...pr('attractors3d-16-armour', 'attractor3d', 16, 'attractor3d', 'violet', 'Armour',
    'Close up on the Three-Scroll pentagon: rings of tubes like armour plates around a bright core.') },
  { ...pr('attractors3d-17-triangulate', 'attractor3d', 17, 'attractor3d', 'violet', 'Triangulate',
    'Close up on the three Three-Scroll copies: wide ice and red bands meeting in a triangle.') },
  { ...pr('attractors3d-18-diagonal', 'attractor3d', 18, 'attractor3d', 'violet', 'Diagonal',
    'Close up on the Four-Wing spirals, flat discs of grooved tubes stacked on a diagonal.') },
  { ...pr('attractors3d-19-close', 'attractor3d', 19, 'attractor3d', 'violet', 'Close',
    'Close up on the Dadras wings: violet and pink spirals of tubes folded close together.') },
  { ...pr('attractors3d-20-down-there', 'attractor3d', 20, 'attractor3d', 'violet', 'Down There',
    'Close up on the Lorenz snowflake, looking down into its dark centre.') },
  { ...pr('attractors3d-21-tracks', 'attractor3d', 21, 'attractor3d', 'violet', 'Tracks',
    'Close up on the Halvorsen ring, red tracks of tubes curving through dust.') },
  { ...pr('attractors3d-22-centered', 'attractor3d', 22, 'attractor3d', 'violet', 'Centered',
    'Close up on the Chen diamond, ice and red bands meeting at the bright core.') },
  // @release:attractors3d:end
  // Објекти: particle worlds rendered by explore/kiber/kiber.html (mode=objekat), not by waveform-poster.
  p('stanica', 'object', 8, 'objekat', 'ember', 'Станица', 'Station',
    'Хексагонални свет у плавом сјају, са ћилибарним прстеном прашине и месецима на ивици орбите.',
    'A hexagonal world in blue light, with an amber ring of dust and moons at the edge of its orbit.'),
  p('anomalija', 'object', 10, 'objekat', 'violet', 'Аномалија', 'Anomaly',
    'Неонска планета у прстену магенте, ухваћена у нишан инструмента док сигнал трепери.',
    'A neon planet inside a magenta ring, caught in an instrument\'s reticle while the signal flickers.'),
];

// Print boost per piece (0 = as rendered, up to 1.5); highlights are rolled off so nothing blows out: brightens + saturates the art for paper.
// Already-bright pieces get a light touch; the darkest get the most.
const BOOST = {
  predajnik: 0.35, galaksija: 0.5, 'drvo-signala': 0.85, 'dvojna-zvezda': 0.6, 'dajsonova-sfera': 0.5, supernova: 0.85,
  aurora: 0.6, 'dvostruka-spirala': 0.35, horizont: 0.6, beskonacnost: 0.8, vodopad: 0.5, svila: 0.7,
  metropola: 0.35, 'orbitalni-grad': 0.6, kanjon: 0.45, kula: 0.6, talas: 0.35, ponoc: 0.9,
  'prvi-signal': 0.6, 'tiha-oluja': 0.6, 'severni-signal': 0.85, magla: 0.6, blizanci: 0.7, svitanje: 0.6,
  'nulta-orbita': 0.6, 'prsten-tisine': 0.85, magnetar: 0.7, pomracenje: 1.25, crvotocina: 1.2, oreol: 1.3,
  lorenc: 0.5, aizava: 0.55, tomas: 0.55, halvorsen: 0.5, 'klifordov-veo': 0.6, 'de-zong': 0.75,
  'mandelbrotov-skup': 0.6, 'dolina-morskih-konjica': 0.55, spirala: 0.55, 'mali-mandelbrot': 0.65, vitica: 0.6, 'morska-zvezda': 0.6,
  dvaput: 0.55,
};
for (const x of PRODUCTS) x.boost = BOOST[x.slug] ?? 0.6;

// Colourways offered next to the original (generator ?tone=, see waveform-poster TONES).
// Skipped where the colourway doesn't work: fine ridge meshes turn to haze, thin single lines vanish.
// roza = deep rose ground (2026-10-11); tus = Туш, black ink on white paper (2026-10-21, light rebrand).
// Public product addresses (/poster/<url>/), English for search since 2026-11-02. `slug` stays the internal key
// (images, print files, cart, payments, pixel); the old /poster/<slug>/ addresses forward (astro.config.mjs).
// Maths name for search titles, for pieces whose own name doesn't say it (Filip renamed them 2026-11-14):
// title = "<name> - <sys> Poster", e.g. "Cup - Clifford Attractor Poster".
const SYS = {
  tomas: 'Thomas Attractor', halvorsen: 'Halvorsen Attractor', 'klifordov-veo': 'Clifford Attractor', 'de-zong': 'De Jong Attractor',
  lorenc: 'Lorenz Attractor', aizava: 'Aizawa Attractor', resler: 'Rössler Attractor', sprot: 'Sprott Attractor',
  'cetiri-krila': 'Four-Wing Attractor', dadras: 'Dadras Attractor', cen: 'Chen Attractor', rabinovic: 'Rabinovich-Fabrikant Attractor',
  'mandelbrotov-skup': 'Mandelbrot Set', spirala: 'Mandelbrot Spiral', 'mali-mandelbrot': 'Minibrot', vitica: 'Mandelbrot Tendril',
  snop: 'Hopf Fibration', dvaput: 'Julia Set',
};
for (const x of PRODUCTS) x.sys = SYS[x.slug];

export const URL_SLUG = {
  'predajnik': 'transmitter',
  'galaksija': 'galaxy',
  'drvo-signala': 'signal-tree',
  'dvojna-zvezda': 'binary-star',
  'dajsonova-sfera': 'dyson-sphere',
  'supernova': 'supernova',
  'aurora': 'aurora',
  'dvostruka-spirala': 'double-helix',
  'horizont': 'horizon',
  'beskonacnost': 'infinity',
  'vodopad': 'waterfall',
  'svila': 'silk',
  'metropola': 'metropolis',
  'orbitalni-grad': 'orbital-city',
  'kanjon': 'canyon',
  'kula': 'tower',
  'talas': 'wave',
  'ponoc': 'midnight',
  'lorenc': 'lorenz-attractor',
  'aizava': 'aizawa-attractor',
  'tomas': 'thomas-attractor',
  'halvorsen': 'halvorsen-attractor',
  'klifordov-veo': 'clifford-attractor',
  'de-zong': 'de-jong-attractor',
  'resler': 'rossler-attractor',
  'cen': 'chen-attractor',
  'dadras': 'dadras-attractor',
  'sprot': 'sprott-attractor',
  'rabinovic': 'rabinovich-attractor',
  'cetiri-krila': 'four-wing-attractor',
  'mandelbrotov-skup': 'mandelbrot-set',
  'dolina-morskih-konjica': 'seahorse-valley',
  dvaput: 'twice-julia-set',
  'spirala': 'mandelbrot-spiral',
  'mali-mandelbrot': 'minibrot',
  'vitica': 'mandelbrot-tendril',
  'morska-zvezda': 'mandelbrot-starfish',
  'prvi-signal': 'first-signal',
  'tiha-oluja': 'silent-storm',
  'severni-signal': 'northern-signal',
  'magla': 'fog',
  'blizanci': 'twin-peaks',
  'svitanje': 'dawn',
  'nulta-orbita': 'orbit-zero',
  'prsten-tisine': 'ring-of-silence',
  'magnetar': 'magnetar',
  'pomracenje': 'eclipse',
  'crvotocina': 'wormhole',
  'oreol': 'halo',
  'snop': 'hopf-fibration',
  'dvojstvo': 'duality',
  'vrtlog': 'vortex',
  'caura': 'cocoon',
  'perje': 'feathers',
  'dim': 'smoke',
  'ruza': 'rose',
  'vetrenjaca': 'pinwheel',
  'stanica': 'station',
  'anomalija': 'anomaly',
  'chaos-1': 'flamingo-double-pendulum',
  'chaos-2': 'watercolor-double-pendulum',
  'chaos-3': 'brushstroke-double-pendulum',
  'inversion-1': 'flower-circle-inversion',
  'inversion-2': 'eternity-circle-inversion',
  'inversion-3': 'holes-circle-inversion',
  // @release:diskont:begin (generated from collections/diskont.json, edit it there)
  'diskont-01-diskont': 'diskont-mandelbox',
  'diskont-02-plaza': 'plaza-mandelbox',
  'diskont-03-furnace': 'furnace-mandelbox',
  'diskont-04-portal': 'portal-mandelbox',
  'diskont-05-orchid': 'orchid-mandelbox',
  'diskont-06-altar': 'altar-mandelbox',
  'diskont-07-hallway': 'hallway-mandelbox',
  'diskont-08-coral': 'coral-mandelbox',
  'diskont-09-vault': 'vault-mandelbox',
  'diskont-10-ember': 'ember-mandelbox',
  'diskont-11-basement': 'basement-mandelbox',
  'diskont-12-chapel': 'chapel-mandelbox',
  'diskont-13-rooftop': 'rooftop-mandelbox',
  // @release:diskont:end
  // @release:attractors3d:begin (generated from collections/attractors3d.json, edit it there)
  'attractors3d-01-tangled': 'tangled-3d-attractor',
  'attractors3d-02-ball': 'ball-3d-attractor',
  'attractors3d-03-threads': 'threads-3d-attractor',
  'attractors3d-04-quadrant': 'quadrant-3d-attractor',
  'attractors3d-05-pentagon': 'pentagon-3d-attractor',
  'attractors3d-06-swirl': 'swirl-3d-attractor',
  'attractors3d-07-fan': 'fan-3d-attractor',
  'attractors3d-08-star-2': 'star-2-3d-attractor',
  'attractors3d-09-rotator': 'rotator-3d-attractor',
  'attractors3d-10-repetitor': 'repetitor-3d-attractor',
  'attractors3d-11-target': 'target-3d-attractor',
  'attractors3d-12-netherworld': 'netherworld-3d-attractor',
  'attractors3d-13-point': 'point-3d-attractor',
  'attractors3d-14-inside': 'inside-3d-attractor',
  'attractors3d-15-screen': 'screen-3d-attractor',
  'attractors3d-16-armour': 'armour-3d-attractor',
  'attractors3d-17-triangulate': 'triangulate-3d-attractor',
  'attractors3d-18-diagonal': 'diagonal-3d-attractor',
  'attractors3d-19-close': 'close-3d-attractor',
  'attractors3d-20-down-there': 'down-there-3d-attractor',
  'attractors3d-21-tracks': 'tracks-3d-attractor',
  'attractors3d-22-centered': 'centered-3d-attractor',
  // @release:attractors3d:end
};
// Sizes per piece: set x.sizes = ['30x40'] on a piece that only has print files in some sizes (none now;
// Diskont got its 45x60 files 2026-11-23). Without it a piece gets every size in FORMAT_SIZES.
for (const x of PRODUCTS) x.url = URL_SLUG[x.slug] ?? x.slug; // new piece without an entry: its key is the address

export const TONES = ['roza', 'tus'];
const NO_TONE = {
  roza: ['chaos-1', 'chaos-2', 'chaos-3', 'inversion-1', 'inversion-2', 'inversion-3', 'resler', 'cen', 'dadras', 'sprot', 'rabinovic', 'cetiri-krila', 'snop', 'dvojstvo', 'vrtlog', 'caura', 'perje', 'dim', 'ruza', 'vetrenjaca', 'stanica', 'anomalija', 'prvi-signal', 'tiha-oluja', 'severni-signal', 'magla', 'de-zong', 'crvotocina'],
  tus: ['chaos-1', 'chaos-2', 'chaos-3', 'inversion-1', 'inversion-2', 'inversion-3', 'magla', 'nulta-orbita', 'pomracenje', 'oreol', 'crvotocina'], // weak on white paper (Filip 2026-10-21)
};
// Pieces rendered outside the generator (pre: true) have no Rose / Ink colourways.
for (const x of PRODUCTS) x.tones = x.pre ? [] : TONES.filter((t) => !NO_TONE[t].includes(x.slug));
// Image file key for a product in a colourway ('' = original).
export const imgKey = (slug, tone) => (tone ? `${slug}-${tone}` : slug);

// Display order within a series (overrides definition order).
const ORDER = {
  attractor: ['tomas', 'halvorsen', 'klifordov-veo', 'de-zong', 'lorenc', 'aizava', 'resler', 'sprot', 'cetiri-krila', 'dadras', 'cen', 'rabinovic'],
};
// Which 4 pieces the homepage shows per series (default: the first 4).
const HOME_PICKS = {
  mandelbrot: ['dolina-morskih-konjica', 'vitica', 'spirala', 'morska-zvezda'],
};
// Pieces that have sold (Filip 2026-12-08: first website sale): a Bestseller tag on the card, first in their series on
// the homepage and on /collection/, and their series moves up on the homepage right after LATEST and SECOND.
export const BESTSELLERS = ['dolina-morskih-konjica'];
// /collection/ all-works view shows this many per series until a filter is used or "Show all" is pressed (Filip 2026-12-08).
export const COLLECTION_PER_SERIES = 2;

export const productsBySeries = (key) => {
  const list = PRODUCTS.filter((x) => x.style === key);
  const order = ORDER[key];
  return order ? [...list].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug)) : list;
};
export const homePicks = (key) => (HOME_PICKS[key] ? HOME_PICKS[key].map(findProduct) : productsBySeries(key).slice(0, 4));
export const seriesOf = (product) => SERIES.find((s) => s.key === product.style);
export const findProduct = (slug) => PRODUCTS.find((x) => x.slug === slug);
export const findByUrl = (url) => PRODUCTS.find((x) => x.url === url);
export const pad = (n) => String(n).padStart(5, '0');

// Newest collection (release/web-codegen.mjs writes it from collections/*.json): featured in the home hero, first in the
// home series list, the collection page and the menu. null = nothing featured.
export const LATEST = {"key":"attractor3d","slug":"strange-attractors-3d","name":"Strange Attractors 3D","released":"2026-12-03","pieces":["attractors3d-05-pentagon","attractors3d-09-rotator","attractors3d-16-armour","attractors3d-08-star-2","attractors3d-20-down-there","attractors3d-14-inside"]}; // @release:latest
// Second highlight on the homepage, right after LATEST (hand-set, Filip 2026-12-03): the hero's tilted framed print
// and second place in the home series list. Series key, or null.
export const SECOND = 'mandelbox';
