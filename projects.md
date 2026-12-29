---
layout: page
title: Projects
permalink: /projects/
description: Research and software by Neel Varma, with the current status of each project.
---
{% for p in site.data.projects %}{% include project.html p=p %}{% endfor %}

<h2>Earlier work</h2>
<ul class="rows">{% for e in site.data.earlier %}<li><div><h3><a href="{{ e.url }}">{{ e.title }}</a></h3><span class="meta">{{ e.tech }}</span></div><p>{{ e.summary }}</p></li>{% endfor %}</ul>
