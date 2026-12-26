# Daily guide queue

The daily job takes the first unchecked line, writes that guide, publishes it and checks the line with the date and the URL.
Format: slug | target searches (Etsy tag where it came from) | pieces to show (product slugs) | angle.
Rules: one guide = one search intent. Never write a topic an existing guide already answers (see `GUIDES` in src/data/guides.ts). Skip a line (mark `SKIPPED: reason`) if its pieces no longer exist or the angle would repeat another guide.
Claude may add new lines at the end from Search Console queries (positions 5-30 with impressions and no matching page).

## Queue
- [x] sound-wave-art | sound wave art, spectrogram, music wall art, gift for musician (Etsy) | tiha-oluja, nulta-orbita, metropola | waveform vs spectrogram, harmonics, envelope - DONE 2026-11-14 https://rezonanca.art/guide/sound-wave-art/
- [x] clifford-attractor | clifford attractor, clifford attractor equation, strange attractor (Etsy) | klifordov-veo, de-zong | the two-line map, what a b c d do, link to /play/ to try it live (Show HN 17-18 Nov) - DONE 2026-11-14 https://rezonanca.art/guide/clifford-attractor/
- [x] double-pendulum | double pendulum, double pendulum chaos, chaos theory art (Etsy) | chaos-1, chaos-2, chaos-3 | why two linked pendulums are chaotic, the equations, sensitivity to start; series has no guide yet, use series: 'chaos' - DONE 2026-11-15 https://rezonanca.art/guide/double-pendulum/
- [x] lorenz-attractor | lorenz attractor, lorenz system equations, butterfly effect | lorenc | sigma rho beta, what each does, how it is plotted; deeper than the strange attractor guide section - DONE 2026-11-16 https://rezonanca.art/guide/lorenz-attractor/
- [x] algorithmic-art | algorithmic art (Etsy), algorithmic art history, art made with code | drvo-signala, aurora, metropola | Vera Molnar, Frieder Nake, Manfred Mohr, plotters; what an algorithm adds; never say "generative" - DONE 2026-11-17 https://rezonanca.art/guide/algorithmic-art/
- [x] gifts-for-programmers | gift for programmer (Etsy), gifts for software engineers, gifts for developers | klifordov-veo, drvo-signala, metropola, lorenc | art whose code is printed on the product page; desk and office angle; different from math-gifts (which covers mathematicians broadly), link to it - DONE 2026-11-18 https://rezonanca.art/guide/gifts-for-programmers/
- [x] circle-inversion | circle inversion, inversion geometry art | inversion-1, inversion-2, inversion-3 | what inverting in a circle does, lines to circles; series has no guide yet, use series: 'inversion' - DONE 2026-11-20 https://rezonanca.art/guide/circle-inversion/
- [x] chaos-theory-art | chaos theory art (Etsy), chaos theory poster, chaos art | lorenc, chaos-1, tomas | what makes art "chaotic" in the maths sense, three kinds of chaos we draw (flows, maps, pendulum); link to the strange attractor guide for theory - DONE 2026-11-21 https://rezonanca.art/guide/chaos-theory-art/
- [x] julia-set | julia set, julia set vs mandelbrot set | mandelbrotov-skup, dolina-morskih-konjica | fixed c vs varying c, the map between them - DONE 2026-11-22 https://rezonanca.art/guide/julia-set/
- [x] fractal-dimension | fractal dimension, box counting dimension | vitica, lorenc, perje | how a shape can have dimension 1.26 or 2.06, box counting - DONE 2026-11-23 https://rezonanca.art/guide/fractal-dimension/
- [x] fractals-in-nature | fractals in nature, fractal patterns in nature, fractal examples (fractal = top search on Google and Etsy) | perje, vitica, dolina-morskih-konjica, drvo-signala | ferns, coastlines, lightning, broccoli, rivers; what makes them fractal; how our prints use the same rules - DONE 2026-11-24 https://rezonanca.art/guide/fractals-in-nature/
- [x] seahorse-valley | seahorse valley mandelbrot | dolina-morskih-konjica | where it is, coordinates, why spirals form - DONE 2026-11-25 https://rezonanca.art/guide/seahorse-valley/
- [-] chaos-game | chaos game, sierpinski triangle chaos game | perje, dim | random jumps that draw a fractal; leads into fractal flames guide - SKIPPED 2026-11-26: the what-is-a-fractal-flame guide is titled 'The Chaos Game Explained' and already covers the chaos game, Sierpinski triangle and IFS
- [x] mandelbrot-zoom | mandelbrot zoom, deep zoom mandelbrot, infinite zoom | spirala, mali-mandelbrot, morska-zvezda | how deep zooms work, precision limits, why the detail never ends - DONE 2026-11-26 https://rezonanca.art/guide/mandelbrot-zoom/
- [x] barnsley-fern | barnsley fern, iterated function system | perje, ruza | four affine maps draw a fern - DONE 2026-11-27 https://rezonanca.art/guide/barnsley-fern/
- [x] mandelbox | mandelbox, mandelbox fractal, mandelbox formula, 3d fractal | diskont pieces (series slug mandelbox in src/data/products.js) | box fold + sphere fold + scale, what the scale parameter does, why it is a 3D fractal, how it differs from the Mandelbrot set; link to /journal/mandelbox/ (how the prints were made) and the Diskont collection; also the landing page for Reddit fractal posts. Never name any software, say 'one shader'. - DONE 2026-11-28 https://rezonanca.art/guide/mandelbox/
- [x] koch-snowflake | koch snowflake | vitica | the first fractal curve, perimeter vs area - DONE 2026-11-29 https://rezonanca.art/guide/koch-snowflake/
- [x] complex-numbers-mandelbrot | complex numbers explained, complex plane | mandelbrotov-skup, spirala | the arithmetic behind z² + c - DONE 2026-11-30 https://rezonanca.art/guide/complex-numbers-mandelbrot/
- [x] benoit-mandelbrot | benoit mandelbrot | mandelbrotov-skup | life, IBM, the 1982 book - DONE 2026-12-02 https://rezonanca.art/guide/benoit-mandelbrot/
- [x] flow-field-art | flow field art (Etsy), flow field, vector field art | aurora, svila, vodopad | vector field, particles following it, noise-driven fields; link to Perlin noise guide - DONE 2026-12-03 https://rezonanca.art/guide/flow-field-art/
- [x] de-jong-attractor | peter de jong attractor, de jong attractor | de-zong, klifordov-veo | the map, parameters, how it differs from Clifford - DONE 2026-12-04 https://rezonanca.art/guide/de-jong-attractor/
- [x] physics-posters | physics poster (Etsy), physics wall art, physics art | lorenc, chaos-1, snop, metropola | real physics behind each: convection, pendulum, 3-sphere, sound - DONE 2026-12-05 https://rezonanca.art/guide/physics-posters/
- [x] cyberpunk-wall-art | cyberpunk art, cyberpunk city (Etsy), cyberpunk wall art | metropola, orbitalni-grad, ponoc, predajnik, galaksija | neon on dark, city skylines from spectrograms; how to style a room - DONE 2026-12-06 https://rezonanca.art/guide/cyberpunk-wall-art/
- [x] butterfly-effect | butterfly effect, butterfly effect meaning, butterfly effect chaos | lorenc, chaos-2 | Lorenz 1972 talk, sensitivity, Lyapunov in plain words, misconceptions - DONE 2026-12-07 https://rezonanca.art/guide/butterfly-effect/
- [x] aizawa-attractor | aizawa attractor, aizawa attractor equations | aizava | the six parameters, sphere-with-tube shape - DONE 2026-12-08 https://rezonanca.art/guide/aizawa-attractor/
- [x] math-wall-art | math wall art, math poster (Etsy), math art print (Etsy) | brot (mandelbrotov-skup), lorenc, snop, perje | choosing maths art for a home or office: which kinds, sizes, colours - DONE 2026-12-09 https://rezonanca.art/guide/math-wall-art/
- [x] recursive-art | recursive art (Etsy), recursion art, L-system | drvo-signala, predajnik, galaksija | Lindenmayer rules, recursion explained with one rule; series structure - DONE 2026-12-11 https://rezonanca.art/guide/recursive-art/
- [x] abstract-line-art | abstract line art (Etsy), line art poster (Etsy), abstract line art print | aurora, dvostruka-spirala, beskonacnost, horizont | lines from equations, why thin lines read as light - DONE 2026-12-12 https://rezonanca.art/guide/abstract-line-art/
- [x] gifts-for-physicists | gift for physicist (Etsy), gifts for physics teachers | lorenc, chaos-1, snop, metropola | gift angle only, link physics-posters + math-gifts - DONE 2026-12-13 https://rezonanca.art/guide/gifts-for-physicists/
- [x] thomas-attractor | thomas attractor, thomas cyclically symmetric attractor | tomas | René Thomas, b parameter, labyrinth chaos - DONE 2026-12-15 https://rezonanca.art/guide/thomas-attractor/
- [x] space-wall-art | space wall art (Etsy), sci fi wall art (Etsy), sci fi poster | stanica, anomalija, supernova, dvojna-zvezda, crvotocina | sci-fi and space drawn from maths, not photos - DONE 2026-12-16 https://rezonanca.art/guide/space-wall-art/
- [x] dark-wall-art | dark wall art (Etsy), dark aesthetic wall art | ponoc, lorenc, dim, oreol | why dark grounds make glowing lines work; styling a dark wall - DONE 2026-12-17 https://rezonanca.art/guide/dark-wall-art/
- [x] halvorsen-attractor | halvorsen attractor | halvorsen | the cyclic equations, three-lobed shape - DONE 2026-12-18 https://rezonanca.art/guide/halvorsen-attractor/
- [x] lyapunov-exponent | lyapunov exponent, lyapunov exponent explained | lorenc, tomas | how we measure it while drawing, numbers from src/data/math - DONE 2026-12-19 https://rezonanca.art/guide/lyapunov-exponent/
- [x] rossler-attractor | rossler attractor | resler | simplest chaotic flow, one nonlinear term - DONE 2026-12-20 https://rezonanca.art/guide/rossler-attractor/
- [x] office-wall-art | office wall art (Etsy), home office art | metropola, lorenc, svila | art for desks and video calls, size by wall - DONE 2026-12-21 https://rezonanca.art/guide/office-wall-art/
- [x] four-dimensional-art | 4d art, 4d geometry art, 3-sphere | snop, dvojstvo, vrtlog, caura | seeing 4D through projections; link Hopf guide - DONE 2026-12-22 https://rezonanca.art/guide/four-dimensional-art/
- [x] stereographic-projection | stereographic projection | snop, inversion-2 | the projection that maps a sphere to a plane, used in Hopf and inversion - DONE 2026-12-23 https://rezonanca.art/guide/stereographic-projection/
- [x] fourier-transform | fourier transform explained, fourier series | metropola, tiha-oluja | sine waves adding up; link sound-wave-art - DONE 2026-12-24 https://rezonanca.art/guide/fourier-transform/
- [x] edward-lorenz | edward lorenz | lorenc | the man, the 1963 paper, the rounding error story - DONE 2026-12-25 https://rezonanca.art/guide/edward-lorenz/
- [x] chen-attractor | chen attractor | cen | dual of Lorenz - DONE 2026-12-26 https://rezonanca.art/guide/chen-attractor/
- [ ] dadras-attractor | dadras attractor | dadras | (Search Console query, position 7)
- [ ] sprott-attractor | sprott attractor | sprot | Sprott's search for the simplest chaotic flows
- [ ] rabinovich-fabrikant | rabinovich fabrikant equations | rabinovic | plasma waves model
- [ ] four-wing-attractor | four wing attractor | cetiri-krila | four-scroll chaos
- [ ] runge-kutta | runge kutta method explained, rk4 | lorenc, tomas | how we follow a path accurately; coder audience
- [ ] poster-size-guide | poster sizes, what size poster for wall | any 4 bestsellers | our sizes in cm and inches, wall width rules; sizes from src/config.ts only
- [ ] gifts-for-musicians | gift for musician (Etsy) | tiha-oluja, nulta-orbita, metropola | gift angle; link sound-wave-art
- [ ] gifts-for-engineers | gift for engineer (Etsy) | metropola, drvo-signala, lorenc | gift angle; link math-gifts
