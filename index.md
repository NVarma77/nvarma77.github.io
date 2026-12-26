---
layout: default
---
<section class="hero">
  <h1>I work out why AI systems behave the way they do.</h1>
  <p class="lede">I'm Neel, a computer science senior at Rutgers graduating in May 2027. I build LLM systems, measure them carefully, and look inside models to see what they're doing.</p>
  <p class="links"><a href="https://github.com/NVarma77">GitHub</a><a href="https://www.linkedin.com/in/neelvarma/">LinkedIn</a><a href="https://huggingface.co/neelvarma">Hugging Face</a></p>
</section>

<section>
  <h2>Projects</h2>
  {% for p in site.data.projects %}{% include project.html p=p %}{% endfor %}
  <p class="links"><a href="/projects/">All projects</a></p>
</section>

<section>
  <h2>Experience</h2>
  <ul class="jobs">{% for j in site.data.experience %}<li><div><strong>{{ j.title }}</strong><span class="meta">{{ j.company }}, {{ j.when }}</span></div><p>{{ j.short }}</p></li>{% endfor %}</ul>
  <p class="links"><a href="/experience/">More about this work</a></p>
</section>

<section>
  <h2>Writing</h2>
  {% include postlist.html %}
</section>
