---
title: "Classic papers in physics"
topic: "Physics"
description: "Cleaned up, searchable PDFs of classic papers in physics that are hard to get a good copy of."
date: 2026-12-17
order: 4
floating_toc: true
referenceFile: "classic-papers/physics"
---

[[toc]]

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

## References

[[bibliography]]
