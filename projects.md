---
layout: page
title: Projects
permalink: /projects/
description: Research and software by Neel Varma, with the current status of each project.
---
{% for p in site.data.projects %}{% include project.html p=p full=true %}{% endfor %}

<h2>Earlier work</h2>
<ul class="jobs">{% for e in site.data.earlier %}<li><div><strong><a href="{{ e.url }}">{{ e.title }}</a></strong><span class="meta">{{ e.tech }}</span></div><p>{{ e.summary }}</p></li>{% endfor %}</ul>
