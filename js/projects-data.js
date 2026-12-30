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
