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
      cover: IMG + "error-manager-solution-1.png",
      meta: { Role: "UX Designer", Product: "SOLIDWORKS xDesign", Team: "PD, Dev, QA", Tools: "Adobe XD, 3DEXPERIENCE", Shipped: "R2024x FD03" },
      steps: {
        overview: {
          html: `<p>In parametric CAD, one edit can ripple through dozens of dependent features. When that happens in xDesign, errors and warnings pile up across the Design Manager tree — and users are left to hunt them down one by one.</p>
                 <p>I designed the <strong>Error and Warning Manager</strong>: a single, always-reachable dialog that gathers every failure in the model, ranks it by severity, points to where it lives in the tree and the 3D model, and lets users fix it without leaving the list.</p>`,
        },
        research: {
          html: `<p>I started with an <strong>audit of messaging patterns across the application</strong>, then ran usability sessions where participants modelled, edited and deliberately broke designs while thinking aloud. Every comment was logged against an observation and an insight, and colour-coded into themes.</p>
                 <p>Three pain points kept coming back:</p>
                 <ul>
                   <li><strong>No hierarchy for errors.</strong> Failures were shown the same way wherever they occurred, so users couldn't tell what mattered most or where to start.</li>
                   <li><strong>Hidden scale.</strong> Users didn't realise that one change had triggered <em>multiple</em> failures — or which features and entities were affected.</li>
                   <li><strong>No path to resolution.</strong> Messages described what went wrong but not how to fix it, leaving users stuck mid-modelling.</li>
                 </ul>
                 <blockquote>"Would prefer to stack all messages at one place and should be able to go to the previous messages by choice."</blockquote>`,
          media: [
            { src: IMG + "error-manager-research-1.png", alt: "Usability findings table: user comments, observations and colour-coded insights for message images", caption: "Session notes — every comment mapped to an observation and a colour-coded insight." },
            { src: IMG + "error-manager-research-3.png", alt: "Usability findings table for a second participant", caption: "Recurring themes: red reads as error, the set-level icon helps, highlighting in the graphics area is essential." },
            { src: IMG + "error-manager-research-2.png", alt: "Usability findings table including feedback on the error manager prototype", caption: "Users asked for better set-level messages and a list of every error in one place." },
            { src: IMG + "error-manager-research-4.png", alt: "Usability findings table showing incomplete information and hover behaviour insights", caption: "Incomplete information and missing selection feedback slowed recovery." },
            { src: IMG + "error-manager-mapping.png", alt: "Diagram mapping errors and warnings from the Design Manager tree into a single Error/Warning manager dialog", caption: "Mapping how errors surface today — tree icons, set-level badges and pop-ups — into one manager.", wide: true },
          ],
        },
        problem: {
          html: `<p>After their last modification, users were <strong>left in the dark</strong>: they didn't know which errors had appeared, how many features had failed, or which one caused the rest. Error icons cascaded down the tree, and each message lived in a different place.</p>
                 <p>That <strong>fragmentation made recovery slow and stressful</strong> — users expanded folders one by one, hovered over icons and rolled back features just to understand what had broken.</p>
                 <blockquote><strong>How might we</strong> give users one clear view of everything that broke, tell them what to fix first, and let them fix it right there?</blockquote>`,
          media: [
            { src: IMG + "error-manager-problem.png", alt: "xDesign Design Manager tree with error icons on many nested features and an empty-looking model", caption: "One change, many failures: error icons cascade through the tree with no summary of what broke or why.", wide: true },
          ],
        },
        define: {
          html: `<p>Synthesising the sessions gave us the design principles for the dialog:</p>
                 <ul>
                   <li><strong>One list, everything in it.</strong> "List of errors/warnings in one place is required."</li>
                   <li><strong>Severity at a glance.</strong> Red reads as a real problem, orange as something that can wait — warnings feel less scary.</li>
                   <li><strong>Keep the hierarchy.</strong> Sorting by set and feature, consistent with the Design Manager, helps users find issues faster.</li>
                   <li><strong>Show, don't tell.</strong> Highlighting the failing feature in the tree and the model builds confidence before editing or deleting.</li>
                   <li><strong>Guide, don't auto-fix.</strong> Users were wary of a one-click "Resolve" that might change their design intent; they wanted options and control.</li>
                 </ul>`,
        },
        ideate: {
          html: `<p>The concept: a <strong>centralised dialog that groups errors by severity</strong>, with filtering and an entry point that's always one click away.</p>
                 <p>I explored five end-to-end options in the product context and iterated with PD and Dev on:</p>
                 <ul>
                   <li><strong>Access</strong> — an easy way to open the manager from anywhere while working within technical limitations.</li>
                   <li><strong>Look and feel</strong> — how the dialog sits alongside the model without hiding it.</li>
                   <li><strong>Content</strong> — which kinds of messages belong in the manager and which stay inline.</li>
                   <li><strong>Filtering</strong> — where filters live and what users can filter by.</li>
                   <li><strong>Mapping</strong> — linking each row to its feature in the Design Manager tree and in the graphics area.</li>
                   <li><strong>Selection actions</strong> — what users can do once they select a feature in the list.</li>
                   <li><strong>Fix in place</strong> — editing the failing feature directly from the manager instead of hunting for it.</li>
                 </ul>`,
          media: [
            { src: IMG + "error-manager-ideation.png", alt: "Five storyboarded design options for the error manager shown as screen sequences", caption: "Five concepts storyboarded as screen flows before converging on one direction.", wide: true },
          ],
        },
        design: {
          html: `<p>I built <strong>working prototypes in Adobe XD</strong> that walked through the full journey: a change breaks the model, the user opens the manager, filters the list, selects a failing feature to see it highlighted in the tree and model, then edits it straight from the dialog.</p>
                 <p>Key interaction details in the spec:</p>
                 <ul>
                   <li>Filter by type — <strong>Errors</strong> and <strong>Warnings</strong> toggles at the top.</li>
                   <li>Columns for <strong>Feature/Entity</strong>, <strong>Set</strong> and <strong>Information</strong>; the Set column expands into a filter for the sets in the session.</li>
                   <li>Selecting a row shows the full message in an information panel below the list.</li>
                   <li>A context menu to <strong>Edit, Deactivate or Delete</strong> a feature directly from the manager; Edit opens the feature as a second tab in the same dialog.</li>
                   <li>A refresh reminder and button so the list reflects the latest state of the model.</li>
                 </ul>`,
          media: [
            { src: IMG + "error-manager-prototype.png", alt: "Annotated Feedback manager dialog prototype showing filters, columns, context menu and refresh", caption: "Annotated prototype spec — filtering, set column, information panel, context-menu edits and refresh.", wide: true },
          ],
        },
        validate: {
          html: `<p>I reviewed the design with <strong>product managers</strong> and tested the prototype with <strong>users handling complex, multi-failure models</strong>. Participants broke a design on purpose ("Delete all"), launched the manager and worked through the failures.</p>
                 <p>What we heard:</p>
                 <ul>
                   <li>The list immediately oriented users — they no longer had to step through the tree feature by feature.</li>
                   <li>Sorting by set and operation, and colour-coded severity, helped them decide what to tackle first.</li>
                   <li>Editing from the context menu felt natural and saved them from searching for the feature.</li>
                 </ul>
                 <blockquote>"Liked the error manager, this is all I needed."</blockquote>
                 <blockquote>"Oh yes I like this! Having this list is nice, I can skip going to them one by one."</blockquote>
                 <p>Testing also surfaced refinements that fed into the final design: <strong>update the list in real time</strong> as issues are resolved, a clearer <strong>count of errors</strong>, room to <strong>read long messages</strong> in full, and the ability to <strong>keep the dialog open</strong> while editing.</p>`,
        },
        solution: {
          html: `<p>The shipped <strong>Error and Warning Manager</strong> gives users one interactive dialog to identify and resolve model errors:</p>
                 <ul>
                   <li><strong>Centralised list</strong> of every error and warning in the model, grouped by feature, set and component.</li>
                   <li><strong>Severity at a glance</strong> with error and warning icons, plus filters to focus on one type.</li>
                   <li><strong>Mapping</strong> from each row to the failing feature in the Design Manager tree and the 3D model.</li>
                   <li><strong>Clear guidance</strong> — the information panel explains what failed and suggests how to fix it.</li>
                   <li><strong>Fix in place</strong> — Edit, Deactivate or Delete the feature right from the list.</li>
                 </ul>
                 <p>It launched in <strong>SOLIDWORKS Cloud R2024x FD03</strong>. See it in action in <a href="https://www.youtube.com/watch?v=n-XnwNtitAg&amp;list=PLiKqXuECiKNLOfRaPw50Z9JlULCJsHHA3&amp;index=4&amp;t=56s" target="_blank" rel="noopener">What's New in SOLIDWORKS Cloud R2024x FD03</a> (from 0:56).</p>
                 <div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/n-XnwNtitAg?start=56" title="What's New in SOLIDWORKS Cloud R2024x FD03 — Error and Warning Manager" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`,
          media: [
            { src: IMG + "error-manager-solution-1.png", alt: "Shipped Error and Warning Manager listing a mirror error and a fillet warning next to the 3D model", caption: "Errors and warnings listed with set, component and a clear explanation of what failed." },
            { src: IMG + "error-manager-solution-2.png", alt: "Context menu with Edit, Deactivate and Delete on a fillet warning in the Error and Warning Manager", caption: "Fix in place: Edit, Deactivate or Delete the failing feature from the list." },
          ],
        },
        impact: {
          html: `<p>The Error Manager turned error recovery from a scavenger hunt into a guided task. Its likely impact on the product and business:</p>
                 <ul>
                   <li><strong>Faster recovery</strong> — users see every failure at once and jump straight to the cause, instead of expanding the tree and rolling back features.</li>
                   <li><strong>Less abandonment and frustration</strong> — clear guidance keeps users modelling instead of starting over, especially newer cloud users.</li>
                   <li><strong>Fewer support requests</strong> — "why did my model break?" becomes self-serve.</li>
                   <li><strong>Stronger adoption of the cloud apps</strong> — a highlighted capability in the R2024x FD03 release, closing a gap users noticed when comparing with other CAD tools.</li>
                   <li><strong>A reusable pattern</strong> — severity, mapping and fix-in-place can guide how other xApps handle errors, supporting consistent messaging across the portfolio.</li>
                 </ul>
                 <p><strong>What I learned:</strong> users don't want magic fixes — they want visibility and control. Showing exactly where a problem is, and letting them act on it, builds more trust than an automatic "Resolve".</p>`,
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
      cover: IMG + "lost-refs-solution-1.png",
      meta: { Role: "UX Designer", Product: "SOLIDWORKS xDesign", Team: "PD, Dev, QA", Tools: "Adobe XD, 3DEXPERIENCE", Shipped: "R2025x GA" },
      steps: {
        overview: {
          html: `<p>Every feature in a parametric model — an extrude, a revolve, a sweep — is built on <strong>references</strong>: the sketches, faces, edges and bodies a user selected. In the feature dialog, each reference appears as a <strong>selection chip</strong>.</p>
                 <p>When upstream geometry is edited or deleted, those references break. I designed the recovery workflow that makes lost references <strong>visible, traceable and fixable</strong> — right where the user is working.</p>`,
        },
        problem: {
          html: `<p>Users had <strong>no way to trace lost references</strong>. When geometry was deleted, its chip simply vanished from the feature dialog. The feature went into an error or warning state, but nothing told the user <em>what</em> was missing or <em>where</em> it used to be.</p>
                 <p>That lack of visibility created frustration and <strong>increased cognitive load</strong>: users had to remember their original selections, compare the model by eye and rebuild features through trial and error.</p>
                 <blockquote><strong>How might we</strong> show users exactly which reference was lost and where, and let them repair it without leaving their flow?</blockquote>`,
          media: [
            { src: IMG + "lost-refs-problem.png", alt: "Extrude dialog showing remaining chips while the feature tree shows a warning state with no feedback about what is missing", caption: "In an error/warning state — but no feedback on which reference was lost.", wide: true },
          ],
        },
        research: {
          html: `<p>I <strong>observed real modelling workflows</strong> and reproduced common edits — deleting a sketch, a face or a body that later features depended on — across the feature set.</p>
                 <p>The same pattern appeared everywhere: <strong>selection chips silently disappeared</strong> in Extrude, Revolve, Sweep, Combine, Plane and more. Because it happened across so many features, this wasn't a one-off bug but a <strong>systemic gap</strong> in selection feedback.</p>
                 <ul>
                   <li>No indication that a reference had existed and was now missing.</li>
                   <li>No link between the broken feature and the place in the model where the reference used to be.</li>
                   <li>No guided way to replace the reference — users had to clear and re-select from scratch.</li>
                 </ul>`,
          media: [
            { src: IMG + "lost-refs-research.png", alt: "Four feature dialogs — Extrude, Combine, Plane and Revolve — with empty selection boxes where chips went missing", caption: "Missing chips across Extrude, Combine, Plane and Revolve — the same silent failure in every feature.", wide: true },
          ],
        },
        define: {
          html: `<p>From the research, I framed the principles for the recovery workflow:</p>
                 <ul>
                   <li><strong>Never lose the trace.</strong> A missing reference should stay in the dialog as a placeholder, not disappear.</li>
                   <li><strong>Show where it was.</strong> Highlight the reference's last known position in the graphics area.</li>
                   <li><strong>Fix in context.</strong> Let users replace or remove the reference where they're already looking — the model.</li>
                   <li><strong>One pattern everywhere.</strong> The same behaviour in every feature that takes selections, so users learn it once.</li>
                 </ul>`,
        },
        ideate: {
          html: `<p>I iterated on multiple workflows to <strong>retain lost or deleted chips in the dialog</strong> and <strong>highlight them</strong>, so users could:</p>
                 <ul>
                   <li><strong>Replace</strong> the highlighted lost reference with new geometry, or</li>
                   <li><strong>Delete</strong> the chip if it's no longer needed —</li>
                 </ul>
                 <p>directly from the graphics area. The storyboards evolved over four rounds — first iteration, second iteration, a refined second pass and the final iteration — tested against every feature type, plus an edge case for out-of-date references.</p>`,
          media: [
            { src: IMG + "lost-refs-ideation.jpg", alt: "Four rounds of storyboard iterations for the missing reference workflow across feature types", caption: "Four rounds of storyboards, each covering the full set of features that take selections.", wide: true },
          ],
        },
        design: {
          html: `<p>I built <strong>working prototypes in Adobe XD</strong> to show the end-to-end journey with the highlighted selection chip:</p>
                 <ul>
                   <li>The broken feature opens in <strong>edit mode</strong>, and the lost reference stays in the dialog as a <strong>"Missing" chip</strong>.</li>
                   <li>Clicking the chip <strong>highlights the reference's last position</strong> in the model.</li>
                   <li>A floating flag offers <strong>Replace</strong> and <strong>Delete</strong> next to the highlighted geometry.</li>
                   <li>Choosing Replace turns the cursor into <strong>"Replace selection" mode</strong>, so the next pick swaps in the new reference.</li>
                 </ul>`,
          media: [
            { src: IMG + "lost-refs-prototype.jpg", alt: "Annotated prototype: Extrude in edit mode, Missing chip highlighted, last position highlighted on the model and a Replace/Delete flag", caption: "Annotated prototype — Missing chip, highlighted last position, Replace/Delete flag and Replace-selection cursor.", wide: true },
          ],
        },
        validate: {
          html: `<p>I reviewed the workflow with <strong>engineers</strong> and tested it on <strong>real scenarios of geometry deletion</strong> — deleting sketches, faces and bodies that downstream features depended on.</p>
                 <ul>
                   <li><strong>Technical feasibility:</strong> engineering reviews looked at how the highlight and Replace flow should behave for each kind of reference — sketches, faces, edges and bodies.</li>
                   <li><strong>Coverage:</strong> scenarios ran across Extrude, Revolve, Sweep, Combine, Plane and other features to make sure the pattern held everywhere.</li>
                   <li><strong>Clarity:</strong> users could identify the lost reference and its location without hunting through the tree.</li>
                   <li><strong>Control:</strong> keeping both Replace and Delete — rather than auto-repairing — let users preserve their design intent.</li>
                 </ul>`,
        },
        solution: {
          html: `<p>The shipped workflow <strong>highlights missing references and guides users to replace or delete them directly</strong>:</p>
                 <ul>
                   <li><strong>Persistent missing chips</strong> — lost references stay in the feature dialog instead of silently disappearing.</li>
                   <li><strong>Visual highlight</strong> of where the reference used to be in the graphics area.</li>
                   <li><strong>Contextual Replace / Delete</strong> actions right next to the highlighted geometry.</li>
                   <li><strong>Consistent behaviour</strong> across features that take selections — Extrude, Revolve, Combine, Plane and more.</li>
                 </ul>
                 <p>It launched in <strong>SOLIDWORKS Cloud R2025x GA</strong>. See it in <a href="https://www.youtube.com/watch?v=2Ncwo5Ts4D4&amp;list=PLiKqXuECiKNLOfRaPw50Z9JlULCJsHHA3&amp;index=3&amp;t=92s" target="_blank" rel="noopener">What's New in SOLIDWORKS Cloud R2025x GA</a> (from 1:32).</p>
                 <div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/2Ncwo5Ts4D4?start=92" title="What's New in SOLIDWORKS Cloud R2025x GA — missing references" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`,
          media: [
            { src: IMG + "lost-refs-solution-1.png", alt: "Extrude dialog with a highlighted Reference chip and a Replace/Delete flag next to the missing face on the model", caption: "Select the missing reference — its location is highlighted with Replace and Delete right beside it." },
            { src: IMG + "lost-refs-solution-2.png", alt: "Extrude dialog after replacing the reference, with the new face highlighted on the model", caption: "Replaced in one step — the feature rebuilds with the new reference." },
            { src: IMG + "lost-refs-solution-3.jpg", alt: "The missing reference workflow in Extrude, Combine, Plane and Revolve dialogs", caption: "One consistent pattern across Extrude, Combine, Plane and Revolve.", wide: true },
          ],
        },
        impact: {
          html: `<p>Lost references are one of the most common ways a parametric model breaks. Making them traceable likely had impact on both the product and the business:</p>
                 <ul>
                   <li><strong>Faster repair</strong> — users fix broken features in a couple of clicks instead of rebuilding them or rolling back edits.</li>
                   <li><strong>Lower cognitive load</strong> — no need to remember original selections; the model shows what was lost and where.</li>
                   <li><strong>More confident editing</strong> — when breakage is easy to recover from, users experiment with design changes more freely.</li>
                   <li><strong>Fewer support cases</strong> around "my feature failed and I don't know why".</li>
                   <li><strong>Product maturity and adoption</strong> — a highlighted R2025x GA capability that closes a key robustness gap for professional CAD users moving to the cloud.</li>
                   <li><strong>A reusable interaction pattern</strong> — one selection-feedback model applied across features, reducing design and development effort for new ones.</li>
                 </ul>
                 <p><strong>What I learned:</strong> in complex tools, silence is the worst feedback. Keeping a visible trace of what went wrong — and putting the fix exactly where the user is looking — turns a dead end into a quick, recoverable step.</p>`,
        },
      },
    },
    {
      id: "messaging",
      group: "solidworks",
      category: "Portfolio project",
      title: "Bringing Order to Messaging Across xApps",
      short: "Messaging",
      summary: "A decision framework and content guidelines for when to show an error, warning or information message — and what it should say.",
      cover: IMG + "messaging-flowchart.svg",
      meta: { Role: "UX Designer", Product: "SOLIDWORKS xApps — xDesign, xDrawings and more", Team: "UX, PD, Dev, Doc", Tools: "Flowcharts, usability testing, design system" },
      steps: {
        overview: {
          html: `<p>Every message an application shows — an error, a warning, a hint — is a small conversation with the user. Across the SOLIDWORKS xApps, those conversations had grown without a plan.</p>
                 <p>As part of driving UX excellence across the xApps, I spent months <strong>auditing every place messages appeared</strong>, finding the patterns behind them and turning them into a <strong>decision framework</strong> and <strong>content guidelines</strong> in the design system — so every team knows <em>when</em> to show a message, <em>which type</em> to use and <em>what</em> it should say.</p>`,
        },
        problem: {
          html: `<p>Messaging across the xApps was <strong>inconsistent and hard to understand</strong>. With no defined guidelines, every developer wrote messages their own way:</p>
                 <ul>
                   <li><strong>Random message types</strong> — the same situation raised an error in one app and a warning or information message in another.</li>
                   <li><strong>Jargon and expert language</strong> — internal or technical terms only specialists could decode.</li>
                   <li><strong>Mixed content</strong> — titles that didn't say what happened, and no explanation of why it happened or how to fix it.</li>
                   <li><strong>No rules for placement or timing</strong> — messages appeared in different places, sometimes covering the model, sometimes not at all.</li>
                 </ul>
                 <p>The result: users couldn't tell how serious a message was, didn't know how to recover, and learned to dismiss messages without reading them.</p>
                 <blockquote><strong>How might we</strong> give every team a clear, shared way to decide when a message is needed, which type it should be and what it must say?</blockquote>`,
        },
        research: [
          {
            html: `<h4>Auditing messages across the applications</h4>
                   <p>I worked for months collecting <strong>every location across the applications where messages were displayed</strong> — inside commands, during direct edits in the model and tree, and from platform activity like saving, loading and switching apps.</p>
                   <ul>
                     <li>Catalogued each message with its trigger, type, wording and where it appeared on screen.</li>
                     <li>Grouped them by <strong>pattern of occurrence</strong> — when in the workflow they appeared and what the user was doing at that moment.</li>
                     <li>Flagged mismatches: wrong type for the severity, missing explanation, missing next step, unclear wording.</li>
                   </ul>`,
          },
          {
            html: `<h4>Usability testing</h4>
                   <p>Alongside the audit, I ran usability tests with moderator guides and task sheets focused on how users <strong>notice, read and act on messages</strong>. Findings were compiled per participant and prioritised into the top usability issues shared with the whole UX team.</p>`,
            media: [
              { src: IMG + "usability-findings.png", alt: "Findings table with usability issues, quotes and recommendations per participant", caption: "Findings per participant — issues, quotes and recommendations." },
              { src: IMG + "usability-top5-issues.png", alt: "Top 5 usability issues for messaging with categories, suggestions and comments", caption: "Top 5 usability issues: message location, content, error manager, indicators and help." },
            ],
          },
        ],
        define: {
          html: `<h4>Key insights</h4>
                 <ul>
                   <li><strong>Where a message appears matters as much as what it says.</strong> Messages should sit close to the point of action without covering the model.</li>
                   <li><strong>Titles must convey the issue.</strong> Users read the title and little else — it has to say what happened in plain words.</li>
                   <li><strong>Users want one place for messages.</strong> Scattered messages are easy to miss and impossible to come back to.</li>
                   <li><strong>Closing a message shouldn't erase it.</strong> Once an error was dismissed, there was no indication that a problem still existed.</li>
                   <li><strong>Messages can be more than text.</strong> A link to help, a highlight in the model or an action button often explains better than a sentence.</li>
                 </ul>
                 <h4>Design principles</h4>
                 <ul>
                   <li><strong>Type follows severity.</strong> Error, warning and information each mean one thing, everywhere.</li>
                   <li><strong>Context decides.</strong> Whether the user is in a command, editing directly or waiting on the platform changes what they need to hear.</li>
                   <li><strong>Every message answers three questions</strong> — what happened, why it happened and how to fix it.</li>
                   <li><strong>Silence is a valid choice.</strong> If the user doesn't need to act or know, don't interrupt them.</li>
                 </ul>`,
        },
        ideate: {
          html: `<p>From the patterns in the audit, I built a <strong>large decision flowchart</strong> that any designer or developer can walk through to decide which message to show. It splits messaging into three levels:</p>
                 <ul>
                   <li><strong>Command level</strong> — while the user works in a command: missing prerequisites when starting it, invalid inputs while inside it, and the outcome after confirming (success, partial success, failure or a conflict with existing geometry).</li>
                   <li><strong>Not command level</strong> — direct actions on the model, like deleting or dragging: does it affect geometry, does it need an immediate decision, does it cause a conflict?</li>
                   <li><strong>Platform generated</strong> — system activity like saving, loading, switching apps or solving geometry: does the user need the status, is it still running, is there a result to act on?</li>
                 </ul>
                 <p>The chart below is a simplified version I redrew for this portfolio.</p>`,
          media: [
            { src: IMG + "messaging-flowchart.svg", alt: "Decision flowchart with three lanes — command level, not command level and platform generated — ending in error, warning, information, dialog, loader or no message", caption: "Simplified decision flow: which message to show, for command-level, non-command and platform-generated situations.", wide: true },
          ],
        },
        design: {
          html: `<p>Next I defined the <strong>anatomy of each message type</strong>, so content is consistent no matter who writes it. Errors and warnings answer what happened, why, and how to fix it; information messages guide the next step; success messages confirm what completed.</p>
                 <div class="msg-legend"><span class="msg-tag what">What happened</span><span class="msg-tag why">Why it happened</span><span class="msg-tag fix">How to fix it</span></div>
                 <div class="msg-anatomy">
                   <div class="msg-card error"><span class="msg-type">Error</span><div class="msg-head"><span class="msg-icon">!</span><strong class="what">Revolve has no axis</strong><span class="msg-close">×</span></div><p><span class="why">The line used as the axis was deleted.</span> <span class="fix">Select a line or edge to use as the new axis.</span></p></div>
                   <div class="msg-card warning"><span class="msg-type">Warning</span><div class="msg-head"><span class="msg-icon">!</span><strong class="what">Chamfer skipped on 2 edges</strong><span class="msg-close">×</span></div><p><span class="why">The distance is longer than those edges.</span> <span class="fix">Enter a distance between 0.1 and 12 mm.</span></p></div>
                   <div class="msg-card info"><span class="msg-type">Information</span><div class="msg-head"><span class="msg-icon">i</span><strong class="what">Select a plane to start</strong><span class="msg-close">×</span></div><p><span class="why">A sketch needs a flat face or plane.</span> <span class="fix">Pick a plane in the graphics area.</span></p></div>
                   <div class="msg-card success"><span class="msg-type">Success</span><div class="msg-head"><span class="msg-icon">✓</span><strong class="what">Bracket saved</strong><span class="msg-close">×</span></div><p><span class="why">Revision B is now in your collaborative space.</span></p></div>
                 </div>
                 <p class="msg-note">Illustrative examples written for this portfolio.</p>
                 <h4>Content rules</h4>
                 <ul>
                   <li><strong>Plain language</strong> — no internal terms, codes or jargon; name things the way the UI names them.</li>
                   <li><strong>The title says what happened</strong>, in a short sentence-case phrase.</li>
                   <li><strong>The body explains why and how to fix it</strong> — including valid ranges or the exact selection needed.</li>
                   <li><strong>One message, one type</strong> — never mix an error with advice for an unrelated issue.</li>
                   <li><strong>Placement</strong> — close to the point of action, never covering the model, with a persistent indicator until the problem is fixed.</li>
                 </ul>`,
        },
        validate: {
          html: `<p>I validated the framework against the real messages collected in the audit and with the people who would use it every day:</p>
                 <ul>
                   <li><strong>Walkthroughs of existing messages</strong> — running audited messages through the flowchart to check that it reached a clear, consistent answer for each.</li>
                   <li><strong>Reviews with product definition and development</strong> — making sure the levels and decisions matched how commands and platform activity actually work.</li>
                   <li><strong>Usability findings as a checklist</strong> — each of the top issues (location, unclear titles, one place for messages, indicators after closing, more than text) mapped to a rule in the guidelines.</li>
                 </ul>`,
        },
        solution: {
          html: `<p>The result is a <strong>Messaging and Notifications guideline</strong> in the design system that gives every xApp team one shared approach:</p>
                 <ul>
                   <li><strong>A clear taxonomy</strong> — error, warning, information, success, dialog prompt, loader or no message.</li>
                   <li><strong>Decision flowcharts</strong> for command-level, non-command and platform-generated situations.</li>
                   <li><strong>Message anatomy</strong> — what happened, why, and how to fix it — with content and placement rules.</li>
                 </ul>`,
          media: [
            { src: IMG + "design-system-messaging.png", alt: "Messaging and Notifications guideline pages in the design system", caption: "Messaging and Notifications guidelines published in the design system.", wide: true },
          ],
        },
        impact: {
          html: `<p>Messaging touches every workflow in every app, so a shared framework likely had a broad effect:</p>
                 <ul>
                   <li><strong>Consistency across xApps</strong> — the same situation produces the same type of message with the same structure.</li>
                   <li><strong>Faster recovery</strong> — users learn what went wrong and how to fix it without searching help or contacting support.</li>
                   <li><strong>Less guesswork for developers</strong> — a flowchart and content rules replace one-off decisions about message type and wording.</li>
                   <li><strong>Fewer interruptions</strong> — "no message" became a deliberate choice, so the messages that do appear carry weight.</li>
                   <li><strong>A foundation for future features</strong> — new commands start from the guidelines instead of inventing their own messaging.</li>
                 </ul>
                 <p><strong>What I learned:</strong> good messaging is a system, not a copywriting task. Deciding <em>when</em> to speak matters as much as choosing the words.</p>`,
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
      title: "Evolving the xApps Design System",
      short: "Design System Updation",
      summary: "Messaging, inline messaging, contextual toolbar, checkbox and switch guidelines — plus a spec checklist every feature author reads.",
      cover: IMG + "design-system-toolbar.png",
      meta: { Role: "UX Designer (contributor)", Product: "SOLIDWORKS xApps design system", Team: "UX team, PD, Dev", Tools: "Adobe XD, Figma, internal wiki" },
      steps: {
        overview: {
          html: `<p>A design system only works if people can find the answer they need at the moment they need it. Working with the UX team, I helped <strong>extend and update the SOLIDWORKS xApps design system</strong> — filling gaps in component guidance and turning recurring review comments into rules everyone can follow.</p>
                 <div class="taxonomy">
                   <div class="tax-card" style="--tone:#d93a4f"><h5>Messaging &amp; notifications</h5><p>When to show an error, warning, information or success message, and what it says.</p></div>
                   <div class="tax-card" style="--tone:#2a95c9"><h5>Inline messaging</h5><p>Status, constraint and guidance messages placed right next to the input.</p></div>
                   <div class="tax-card" style="--tone:#f2b843"><h5>Contextual toolbars</h5><p>Sizing, spacing and grouping for mouse and touch.</p></div>
                   <div class="tax-card" style="--tone:#2e9d57"><h5>Checkboxes &amp; switches</h5><p>Which control to use, how to label it and how it behaves.</p></div>
                   <div class="tax-card" style="--tone:#0f3d5e"><h5>UI Design Quick Checklist</h5><p>A must-read for everyone writing specs for new feature requirements.</p></div>
                 </div>`,
        },
        problem: {
          html: `<p>The xApps were growing fast, with many designers, product definition (PD) owners and developers shaping features in parallel. Where the design system was silent or outdated, each person filled the gap differently:</p>
                 <ul>
                   <li><strong>Missing guidance</strong> for everyday components — contextual toolbars, checkboxes versus switches, inline messages.</li>
                   <li><strong>Different sizes and spacing</strong> for the same toolbar in different apps, and no rules for touch.</li>
                   <li><strong>Messages written ad hoc</strong>, with mixed types and expert language.</li>
                   <li><strong>Specs reaching development incomplete</strong> — labels, states and edge cases were discovered late, causing rework and UX issues after release.</li>
                 </ul>
                 <blockquote><strong>How might we</strong> make the right decision the easy decision — for designers, PD and developers — before a spec is handed to development?</blockquote>`,
        },
        research: {
          html: `<ul>
                   <li><strong>Component audit across xApps</strong> — collected screenshots of toolbars, checkboxes, switches and messages to compare sizes, spacing, labels and behaviour.</li>
                   <li><strong>Review comments and recurring questions</strong> — the same feedback kept appearing in spec reviews (label case, OK/Cancel versus Close, too many primary buttons, missing field prompts).</li>
                   <li><strong>Issue data</strong> — UX/UI issues reported against the apps (see the <a href="case-study.html?p=ux-ir-tracking">UX IR Tracking Dashboard</a>) showed visual and layout problems as the largest group.</li>
                   <li><strong>Messaging research</strong> — the months-long messaging audit and usability tests from the <a href="case-study.html?p=messaging">Messaging</a> project.</li>
                 </ul>`,
        },
        define: {
          html: `<p>I framed a few principles for every guideline I worked on:</p>
                 <ul>
                   <li><strong>Decision first.</strong> Start with <em>when</em> to use a component, not just how it looks.</li>
                   <li><strong>Measurable specs.</strong> Exact sizes, padding and row heights, so there is nothing to interpret.</li>
                   <li><strong>Mouse and touch.</strong> Every interactive component defines both.</li>
                   <li><strong>Show, don't just tell.</strong> Examples and do's and don'ts beside every rule.</li>
                   <li><strong>Reachable at the right moment.</strong> A short checklist links back to the detailed pages, so spec authors read it while they write.</li>
                 </ul>`,
        },
        ideate: {
          html: `<p>Each guideline page follows the same structure, so readers always know where to look:</p>
                 <div class="flow-steps">
                   <div class="flow-step"><i>01</i><b>Usage</b><span>When to use it, and when not to</span></div>
                   <div class="flow-step"><i>02</i><b>Anatomy</b><span>The parts and their names</span></div>
                   <div class="flow-step"><i>03</i><b>Sizing &amp; spacing</b><span>Mouse and touch values</span></div>
                   <div class="flow-step"><i>04</i><b>States &amp; behaviour</b><span>Default, hover, disabled, error</span></div>
                   <div class="flow-step"><i>05</i><b>Content</b><span>Labels, case and wording</span></div>
                 </div>
                 <p>Drafts went through the UX team's review cycle, and decision-heavy topics such as messaging were turned into flowcharts.</p>`,
        },
        design: [
          {
            html: `<h4>Contextual toolbars</h4>
                   <p>Defined toolbar sizing for <strong>mouse and touch</strong>, so the same toolbar scales predictably across devices: button size including border, margins, padding, row height and the font for section labels.</p>`,
            media: [{ src: IMG + "design-system-toolbar.png", alt: "Contextual toolbar sizing for mouse and touch, with margins, padding, row height and button sizes", caption: "Contextual toolbar sizing — mouse and touch variants, plus the sectioned toolbar.", wide: true }],
          },
          {
            html: `<h4>Checkboxes and switches</h4>
                   <p>Two controls that look interchangeable but behave differently. The guideline makes the choice explicit:</p>
                   <div class="ctrl-compare">
                     <div class="ctrl-card">
                       <h5>Checkbox</h5>
                       <div class="ctrl-demo"><span class="fake-check on">Show dimensions</span><span class="fake-check">Show relations</span><span class="fake-check on">Merge result</span></div>
                       <ul><li>Select one or more options from a list.</li><li>Takes effect when the user confirms (OK or Apply).</li><li>Label describes the option, not the action.</li></ul>
                     </div>
                     <div class="ctrl-card">
                       <h5>Switch</h5>
                       <div class="ctrl-demo"><span class="fake-switch on">Snap to grid<i></i></span><span class="fake-switch">Show origin<i></i></span></div>
                       <ul><li>Turns a single setting on or off.</li><li>Takes effect immediately, with no confirm step.</li><li>Label names the setting; the switch shows its state.</li></ul>
                     </div>
                   </div>`,
          },
          {
            html: `<h4>Messaging and notifications</h4>
                   <p>Guidelines for when to use which type of message, with decision flows and the anatomy of each message — what happened, why, and how to fix it.</p>
                   <div class="pill-row"><span class="pill pill-error">Error</span><span class="pill pill-warn">Warning</span><span class="pill pill-info">Info</span><span class="pill pill-success">Success</span></div>`,
            media: [{ src: IMG + "design-system-messaging.png", alt: "Messaging and notifications guideline with decision flows and message layout", caption: "Decision flows and the message layout for each notification type." }],
          },
          {
            html: `<h4>Inline messaging</h4>
                   <p>When a message belongs next to the input instead of in a notification, and which type to use.</p>
                   <div class="pill-row"><span class="pill pill-info">Status</span><span class="pill pill-warn">Constrained</span><span class="pill pill-success">Guided</span></div>`,
            media: [{ src: IMG + "design-system-inline.png", alt: "Inline messaging decision flow", caption: "A decision flow for when to use an inline message — and which type." }],
          },
          {
            html: `<h4>UI Design Quick Checklist</h4>
                   <p>Detailed guidelines only help if people read them. I created a <strong>one-page checklist that everyone writing a spec for a new feature requirement needs to read</strong> before handing it to development. Each category lists the key do's and don'ts and links to the full guideline.</p>
                   <div class="tags"><span class="tag">Labels &amp; button text</span><span class="tag">UI controls</span><span class="tag">Selection fields</span><span class="tag">Sections</span></div>
                   <ul>
                     <li>Is every control labelled, with the correct case — Title Case for headers and sentence case for other labels?</li>
                     <li>Are you using OK/Cancel or Close correctly, with at most one primary button?</li>
                     <li>Does every selection field have a header and a prompt?</li>
                     <li>Are critical controls kept out of collapsible sections?</li>
                   </ul>`,
            media: [{ src: IMG + "design-system-checklist.png", alt: "UI Design Quick Checklist", caption: "Do's and don'ts per category, linked to the detailed guidelines." }],
          },
        ],
        validate: {
          html: `<ul>
                   <li><strong>UX team reviews</strong> — every guideline was reviewed by fellow designers before publishing.</li>
                   <li><strong>PD and developer reviews</strong> — checked that values and behaviours could be built consistently across apps.</li>
                   <li><strong>Tried on real specs</strong> — new feature specs were checked against the guidelines and checklist, and the gaps they exposed fed back into the pages.</li>
                 </ul>`,
        },
        impact: {
          html: `<ul>
                   <li><strong>Consistency across xApps</strong> — the same toolbar, control or message looks and behaves the same everywhere.</li>
                   <li><strong>Better specs, less rework</strong> — the checklist catches missing labels, states and wording before development starts.</li>
                   <li><strong>Faster decisions</strong> — designers, PD and developers settle questions with a link instead of a meeting.</li>
                   <li><strong>Ready for touch</strong> — components define touch sizes from the start.</li>
                   <li><strong>Fewer UX issues downstream</strong> — clearer rules target the issue groups seen most often in the IR data.</li>
                 </ul>
                 <p><strong>What I learned:</strong> a design system is a product with its own users. The most valuable addition wasn't a new component — it was the checklist that brought the guidelines into people's everyday workflow.</p>`,
        },
      },
    },
    {
      id: "ux-ir-tracking",
      group: "solidworks",
      category: "UX excellence",
      title: "Making UX Quality Measurable: the UX IR Tracking Dashboard",
      short: "UX IR Tracking Dashboard",
      summary: "Finding the UX/UI issues hidden among 1,900+ incident reports, and a dashboard to track, target and reduce them across xApps.",
      cover: IMG + "ux-ir-terms.png",
      meta: { Role: "UX Designer", Product: "3DDashboard", Team: "UX, QA managers, PD", Tools: "SAP BI Launch Pad, 3DDashboard datagrids and charts" },
      steps: {
        overview: {
          html: `<p>I was asked to answer a simple question with no easy answer: <strong>how many of the issues reported against the xApps are really UX/UI issues — and where are they?</strong></p>
                 <p>I gathered every recorded incident report (IR), filtered out the ones related to UX/UI using a terminology I defined, and built a <strong>UX IR Tracking Dashboard</strong> that shows which disciplines and areas have the most issues, who owns them and whether the count is going down.</p>
                 <div class="stat-row">
                   <div class="stat"><strong>1,900+</strong><span>Incident reports analysed</span></div>
                   <div class="stat"><strong>30</strong><span>UX/UI filter terms</span></div>
                   <div class="stat"><strong>6</strong><span>UX disciplines</span></div>
                   <div class="stat"><strong>320+</strong><span>Issue tasks tracked by owner</span></div>
                 </div>`,
        },
        problem: {
          html: `<p>UX/UI issues were spread across a large pool of incident reports from every xApp, mixed in with crashes, performance problems and functional bugs. Nothing marked an issue as UX-related, so:</p>
                 <ul>
                   <li>The team couldn't say <strong>how many UX/UI issues</strong> existed, or whether that number was growing or shrinking.</li>
                   <li>No one could see <strong>which areas of UX</strong> — visual, interaction, content — produced the most problems.</li>
                   <li>Ownership was unclear: UX issues sat with developers, PD and QA as well as with the UX team.</li>
                   <li>Without data, <strong>resolution couldn't be prioritised</strong> or planned into releases.</li>
                 </ul>
                 <blockquote><strong>How might we</strong> make UX quality visible and measurable, so the team can target the areas with the most issues and track the count down?</blockquote>`,
        },
        research: {
          html: `<ul>
                   <li><strong>Gathering the data</strong> — used <strong>SAP BI Launch Pad</strong> to capture all issues recorded across the xApps, with their state, discipline, app and owner.</li>
                   <li><strong>Reading the language of issues</strong> — went through issue titles and descriptions to learn how testers, developers and customers describe UX problems in their own words ("not visible", "misaligned", "no feedback", "tooltip missing").</li>
                   <li><strong>Working with QA managers</strong> — understood their existing issue-management methods, so UX tracking would align with QA workflows rather than create a parallel process.</li>
                 </ul>`,
        },
        define: [
          {
            html: `<p>From that language, I defined a <strong>UX/UI terminology</strong>: filter terms that flag an issue as UX-related, each grouped into a discipline. This turned free text into data the team could filter and count.</p>
                   <p>The first insight was immediate: <strong>half of all UX/UI matches were visual and layout issues</strong>, while content issues were rare.</p>
                   <div class="treemap" role="img" aria-label="Treemap of UX/UI term matches by discipline: visual and layout 50.2%, general UX 21%, interaction and navigation 13%, feedback 12.3%, content and language 3.5%">
                     <div class="tm-tile" style="--tone:#e0506e"><strong>50.2%</strong><b>Visual and layout</b><small>606 matches</small><div class="tm-terms"><span>align</span><span>appear</span><span>color</span><span>display</span><span>font</span><span>icon</span><span>highlight</span><span>visible</span></div></div>
                     <div class="tm-col">
                       <div class="tm-tile" style="--tone:#0f3d5e;flex:21"><strong>21.0%</strong><b>General UX</b><small>254 matches</small><div class="tm-terms"><span>lag</span><span>response</span><span>consistent</span></div></div>
                       <div class="tm-row" style="flex:25.3">
                         <div class="tm-tile" style="--tone:#2a95c9;flex:13"><strong>13.0%</strong><b>Interaction and navigation</b><small>157 matches</small><div class="tm-terms"><span>click</span><span>button</span><span>hover</span><span>scroll</span><span>select</span><span>touch</span><span>link</span></div></div>
                         <div class="tm-tile" style="--tone:#5b4bd6;flex:12.3"><strong>12.3%</strong><b>Feedback</b><small>148 matches</small><div class="tm-terms"><span>error</span><span>warning</span><span>feedback</span></div></div>
                       </div>
                       <div class="tm-tile tm-slim" style="--tone:#f2b843;flex:3.5"><strong>3.5%</strong><b>Content and language</b><div class="tm-terms"><span>label</span><span>text</span><span>tooltip</span><span>message</span></div></div>
                     </div>
                   </div>
                   <div class="tm-tile tm-wide" style="--tone:#2e9d57"><b>Usability and accessibility</b><small>Also tracked</small><div class="tm-terms"><span>default</span><span>confirmation</span><span>missing</span><span>incorrect</span></div></div>
                   <p class="msg-note">Tile area = share of UX/UI term matches. Chips are the filter terms in each discipline.</p>`,
          },
          {
            html: `<h4>Goals for the dashboard</h4>
                 <ul>
                   <li><strong>Track</strong> all UX/UI issues across xApps in one place.</li>
                   <li><strong>Reveal hotspots</strong> — the disciplines, terms and apps with the most issues.</li>
                   <li><strong>Show ownership</strong> — how many UX-relevant issues sit with each UX team member and with other teams.</li>
                   <li><strong>Reduce the count</strong>, and show the trend of closed versus open issues over time.</li>
                 </ul>`,
          },
        ],
        ideate: {
          html: `<p>I designed the data flow and the dashboard structure together, so each tab answers one question:</p>
                 <div class="flow-steps">
                   <div class="flow-step"><i>01</i><b>Capture</b><span>All recorded issues from SAP BI Launch Pad</span></div>
                   <div class="flow-step"><i>02</i><b>Filter</b><span>Match UX/UI terms to flag UX-relevant issues</span></div>
                   <div class="flow-step"><i>03</i><b>Categorise</b><span>Group terms into disciplines</span></div>
                   <div class="flow-step"><i>04</i><b>Visualise</b><span>Charts and datagrids on 3DDashboard</span></div>
                   <div class="flow-step"><i>05</i><b>Act</b><span>Target hotspots and track the count down</span></div>
                 </div>
                 <ul>
                   <li><strong>Overview</strong> — the overall picture of UX/UI issues.</li>
                   <li><strong>Discipline</strong> — issues by app and area.</li>
                   <li><strong>UX/UI Terms Count</strong> — which terms and categories appear most, and in which state.</li>
                   <li><strong>Closed and Unclosed Trend</strong> — is the count going down?</li>
                   <li><strong>IR Task Owner</strong> — who owns UX issues, per team and per UX team member.</li>
                 </ul>`,
        },
        design: {
          html: `<p>Each view pairs a <strong>chart for the pattern</strong> with a <strong>filterable datagrid for the detail</strong>, so a manager can spot a hotspot and a designer can open the exact issues behind it.</p>
                 <ul>
                   <li><strong>Category share</strong> — a pie of UX/UI categories shows at a glance where issues concentrate.</li>
                   <li><strong>Terms by state</strong> — stacked bars per term show both volume and progress (opened, technical analysis, final validation).</li>
                   <li><strong>Owner views</strong> — counts per UX team member and per team (UX, Dev, PD, QA), with colour-coded rows in the task list.</li>
                   <li><strong>Filters everywhere</strong> — by UX term, UX/not UX and owner, so each stakeholder sees their slice.</li>
                 </ul>`,
          media: [
            { src: IMG + "ux-ir-terms.png", alt: "UX/UI Terms Count dashboard", caption: "UX/UI Terms Count — category share, terms by state and the filtered issue list.", wide: true },
          ],
        },
        validate: {
          html: `<ul>
                   <li><strong>Spot-checking the filter</strong> — sampled flagged and unflagged issues to confirm the terms caught real UX problems, then refined ambiguous terms.</li>
                   <li><strong>Reviews with QA managers and the UX team</strong> — confirmed the categories made sense, and that the owner views matched how work is assigned.</li>
                   <li><strong>Iterating on the views</strong> — adjusted charts and filters based on the questions stakeholders actually asked of the data.</li>
                 </ul>`,
        },
        solution: {
          html: `<p>The UX IR Tracking Dashboard on 3DDashboard gives UX, PD and QA <strong>one shared view of UX quality</strong> across the xApps — what the issues are, where they concentrate, who owns them and how the count is trending.</p>
                 <h4>What the data showed</h4>
                 <p>Share of UX/UI term matches by category, from the terms analysis:</p>
                 <div class="share-bars">
                   <div class="share-bar" style="--tone:#e0506e;--w:50.2%"><span>Visual and layout</span><div class="track"><div class="fill"></div></div><b>50.2%</b></div>
                   <div class="share-bar" style="--tone:#0f3d5e;--w:21%"><span>General UX</span><div class="track"><div class="fill"></div></div><b>21.0%</b></div>
                   <div class="share-bar" style="--tone:#2a95c9;--w:13%"><span>Interaction</span><div class="track"><div class="fill"></div></div><b>13.0%</b></div>
                   <div class="share-bar" style="--tone:#5b4bd6;--w:12.3%"><span>Feedback</span><div class="track"><div class="fill"></div></div><b>12.3%</b></div>
                   <div class="share-bar" style="--tone:#f2b843;--w:3.5%"><span>Content</span><div class="track"><div class="fill"></div></div><b>3.5%</b></div>
                 </div>
                 <p>Half of all matches were visual and layout issues — a clear signal of where guidelines and fixes would pay off most.</p>`,
          media: [
            { src: IMG + "ux-ir-dashboard.png", alt: "IR Task Owner dashboard", caption: "IR Task Owner — UX-relevant issues per UX team member, and the split across UX, Dev, PD and QA.", wide: true },
          ],
        },
        impact: {
          html: `<ul>
                   <li><strong>UX quality became measurable</strong> — a baseline count of UX/UI issues, and a trend the team can track down.</li>
                   <li><strong>Targeted resolution</strong> — knowing which disciplines and terms had the most issues let the team focus effort where it mattered, starting with visual and layout.</li>
                   <li><strong>Clear ownership</strong> — each UX team member could see their UX-relevant issues, and cross-team ownership became visible.</li>
                   <li><strong>Input for the design system</strong> — hotspots pointed to guidelines worth writing or updating.</li>
                   <li><strong>A path into planning</strong> — I drafted a UX issue prioritisation framework to bring these issues into release planning.</li>
                 </ul>
                 <p><strong>What I learned:</strong> UX quality gets attention once it has a number. Defining a shared vocabulary for UX problems was the real breakthrough — the dashboard just made it visible.</p>`,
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
