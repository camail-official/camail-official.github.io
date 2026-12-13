---
layout: page
permalink: /talks/
title: Talks
description: Recorded talks, lectures, and interviews from the group.
nav: true
nav_order: 5
---

<style>
  .talk-list {
    max-width: 820px;
    margin: 0 auto;
  }
  .talk-item {
    margin-bottom: 2.75rem;
  }
  .talk-embed {
    position: relative;
    width: 100%;
    padding-bottom: 56.25%; /* 16:9 */
    height: 0;
    overflow: hidden;
    border-radius: 8px;
    box-shadow: 0 1px 5px rgba(0, 0, 0, 0.15);
  }
  .talk-embed iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: 0;
  }
  /* Talks whose host does not allow embedding: linked thumbnail with a play button */
  .talk-embed a.talk-thumb {
    position: absolute;
    inset: 0;
    display: block;
  }
  .talk-embed a.talk-thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.25s ease;
  }
  .talk-embed a.talk-thumb:hover img {
    transform: scale(1.02);
  }
  .talk-embed a.talk-thumb::after {
    content: "\25B6";
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 4.2rem;
    height: 4.2rem;
    padding-left: 0.3rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.6);
    color: #fff;
    font-size: 1.6rem;
    transition: background 0.2s ease;
  }
  .talk-embed a.talk-thumb:hover::after {
    background: rgba(0, 0, 0, 0.8);
  }
  .talk-title {
    font-size: 1.15rem;
    font-weight: 600;
    margin: 0.7rem 0 0.15rem;
  }
  .talk-title a {
    color: inherit;
  }
  .talk-meta {
    margin: 0;
    color: var(--global-text-color-light);
    font-size: 0.95rem;
  }
</style>

<div class="talk-list">

  <!-- Ordered by publication date, most recent first. -->

  <div class="talk-item">
    <div class="talk-embed">
      <a class="talk-thumb" href="https://slideslive.com/39084309/on-state-reduction-in-linear-attention" target="_blank" rel="noopener" aria-label="Watch On State Reduction in Linear Attention on SlidesLive">
        <img src="{{ '/assets/img/talks/icml2026_state_reduction_linear_attention.jpg' | relative_url }}" alt="Philipp Nazari presenting On State Reduction in Linear Attention at ICML 2026" loading="lazy">
      </a>
    </div>
    <p class="talk-title"><a href="https://slideslive.com/39084309/on-state-reduction-in-linear-attention">On State Reduction in Linear Attention</a></p>
    <p class="talk-meta">Philipp Nazari &middot; ICML 2026 AdaptFM Workshop (Oral) &middot; July 6, 2026</p>
  </div>

  <div class="talk-item">
    <div class="talk-embed">
      <iframe src="https://www.youtube-nocookie.com/embed/KsUOxrS5rEA" title="On the State Reduction of State Space Models" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
    </div>
    <p class="talk-title"><a href="https://www.youtube.com/watch?v=KsUOxrS5rEA">On the State Reduction of State Space Models</a></p>
    <p class="talk-meta">Philipp Nazari &middot; May 28, 2026</p>
  </div>

  <div class="talk-item">
    <div class="talk-embed">
      <iframe src="https://www.youtube-nocookie.com/embed/lZvpqvM0t1I" title="Symbiosis of Physics and Artificial Intelligence" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
    </div>
    <p class="talk-title"><a href="https://www.youtube.com/watch?v=lZvpqvM0t1I">Symbiosis of Physics and Artificial Intelligence</a></p>
    <p class="talk-meta">T. Konstantin Rusch &middot; IAIFI &amp; CSAIL Colloquium &middot; November 22, 2025</p>
  </div>

  <div class="talk-item">
    <div class="talk-embed">
      <a class="talk-thumb" href="https://slideslive.com/39036726/oscillatory-statespace-models" target="_blank" rel="noopener" aria-label="Watch Oscillatory State-Space Models on SlidesLive">
        <img src="{{ '/assets/img/talks/iclr2025_oscillatory_ssm.jpg' | relative_url }}" alt="T. Konstantin Rusch presenting Oscillatory State-Space Models at ICLR 2025" loading="lazy">
      </a>
    </div>
    <p class="talk-title"><a href="https://slideslive.com/39036726/oscillatory-statespace-models">Oscillatory State-Space Models</a></p>
    <p class="talk-meta">T. Konstantin Rusch &middot; ICLR 2025 (Oral) &middot; April 25, 2025</p>
  </div>

  <div class="talk-item">
    <div class="talk-embed">
      <iframe src="https://www.youtube-nocookie.com/embed/_MpDy6bL0XE" title="Oscillatory State-Space Models: A New AI Framework" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
    </div>
    <p class="talk-title"><a href="https://www.youtube.com/watch?v=_MpDy6bL0XE">Oscillatory State-Space Models: A New AI Framework</a></p>
    <p class="talk-meta">T. Konstantin Rusch &middot; TEDxMIT &middot; December 19, 2024</p>
  </div>

  <div class="talk-item">
    <div class="talk-embed">
      <iframe src="https://www.youtube-nocookie.com/embed/YIhNLmbUBp4" title="Graph-Coupled Oscillator Networks" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
    </div>
    <p class="talk-title"><a href="https://www.youtube.com/watch?v=YIhNLmbUBp4">Graph-Coupled Oscillator Networks</a></p>
    <p class="talk-meta">T. Konstantin Rusch &middot; June 27, 2022</p>
  </div>

  <div class="talk-item">
    <div class="talk-embed">
      <iframe src="https://www.youtube-nocookie.com/embed/z25IZpWZAfw" title="Learning Long-Time Dependencies with RNNs" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
    </div>
    <p class="talk-title"><a href="https://www.youtube.com/watch?v=z25IZpWZAfw">Learning Long-Time Dependencies with RNNs</a></p>
    <p class="talk-meta">T. Konstantin Rusch &middot; TWIML AI Podcast #484 &middot; May 17, 2021</p>
  </div>

</div>
