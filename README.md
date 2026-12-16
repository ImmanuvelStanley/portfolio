<div align="center">
  <img src="assets/art/mark.svg" width="76" alt="Immanuvel Stanley brand mark" />

  <h1>Immanuvel Stanley A</h1>
  <p><strong>Full-Stack Developer · AI &amp; Machine Learning · UI/UX</strong></p>
  <p>Building thoughtful web experiences, intelligent tools and interactive engineering prototypes.</p>

  <a href="https://immanuvelstanley-portfolio.vercel.app/"><img alt="Visit live portfolio" src="https://img.shields.io/badge/EXPLORE-PORTFOLIO-2654ED?style=for-the-badge&logo=vercel&logoColor=white&labelColor=10182D"></a>
  <a href="https://immanuvelstanley-portfolio.vercel.app/resume"><img alt="View résumé" src="https://img.shields.io/badge/VIEW-R%C3%89SUM%C3%89-526CF0?style=for-the-badge&labelColor=10182D"></a>
  <a href="https://www.linkedin.com/in/immanuvelstanley/"><img alt="LinkedIn" src="https://img.shields.io/badge/LET'S-CONNECT-0A66C2?style=for-the-badge&labelColor=10182D"></a>

  <br><br>
  <img src="assets/art/studio.svg" width="290" alt="Isometric developer desk from the portfolio" />
  <br>

  <p><a href="#about">About</a> · <a href="#selected-projects">Projects</a> · <a href="#technology-stack">Tech stack</a> · <a href="#getting-started">Setup</a> · <a href="#contact">Contact</a></p>

  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-2654ED?style=flat-square">
  <img alt="Architecture: static site" src="https://img.shields.io/badge/architecture-static%20site-2654ED?style=flat-square">
  <img alt="Hosting: Vercel" src="https://img.shields.io/badge/hosting-Vercel-10182D?style=flat-square&logo=vercel">
</div>

---

## About

I'm **Immanuvel Stanley A**, a Computer Science graduate based in Chennai, India, with interests in full-stack development, applied AI, interface design and automotive electrical diagnostics.

This repository is the source of my personal engineering portfolio. It brings together my projects, technical skills, internship experience, education and interactive demonstrations in a responsive, framework-free website.

I'm open to **entry-level frontend and full-stack opportunities**, as well as technical project collaborations.

> **For recruiters:** [Explore my work](https://immanuvelstanley-portfolio.vercel.app/#projects) · [Read my experience](https://immanuvelstanley-portfolio.vercel.app/#experience) · [Download software résumé](assets/resumes/Immanuvel_Stanley_Resume_General_IT.pdf)

## Selected projects

Explore the project previews below. Select **View project details** to expand the problem, solution, key features, architecture, contribution and demo workflow for each project without leaving this README.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="assets/images/auratrade.webp" alt="AuraTrade market dashboard preview" width="100%">
      <h3>AuraTrade</h3>
      <p>Market dashboard with live price updates, watchlists, alerts and virtual trading.</p>
      <p><code>React</code> <code>Node.js</code> <code>Socket.IO</code> <code>MongoDB</code></p>
      <a href="https://www.auratrade.in/">Live demo</a> · <a href="https://github.com/ImmanuvelStanley/Auratrade">Source code</a>
    <details>
        <summary><strong>View project details — AuraTrade</strong></summary>
        <p><sub>Full-stack · FinTech · Real-time systems</sub></p>
        <p><strong>Problem</strong><br>Market research, charting, alerts and trading practice often require switching between multiple tools.</p>
        <p><strong>Solution</strong><br>A unified financial workstation that synchronizes market data, charts, watchlists and simulated orders.</p>
        <p><strong>Key features</strong></p>
        <ul>
          <li>Global market screener with ticker discovery, custom filters and asset comparison.</li>
          <li>Interactive technical charts with indicators, multi-chart layouts and historical strategy backtesting.</li>
          <li>Virtual cash and margin trading, portfolio analytics, rebalancing and price alerts.</li>
          <li>Options-chain analysis, DCF valuation tools and precious-metal dashboards.</li>
        </ul>
        <p><strong>Technical architecture</strong><br>React + Vite client → REST API and Socket.IO / HTTP batch updates → Node.js + Express → MongoDB and Redis, with documented local storage fallbacks.</p>
        <p><strong>My contribution</strong><br>Built reusable React views and connected price updates to the watchlist, chart and order panel. The project repository documents unit, API integration and end-to-end tests.</p>
        <p><strong>How to explore</strong><br>Search for an asset, add it to a watchlist, compare charts and try a simulated order.</p>
        <p><em>Trading is simulated; market data depends on the available feed. No real trades are executed by the paper-trading feature.</em></p>
        <p><a href="https://www.auratrade.in/">Live demo ↗</a> · <a href="https://github.com/ImmanuvelStanley/Auratrade#readme">Full technical documentation ↗</a></p>
      </details>
    </td>
    <td width="50%" valign="top">
      <img src="assets/images/codeplus.webp" alt="CodePlus code review interface preview" width="100%">
      <h3>CodePlus</h3>
      <p>AI-assisted code review with side-by-side suggestions and line-by-line comparisons.</p>
      <p><code>React</code> <code>Express</code> <code>CodeMirror</code></p>
      <a href="https://codeplus-two.vercel.app/">Live demo</a> · <a href="https://immanuvelstanley-portfolio.vercel.app/#projects">Case study</a> · <a href="https://github.com/ImmanuvelStanley/CODEPLUS">Source code</a>
    <details>
        <summary><strong>View project details — CodePlus</strong></summary>
        <p><sub>Full-stack · Generative AI · Developer productivity</sub></p>
        <p><strong>Problem</strong><br>Developers need actionable code feedback rather than a long, disconnected list of AI suggestions.</p>
        <p><strong>Solution</strong><br>An AI-assisted review workspace that presents targeted feedback alongside the original code and proposed changes.</p>
        <p><strong>Key features</strong></p>
        <ul>
          <li>Review modes for maintainability, security, performance, documentation and test generation.</li>
          <li>Side-by-side and unified diffs with the option to apply proposed fixes in the editor.</li>
          <li>Multi-provider AI routing with bring-your-own-key support and a streaming NOVA assistant.</li>
          <li>Code snippets, GitHub-file imports, CLI reviews and a documented GitHub Actions quality gate.</li>
        </ul>
        <p><strong>Technical architecture</strong><br>React + CodeMirror editor → Express REST / SSE endpoints → analysis and multi-model routing services.</p>
        <p><strong>My contribution</strong><br>Designed the review flow around a focused question and an actionable code comparison. The linked repository also documents CLI, validation, and frontend/backend test suites.</p>
        <p><strong>How to explore</strong><br>Load the Slow Nested Loop example, select a performance review, and compare the suggested edits.</p>
        <p><em>AI suggestions require developer review and testing; automated findings are not a security guarantee.</em></p>
        <p><a href="https://codeplus-two.vercel.app/">Live demo ↗</a> · <a href="https://github.com/ImmanuvelStanley/CODEPLUS#readme">Full technical documentation ↗</a></p>
      </details>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="assets/images/elementro.webp" alt="Elementro component editor preview" width="100%">
      <h3>Elementro</h3>
      <p>React component playground with a browser-based editor and a synchronized live preview.</p>
      <p><code>React</code> <code>Next.js</code> <code>TypeScript</code></p>
      <a href="https://immanuvelstanley-portfolio.vercel.app/#projects">Case study &amp; interactive example</a>
    <details>
        <summary><strong>View project details — Elementro</strong></summary>
        <p><sub>Frontend · UI engineering · Developer tools</sub></p>
        <p><strong>Problem</strong><br>Testing a small component design can take longer than the design change itself when a new project or rebuild is required.</p>
        <p><strong>Solution</strong><br>A browser-based React component playground that connects editing controls and a live preview to shared component state.</p>
        <p><strong>Key features</strong></p>
        <ul>
          <li>Live component preview that responds to changes in the editor.</li>
          <li>Interactive controls for button text, colour and padding in the portfolio demonstration.</li>
          <li>Reusable component-based interface and TypeScript-oriented development workflow.</li>
        </ul>
        <p><strong>Technical architecture</strong><br>React / Next.js + TypeScript → shared component state → synchronized editor and preview.</p>
        <p><strong>My contribution</strong><br>Paired the editor and preview and used shared state to keep them synchronized as properties change.</p>
        <p><strong>How to explore</strong><br>Open the Elementro case study and change the sample button's label, colour and spacing.</p>
        <p><em>The portfolio provides an interactive example; a separate source repository or live deployment is not linked in the current portfolio.</em></p>
        <p><a href="https://immanuvelstanley-portfolio.vercel.app/#projects">Open portfolio case study ↗</a></p>
      </details>
    </td>
    <td width="50%" valign="top">
      <img src="assets/images/ecogenai.webp" alt="EcogenAI route planning preview" width="100%">
      <h3>EcogenAI</h3>
      <p>Route planning prototype comparing estimated travel time and fuel use for delivery fleets.</p>
      <p><code>Python</code> <code>FastAPI</code> <code>PyTorch</code></p>
      <a href="https://github.com/ImmanuvelStanley/EcogenAI">Source code</a>
    <details>
        <summary><strong>View project details — EcogenAI</strong></summary>
        <p><sub>Applied AI · Logistics · Sustainable route planning</sub></p>
        <p><strong>Problem</strong><br>Inefficient routes, traffic disruption and poor resource utilization can increase delivery time, fuel consumption and operational costs.</p>
        <p><strong>Solution</strong><br>A logistics prototype for comparing route alternatives using estimated time and fuel consumption. The linked research repository describes a broader AI-driven supply-chain optimization concept.</p>
        <p><strong>Key features</strong></p>
        <ul>
          <li>Graph-based representation of connected delivery stops.</li>
          <li>Ranking candidate routes using time and fuel estimates.</li>
          <li>Map-based comparison of alternatives and their trade-offs.</li>
          <li>Research direction: traffic prediction, vehicle capacity, demand forecasting and lower environmental impact.</li>
        </ul>
        <p><strong>Technical architecture</strong><br>Portfolio case study: Python / FastAPI / PyTorch. The linked ECOROUTE AI research README separately documents Python, scikit-learn, TensorFlow, Pandas and NumPy, with Docker and IBM infrastructure in its stated stack.</p>
        <p><strong>My contribution</strong><br>Used a graph to represent delivery stops and combined routing with fuel estimates to compare alternatives, as described in the portfolio case study.</p>
        <p><strong>How to explore</strong><br>Review the project repository's problem statement and model approach, or open the portfolio case study to see the route-comparison concept.</p>
        <p><em>Prototype and research objectives, not independently measured operational savings. The portfolio and research README list different ML frameworks; the descriptions are kept separate.</em></p>
        <p><a href="https://github.com/ImmanuvelStanley/EcogenAI#readme">Research documentation ↗</a> · <a href="https://immanuvelstanley-portfolio.vercel.app/#projects">Portfolio case study ↗</a></p>
      </details>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="assets/images/medvision.webp" alt="MedVision explainable AI interface preview" width="100%">
      <h3>MedVision</h3>
      <p>Educational computer vision prototype using Grad-CAM to visualize regions influencing chest X-ray classification.</p>
      <p><code>PyTorch</code> <code>OpenCV</code> <code>Grad-CAM</code></p>
      <a href="https://immanuvelstanley-portfolio.vercel.app/#projects">Case study</a> · <a href="https://github.com/ImmanuvelStanley/Miniproject">Source code</a>
      <p><sub>Research prototype; not clinically validated.</sub></p>
    <details>
        <summary><strong>View project details — MedVision</strong></summary>
        <p><sub>Computer vision · Explainable AI · Research prototype</sub></p>
        <p><strong>Problem</strong><br>Image-classification predictions alone do not explain which parts of an image contributed to a model's response.</p>
        <p><strong>Solution</strong><br>An educational interface that pairs a chest X-ray with a Grad-CAM heatmap to help inspect influential image regions.</p>
        <p><strong>Key features</strong></p>
        <ul>
          <li>Image processing pipeline connected to a convolutional neural network.</li>
          <li>Grad-CAM generation to visualize regions contributing to a prediction.</li>
          <li>Original image and colour-overlay comparison for interpretation.</li>
        </ul>
        <p><strong>Technical architecture</strong><br>Input image → OpenCV preprocessing → PyTorch CNN → Grad-CAM heatmap → visual overlay.</p>
        <p><strong>My contribution</strong><br>Connected image preprocessing, CNN-based classification and Grad-CAM visualization into an explainability workflow.</p>
        <p><strong>How to explore</strong><br>Open the project case study to review the original-image and heatmap visualization.</p>
        <p><em>Educational research only. The model is not clinically validated and must not be used to diagnose patients.</em></p>
        <p><a href="https://immanuvelstanley-portfolio.vercel.app/#projects">Open portfolio case study ↗</a> · <a href="https://github.com/ImmanuvelStanley/Miniproject#readme">Project documentation ↗</a></p>
      </details>
    </td>
    <td width="50%" valign="top">
      <img src="assets/images/automotive.jpg" alt="Automotive diagnostics portfolio imagery" width="100%">
      <h3>Automotive Diagnostics Lab</h3>
      <p>Interactive PRO-X7 scanner and CAN bus simulation demonstrating fault detection, DTC clearing and signal comparison.</p>
      <p><code>JavaScript</code> <code>SVG</code> <code>Canvas</code> <code>CAN bus</code></p>
      <a href="https://immanuvelstanley-portfolio.vercel.app/service">Explore diagnostics lab</a>
      <p><sub>Simulated readings; no physical vehicle is connected.</sub></p>
    <details>
        <summary><strong>View project details — Automotive Diagnostics Lab</strong></summary>
        <p><sub>Automotive engineering · Simulation · Interactive visualization</sub></p>
        <p><strong>Problem</strong><br>CAN bus communication and diagnostic trouble codes can be difficult to understand without an accessible visual demonstration.</p>
        <p><strong>Solution</strong><br>A browser-based PRO-X7 scanner simulator and signal lab illustrating the steps of fault detection and simulated recovery.</p>
        <p><strong>Key features</strong></p>
        <ul>
          <li>Run scan to check a simulated engine computer and view connection status.</li>
          <li>Inject a simulated short and scan again to reveal the U0100 lost-communication code.</li>
          <li>Clear DTC to reset the simulated fault and restore the signal.</li>
          <li>Compare normal, noisy and termination-fault CAN waveforms, with illustrative RPM and voltage readings.</li>
        </ul>
        <p><strong>Technical architecture</strong><br>HTML controls → JavaScript scanner state → SVG signal traces and status updates; Canvas renders comparative CAN waveforms.</p>
        <p><strong>My contribution</strong><br>Implemented simulated diagnostic states, interactive controls and visual signal comparisons; the lab also connects to my automotive electrical diagnostics training.</p>
        <p><strong>How to explore</strong><br>Run scan → Inject short → Run scan → Clear DTC. Then compare signal conditions in the CAN bus lab.</p>
        <p><em>All readings and faults are simulated. No vehicle is connected; clearing a real trouble code does not repair a physical fault.</em></p>
        <p><a href="https://immanuvelstanley-portfolio.vercel.app/service">Interactive diagnostics lab ↗</a> · <a href="https://immanuvelstanley-portfolio.vercel.app/service#lab">CAN waveform lab ↗</a></p>
      </details>
    </td>
  </tr>
</table>

## Portfolio features

| Feature | Implementation |
| :--- | :--- |
| Interactive hero | An isometric developer desk with a chart and a code tile that respond to the pointer. |
| Visual identity | Dark and light palettes with violet accents and locally hosted Manrope and Inter fonts. |
| Light & dark themes | Theme preference saved locally between visits. |
| Responsive interface | CSS Grid, Flexbox, media queries and mobile navigation. |
| Project discovery | Category filters, detailed project case studies and interactive examples. |
| Résumé hub | Dedicated experience page with software and automotive PDF downloads. |
| Diagnostics lab | Simulated scanner operations, fault states and comparative CAN signal traces. |
| Accessibility | Semantic markup, keyboard navigation, accessible control labels and reduced-motion support. The entrance settles automatically. The artwork uses no continuous render loop. |
| Contact | EmailJS integration with client-side validation and a mail-client fallback. |
| Search discovery | Canonical URLs, Open Graph metadata, sitemap and robots directives. |

## Technology stack

### Built with

The portfolio itself is a static, multi-page application built with browser-native technologies. No frontend framework or bundler is required.

<p>
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-10182D?style=for-the-badge&logo=html5&logoColor=E34F26">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-10182D?style=for-the-badge&logo=css&logoColor=6C92FF">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-10182D?style=for-the-badge&logo=javascript&logoColor=F7DF1E">
  <img alt="Vercel" src="https://img.shields.io/badge/Vercel-10182D?style=for-the-badge&logo=vercel&logoColor=white">
  <img alt="Git" src="https://img.shields.io/badge/Git-10182D?style=for-the-badge&logo=git&logoColor=F05032">
</p>

### Skills showcased across my projects

| Area | Technologies |
| :--- | :--- |
| Frontend | React, Next.js, TypeScript, JavaScript, Tailwind CSS |
| Backend & real-time APIs | Node.js, Express, FastAPI, Django, REST, Socket.IO |
| Databases | MySQL, MongoDB, PostgreSQL, Supabase, Redis |
| AI & machine learning | Python, OpenAI API, LangChain, PyTorch, OpenCV, Pandas |
| Design & delivery | Figma, Git, GitHub Actions, Docker, Vercel, AWS fundamentals |

These technologies describe my broader project experience, not dependencies of this static portfolio.

## Experience & education

| Period | Role / qualification | Organization |
| :--- | :--- | :--- |
| Sep – Dec 2026 | AI Full Stack Developer Intern | SkyllX, Bengaluru |
| Jun – Jul 2024 | UI/UX Designer Intern | Retech Solutions, Chennai |
| 2022 – 2026 | B.E. in Computer Science · CGPA 7.8 | Saveetha Engineering College, Chennai |

Additional learning includes AWS Machine Learning Foundations, Microsoft Applied AI Learning Challenge, NPTEL cloud computing and IoT, and automotive service and diagnostics training at Cars Only.

[Full résumé and credentials →](https://immanuvelstanley-portfolio.vercel.app/resume)

## Site architecture

```text
Browser
  ├── index.html       Portfolio, projects and contact
  ├── resume.html      Skills, experience and résumé downloads
  └── service.html     Automotive scanner and CAN bus lab
          │
          ├── styles/style.css   Shared design system
          ├── js/main.js          UI, animations, navigation and contact
          ├── js/studio.js        Pointer response for the desk illustration
          ├── js/scanner.js       Simulated diagnostic operations
          └── assets/             Artwork, images, fonts and documents

Contact form ──> EmailJS API
                  └── Mail-client fallback if delivery cannot be confirmed
```

<details>
<summary><strong>Repository structure</strong></summary>

```text
portfolio/
├── assets/
│   ├── art/                  # Brand mark and studio illustration
│   ├── images/               # Project previews, portrait and icons
│   ├── resumes/              # Software and automotive PDF résumés
│   └── type/                 # Local fonts and font licenses
├── js/
│   ├── main.js               # Shared UI and interactions
│   ├── studio.js             # Interactive desk illustration
│   └── scanner.js            # Automotive scanner simulation
├── styles/
│   └── style.css             # Themes, layout and motion
├── index.html                # Portfolio home
├── resume.html               # Résumé page
├── service.html              # Diagnostics lab
├── robots.txt
├── sitemap.xml
├── vercel.json               # Clean URLs and response headers
├── LICENSE
└── README.md
```

</details>

## Getting started

**Requirements:** Git and a modern browser. For the local server below, install Python 3.

```bash
git clone https://github.com/ImmanuvelStanley/portfolio.git
cd portfolio
python -m http.server 3000
```

Open [http://localhost:3000](http://localhost:3000). On Windows, use `py -m http.server 3000` if the `python` command is unavailable.

No npm installation, compilation or build step is necessary.

| Local route | Page |
| :--- | :--- |
| `/` | Main portfolio |
| `/resume.html` | Résumé |
| `/service.html` | Automotive lab |

### Customization

- Edit the HTML pages to update content, projects and experience.
- Adjust CSS custom properties in `styles/style.css` to change theme colours and typography.
- Edit `js/main.js` for interface behavior or `js/scanner.js` for the diagnostics demo.
- Replace résumé files in `assets/resumes/` and update download links if filenames change.
- If deploying a personal fork, configure your own EmailJS service and template, or disable the contact form's external submission. Never embed private credentials in client-side code.

## Deployment

The canonical portfolio URL uses **Vercel**.

1. Import the GitHub repository into [Vercel](https://vercel.com/).
2. Select **Other** as the framework preset and keep the root directory at the repository root.
3. Leave the build command empty; the site is static.
4. Deploy. The included `vercel.json` configures clean URLs, response headers and a legacy portrait redirect.

GitHub Pages is also an option for serving the static files from the `main` branch and root directory. Use the original HTML paths where clean URLs are not available.

## Contact

<div align="center">
  <img src="assets/images/immanuvel.webp" alt="Immanuvel Stanley A" width="118">

  <h3>Let's build something meaningful.</h3>
  <p>Open to software engineering opportunities, AI projects and technical collaborations.</p>
  <a href="mailto:immanuvelstanley@gmail.com"><img alt="Email" src="https://img.shields.io/badge/Email-10182D?style=for-the-badge&logo=gmail&logoColor=white"></a>
  <a href="https://www.linkedin.com/in/immanuvelstanley/"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-2654ED?style=for-the-badge"></a>
  <a href="https://github.com/ImmanuvelStanley"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-10182D?style=for-the-badge&logo=github&logoColor=white"></a>

  <p><a href="assets/resumes/Immanuvel_Stanley_Resume_General_IT.pdf">Software résumé</a> · <a href="assets/resumes/Immanuvel_Stanley_Resume_Automotive.pdf">Automotive résumé</a></p>
</div>

## License

The software and accompanying documentation are available under the [MIT License](LICENSE). Bundled fonts have their own license notices in [assets/type](assets/type/).

Please do not represent my personal identity, résumé or project experience as your own.

---

<div align="center">
  <sub>Designed and developed by <a href="https://github.com/ImmanuvelStanley">Immanuvel Stanley A</a> · 2026</sub>
  <br>
  <a href="https://immanuvelstanley-portfolio.vercel.app/">Visit portfolio</a> · <a href="#immanuvel-stanley-a">Back to top ↑</a>
</div>
