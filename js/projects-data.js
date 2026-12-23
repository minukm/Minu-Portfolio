/*
  Single source of content for the Projects hub and every case-study page.

  To add or edit a project, change an entry in PROJECTS.
  Each project walks through the same design-process STEPS.   For any step:
    - add `html` (and optionally `media`) to show content; use an array of { html, media } for several blocks
    - leave it out and the page shows a "To add" placeholder describing what belongs there
  Images: { src, alt, caption, wide }   (wide: true makes the image span the full content width)
*/
window.PORTFOLIO = (() => {
  const STEPS = [
    { key: "overview", title: "Overview", hint: "Context — the product, who the users are, and your role on the project." },
    { key: "problem", title: "Problem", hint: "What was broken or missing, and for whom? Add the problem statement and the evidence behind it (IRs, ERs, customer feedback)." },
    { key: "research", title: "Research", hint: "Methods you used — customer visits, interviews, analytics, competitor review — and what you learned." },
    { key: "define", title: "Insights & Define", hint: "Key insights, user needs and 'How might we…' statements that framed the solution." },
    { key: "ideate", title: "Ideation", hint: "Sketches, user flows and alternative concepts you explored, and why you picked a direction." },
    { key: "design", title: "Design & Iterations", hint: "Wireframes, prototypes and how the design evolved through reviews with PD and Dev." },
    { key: "validate", title: "Validation", hint: "Usability testing or stakeholder reviews — what you tested, what you found and what changed." },
    { key: "solution", title: "Final Solution", hint: "The shipped design — key screens, behaviour and specs handed to development." },
    { key: "impact", title: "Impact & Learnings", hint: "Outcomes (IRs closed, PURE scores, adoption, feedback) and what you would do differently." },
  ];

  const GROUPS = {
    solidworks: { title: "SOLIDWORKS xApps", eyebrow: "SOLIDWORKS xApps · xDesign · xMold · xDrawings" },
    delmiaworks: { title: "DELMIAworks", eyebrow: "DELMIAworks · Manufacturing ERP" },
  };

  const IMG = "assets/images/work/";

  const PROJECTS = [
    // ---------------- SOLIDWORKS xApps · Portfolio projects ----------------
    {
      id: "error-manager",
      group: "solidworks",
      category: "Portfolio project",
      title: "Error Manager Dialogue",
      short: "Error Manager",
      summary: "One place for users to review, understand and act on every error and warning in their design.",
      meta: { Role: "UX Designer", Product: "SOLIDWORKS xApps", Team: "PD, Dev, QA", Tools: "Figma, 3DEXPERIENCE" },
      steps: {
        research: {
          html: `<p>Usability testing on messaging surfaced a clear need: users wanted <strong>one place for messages</strong>. Participants asked to stack all messages together, keep an error history and see how many messages need attention.</p>
                 <blockquote>"Would prefer to stack all messages at one place and should be able to go to the previous messages by choice."</blockquote>`,
        },
      },
    },
    {
      id: "lost-references",
      group: "solidworks",
      category: "Portfolio project",
      title: "Designing a Recovery Workflow for Lost References",
      short: "Lost References",
      summary: "Guiding users back to a working model when the geometry their features depend on goes missing.",
      meta: { Role: "UX Designer", Product: "SOLIDWORKS xApps", Team: "PD, Dev, QA", Tools: "Figma" },
      steps: {},
    },
    {
      id: "messaging",
      group: "solidworks",
      category: "Portfolio project",
      title: "Messaging",
      summary: "Researching where messages should appear and updating the messaging guidelines across xApps.",
      meta: { Role: "UX Designer", Product: "xDesign, xDrawings", Team: "UX, PD, Dev", Tools: "Figma, usability testing" },
      steps: {
        overview: {
          html: `<p>Part of driving UX excellence in all xApps for my designed areas. The work had two parts:</p>
                 <ul><li>Research for messaging location.</li><li>Update messaging guidelines in the design system.</li></ul>`,
        },
        validate: {
          html: `<p>Usability tests with moderator guides and task sheets focused on how users notice, read and act on messages. Findings were compiled per participant and prioritised into the top usability issues shared with the whole UX team.</p>`,
          media: [
            { src: IMG + "usability-findings.png", alt: "Findings table with usability issues, quotes and recommendations per participant", caption: "Findings per participant — issues, quotes and recommendations." },
            { src: IMG + "usability-top5-issues.png", alt: "Top 5 usability issues for messaging with categories, suggestions and comments", caption: "Top 5 usability issues: message location, content, error manager, indicators and help." },
          ],
        },
      },
    },
    {
      id: "graphics-area",
      group: "solidworks",
      category: "Portfolio project",
      title: "Graphics Area",
      summary: "Redesigning the mode bar and view cube (triad) — including behaviour on small viewports.",
      cover: IMG + "xdesign-graphics-area.png",
      meta: { Role: "UX Designer", Product: "xDesign", Team: "PD, Dev, QA", Tools: "Figma" },
      steps: {
        overview: {
          html: `<p>Part of driving UX excellence in all xApps for my designed areas:</p>
                 <ul><li>Mode bar redesign and update behaviour — including responsiveness and small viewports.</li><li>View cube (triad) redesign and update behaviour.</li></ul>`,
          media: [{ src: IMG + "xdesign-graphics-area.png", alt: "xDesign graphics area with the mode bar and view cube", caption: "xDesign graphics area — the mode bar at the top and the view cube (triad) in the corner.", wide: true }],
        },
      },
    },

    // ---------------- SOLIDWORKS xApps · UX excellence ----------------
    {
      id: "design-system",
      group: "solidworks",
      category: "UX excellence",
      title: "Design System Updation",
      summary: "Messaging, inline-messaging and UI checklist guidelines so every designer makes consistent decisions.",
      cover: IMG + "design-system-inline.png",
      meta: { Role: "UX Designer", Product: "SOLIDWORKS xApps design system", Team: "UX team", Tools: "Figma, Confluence-style wiki" },
      steps: {
        overview: {
          html: `<p>Guidelines I created so every designer on the team makes consistent decisions — and specs reach development complete.</p>`,
        },
        solution: [
          {
            html: `<h4>🔔 Messaging and Notifications</h4>
                   <p>Basic messaging guidelines for all designers to follow: when to use which type of message, with examples to help choose the right one.</p>
                   <div class="pill-row"><span class="pill pill-error">Error</span><span class="pill pill-warn">Warning</span><span class="pill pill-info">Info</span><span class="pill pill-success">Success</span></div>`,
            media: [{ src: IMG + "design-system-messaging.png", alt: "Messaging and notifications guideline with decision flows and message layout", caption: "Decision flows and the message layout for each notification type." }],
          },
          {
            html: `<h4>✏️ Inline Messaging Guidelines</h4>
                   <p>When to use which type of inline message, with examples to help choose the right one.</p>
                   <div class="pill-row"><span class="pill pill-info">Status</span><span class="pill pill-warn">Constrained</span><span class="pill pill-success">Guided</span></div>`,
            media: [{ src: IMG + "design-system-inline.png", alt: "Inline messaging decision flow", caption: "A decision flow for when to use an inline message — and which type." }],
          },
          {
            html: `<h4>📋 UI Design Quick Checklist</h4>
                   <p>A quick checklist to cross-check specs before sending them to development, and make sure every category is covered.</p>
                   <div class="tags"><span class="tag">Labels &amp; button text</span><span class="tag">UI controls</span><span class="tag">Selection fields</span><span class="tag">Sections</span></div>`,
            media: [{ src: IMG + "design-system-checklist.png", alt: "UI Design Quick Checklist", caption: "Do's and don'ts per category, linked to the detailed guidelines." }],
          },
        ],
      },
    },
    {
      id: "ux-ir-tracking",
      group: "solidworks",
      category: "UX excellence",
      title: "UX IR Tracking Dashboard",
      summary: "A data-driven UX quality dashboard that tracks and categorises hundreds of UX issues on 3DDashboard.",
      cover: IMG + "ux-ir-terms.png",
      meta: { Role: "UX Designer", Product: "3DDashboard", Team: "UX, QA managers, PD", Tools: "3DEXPERIENCE dashboards, datagrids, charts" },
      steps: {
        problem: {
          html: `<p>UX issues were spread across hundreds of IRs with no shared way to find, categorise or follow them. Stakeholders (UX and PD) had no clear view of the UX quality landscape.</p>`,
        },
        research: {
          html: `<p>Collaborated with QA managers to understand their existing issue-management methodologies, so UX-specific tracking could align with overall QA workflows and improve visibility and traceability.</p>`,
        },
        solution: {
          html: `<p>Designed and implemented a UX/UI Quality Dashboard that tracks, categorises and visualises the status of issues using standardised UX/UI terminology, and lets stakeholders filter IRs relevant to the user experience.</p>`,
          media: [
            { src: IMG + "ux-ir-terms.png", alt: "UX/UI Terms Count dashboard", caption: "UX/UI Terms Count — issues categorised by standardised terminology and tracked by state across 1,900+ IRs.", wide: true },
            { src: IMG + "ux-ir-dashboard.png", alt: "IR Task Owner dashboard", caption: "IR Task Owner — who owns each UX issue across UX, Dev, PD and QA.", wide: true },
          ],
        },
        impact: {
          html: `<p>Drafted a UX issue prioritisation framework to bring these issues into FD planning — positioning the team for smoother implementation once cross-functional alignment is secured.</p>`,
        },
      },
    },
    {
      id: "user-engagement",
      group: "solidworks",
      category: "UX excellence",
      title: "Customer Visits & Usability Testing",
      summary: "Visiting customers in their workspace and running usability tests to turn real workflows into ERs and IRs.",
      cover: IMG + "customer-visits.png",
      meta: { Role: "UX Designer", Product: "xDesign, xDrawings", Team: "UX team, PDs", Tools: "Customer visits, usability testing" },
      steps: {
        research: {
          html: `<p>Visited customers to understand their workflow in their own workspace and observe how they work with SOLIDWORKS and drawing sheets. Findings were shared with the wider UX team and PDs to create ERs and IRs.</p>`,
          media: [{ src: IMG + "customer-visits.png", alt: "Customer visit board: workflow map, opportunity areas, emotion map and enhancement ideas", caption: "From the customer's end-to-end workflow and emotion map to prioritised opportunity areas and enhancement ideas.", wide: true }],
        },
        define: {
          html: `<div class="insight-row">
                   <div class="insight"><span>😡</span><strong>Frustrated</strong><p>Pain points in the current workflow.</p></div>
                   <div class="insight"><span>😤</span><strong>Must have</strong><p>Capabilities users can't work without.</p></div>
                   <div class="insight"><span>😕</span><strong>Wished</strong><p>Opportunities that would delight.</p></div>
                 </div>`,
        },
        validate: {
          html: `<p>Conducted multiple usability tests to gather feedback on existing and new features for xDesign and xDrawings.</p>
                 <ol class="steps">
                   <li><span>01</span>Create moderator guides and task sheets, and define the data to be collected.</li>
                   <li><span>02</span>Compile findings and extract actionable insights — feedback, ideas, observations, bugs.</li>
                   <li><span>03</span>Prioritise key issues and share the top usability problems with the entire UX team.</li>
                 </ol>`,
          media: [
            { src: IMG + "usability-task-sheets.png", alt: "Moderator guide and task sheets", caption: "Moderator guide and task sheets." },
            { src: IMG + "usability-findings.png", alt: "Usability findings table", caption: "Findings per participant." },
            { src: IMG + "usability-top5-issues.png", alt: "Top 5 usability issues", caption: "Top 5 usability issues shared with the UX team.", wide: true },
          ],
        },
      },
    },

    // ---------------- DELMIAworks ----------------
    {
      id: "delmiaworks-1",
      group: "delmiaworks",
      category: "DELMIAworks project",
      title: "DELMIAworks project 1",
      short: "Project 1",
      summary: "Case study coming soon.",
      comingSoon: true,
      meta: { Role: "UX Designer", Product: "DELMIAworks" },
      steps: {},
    },
    {
      id: "delmiaworks-2",
      group: "delmiaworks",
      category: "DELMIAworks project",
      title: "DELMIAworks project 2",
      short: "Project 2",
      summary: "Case study coming soon.",
      comingSoon: true,
      meta: { Role: "UX Designer", Product: "DELMIAworks" },
      steps: {},
    },
    {
      id: "delmiaworks-3",
      group: "delmiaworks",
      category: "DELMIAworks project",
      title: "DELMIAworks project 3",
      short: "Project 3",
      summary: "Case study coming soon.",
      comingSoon: true,
      meta: { Role: "UX Designer", Product: "DELMIAworks" },
      steps: {},
    },
  ];

  return { STEPS, GROUPS, PROJECTS };
})();
