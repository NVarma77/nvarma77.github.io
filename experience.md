---
layout: page
title: Experience
permalink: /experience/
description: Neel Varma's AI and machine learning internships at S&P Global, and education at Rutgers.
---
{% for j in site.data.experience %}<section class="job">
<h2>{{ j.title }}</h2>
<p class="meta">{{ j.company }}{% if j.where %}, {{ j.where }}{% endif %}. {{ j.when }}.</p>
{% if j.stats %}<dl class="stats">{% for s in j.stats %}<div><dt>{{ s.label }}</dt><dd>{{ s.value }}</dd></div>{% endfor %}</dl>{% endif %}
<ul>{% for x in j.points %}<li>{{ x }}</li>{% endfor %}</ul>
</section>{% endfor %}
<section class="job">
<h2>Rutgers University–New Brunswick</h2>
<p class="meta">BS in Computer Science, minor in Mathematics. Sep 2023 – May 2027.</p>
<p>Coursework includes high performance computing, distributed systems, computer architecture, systems programming, deep learning, machine learning, probability theory and computer security.</p>
</section>
