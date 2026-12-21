---
layout: "blog-post"
title: "Classic and historical papers"
description: "Cleaned up, searchable PDFs of classic papers that are hard to get a good copy of."
date: 2026-12-17
numberHeaders: false
floating_toc: true
referenceFile: "classic-papers"
---

[[toc]]

Some classic scientific papers are surprisingly hard to get a good copy of. Sometimes they're buried in scans of entire volumes, stuck behind a paywall, or only around as a bad photocopy. I don't think they should be, so I'm sharing some here as cleaned up, searchable PDFs. The idea comes from Geoff Vallis's nice collection of [Classic GFD Papers](https://empslocal.ex.ac.uk/people/staff/gv219/classics.d/).

## The Southern Ocean

[[reference:deacon1933]]

In the 1920s and 30s the [Discovery Investigations](https://en.wikipedia.org/wiki/Discovery_Investigations) sent some British research ships to the Southern Ocean to learn enough about whales to manage the whaling industry. They measured a lot of seawater along the way. [George Deacon](https://en.wikipedia.org/wiki/George_Deacon) signed up as a chemist in 1927 and made sense of it in three reports.

The first report sorts the surface of the South Atlantic into four kinds of water (Antarctic, sub-Antarctic, sub-tropical, and tropical) and works out where each one comes from and where it goes. The border between the first two is usually very sharp. As one ship sailed south across it, the thermograph drew a sudden drop from 3.2 to −0.2 °C. Others had called this border the Meinardus Line or the Oceanic Polar Front. Deacon called it the [Antarctic Convergence](https://en.wikipedia.org/wiki/Antarctic_Convergence).

::: figure centered width-50
![Two thermograph traces, each with a sudden drop in sea surface temperature.](/assets/blog/classic-papers/deacon-1933-fig-10-thermographs.png)

Sea surface temperature (in °C) recorded while crossing the Antarctic Convergence (left) and the subtropical convergence (right). Figure 10 of @citet[deacon1933].
:::

The Antarctic water sinks at the convergence and spreads north at depth. Deacon noticed that its oxygen and salinity go up and down along the way. Each cycle is a year's worth of water, so he could use their spacing to estimate that it takes about 4½ years to get from the Antarctic Convergence to the Equator.

[[reference:deacon1937a]]

In 1932 and 1933 the [_Discovery II_](https://en.wikipedia.org/wiki/RRS_Discovery_II) sailed all the way around Antarctica, doing the whole Indian and Pacific side of it in winter. This report uses those observations to describe the entire Southern Ocean with 19 sections of temperature, salinity, and oxygen. Deacon found the same overturning all the way around. Warm deep water flows south and climbs over the cold bottom water flowing north, and the place where it climbs steeply sets where the Antarctic Convergence is. The overturning cell that shows up in ocean models around here is now called the Deacon cell @citep[marshall2012].

He also argued that the [bottom water](https://en.wikipedia.org/wiki/Antarctic_bottom_water) comes from the Weddell Sea, not from all around Antarctica like most people thought. We now know of a few more sources: the Ross Sea, the Adélie Coast, and Cape Darnley @citep[silvano2023]. His map of the bottom water is the last of 44 plates, which are why this PDF is 18 MB.

::: figure centered width-50
![Map of the Southern Ocean with the coldest bottom water in dark blue, spreading east from the Weddell Sea](/assets/blog/classic-papers/deacon-1937-plate-44-bottom-water.jpg)

Potential temperature of the bottom water where the ocean is deeper than 4000 m. The coldest bottom water is in dark blue, spreading east from the Weddell Sea. Plate XLIV of @citet[deacon1937a].
:::

[[reference:deacon1937b]]

This one is about a method that didn't quite work. If you know the density of the water then you can map the height of a pressure surface and read the currents off it, a bit like reading the wind off a weather map. Deacon made the first of these maps to go all the way around the Southern Ocean. They show the strong flow to the east, but not the flow to the north and south that he could see in the temperature and salinity. He concluded that the method "does not give a true picture of the currents" here. Then he printed the data from all 113 stations in the hope that "the problem would interest more skilful workers."[^pencil] We now know why: with no land in the way, the pressure can't be higher on one side of the Southern Ocean than the other all the way round, so the flow to the north and south isn't geostrophic. The westerly winds drive the surface water north, and the deep water comes south below the tops of the ridges and in eddies @citep[marshall2012].

[^pencil]: At least one person took him up on it! The copy at Woods Hole has pencil notes next to the tables, signed "HS" and dated what looks like 1959. They're a reminder that Deacon's tables use a reference density of σ<sub>t</sub> = 28 instead of the usual salinity of 35 ‰, and what to add to the dynamic depth anomalies to convert them: 0.0240, 0.0477, 0.0715, 0.0953, and 0.1190 dynamic metres at 200, 400, 600, 800, and 1000 decibars. They could be [Henry Stommel's](https://en.wikipedia.org/wiki/Henry_Stommel) since he worked there at the time, but that's only a guess. They've been cleaned out of the PDF here but you can see them in [the scan](https://archive.org/details/discoveryreports15inst/page/145/mode/1up).

::: figure centered width-50
![Contour map around Antarctica with the contours bunched together in a ring](/assets/blog/classic-papers/deacon-1937-note-fig-1-dynamic-topography.png)

Height of the sea surface relative to the 3000 decibar surface, in dynamic metres. Figure 1 of @citet[deacon1937b].
:::

## Ocean modelling

[[reference:flather1976]]

If you've run a regional ocean model you've probably used a Flather boundary condition. The original paper has been cited over 1,000 times but I couldn't find a copy of it online anywhere, probably because it's in an obscure volume of conference proceedings, so here it is.

A regional ocean model's domain ends in open water, where it has to let the tide in and its own waves out. In a hydrostatic model, surface waves travel at $c = \sqrt{gh}$ in water of depth $h$ where $g$ is the gravitational acceleration, and move the whole column together. So Flather's condition sets $U_n$, the depth-averaged current normal to the boundary (positive outward):

```math
U_n = \hat{U}_n + \frac{c}{h} \left( \zeta - \hat{\zeta} \right)
```

Here $\zeta$ is the sea surface height and the hats mark what you prescribe, like the tide. If the heights match you get the prescribed current. Any mismatch gets the current of an outgoing wave of that height, so it leaves instead of bouncing back @citep[carter2007].

Flather wanted to forecast storm surges in the North Sea. In shallow water they interact with the tides, so the model had to get those right first. Prescribing just the height of the Atlantic tide gave unrealistically large currents, probably from small errors in it. The real currents were largely unknown, so Flather started with $\hat{U}_n = 0$ and fed the model's own currents back in until they settled.

::: figure centered width-50
![Map of the seas around the British Isles divided into a grid of boxes, with a staircase edge through the Atlantic from Brittany to Norway](/assets/blog/classic-papers/flather-1976-fig-1-grid.png)

The model's grid. Thick edges are coast, and the thin staircase from Brittany to Norway is the main open boundary. Dashed lines are 100 fathoms (183 m) deep. Figure 1 of @citet[flather1976].
:::

## Fluid mechanics

[[reference:archimedes1897]]

The first known work on hydrostatics. [Archimedes](https://en.wikipedia.org/wiki/Archimedes) probably wrote it late in life, so not long before he was killed in 212 BC at the [Siege of Syracuse](https://en.wikipedia.org/wiki/Siege_of_Syracuse_(213%E2%80%93212_BC)) during the [Second Punic War](https://en.wikipedia.org/wiki/Second_Punic_War). Book I starts from one postulate: in a fluid, the part that's pressed less gets pushed along by the part that's pressed more. From that he proves that the surface of a fluid at rest is a sphere around the centre of the Earth, and then [his principle](https://en.wikipedia.org/wiki/Archimedes%27_principle): a solid that sinks will be "lighter than its true weight by the weight of the fluid displaced."

Book II is much harder. It takes a slice of a paraboloid, floats it at a tilt, and works out whether it will right itself. The answer depends on its proportions and its density, and the last proposition goes through five cases. It's a stability analysis of something like a ship's hull, about 2,000 years before anyone did one for ships.

::: figure centered width-50
![A parabola tilted to one side and cut off by a straight line, with a horizontal line across it for the surface of the fluid](/assets/blog/classic-papers/archimedes-1897-book-ii-prop-2-floating-paraboloid.png)

A paraboloid floating at a tilt, with the surface of the fluid along QQ′. C is its centre of gravity and F that of the part under the surface. Book II, Proposition 2 of @citet[archimedes1897].
:::

To get there he needs the volume of such a slice and where its centre of gravity is. We'd now find both with an integral. Archimedes found them by cutting the solid into thin slices and adding them up, about 1,900 years before Newton and Leibniz. The volume is proved in another of his works, [_On Conoids and Spheroids_](https://en.wikipedia.org/wiki/On_Conoids_and_Spheroids).

This is [Thomas Heath's](https://en.wikipedia.org/wiki/Thomas_Heath_(classicist)) edition from 1897, which puts the proofs into modern notation and adds notes. The original Greek was lost, and the work survived only in the Latin translation that [William of Moerbeke](https://en.wikipedia.org/wiki/William_of_Moerbeke) made in 1269, so that's what Heath had to work from. A footnote says the centre of gravity must have been worked out "in some treatise now lost."

Both turned up nine years later in the [Archimedes Palimpsest](https://en.wikipedia.org/wiki/Archimedes_Palimpsest): a good part of the Greek of this work, and [_The Method_](https://en.wikipedia.org/wiki/The_Method_of_Mechanical_Theorems), which has the missing proof. Parchment was costly to make, so old books got reused. In 1229 a priest scraped the ink off a 10th-century copy of Archimedes and wrote a prayer book over it. Most of the erased text has since been read under ultraviolet light, and four pages that a forger had painted over were read with X-rays from the [Stanford Synchrotron Radiation Lightsource](https://en.wikipedia.org/wiki/Stanford_Synchrotron_Radiation_Lightsource), which make the iron in the old ink glow.

## Time series

[[reference:henderson1916]]

"Graduation" is what actuaries called smoothing. The simplest way to smooth a time series is a moving average, but it flattens the peaks and fills in the troughs. In just six pages [Robert Henderson](https://en.wikipedia.org/wiki/Robert_Henderson_(mathematician)) works out the smoothest set of weights that leaves any cubic polynomial untouched, where smoothest means the smallest sum of squared third differences. For a window of $2n+1$ points the weights are

```math
V_x = (h + kx^2) \left[(n+1)^2 - x^2\right] \left[(n+2)^2 - x^2\right] \left[(n+3)^2 - x^2\right]
```

for $x$ from $-n$ to $n$, with $h$ and $k$ chosen so that cubics come out unchanged. People still use it over a century later. Henderson moving averages estimate the trend in the X-11 family of seasonal adjustment programs @citep[findley1998].

[[reference:macaulay1931]]

[Frederick Macaulay](https://en.wikipedia.org/wiki/Frederick_Macaulay) is better known for [bond duration](https://en.wikipedia.org/wiki/Duration_(finance)), but to study interest rates he first had to smooth them, and what he learned grew into this "little book". His favourite set of weights is 43 months long. It follows the peaks and troughs that a 12-month moving average flattens, but it's made out of simple moving totals, so it "can easily be followed by any computer" (a person, back then).

::: figure centered width-80
![A jagged line of monthly interest rates from 1886 to 1893, with a smooth solid curve and a flatter dashed curve running through it](/assets/blog/classic-papers/macaulay-1931-chart-iv-call-money-rates.png)

Interest on loans to stockbrokers in New York (thin), smoothed with a 12-month moving average (dashed) and with Macaulay's 43-month weights (solid). Chart IV of @citet[macaulay1931].
:::

He warns that the ends of a smoothed curve can't be trusted. If they could "we should have the philosopher's stone which turns all things to gold." The first appendix also has his quick way of finding seasonal fluctuations: subtract a 12-month moving average, then average what's left for each month. That's still taught as classical decomposition.

## Propagation of errors

[[reference:birge1939]]

[[reference:ku1966]]

If you've ever written a lab report you've probably used the formula for the [propagation of errors](https://en.wikipedia.org/wiki/Propagation_of_uncertainty). If you calculate $f$ from measurements of $x$ and $y$ then its error is

```math
\sigma_f^2 = \left( \frac{\partial f}{\partial x} \right)^2 \sigma_x^2 + \left( \frac{\partial f}{\partial y} \right)^2 \sigma_y^2
```

but only if the errors in $x$ and $y$ are independent, which is easy to get wrong. [Raymond Birge's](https://en.wikipedia.org/wiki/Raymond_Thayer_Birge) simplest example is doubling a measurement. Treat $2x$ as the sum of two separate measurements and you get an error that's $\sqrt{2}$ times too small. Even he slipped up: a footnote admits that the error he'd published for one of the physical constants was itself wrong.

Ku opens 27 years later with Birge's complaint that people "frequently use the theory incorrectly" and says it "still sounds fitting today." People kept asking the National Bureau of Standards (now [NIST](https://en.wikipedia.org/wiki/National_Institute_of_Standards_and_Technology)) about it, so this was their answer. It adds the extra term you need when the errors are correlated, and a table of ready-made formulas.

::: figure centered width-80
![Table of fourteen functions of two measured averages, each with a formula for its variance and some with an extra term for correlated errors](/assets/blog/classic-papers/ku-1966-table-1-formulas.png)

The variance of some common functions $\hat{w}$ of the averages $\bar{x}$ and $\bar{y}$, given their standard errors $s$. Table 1 of @citet[ku1966].
:::

## Coulomb explosion imaging

[[reference:dalitz1953]]

[[reference:dalitz1954]]

By 1953 people had seen about fourteen τ-mesons[^tau] break up into three pions in photographic emulsions. To make sense of them [Richard Dalitz](https://en.wikipedia.org/wiki/Richard_Dalitz) drew an equilateral triangle and put a dot in it for every decay, so that the distance to each side is the energy of one of the pions. Every possible decay lands in the circle inside the triangle, and if nothing special is going on then the dots spread out evenly. So any clumping tells you something about the particle that broke up. His 13 decays didn't show any yet. He called it a phase space plot but now it's called a [Dalitz plot](https://en.wikipedia.org/wiki/Dalitz_plot).

[^tau]: Not to be confused with the τ lepton, which wasn't found until 1975. The τ mesons in these papers turned out to just be positive kaons, K⁺.

::: figure centered width-80
![An equilateral triangle with a circle inside it, next to a wedge of the circle with 29 dots](/assets/blog/classic-papers/dalitz-1953-fig-1-and-1954-fig-4.png)

Left: the original Dalitz plot, Figure 1 of @citet[dalitz1953]. Right: the 29 decays seen by 1954, Figure 4 of @citet[dalitz1954]. Swapping two pions mirrors a dot across an altitude, so when you can't tell them apart every decay can be folded into the wedge AOB. The dots are spread evenly, which fits a spin-0 τ.
:::

The second paper looks at decays where the charges of the pions were known. A few have a slow π⁻, which hints that the τ has even spin and odd parity. This was a problem because the θ-meson looked like the exact same particle, but it broke up into two pions, which a particle with even spin and odd parity can't do. This became the τ–θ puzzle. The way out was @citet[lee1956] asking whether the weak force conserves parity at all. It turns out it doesn't.

Dalitz plots are useful for anything that breaks into three pieces. They can be used to see how [OCS](https://en.wikipedia.org/wiki/Carbonyl_sulfide) molecules fly apart after getting hit by a laser or an X-ray @citep[ramadhan2016].

## Ancient mathematics

[[reference:scott1927]]

[[reference:glanville1927]]

The [Egyptian Mathematical Leather Roll](https://en.wikipedia.org/wiki/Egyptian_Mathematical_Leather_Roll) came to the British Museum in 1864 along with the [Rhind Mathematical Papyrus](https://en.wikipedia.org/wiki/Rhind_Mathematical_Papyrus), then sat rolled up for over 60 years because the leather was too brittle to unroll. In 1927 the museum's chemist [Alexander Scott](https://en.wikipedia.org/wiki/Alexander_Scott_(chemist)) brushed it with celluloid dissolved in amyl acetate and acetone, then stuck it to a strip of muslin with a stronger solution, which shrank as it dried and pulled the roll open in one piece. The first paper is his two-page account of it.

::: figure centered width-50
![A crumpled roll of leather next to a ruler, and the same roll flattened out with four columns of writing on it](/assets/blog/classic-papers/scott-1927-plate-34-before-and-after.jpg)

The leather roll before and after it was unrolled. Plate XXXIV of @citet[scott1927].
:::

People had hoped for an explanation of the hard parts of the Rhind Papyrus. Instead, what they got was 26 sums of unit fractions, like 1/10 + 1/40 = 1/8, written out twice. In the second paper [Stephen Glanville](https://en.wikipedia.org/wiki/Stephen_Glanville) transcribes and translates all of it, mistakes included. Apparently the scribe copied the errors in the first copy into the second. He argues that it's a reference table copied out of a textbook, "a handy table for popular use."

In my MSc thesis I called the roll perhaps the first complete lookup table,[^sumerian] before using one to work out the shapes of molecules @citep[ramadhan2017, p. 42].

[^sumerian]: There are older tables though, like a [Sumerian one of squares](https://www.historyofinformation.com/detail.php?id=1359) from around 2600 BC.

## References

[[bibliography]]
