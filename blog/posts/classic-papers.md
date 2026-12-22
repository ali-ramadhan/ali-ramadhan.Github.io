---
layout: "blog-post"
title: "Classic and historical papers"
description: "Cleaned up, searchable PDFs of classic papers that are hard to get a good copy of."
date: 2026-12-17
numberHeaders: false
---

Some classic scientific papers are surprisingly hard to get a good copy of. Sometimes they're buried in scans of entire volumes, stuck behind a paywall, or only around as a bad photocopy. I don't think they should be, so I'm sharing some here as cleaned up, searchable PDFs. The idea comes from Geoff Vallis's nice collection of [Classic GFD Papers](https://empslocal.ex.ac.uk/people/staff/gv219/classics.d/).

{# One link per page in blog/classic-papers/, sorted by each page's `order` #}
{% for topic in collections.classicPapers -%}
- [{{ topic.data.topic }}]({{ topic.url }})
{% endfor %}
