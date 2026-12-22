---
title: "Classic papers in oceanography"
topic: "Oceanography"
description: "Cleaned up, searchable PDFs of classic papers in oceanography that are hard to get a good copy of."
date: 2026-12-17
order: 1
floating_toc: true
referenceFile: "classic-papers/oceanography"
---

[[toc]]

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

## References

[[bibliography]]
