---
title: "Classic papers in mathematics"
topic: "Mathematics"
description: "Cleaned up, searchable PDFs of classic papers in mathematics that are hard to get a good copy of."
date: 2026-12-17
order: 3
floating_toc: true
referenceFile: "classic-papers/mathematics"
---

[[toc]]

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
