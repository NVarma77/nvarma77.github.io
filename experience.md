---
layout: page
title: Experience
permalink: /experience/
description: Neel Varma's AI and machine learning internships at S&P Global, and education at Rutgers.
---
{% for j in site.data.experience %}<section class="job">
<div><h2>{{ j.title }}</h2>
<p class="meta">{{ j.company }}{% if j.where %}, {{ j.where }}{% endif %}. {{ j.when }}.</p></div>
<div><ul>{% for x in j.points %}<li>{{ x }}</li>{% endfor %}</ul></div>
</section>{% endfor %}
<section class="job">
<div><h2>Rutgers University–New Brunswick</h2>
<p class="meta">BS in Computer Science, minor in Mathematics. Sep 2023 – May 2027.</p></div>
<div><p>Coursework includes high performance computing, distributed systems, computer architecture, systems programming, deep learning, machine learning, probability theory and computer security.</p></div>
</section>
