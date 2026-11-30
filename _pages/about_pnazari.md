<head>
  <style>
    /* default / laptop */
    ul.flex-indent {
      margin-left: 10rem;
      padding-left: 10rem;
    }

    /* phones & small tablets */
    @media (max-width: 600px) {
      ul.flex-indent {
        margin-left: 1rem;
        padding-left: 1rem;
      }
    }

    /* "currently interning at ..." badge */
    .internship-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
      margin: 0.1rem 0 0.9rem;
      padding: 0.35rem 0.9rem 0.35rem 0.75rem;
      border-radius: 999px;
      border: 1.5px solid transparent;
      background:
        linear-gradient(var(--global-bg-color), var(--global-bg-color)) padding-box,
        linear-gradient(90deg, #4285f4, #ea4335, #fbbc05, #34a853) border-box;
      color: var(--global-text-color) !important;
      font-size: 0.9rem;
      line-height: 1.3;
      text-decoration: none !important;
      transition: transform 0.15s ease, box-shadow 0.15s ease;
    }
    .internship-badge:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 14px rgba(66, 133, 244, 0.25);
    }
    .internship-badge .pulse {
      flex: none;
      width: 0.55rem;
      height: 0.55rem;
      border-radius: 50%;
      background: #34a853;
      animation: internship-pulse 2s ease-out infinite;
    }
    .internship-badge .label {
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      opacity: 0.65;
    }
    .internship-badge .dates {
      padding-left: 0.6rem;
      border-left: 1px solid var(--global-divider-color);
      font-size: 0.8rem;
      opacity: 0.7;
      white-space: nowrap;
    }
    @keyframes internship-pulse {
      0% { box-shadow: 0 0 0 0 rgba(52, 168, 83, 0.6); }
      100% { box-shadow: 0 0 0 0.6rem rgba(52, 168, 83, 0); }
    }
    @media (prefers-reduced-motion: reduce) {
      .internship-badge .pulse { animation: none; }
    }
  </style>
</head>


### <a href="https://phnazari.github.io/">Philipp Nazari</a>
<a class="internship-badge" href="https://research.google/" target="_blank" rel="noopener"><span class="pulse"></span><span class="label">Now</span><span>Research Intern at <strong>Google Research</strong></span><span class="dates">Nov 2026 – Feb 2027</span></a>
<ul class="flex-indent">
<li>CLS PhD Student (joined ETH Zurich & MPI PhD program) since 2025</li>
  <li>MSc in Mathematics from ETH Zurich</li>
  <li>Double BSc in mathematics and physics from the University of Heidelberg</li>
<br>
 <a href="https://scholar.google.de/citations?user=SScvNLcAAAAJ&hl=en"
     target="_blank" rel="noopener"><strong>Google Scholar</strong></a>
