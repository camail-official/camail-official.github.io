// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-group-members",
          title: "Group Members",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-press",
          title: "Press",
          description: "Media coverage and features of the group&#39;s research.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/press/";
          },
        },{id: "nav-talks",
          title: "Talks",
          description: "Recorded talks, lectures, and interviews from the group.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/talks/";
          },
        },{id: "news-3-papers-accepted-at-neurips-2026-our-lab-will-present-3-full-papers-at-neurips-2026-on-stable-and-adaptive-deep-looped-transformers-fixed-point-reasoners-calibration-free-bit-allocation-for-moe-quantization-alphaq-and-a-benchmark-for-scientific-time-series-phyts",
          title: '3 Papers accepted at NeurIPS 2026: Our lab will present 3 full papers...',
          description: "",
          section: "News",},{id: "news-6-papers-accepted-at-iclr-2027-our-lab-will-present-6-full-papers-at-iclr-2027-on-quantizing-recurrent-language-models-lores-functional-invariances-for-low-precision-linear-recurrences-linquant-parallelizing-test-time-training-layers-with-deep-memories-parattt-storing-and-retrieving-information-across-layers-depth-memory-depth-recurrent-reasoning-models-for-reinforcement-learning-looped-actor-and-state-reduction-in-linear-attention",
          title: '6 Papers accepted at ICLR 2027: Our lab will present 6 full papers...',
          description: "",
          section: "News",},];
