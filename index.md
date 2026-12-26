---
layout: default
---
<section class="hero">
  <h1>Neel Varma</h1>
  <p class="tagline">I work on ML systems, evaluation and interpretability.</p>
  <div>
  <p class="lede">I'm a computer science senior at Rutgers, graduating in May 2027. I've done two AI internships at <a href="/experience/">S&amp;P Global</a>, led a <a href="https://arxiv.org/abs/2610.03698">paper on the hidden tokens in vision transformers</a>, and worked on a 128-run study of <a href="/blog/2026/fp8-lora-gh200/">why FP8 didn't speed up LoRA</a>.</p>
  <p class="links">{% if site.email != "" %}<a href="mailto:{{ site.email }}">Email</a>{% endif %}<a href="https://github.com/NVarma77">GitHub</a><a href="https://www.linkedin.com/in/neelvarma/">LinkedIn</a><a href="https://huggingface.co/neelvarma">Hugging Face</a></p>
  </div>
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
