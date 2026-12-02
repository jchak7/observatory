/* Observatory — portfolio content. Plain data; app.js renders it. */
window.PORTFOLIO = {
  owner: {
    name: 'Jay Chak',
    role: 'Quality Assurance Engineer at Amazon (Appstore & Fire TV) · founder, Elyxis & I’m Okay',
    location: 'Bengaluru, India',
    year: '2026',
    links: [
      { label: 'Email', href: 'mailto:jchakjobs7@gmail.com' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jaychak/' },
      { label: 'GitHub', href: 'https://github.com/jchak7' },
      { label: 'Technical portfolio', href: 'https://jchak7.github.io/portfolio/' }
    ]
  },

  principles: [
    'Semantics never compete with chrome',
    'Every graph has a table twin',
    'Nothing overlaps',
    'Change surfaces, not hex values',
    'Plain words, never codes',
    'Reduced motion is a theme, not an afterthought',
    'Idle states should breathe',
    'Judge it from the screenshot',
    'Real data only',
    'One accent per view'
  ],

  products: [
    /* ───────────────────────── HAWKEYE ───────────────────────── */
    {
      id: 'hawkeye',
      index: '01',
      name: 'Hawkeye',
      kicker: 'IP & listing-audit workstation for Appstore policy testers',
      period: 'Aug — Nov 2026',
      platform: 'Web app · dark + light',
      status: 'Live for the team · Nov 2026',
      accent: '138 180 255',
      accent2: '70 227 163',
      glyph: 'hawkeye',
      meaning:
        'A hawk reads the ground from very far away and still sees the mouse. Hawkeye reads one app listing — its vendor, its artwork, its history, its clones — and tells a tester what it sees, with every proof cited.',
      plain:
        'A tester pastes an ASIN. Hawkeye opens the catalogue record, checks the developer, title and images against the public web, asks the human only about what only a human can see, and ends with a verdict and a PDF. Bulk runs take up to 500 ASINs at a time; Investigate turns one ASIN into a case file.',
      brief:
        '“Read an app listing the way an investigator would — vendor, artwork, history, clones — cite every proof, and give the tester a verdict they can defend.” A dark, high-end workstation for people who do this all day, with one rule set at the first review and kept in every product since: a colour pass is not a design pass. Change the surfaces, not the hex values.',
      facts: ['6 views', '2 themes', 'Icon rail navigation', '103 saved batches', '3,160 ASINs analysed'],
      system: {
        name: 'Obsidian HUD',
        display: 'Outfit',
        displayFont: "'Outfit Variable', 'Outfit', Inter, sans-serif",
        ui: 'Instrument Sans',
        mono: 'JetBrains Mono',
        colors: [
          { name: 'Canvas', hex: '#050609' },
          { name: 'Elevated', hex: '#0a0d14' },
          { name: 'Glow', hex: '#8ab4ff' },
          { name: 'Cyan', hex: '#7fe3ff' },
          { name: 'Violet', hex: '#c9a6ff' },
          { name: 'Platinum', hex: '#eef2f9' },
          { name: 'Pass', hex: '#46e3a3', role: 'emerald' },
          { name: 'Review', hex: '#f4c06a', role: 'amber' },
          { name: 'Violation', hex: '#ff5c6c', role: 'ruby' }
        ],
        notes: [
          'Brand and chrome stay neutral platinum plus one cool glow, so the semantic trio — emerald pass, amber review, ruby violation — is never in competition.',
          'Every colour is a root token with an -rgb twin; the whole finish lives in one design layer at the end of the stylesheet, so an iteration is a one-line change.',
          'Hairline gradient edges on cards (mask-composite), tinted header strips on status tiles, slim glowing meters with the readout above them.'
        ],
        demo: 'radar'
      },
      heroShot: 'assets/shots/hawkeye/investigate-case.jpg',
      scenes: [
        {
          title: 'Analyze — at rest',
          img: 'assets/shots/hawkeye/analyze-idle.jpg',
          what: 'The single-ASIN workstation before anything runs.',
          design: [
            'Navigation lives in a left icon rail (hover for labels, ☰ pins it). The header carries only the mark, the view name, one status pill and a bell — a row of five tabs plus status pills was rejected as noise.',
            'The idle browser pane is a radar: concentric rings, a crosshair and a slow conic sweep behind a floating glass card that says what will appear there. The sweep disappears the moment a real page loads.',
            'The activity pane explains the four steps in plain English before the first one happens, so the empty state teaches instead of waiting.'
          ]
        },
        {
          title: 'Bulk — batches',
          img: 'assets/shots/hawkeye/bulk.jpg',
          what: 'Up to 500 ASINs, three analyses at a time, results landing as each one finishes.',
          design: [
            'The view opens with a paragraph, not a form: what happens, what the tester may be asked, and the promise that a degraded run is never recorded as a verdict.',
            'Status filter chips carry live counts; result rows are colour-coded pills (CLEAN emerald, metadata PASS) with the headline finding inline.',
            'Platinum pill controls for engine choice, a mono stepper for workers, and Schedule as a quiet secondary action.'
          ]
        },
        {
          title: 'Grid — the audit table',
          img: 'assets/shots/hawkeye/grid.jpg',
          what: 'Every batch as a sortable, filterable table with export, next to its dashboard twin.',
          design: [
            'A pass-rate ring, issues-by-check bars, a ten-batch sparkline and a red-flags tile sit above the table so the shape of a batch is visible before a single row is read.',
            'Cells are tinted by meaning — emerald for clean, ruby for a failed compatibility check — and columns can be hidden, searched (“/”) and exported.',
            'Dense data, but one accent: the glow blue is reserved for links and the active state.'
          ]
        },
        {
          title: 'History — the ledger',
          img: 'assets/shots/hawkeye/history.jpg',
          what: 'Every saved batch, with trend and compare.',
          design: [
            'Mono batch IDs and engine eyebrows (FAST, METADATA LENS) make the list scannable like a flight log.',
            'Verdict chips reuse the semantic trio exactly — infringement ruby, inconclusive amber, lens PASS emerald — and a slim meter shows the clean share per batch.',
            'Open / Compare / Export are rounded platinum pills, aligned to a single column so the eye can run down them.'
          ]
        },
        {
          title: 'Investigate — the case room',
          img: 'assets/shots/hawkeye/investigate-idle.jpg',
          what: 'One ASIN, read as a case — vendor account, same-name accounts, payee links, catalogue prices, clones, policy keywords and IP history.',
          design: [
            'A dossier header with a mono ASIN field, two toggles (AI icon check, images) and the recent cases as a strip with their signal counts.',
            'Rejected: a one-to-one copy of the internal investigator page (banner → app card → vendor card → stacked tables). The replacement is a 12-column bento where every visual has a Map/List or Graph/Table twin, so nothing is lost by making it visual.'
          ]
        },
        {
          title: 'Investigate — the verdict',
          img: 'assets/shots/hawkeye/investigate-case.jpg',
          what: 'The case header and its first row: severity, identity, counterparty.',
          design: [
            'The case header is a glass band: app title, status chips in mono (REVIEW, version, price, category, vendor) and three actions — Run IP analysis, Share link, Export JSON.',
            'Severity is a gauge with a 3/100 readout and a recommendation in display type beside it; thumbs let a reviewer grade the recommendation.',
            'Fact grids use mono uppercase eyebrows over regular values, with missing items in ruby (“privacy policy — missing”) so gaps read at a glance.'
          ]
        },
        {
          title: 'Investigate — open questions',
          img: 'assets/shots/hawkeye/investigate-case-2.jpg',
          what: '“What settles this case”: the questions whose answers would decide it, most decisive first.',
          design: [
            'Each question is a card with an amber rail and three labelled blocks — DECIDES, HAWKEYE’S VIEW, WHERE TO LOOK — then Yes / No / Can’t tell and an optional note.',
            'Tags distinguish an EVIDENCE GAP from a JUDGEMENT CALL; confidence is stated in words (“no lean · low confidence”), never hidden in a number.',
            'Answers save and a “Re-decide with my answers” control re-runs the decision — the reviewer stays in charge.'
          ]
        },
        {
          title: 'Investigate — signal map & tiles',
          img: 'assets/shots/hawkeye/investigate-case-3.jpg',
          what: 'Twenty-three checks on a ring; the ones that fired are pulled to the core.',
          design: [
            'The signal map has a Map / List twin; a fired check is drawn as a line to the centre with its evidence card beside it. Quiet checks are one click away.',
            'The right column stays short on purpose — IP verdict and the Metadata Lens chip strip — or the bento row heights blow up.',
            'Vendor network (Graph / Table) and Price field (Field / Table) follow the same twin rule; ceilings are drawn as dashed amber markers on the price scale.'
          ]
        },
        {
          title: 'Investigate — twins & policy spectrum',
          img: 'assets/shots/hawkeye/investigate-case-4.jpg',
          what: 'Same-or-similar titles from the catalogue, and the content-policy spectrum.',
          design: [
            'Catalogue twins are cards with a similarity ring, app and vendor status chips and a mono ASIN; the closest six show, the rest sit behind “Show all”.',
            'The policy spectrum lays ten categories out as a segmented band; the flagged one lights ruby with the exact keyword that fired beneath it.',
            'A screenshot film strip closes the case so the visual evidence sits with the facts.'
          ]
        },
        {
          title: 'Settings',
          img: 'assets/shots/hawkeye/settings.jpg',
          what: 'Workers, retries, rules, theme and schedules — saved on the server so every browser sees the same values.',
          design: [
            'Each setting is a sentence with a stepper, not a form field: “analyses at once; each batch can override (1–5)”.',
            'The “default” position is marked so a tester can always find their way back.'
          ]
        },
        {
          title: 'Light appearance',
          img: 'assets/shots/hawkeye/analyze-light.jpg',
          what: 'The same screen in the light theme — one token file, two appearances.',
          design: [
            'Every colour has a light twin (glow #3b6fe0, pass #119a62, violation #d8323f) tuned for contrast on a pale canvas, so the semantic meaning survives the theme switch.',
            'Glass becomes paper: the radar and aurora stay, at lower opacity.'
          ]
        }
      ],
      motion: [
        { name: 'Aurora drift', spec: 'Blurred radial blobs on the body, slow drift, paused under reduced motion' },
        { name: 'Radar sweep', spec: 'Conic sweep over rings and a crosshair · linear · idle pane only · hidden with :has(img)' },
        { name: 'Activity rail ping', spec: 'The active step node pings; cards get a lit left edge as they arrive' },
        { name: 'Stage band shimmer', spec: 'The Metadata Lens handle shimmers while it waits for the record' },
        { name: 'Hover lift', spec: 'Cards lift and their hairline edge brightens on pointer hover only' },
        { name: 'Verdict banner', spec: 'Display type with a glowing icon ring; the status pill is an indicator, not a button' }
      ],
      rejected: [
        { was: 'Five tabs and status pills across the header', now: 'A left icon rail with hover labels; the header keeps the mark, the view name, one systems dot and a bell', why: 'The header row competed with the content it framed; chrome must never win that contest.' },
        { was: 'A “redesign” that only changed hex values', now: 'New surfaces: hairline gradient edges, a display face, aurora and radar motion, tinted status headers, glowing meters', why: 'Colour alone is not a redesign — the shapes, spacing, type and motion have to change.' },
        { was: 'Metadata results inside the IP workspace', now: 'A full-width Metadata Lens section below, announced only by a drawer handle that peeks above the fold', why: 'Nothing may overlap in the IP side bar; two results need two rooms.' },
        { was: 'A 1:1 copy of the internal investigator layout', now: 'A case room: dossier header and a 12-column bento with Map/List and Graph/Table twins', why: 'Stacked tables hide the shape of a case; the bento shows it and loses no data.' },
        { was: 'A new hawk-reticle logo', now: 'The original bullseye glyph on its glowing tile, repeated exactly in the favicon', why: '“The previous Hawkeye logo was best.”' },
        { was: 'Test-case codes like “TC107” in finding text', now: 'Plain-words labels everywhere a tester reads; codes stay in the data for audits', why: 'The catalogue tool shows questions, not codes.' }
      ]
    },

    /* ───────────────────────── HALO ───────────────────────── */
    {
      id: 'halo',
      index: '02',
      name: 'HALO',
      kicker: 'Fire TV device HUD — a floater that expands into a dashboard',
      period: 'Oct — Nov 2026',
      platform: 'Desktop app · Windows + macOS',
      status: 'v0.2.0 shipped · Nov 2026',
      accent: '34 211 238',
      accent2: '139 92 246',
      glyph: 'halo',
      meaning:
        'A halo is the ring of light around a thing. HALO sits as an 80-pixel ring of light at the edge of the screen, around whatever you are testing, and opens into the full instrument panel when you need it.',
      plain:
        'A desktop companion for Fire TV test devices. The pill on the edge of the display shows whether a device is attached; click it and a dashboard drives the TV over adb — switch accounts, switch Wi-Fi, record the screen with device logs, manage apps, send remote-control input, run an install-launch-evaluate scan, reboot, install helpers, diagnose.',
      brief:
        '“Must work on Mac and Windows. A floater at the side of the screen that expands into the full dashboard on click. A very high-end, futuristic interface.” The starting point was an existing device tool whose features had mostly stopped working; the acceptance bar was that every feature works on the real device.',
      facts: ['12 pages + floater', 'Fire OS 5 / 6 / 7 / 8', 'Dry-run mode everywhere', 'Design-system gallery', 'Reduced-motion theme'],
      system: {
        name: 'HALO HUD',
        display: 'Outfit',
        displayFont: "'Outfit Variable', 'Outfit', Inter, sans-serif",
        ui: 'Inter',
        mono: 'JetBrains Mono',
        colors: [
          { name: 'Canvas', hex: '#07080f' },
          { name: 'Nebula', hex: '#0c0e1a' },
          { name: 'Cyan', hex: '#22d3ee' },
          { name: 'Violet', hex: '#8b5cf6' },
          { name: 'Magenta tail', hex: '#ec4899' },
          { name: 'OK', hex: '#34d399', role: 'emerald' },
          { name: 'Warn', hex: '#fbbf24', role: 'amber' },
          { name: 'Bad', hex: '#fb7185', role: 'ruby' },
          { name: 'Bad tail', hex: '#fb963c' }
        ],
        notes: [
          'A cyan→violet gradient is the single brand gesture — the primary button, the active rail item, the floater ring. Everything else is near-black glass.',
          'Every page opens with an eyebrow (DEVICE LINK, OPTICS, DESIGN SYSTEM) over a display title, so twelve pages feel like one instrument.',
          'DRY is amber and everywhere: a chip in the title bar, a chip in the device strip, a badge on previews — you can never mistake a rehearsal for a real command.'
        ],
        demo: 'floater'
      },
      heroShot: 'assets/shots/halo/page-capture.jpg',
      scenes: [
        {
          title: 'The floater',
          img: 'assets/shots/halo/00-floater.jpg',
          frame: 'pill',
          what: 'An 80 × 168 pill docked to the edge of the display under your cursor at launch.',
          design: [
            'It is the whole app at rest: a ring that pulses with device state — calm when a device is attached, amber when the only devices are unauthorised, red when none.',
            'Closing the dashboard collapses back to the pill; the app never leaves. It remembers its display, can be moved from the tray, and never lands on the seam between two monitors.'
          ]
        },
        {
          title: 'Devices — scanning',
          img: 'assets/shots/halo/state-devices-radar-idle.jpg',
          what: 'Nothing attached yet: the radar scans and the page tells you the three things that usually fix it.',
          design: [
            'The empty state is the most-seen state of a device tool, so it got the most care: rings, a sweep, drifting points and three plain-language fixes with icons.',
            'ADB over Wi-Fi is a glass band at the bottom with a mono field — the escape hatch is always visible.'
          ]
        },
        {
          title: 'Devices',
          img: 'assets/shots/halo/page-devices.jpg',
          what: 'Every unit adb can see, enriched with model, Fire OS build, Android and SDK.',
          design: [
            'An unauthorised, offline or no-permissions row explains itself inline — accept the prompt on the device, tick “Always allow” — with a Retry beside the words.',
            'The device strip under the title bar repeats the active device’s serial, OS, SSID and uptime on every page.'
          ]
        },
        {
          title: 'Account Switch',
          img: 'assets/shots/halo/page-account.jpg',
          what: 'Deregister and register the Fire TV account for any marketplace.',
          design: [
            'CYCLE / MANUAL segmented control: pick a row from the credentials sheet, or type an e-mail and password for anywhere in the world.',
            'Credentials are masked the moment they appear (q•••@example.com, p•••(9)) and the result is verified independently before the step list turns green.'
          ]
        },
        {
          title: 'Wi-Fi',
          img: 'assets/shots/halo/page-wifi.jpg',
          what: 'See the current network, switch to another — from the sheet or typed, including hidden and open networks.',
          design: [
            'The SSID is masked in screenshot mode; the field layout mirrors Account Switch so the two most frequent flows feel like one.',
            'Progress rails show the connect chain step by step — the compatibility layer reports which strategy actually worked.'
          ]
        },
        {
          title: 'Capture',
          img: 'assets/shots/halo/page-capture.jpg',
          what: 'Launch an app by ASIN, record the screen with device logs, take screenshots, mirror.',
          design: [
            'OPTICS: the preview sits in a frame with corner brackets like a viewfinder; a ring spinner holds the empty state.',
            'Artifacts are named after the app’s display title, never the ASIN, and the resolved title is shown and editable before you record.',
            'Three capture verbs — Record + Logs, Screenshot, Mirror — share one row so the hand learns one place.'
          ]
        },
        {
          title: 'Capture — recording',
          img: 'assets/shots/halo/state-capture-recording.jpg',
          what: 'A recording in flight.',
          design: [
            'The Armed state turns the button ruby with a camera glyph; the timer runs in mono so digits don’t jitter.',
            'A segment that ends badly is dropped with a warning and the readable ones are still assembled — the summary says so in words.'
          ]
        },
        {
          title: 'Apps',
          img: 'assets/shots/halo/page-apps.jpg',
          what: 'Third-party packages with resolved labels; search, multi-select, force-stop, clear data, uninstall.',
          design: [
            'The three HALO helpers are listed but protected: no checkbox, never part of Select all, refused by the main process even if asked.',
            'Destructive verbs are ruby outlines, not filled buttons, so a full-width red block never appears next to a list of apps.'
          ]
        },
        {
          title: 'Input',
          img: 'assets/shots/halo/page-input.jpg',
          what: 'A remote-control pad — every D-pad, media and volume key — plus free text.',
          design: [
            'The pad is drawn as a real remote, with keyboard shortcuts active while the page is open so a tester can keep their hands on the keyboard.',
            'Free text warns that spaces are sent as %s and ASCII only — the constraint is shown where it bites.'
          ]
        },
        {
          title: 'ILE Scanner',
          img: 'assets/shots/halo/page-ile.jpg',
          what: 'Install → launch → evaluate over a workbook or a pasted ASIN list.',
          design: [
            'Rows resolve to PASS / FAIL / INCOMPATIBLE chips; the scan is cancellable and exports to xlsx.',
            'A hidden scanner in the old tool became a first-class page with its own eyebrow and progress rail.'
          ]
        },
        {
          title: 'ILE — running',
          img: 'assets/shots/halo/state-ile-running.jpg',
          what: 'Mid-scan: the current row, the chain of steps and the running tally.',
          design: [
            'A RUNNING chip with a live dot; finished rows settle into their verdict colour without moving.',
            'On a tablet HALO reads the page and taps the Appstore’s own Get button; a disabled “Currently Unavailable” is reported as INCOMPATIBLE instead of waiting out a timer.'
          ]
        },
        {
          title: 'Reboot',
          img: 'assets/shots/halo/page-reboot.jpg',
          what: 'adb reboot with a countdown and automatic re-selection when the device returns.',
          design: [
            'One job, one page: a large numeral in the display face, nothing else competing.'
          ]
        },
        {
          title: 'Setup',
          img: 'assets/shots/halo/page-setup.jpg',
          what: 'Install and grant the three helper APKs; see each helper’s installed version.',
          design: [
            'Remove helper lives only here, behind its own confirm — the one door for a dangerous action.',
            'Step lists use numbered rings that fill as they complete; preflight before anything is written.'
          ]
        },
        {
          title: 'Settings',
          img: 'assets/shots/halo/page-settings.jpg',
          what: 'Tools, data folder, capture folder, appearance, floater display, dry-run.',
          design: [
            'Settings are grouped by question (“Where do captures go?”) rather than by technology.',
            'The display picker lets you choose which monitor the floater lives on — the fix for a pill that once hid on a seam.'
          ]
        },
        {
          title: 'Diagnostics',
          img: 'assets/shots/halo/state-diagnostics.jpg',
          what: 'Tool detection, data-file status, the adb host key, last error and crash log.',
          design: [
            'HALO never shows Electron’s fatal error box: every uncaught error is logged, listed and announced with a toast while the app keeps running. “Last error” shows time · where · what.',
            'Values that could identify a person (key contents, e-mails) are never shown — only that they exist and when they were created.'
          ]
        },
        {
          title: 'Compatibility matrix',
          img: 'assets/shots/halo/state-diagnostics-compat-matrix.jpg',
          what: 'Which strategy worked for which operation on this device, exportable as JSON.',
          design: [
            'A matrix of chains × strategies with filled cells; hardware-verified generations are labelled honestly, fixture-only ones say so.',
            'Dense by design — it is a diagnostic surface — but kept in the HUD grammar: mono labels, tinted cells, no borders.'
          ]
        },
        {
          title: 'Console drawer',
          img: 'assets/shots/halo/state-console-open.jpg',
          what: 'Every adb argv with its exit code, redacted, with Copy all.',
          design: [
            'A bottom drawer that slides over any page: the receipt for everything HALO did, so trust does not depend on belief.',
            'Compat lines read “compat <chain> via <strategy>” — on an unknown Fire OS build you see at once what degraded.'
          ]
        },
        {
          title: 'Help',
          img: 'assets/shots/halo/page-help.jpg',
          what: 'What each page does, shortcuts, and what dry-run means.',
          design: [
            'Written in the same voice as the empty states; it is the manual the product already speaks.'
          ]
        },
        {
          title: 'Gallery — the design system',
          img: 'assets/shots/halo/00-gallery.jpg',
          what: 'Every component in every state, as a page inside the app.',
          design: [
            'Buttons (primary gradient, ghost, destructive, armed, disabled), fields (normal, focused, invalid, mono), chips (OK, BAD, WARN, INFO, ACC, RUNNING, DRY), controls, step lists, progress rails.',
            'The gallery is screenshot-mode only and is what the reviewers and the e2e suite look at — the system is a product surface, not a Figma file.'
          ]
        },
        {
          title: 'Reduced motion',
          img: 'assets/shots/halo/state-reduced-motion.jpg',
          what: 'The same dashboard with the system “Reduce motion” setting on.',
          design: [
            'The aurora stands still, the radar stops sweeping, rails and rings fill without animation; nothing is lost, only movement.',
            'Treated as a theme with its own screenshot in the gate, not as a media query someone remembers later.'
          ]
        }
      ],
      motion: [
        { name: 'Floater pulse', spec: 'A breathing ring; colour follows device state (calm / amber / red); expands to the dashboard on click' },
        { name: 'Radar scan', spec: 'Rings, crosshair, conic sweep and drifting points while no device is attached' },
        { name: 'Progress rails', spec: 'Slim rails that fill left-to-right as a chain advances; the live strategy is named beneath' },
        { name: 'Step lists', spec: 'Numbered rings fill and tick in order; a failed step turns the rail ruby and stops' },
        { name: 'Console drawer', spec: 'Slides up over any page; rows append without shifting what you were reading' },
        { name: 'Aurora', spec: 'Soft cyan→violet→magenta drift behind the glass; kept cheap because Electron here composites on the CPU' }
      ],
      rejected: [
        { was: 'A Python web-view window you had to find', now: 'An always-on-top floater that expands into the dashboard and collapses back', why: 'The tool had to live beside the device under test, not under other windows.' },
        { was: 'Spreadsheets as the only way in', now: 'Sheets as optional pickers; every flow accepts typed input, hidden and open networks, pasted ASIN lists', why: '“Don’t depend on the sheet, it’s just for reference.”' },
        { was: 'Artifacts named by ASIN', now: 'Folders and files named after the app’s display title, resolved from the device and editable before recording', why: 'A tester looks for “Netflix”, not B0…' },
        { was: 'Electron’s fatal error dialog', now: 'In-app Last error + crash log, a non-fatal toast, the app keeps running', why: 'A crash in front of a tester mid-session is a design failure, not just a bug.' },
        { was: 'Helpers removable from the Apps page', now: 'Protected rows with no checkbox; the only removal door is Setup, behind its own confirm', why: '“Wi-Fi switch uninstalled — but it’s a HALO helper, right?”' },
        { was: 'A single accent for everything', now: 'Cyan→violet for brand gestures only; emerald / amber / ruby for state; amber DRY badges everywhere a rehearsal could be mistaken for the real thing', why: 'Colour must mean one thing.' }
      ]
    },

    /* ───────────────────────── UMBRA ───────────────────────── */
    {
      id: 'umbra',
      index: '03',
      name: 'Umbra',
      kicker: 'Appstore suppression & revenue-impact intelligence for Finance',
      period: 'Oct 2026',
      platform: 'Web dashboard',
      status: 'Five snapshots · ~720K events',
      accent: '124 92 255',
      accent2: '45 212 191',
      glyph: 'umbra',
      meaning:
        'The umbra is the darkest part of a shadow — the region where the light is fully blocked. A suppressed app is an app in the umbra: still in the catalogue, invisible to customers. Umbra measures that shadow and what it costs.',
      plain:
        'Finance used to get a spreadsheet on a ticket. Umbra keeps every extract as an immutable snapshot, shows how many apps are suppressed, why, since when and what revenue they earned, lets an analyst explore every row, diff two snapshots (new, reinstated, persisting) and export the exact 63-column workbook they already know.',
      brief:
        'A custom dashboard instead of a stock BI one — futuristic and modern — with one hard rule from the first demo: “no fake data, right?” Everything on screen comes from real extracts.',
      facts: ['4 pages', 'Cmd-K palette', 'URL-addressable filters', '63-column export', 'Snapshot diffs'],
      system: {
        name: 'Eclipse glass',
        display: 'Space Grotesk',
        displayFont: "'Space Grotesk', Inter, sans-serif",
        ui: 'Inter',
        mono: 'JetBrains Mono',
        colors: [
          { name: 'Canvas', hex: '#07090f' },
          { name: 'Surface', hex: '#0d111b' },
          { name: 'Surface 2', hex: '#141a28' },
          { name: 'Violet', hex: '#7c5cff' },
          { name: 'Teal', hex: '#2dd4bf' },
          { name: 'Ink', hex: '#eceff7' },
          { name: 'Success', hex: '#34d399', role: 'emerald' },
          { name: 'Warning', hex: '#f5b14c', role: 'amber' },
          { name: 'Danger', hex: '#ff6b6b', role: 'ruby' }
        ],
        notes: [
          'A crescent mark — the moon in eclipse — and a violet→teal gradient that is used exactly once per chart: on the bars.',
          'Big numbers in Space Grotesk with uppercase mono eyebrows; muted text measured at ≥ 7:1 on the base so Finance can read it in a bright office.',
          'Every chart carries a sentence beneath it that says what the chart says — the number and the story travel together.'
        ],
        demo: 'kpi'
      },
      heroShot: 'assets/shots/umbra/overview-collapsed-nav.jpg',
      scenes: [
        {
          title: 'Overview',
          img: 'assets/shots/umbra/overview.jpg',
          tall: true,
          what: 'KPIs for the selected snapshot, suppressions by month with their revenue, the reason mix, age buckets, top apps and the delta against the previous snapshot.',
          design: [
            'Six KPI cards with uppercase eyebrows and a one-line meaning (“USD these apps earned in 2026”); icons sit top-right in tinted tiles.',
            'Bars are a violet→teal gradient and the revenue line is amber on a second axis — two measures, two hues, no legend hunting.',
            'A narrative caption under every chart: “Jan 2026 was the heaviest month (27,750 apps, 22.7% of the population)…”.'
          ]
        },
        {
          title: 'Overview — Fire TV',
          img: 'assets/shots/umbra/overview-ftv.jpg',
          tall: true,
          what: 'The same page with the platform switched to FTV.',
          design: [
            'Platform (Tab / FTV / All), snapshot, reasons and month range live in one filter bar and in the URL — a link reproduces exactly what you were looking at.',
            'The accent pill marks the active platform; everything else in the bar is quiet.'
          ]
        },
        {
          title: 'Overview — filtered',
          img: 'assets/shots/umbra/overview-filtered.jpg',
          tall: true,
          what: 'Filtered to a reason and a month range; every tile recomputes.',
          design: [
            'Filters behave identically on every page and every endpoint — the overview once silently ignored them, and the fix was treated as a design defect.'
          ]
        },
        {
          title: 'Collapsed navigation',
          img: 'assets/shots/umbra/overview-collapsed-nav.jpg',
          what: 'The sidebar folded to an icon rail for a wide chart canvas.',
          design: [
            'The rail keeps the crescent mark and four glyphs; the expanded state adds a one-line description under each page name so a newcomer never guesses.'
          ]
        },
        {
          title: 'Explorer',
          img: 'assets/shots/umbra/explorer.jpg',
          tall: true,
          what: 'Every suppressed app in a sortable, filterable table — reason, month, vendor, disable reason, confidence, has-revenue, free text.',
          design: [
            'Reason badges reuse the six Finance labels verbatim; confidence is shown as a word with a tooltip, not a decimal.',
            'Export CSV / XLSX reproduces the BA’s 63-column header for the current filters — the familiar artefact, generated.'
          ]
        },
        {
          title: 'App drawer',
          img: 'assets/shots/umbra/app-drawer.jpg',
          what: 'Click a row: classification, timeline, monthly revenue bars, vendor and policy blocks, which snapshots the app appears in, open in the catalogue.',
          design: [
            'A right-hand sheet over a dimmed, blurred page — the table stays in view so the analyst keeps their place.',
            'The timeline reads first publish → suppression as a single line with the age in days.'
          ]
        },
        {
          title: 'App drawer — prior year',
          img: 'assets/shots/umbra/app-drawer-prior-year.jpg',
          what: 'The same drawer showing the prior calendar year’s revenue.',
          design: [
            'A segmented control switches the year; bars animate in place rather than re-mounting.'
          ]
        },
        {
          title: 'Snapshots',
          img: 'assets/shots/umbra/snapshots.jpg',
          tall: true,
          what: 'Every extract on a timeline — date, source, rows, period, SHA-256 — and a diff of any two.',
          design: [
            'New / Reinstated / Persisting as three tinted counters with their revenue impact, then the underlying rows.',
            'Immutability is visible: the hash is printed in mono on every card.'
          ]
        },
        {
          title: 'Data feeds',
          img: 'assets/shots/umbra/feeds.jpg',
          tall: true,
          what: 'Upload a new extract, see the S3 and Redshift feeds, the freshness of the latest snapshot and how the daily feed will work.',
          design: [
            'A plain-English description of the pipeline sits beside the status cards; unfinished feeds say “not built” rather than pretending.'
          ]
        },
        {
          title: 'Data feeds — upload',
          img: 'assets/shots/umbra/feeds-upload.jpg',
          tall: true,
          what: 'Drag-and-drop of an extract with layout detection.',
          design: [
            'The dropzone previews the detected sheet and columns before anything is imported.'
          ]
        },
        {
          title: 'Command palette',
          img: 'assets/shots/umbra/command-palette.jpg',
          what: 'Ctrl + K: jump to an ASIN, switch snapshot or platform, open a page, export.',
          design: [
            'Typing an ASIN offers “Open … in the app drawer” first and “Search … in the Explorer” second — the two things an analyst actually does with an ASIN.',
            'Grouped sections (Search, Pages, Platform), keyboard hints in the footer, backdrop blurred so the page is still legible behind it.'
          ]
        },
        {
          title: 'The atmosphere layer',
          img: 'assets/shots/umbra/dev-background-only.jpg',
          what: 'The background by itself: gradient field, faint grid, vignette.',
          design: [
            'Kept as its own screenshot so the ambient layer can be judged alone — if it is noticeable with content on top, it is too strong.'
          ]
        }
      ],
      motion: [
        { name: 'Bars grow', spec: 'Charts draw on first paint; filter changes animate in place instead of re-mounting' },
        { name: 'Palette', spec: 'Ctrl+K scales from 0.97 with the page blurred behind; Esc leaves the way it came' },
        { name: 'Drawer', spec: 'Right-hand sheet slides in; the table dims but stays legible' },
        { name: 'Skeletons', spec: 'Shimmering placeholders shaped like the final tiles while the API answers' },
        { name: 'Spotlight', spec: 'A soft radial highlight follows the pointer across glass cards (pointer-fine only)' }
      ],
      rejected: [
        { was: 'A stock BI dashboard', now: 'A custom dark-glass dashboard with its own design system', why: 'Generic admin-template UI was named as a failure condition.' },
        { was: 'An Excel attachment on a ticket', now: 'Immutable snapshots with a diff of any two and the same 63-column export on demand', why: 'Finance needed the history of the shadow, not one photograph of it.' },
        { was: 'Charts that only show numbers', now: 'A sentence under every chart saying what it means', why: 'The audience is Finance, not analysts — the story must be on screen.' },
        { was: 'A synthetic fixture that leaked into the real database', now: 'E2E runs only against a throwaway copy; the real DB is seeded from the five real extracts', why: '“Is the data original — no fake data?”' }
      ]
    },

    /* ───────────────────────── PULSE ───────────────────────── */
    {
      id: 'pulse',
      index: '04',
      name: 'Pulse',
      kicker: 'Fire TV weekly app-audit tracker for the manual testing team',
      period: 'Sep — Oct 2026',
      platform: 'Web app · dark + light',
      status: 'In use across two regions',
      accent: '99 102 241',
      accent2: '139 92 246',
      glyph: 'pulse',
      meaning:
        'A pulse is the first thing you check to know something is alive. Pulse takes the weekly heartbeat of the catalogue — what was tested, what failed, who signed it off — and holds it still enough to read. The mark is a Fire TV screen with a pulse line running across it.',
      plain:
        'The team used to track Policy, Functional and Feature audits in weekly Excel workbooks shared between two regions. Pulse gives them weeks split into process sheets, an admin grid with per-block assignments and edit locks, one audit form per app with autosaved drafts, cell-level history addressed like Excel (M12), live sync, a dashboard, avatars and a styled Excel export.',
      brief:
        'Replace the workbook without losing the workbook: testers keep Excel-style references, admins keep their columns, and the export must look like the sheet they already send.',
      facts: ['Admin grid + tester portal', 'Edit locks', 'Cell history (M12)', 'Live sync', 'Styled Excel export'],
      system: {
        name: 'Pulse',
        display: 'Inter',
        displayFont: "Inter, system-ui, sans-serif",
        ui: 'Inter',
        mono: 'JetBrains Mono',
        colors: [
          { name: 'Canvas', hex: '#0b0e14' },
          { name: 'Surface', hex: '#131826' },
          { name: 'Surface 2', hex: '#1a2132' },
          { name: 'Indigo', hex: '#6366f1' },
          { name: 'Violet', hex: '#8b5cf6' },
          { name: 'Ink', hex: '#e6eaf2' },
          { name: 'Pass', hex: '#10b981', role: 'emerald' },
          { name: 'Pending', hex: '#f59e0b', role: 'amber' },
          { name: 'Fail', hex: '#f43f5e', role: 'ruby' }
        ],
        notes: [
          'An indigo→violet tile holds the pulse mark; the same gradient is the only filled button on a page (Create week).',
          'Calmer than the HUD products on purpose: this is a tool people live in for eight hours, so cards are flat, borders are hairlines and the accent is used for selection only.',
          'Light and dark palettes share one token file; muted text stays legible in both.'
        ],
        demo: 'pulse'
      },
      heroShot: 'assets/shots/pulse/testers-tab-2.jpg',
      scenes: [
        {
          title: 'Dashboard — Trends',
          img: 'assets/shots/pulse/dashboard-trends.jpg',
          what: 'Apps this week, tested, policy and functional fail rates; weekly volume by region; fail-rate trend; top defect categories.',
          design: [
            'Three tabs (This Week / Trends / Testers) and a range control (6w / 12w / All) sit under the title; the latest week is stated in words.',
            'The two regions stack in violet and blue inside one bar so the regional split and the total read in one glance.'
          ]
        },
        {
          title: 'Dashboard — Testers',
          img: 'assets/shots/pulse/testers-tab.jpg',
          what: 'Active testers, forms done, team fail rate, median turnaround and a leaderboard.',
          design: [
            'The leaderboard is a real table — sortable columns, inline meters for done/assigned, share bars and a trend dot — with region chips beside names.',
            'A single sentence in the header (“2 of 2 · click a row for details”) teaches the drill-down.'
          ]
        },
        {
          title: 'Dashboard — Testers, wide',
          img: 'assets/shots/pulse/testers-tab-2.jpg',
          what: 'The same tab at 1600 px with the Done / Apps / Fails chart switcher.',
          design: [
            'Cards keep a fixed rhythm as the viewport grows; the chart stretches, the KPI row does not.'
          ]
        },
        {
          title: 'Tester drawer',
          img: 'assets/shots/pulse/tester-drawer.jpg',
          what: 'Click a tester: their numbers, weekly results and fail-rate trend.',
          design: [
            'A right sheet over a blurred dashboard; four compact KPI tiles then two small charts, in the same visual grammar as the page beneath.',
            'The footnote states the counting rule in words: a draft counts once it is submitted or stamped.'
          ]
        },
        {
          title: 'Tester drawer — wide',
          img: 'assets/shots/pulse/tester-drawer-2.jpg',
          what: 'The drawer at a wider viewport.',
          design: [
            'The sheet keeps a readable width instead of stretching with the window.'
          ]
        },
        {
          title: 'Admin — Weeks',
          img: 'assets/shots/pulse/admin-weeks-1440.jpg',
          what: 'Create a week, expand it to its process sheets, upload region-tagged workbooks, add testers, export, lock.',
          design: [
            'Each process sheet is a row with tested/rows, a slim meter, the testers who have access and four icon actions — dense, but every action has a tooltip and a confirm where it destroys.',
            'Open weeks carry a small emerald dot; a locked week removes the editing affordances rather than greying them.'
          ]
        },
        {
          title: 'Admin — Weeks at 1024 px',
          img: 'assets/shots/pulse/admin-weeks-1024.jpg', fit: 'contain',
          what: 'The same page on a smaller laptop.',
          design: [
            'The admin sub-navigation stays; columns compress before anything wraps or hides.'
          ]
        },
        {
          title: 'Admin — Users',
          img: 'assets/shots/pulse/admin-users-1024.jpg', fit: 'contain',
          what: 'Accounts, roles and regions.',
          design: [
            'Roles are chips, avatars are generated characters until the person uploads a photo, and deleting a user is a two-step action.'
          ]
        },
        {
          title: 'My audits',
          img: 'assets/shots/pulse/e2e-admin-my-audits.jpg', fit: 'contain',
          what: 'A tester’s own queue: one audit form per ASIN, autosaved drafts, explicit Submit.',
          design: [
            'Form status chips (draft, submitted, locked), a progress header and a week switcher; the form itself uses chip multi-selects and auto-growing text areas so nothing scrolls inside a scroll.'
          ]
        }
      ],
      more: ['Login', 'Weeks', 'This Week tab', 'Search', 'Audit form', 'Avatar gallery', 'Change password', 'Sheet access'],
      motion: [
        { name: 'Drawer', spec: 'Right sheet slides in over a blurred dashboard; Esc and the × leave the same way' },
        { name: 'Save indicator', spec: 'A quiet “saved” tick after each autosave — never a toast for a routine event' },
        { name: 'Live sync', spec: 'Cells edited by someone else update in place with a brief highlight' },
        { name: 'Character avatars', spec: 'Animated characters as default avatars; a photo replaces them without a layout shift' },
        { name: 'Theme switch', spec: 'Dark ⇄ light in one step; no animation — it is a keyboard-reachable toggle used all day' }
      ],
      rejected: [
        { was: 'Weekly Excel workbooks passed around two regions', now: 'Weeks split into process sheets with region-tagged uploads and a styled export back to Excel', why: 'Keep what the team trusts about the sheet, remove what breaks.' },
        { was: 'Everyone editing everything', now: 'Per-block assignments with edit locks and week locking', why: 'Collisions were the real cost of the workbook.' },
        { was: 'Changes nobody could trace', now: 'Cell-level history addressed Excel-style (M12) with who and when', why: 'Auditors audit the auditors.' },
        { was: 'Initials in a circle', now: 'Animated character avatars with self-service photos', why: 'A team tool should feel like the team.' }
      ]
    },

    /* ───────────────────────── CUE ───────────────────────── */
    {
      id: 'cue',
      index: '05',
      name: 'Cue',
      kind: 'independent',
      kicker: 'Real-time AI call assistant — a capture-excluded overlay and a web dashboard',
      period: 'Sep 2026 →',
      platform: 'Desktop overlay · macOS + Windows · web',
      status: 'In build · Stages A/B/C merged, provider keys pending',
      accent: '240 138 106',
      accent2: '236 196 140',
      glyph: 'cue',
      concept: false,
      meaning:
        'A cue is the line an actor needs, spoken from just offstage at the moment they need it. Cue sits just off the edge of a live call and gives you the line — grounded in your own notes — without ever stepping on stage.',
      plain:
        'You are on a video call or an interview. Cue listens, transcribes as the words arrive, notices when a question is being asked and streams a suggested answer into a small overlay that screen-share cannot see — grounded in your résumé, the job description and your documents, under 2.5 seconds to the first word. A web dashboard holds sessions, documents, mock interviews and billing. It is consent-first by specification: a normal window, no proctoring bypass, no “undetectable” claims. The screens below are the merged build (Stages A, B and C) running on labelled fixture data — the “FIXTURE DATA” tag sits in every capture — with no live vendor keys connected.',
      brief:
        '“The app should feel in the class of Linear, Vercel, Raycast, Attio: restraint, density with air, real keyboard support, instant perceived performance, and motion that clarifies rather than decorates.” — Build Bible §7. Full parity scope, eight squads, one design system in packages/ui; no screen defines its own styles.',
      facts: ['Electron overlay', 'macOS + Windows', 'Hidden from screen share', '< 2.5 s to first token', 'Five states per screen', 'Build Bible · 15 phases'],
      system: {
        name: 'Cue Modern',
        display: 'Inter',
        displayFont: "Inter, system-ui, sans-serif",
        ui: 'Inter',
        mono: 'JetBrains Mono',
        colors: [
          { name: 'Canvas', hex: '#0b0b0d' },
          { name: 'Surface', hex: '#121214' },
          { name: 'Surface 2', hex: '#17171a' },
          { name: 'Border', hex: '#222226' },
          { name: 'Ember', hex: '#f08a6a' },
          { name: 'Text', hex: '#f2f2f3' },
          { name: 'Positive', hex: '#4cc38a', role: 'emerald' },
          { name: 'Warning', hex: '#e5b454', role: 'amber' },
          { name: 'Danger', hex: '#ef5f6c', role: 'ruby' }
        ],
        notes: [
          'A true neutral ramp and exactly one accent. The Bible leaves the hue to a Wave 0 decision (“the Parakeet green is theirs; we choose our own”) — Ember, a slightly desaturated coral, was my proposal and is now the locked accent (decision D37, 2026-11-24): warm, legible on near-black, nothing like a competitor.',
          'Type scale 12 / 13 / 14 / 16 / 20 / 24 / 32, one weight axis (400 / 500 / 600); spacing on a 4-px base; radius 6 / 10 / 16; two elevations at most — borders do the separating, not shadows.',
          'Motion is a token, not a taste: enters 120–200 ms ease-out, springs only for overlays, token-streaming and “listening” are the only ambient animations, and reduced motion collapses every enter to a fade.'
        ],
        demo: 'overlay'
      },
      heroShot: 'assets/shots/cue/overlay-live.jpg',
      scenes: [
        {
          title: 'The overlay — live',
          img: 'assets/shots/cue/overlay-live.jpg',
          concept: false,
          what: 'The only screen that matters during a call: transcript on top, the suggested answer streaming beneath, controls at the bottom. Captured from the web build’s fixture view beside a stand-in call grid; the Electron overlay renders the same pane.',
          design: [
            'The question that triggered the answer is marked with an ember rail in the transcript, so you always know what Cue is answering — intent detection runs on the partial sentence, which is why the first token lands in under two seconds.',
            'The answer streams with a soft fade at its leading edge and a caret, never a spinner; the chips beneath it name the sources (résumé §2, JD “ownership”, STAR notes) so nothing is a black box.',
            'A quiet chip states the one promise the product is built on — “Hidden from screen share” — and every control has a hotkey printed on it. The window is a normal window: no stealth tricks, no “undetectable” claims.'
          ]
        },
        {
          title: 'Dashboard — Call sessions',
          img: 'assets/shots/cue/dashboard-sessions.jpg',
          concept: false,
          what: 'The shell every dashboard screen shares, with the sessions table, filters with counts and the week at a glance.',
          design: [
            'Sidebar in two groups, Call assistant and Prepare, with one filled button (New session) and a credits meter that says “never expire” in plain words.',
            'Status chips reuse the semantic trio; a failed session says what failed (“Failed · STT”), not just that it failed.',
            'Density with air: 46-px rows, hairline borders, mono for durations and counts so columns stay aligned; keyboard hints live in the footer, not in a tooltip.'
          ]
        },
        {
          title: 'New session — Preferences',
          img: 'assets/shots/cue/wizard-preferences.jpg',
          concept: false,
          what: 'Step two of the create wizard: model, answer style, behaviour and hotkeys.',
          design: [
            'Models are aliases (Fast / Balanced / Deep) with the cost and latency printed on the card — the vendor is swapped behind the scenes, so the UI never has to change when the gateway does.',
            'Consent is a default, not a dialog: “Keep the transcript after the call” is off, and the toggle says so in a sentence.',
            'A two-step stepper with a done tick and a current ember dot; the footer tells you what the next step is before you press it.'
          ]
        },
        {
          title: 'Documents — the knowledge base',
          img: 'assets/shots/cue/knowledge-base.jpg',
          concept: false,
          what: 'What Cue is allowed to ground answers in, and how an answer gets grounded.',
          design: [
            'Every document row carries its evidence of usefulness — pages, chunks, “used in 1 session” — so a user can see what is pulling its weight.',
            'The three-step strip (chunk on your machine → listen for the question → retrieve, then answer) explains the privacy model as a flow instead of a policy page.',
            'Empty states are designed, not left: the job-description card tells you what pasting a link will do.'
          ]
        },
        {
          title: 'Mock interview',
          img: 'assets/shots/cue/mock-interview.jpg',
          concept: false,
          what: 'Practice with the same engine: a timed question, your live transcript, rubric scores and three things to tighten.',
          design: [
            'The ring timer is the only large element; feedback scores are slim ember bars with mono numbers, and the critique is three sentences with a specific fix each.',
            'The round strip shows all eight questions as cells — done with a score, current in ember, next as a dash — so progress is spatial.',
            'Model answers are shown only after you have tried: the product coaches, it does not ghost-write.'
          ]
        },
        {
          title: 'Every screen ships five states',
          img: 'assets/shots/cue/screen-states.jpg',
          concept: false,
          what: 'Empty, loading, error, success and permission-denied, designed before the happy path counts as done (Build Bible §2.4).',
          design: [
            'Skeletons match the final layout; errors say what still works and what Cue is doing about it; permission copy names the exact macOS setting in the OS’s own words.',
            'Success is a toast, never a modal — routine events should not interrupt a call.',
            'One primary action per state, the secondary is ghost; this grid is the acceptance checklist for every screen in the component inventory.'
          ]
        }
      ],
      motion: [
        { name: 'Streaming answer', spec: 'Tokens appear with a soft leading-edge fade and a caret; the pane never reflows what is already read' },
        { name: 'Listening indicator', spec: 'Five mono bars breathe with input level — the one ambient animation on the overlay' },
        { name: 'Enters', spec: '120–200 ms ease-out for every surface; exits faster; overlays (sheets, menus) on a spring' },
        { name: 'Hotkeys', spec: 'Mute, analyze screen, dismiss and ask-again toggle instantly — keyboard actions never animate' },
        { name: 'Skeletons', spec: 'Appear only after 180 ms, shaped like the final rows, so fast loads never flash' },
        { name: 'Reduced motion', spec: 'Every enter becomes a fade; streaming keeps the text, drops the caret pulse' }
      ],
      rejected: [
        { was: '“Undetectable” as the pitch', now: 'Consent-forward: a normal overlay window excluded from screen share, no proctoring bypass, stealth claims off by default', why: 'Build Bible D3 — legal and reputational risk, and it is simply the honest product.' },
        { was: 'Tauri 2 for the overlay (the Build Bible’s first choice)', now: 'Electron — chosen 2026-11-24 (D32); setContentProtection covers the capture-exclusion flag on Windows and macOS', why: 'The overlay had to be built and tested on the Windows machine that was available, with no Rust toolchain and no Mac. Tauri is reconsidered when both exist.' },
        { was: 'The competitor’s green', now: 'A desaturated coral (“Ember”) on a true neutral ramp — proposed on the boards, locked for the build (D37)', why: 'The Bible: “the Parakeet green is theirs, we choose our own” — one accent, slightly desaturated.' },
        { was: 'Vendor names in the model picker', now: 'Fast / Balanced / Deep aliases with cost and latency printed on each card', why: 'Providers will change behind the gateway; the interface should not.' },
        { was: 'Happy-path screens', now: 'Empty, loading, error, success and permission-denied as a Definition-of-Done item', why: 'Twenty engineers and their agents will otherwise each invent their own.' },
        { was: 'Each screen styling itself', now: 'One implementation in packages/ui, Storybook-documented, consumed by every screen', why: '“No screen defines its own styles” is the anti-divergence rule for a 20–30-person build.' }
      ]
    },

    /* ───────────────────────── PATCHBAY ───────────────────────── */
    {
      id: 'patchbay',
      index: '06',
      name: 'Patchbay',
      kind: 'independent',
      kicker: 'Visual pipeline builder — typed nodes on a canvas, wired port to port',
      period: 'Aug 2026',
      platform: 'Web app · React + FastAPI',
      status: 'Open source · MIT · github.com/jchak7/patchbay',
      accent: '168 85 247',
      accent2: '99 102 241',
      glyph: 'patchbay',
      meaning:
        'A patchbay is the panel of ports in a studio rack that you route signal through: plug a cable from one jack to another and the sound takes that path. Patchbay does the same with data. Nodes are the gear, ports are the jacks, and an LLM workflow is whatever you wire together.',
      plain:
        'Drag a node from the palette onto a dark canvas — input, LLM, text, filter, math, API request, delay, output or a note — fill in its fields, and drag between ports to connect them. A text node grows with what you type, and every {{variable}} you write becomes an input port on the node. Submit sends the graph to a Python backend that counts nodes and connections and checks that the pipeline is a DAG, so a loop that could never run is caught before it does.',
      brief:
        'The drag-and-drop was never the hard part. A real tool like this has dozens of node types, and if every one is a hand-written component it collapses under its own weight. The brief was the layer underneath: describe a node as data — about eight lines — and have it become a working node in the palette, on the canvas and in the styling at once.',
      facts: ['9 node types', 'One object per node', 'Ports from {{variables}}', 'DAG check · Kahn', 'No UI kit', 'MIT'],
      system: {
        name: 'Dark rack',
        display: 'Inter',
        displayFont: "Inter, system-ui, sans-serif",
        ui: 'Inter',
        mono: 'JetBrains Mono',
        colors: [
          { name: 'Void', hex: '#070b14' },
          { name: 'Canvas', hex: '#0b1220' },
          { name: 'Surface', hex: '#131b2c' },
          { name: 'Ink', hex: '#e8edf7' },
          { name: 'Primary', hex: '#6366f1' },
          { name: 'Violet', hex: '#a855f7' },
          { name: 'I/O nodes', hex: '#38bdf8' },
          { name: 'Model nodes', hex: '#a78bfa' },
          { name: 'Data · OK', hex: '#34d399', role: 'emerald' },
          { name: 'Logic · Warn', hex: '#fbbf24', role: 'amber' },
          { name: 'Error', hex: '#f87171', role: 'ruby' }
        ],
        notes: [
          'Dark-first because it is a canvas tool: on a dark field the node accents and the edges become the brightest things on screen, which is where attention should go. Contrast was checked against the surface — body text 13.9:1, secondary text 5.6:1, every accent above 3:1.',
          'Accents group nodes by role, not by type — sky for I/O, violet for models, amber for logic, emerald for data, slate for utilities — so a canvas reads at a glance before a single label is read. The minimap reuses the same hues.',
          'Every value is a token in one stylesheet and each card reads its accent from a variable the registry sets per node type; a restyle is a change in one file. No Tailwind, no component kit, icons on one 24-unit grid inheriting currentColor.'
        ],
        demo: 'patch'
      },
      heroShot: 'assets/shots/patchbay/pipeline.jpg',
      scenes: [
        {
          title: 'Nothing patched in yet',
          img: 'assets/shots/patchbay/empty.jpg',
          what: 'The canvas before the first node: a palette grouped Core / Logic / Data / Utility, and an empty state that draws the thing you are about to do.',
          design: [
            'The empty state is a drawing of two ghost nodes and a wire with one sentence — drag a node from the left, then wire the ports together. It teaches the only two gestures the tool has.',
            'The palette is the registry rendered: a node type added as one object appears here, on the canvas and in the minimap colours at once.',
            'Hints sit at the foot of the palette in muted type — scroll to zoom, drag between ports, double-click a connection to remove it — never in a modal.'
          ]
        },
        {
          title: 'A pipeline',
          img: 'assets/shots/patchbay/pipeline.jpg',
          what: 'Input → Text → LLM → Filter, with the filter’s pass and fail ports going to different places, and a note floating free.',
          design: [
            'Edges are animated dashed smoothsteps with an arrowhead: a running edge reads as signal, which is the whole metaphor.',
            'Every port is labelled at the card edge — document, audience, system, prompt, pass, fail — and tinted with its node’s accent, so you can tell what a wire carries without opening anything.',
            'The action bar is one floating pill: a live count (7 nodes · 5 connections), Clear and Submit. No toolbar across the top.'
          ]
        },
        {
          title: 'Text node — ports from variables',
          img: 'assets/shots/patchbay/text-node-zoom.jpg',
          what: 'Write {{document}} and {{audience}} in the template and two input ports appear on the node, labelled with the names.',
          design: [
            'The node sizes itself — width from the longest line, height from the content — and shrinks back when you delete, so long prompts stop wrapping into a narrow column.',
            'Variables are validated as real identifiers: a leading digit, a hyphen or a reserved word is ignored, and the same name twice yields one port, not two.',
            'The subtitle counts them (2 variables) and a footer sentence states the rule where it applies: wrap a name in double braces to expose it as an input handle.'
          ]
        },
        {
          title: 'Remove on hover',
          img: 'assets/shots/patchbay/node-hover.jpg',
          what: 'Hovering a node reveals its remove control; removing the node also removes every connection attached to it.',
          design: [
            'A node editor where the only way to undo a drag is to wipe the board is not a node editor. The control appears on hover only, so the card stays quiet the rest of the time.',
            'Connections go by double-click; Backspace and Delete work on a selection — three ways to remove, none of them a confirm dialog, and the graph is never left holding an edge to something that is gone.'
          ]
        },
        {
          title: 'Pipeline looks valid',
          img: 'assets/shots/patchbay/valid.jpg',
          what: 'Submit sends the graph to the FastAPI backend; the verdict comes back as a dismissible panel over a blurred canvas.',
          design: [
            'The outcome is stated in words first — “Pipeline looks valid … the graph is a DAG, so it can run start to finish” — with the raw counts (nodes, edges, is a DAG) beneath in a small stat grid.',
            'Tone is carried by one icon tile and a top rule in the semantic colour: emerald for valid, amber for a cycle, ruby when the backend cannot be reached.',
            'Rendered through a portal: the action bar uses a backdrop filter, which would otherwise trap a fixed dialog inside the pill.'
          ]
        },
        {
          title: 'This pipeline has a cycle',
          img: 'assets/shots/patchbay/cycle.jpg',
          what: 'The same panel when a wire loops back — here the Delay output fed into the LLM.',
          design: [
            'Kahn’s algorithm on the backend, iterative so a deep pipeline cannot exhaust the recursion limit, and tolerant of what a browser actually sends: empty graphs, self-loops, duplicate edges, edges to nodes that no longer exist.',
            'The panel says what to do, not only what is wrong: the connections loop back on themselves, so the pipeline cannot run until the cycle is removed.'
          ]
        }
      ],
      motion: [
        { name: 'Edge flow', spec: 'Dashed smoothstep edges animate along their length — signal is seen moving, never static' },
        { name: 'Drop', spec: 'A dropped card lands where the cursor was, snapped to a 20 px grid; no bounce' },
        { name: 'Hover reveal', spec: 'The remove control fades in on hover only; the card border lifts to its accent' },
        { name: 'Text node growth', spec: 'Width and height follow the content in both directions; new ports slide into place' },
        { name: 'Result panel', spec: 'Over a blurred backdrop; Close or click outside to dismiss' },
        { name: 'Curves', spec: 'Two durations only — 130 ms and 200 ms on one ease-out curve; reduced motion collapses both to instant' }
      ],
      rejected: [
        { was: 'A hand-written React component per node type', now: 'One declarative object per node — fields, ports, accent — turned into a component by a factory', why: 'Dozens of node types collapse under their own weight; eight lines that appear in the palette, the canvas and the styling at once do not.' },
        { was: 'A browser alert for the submit result', now: 'A dismissible panel that states the outcome in words with the counts beneath', why: 'A native alert reads as an error to most people, even when the news is good.' },
        { was: 'Wiping the board to undo one drag', now: 'Remove on hover per node, double-click per connection, Backspace and Delete on a selection', why: 'Removing a node also removes its edges, so the graph never points at something that is gone.' },
        { was: 'Light-theme node accents', now: 'Accents re-tuned for the dark canvas, each clearing 3:1 against the node surface', why: 'The light-theme hues failed contrast on dark; the role grouping stayed, the values changed.' },
        { was: 'A fixed-width text node', now: 'Width from the longest line, height from the content, shrinking back on delete', why: 'Long prompts were wrapping into a narrow column.' },
        { was: 'A UI kit', now: 'One hand-written stylesheet of tokens', why: 'Recolouring the whole app is one file, and nothing is fighting a framework.' }
      ]
    },

    /* ───────────────────────── GLASSBOX ───────────────────────── */
    {
      id: 'glassbox',
      index: '07',
      name: 'Glassbox',
      kind: 'independent',
      kicker: 'A browser agent you can see through — every thought, click and page streamed live, with a human brake',
      period: 'Aug 2026',
      platform: 'Web app · React + FastAPI + Playwright',
      status: 'Open source · MIT · github.com/jchak7/glassbox',
      accent: '75 240 168',
      accent2: '255 196 107',
      glyph: 'glassbox',
      meaning:
        'A glass box is the opposite of a black box: you can watch the mechanism work. Most agent demos hide the loop behind a spinner. Glassbox puts the loop on screen — the reasoning before each action, the action itself, and a live picture of the browser it is driving — so trust is something you can check, not something you are asked for.',
      plain:
        'Type a goal in plain English. Glassbox opens a real Chromium browser, asks a model for one action at a time, performs it, and streams the reasoning, the action and a fresh screenshot back to you. You can let it run, make it ask before every step, type a correction mid-run or stop it. It ends with a table you can download as CSV, or an honest account of why it could not finish. The screens here were captured from the app running locally with the test suite’s scripted planner replaying its verified invoice run — real server, real browser, real sandbox portal, no model connected.',
      brief:
        '“A browser agent is only as useful as your ability to trust it.” Built in a week as a take-home challenge: the transparency and control layer came first and the agent was fitted to it. Four rules — narrate before acting, show what it sees, layer the controls (autopilot, approve each step, steer, reject with a reason), and never fail silently.',
      facts: ['One action per turn', 'Live browser view', 'Approve · steer · reject · stop', 'Result as CSV', '118 automated assertions', 'MIT'],
      system: {
        name: 'Control room',
        display: 'Instrument Sans',
        displayFont: "'Instrument Sans', Inter, system-ui, sans-serif",
        ui: 'Instrument Sans',
        mono: 'JetBrains Mono',
        colors: [
          { name: 'Void', hex: '#05070a' },
          { name: 'Ink', hex: '#dce4ee' },
          { name: 'Muted', hex: '#8e9aad' },
          { name: 'Mint', hex: '#4bf0a8', role: 'emerald' },
          { name: 'Mint 2', hex: '#63f5b8' },
          { name: 'Mint ink', hex: '#04120c' },
          { name: 'Blue', hex: '#a9cbff' },
          { name: 'Waiting', hex: '#ffc46b', role: 'amber' },
          { name: 'Error', hex: '#ff6b70', role: 'ruby' }
        ],
        notes: [
          'Glass in the shell, high contrast in the core: the top bar and the controls sit on blurred glass, but reasoning text and result tables never sit on blur. The things you must read get solid ground.',
          'One accent — mint — for the agent’s own actions and its successes; amber is reserved for “waiting for you”; red for errors, marked recovering or fatal. The status pill in the header speaks only those states: ready, working, waiting for you, done.',
          'Two type roles: Instrument Sans for everything addressed to a person, JetBrains Mono for everything the machine says literally — URLs, actions like click [12], step counts, token counts.'
        ],
        demo: 'feed'
      },
      heroShot: 'assets/shots/glassbox/result.jpg',
      scenes: [
        {
          title: 'Ready',
          img: 'assets/shots/glassbox/home.jpg',
          what: 'The empty control room: goal box, mode switch, four one-click presets, the agent’s browser pane and an activity feed that explains itself.',
          design: [
            'The empty feed is a three-line promise: it narrates in plain English before every action; you can pause, stop or correct it mid-run; failures show up here too — never a silent spinner.',
            'Mode is a two-position switch beside the Run button — Autopilot or Approve each step — not a setting in a menu, because which one you are in changes what Run will do.',
            'Presets are plain buttons that fill the box with the real goal text; the box stays editable, so a preset is a starting point, not a demo rail.'
          ]
        },
        {
          title: 'Approve each step',
          img: 'assets/shots/glassbox/approval-with-steer.jpg',
          what: 'The agent proposes “type demo into [1]” and waits. The header says waiting for you; the progress rail says paused for review.',
          design: [
            'The pending action is shown twice — as the exact command in mono and as a sentence (types “demo” into field [1]) — the machine form and the human form of the same step.',
            'Approve is the only filled button. Reject… opens a reason box, because a rejection with an alternative goes straight into the model’s context. Enter approves, Esc rejects.',
            'Your own messages appear in the feed as YOU bubbles — the steer you typed, each approval — so the transcript shows who decided what.'
          ]
        },
        {
          title: 'Autopilot, live',
          img: 'assets/shots/glassbox/autopilot-live.jpg',
          what: 'Mode flipped mid-run; the agent pages through the portal while the left pane shows the page it is on.',
          design: [
            'The browser pane is the agent’s actual screenshot after every action, with the URL and the step number above it — you see exactly what it sees.',
            'Each step is a numbered ring, the action chip with its check mark, and one to three sentences of reasoning written for a non-technical reader; an action in flight says acting… instead of a spinner.',
            'System lines (Mode set to auto, Launching browser…) are set small and mono between the cards, so system events never read as agent thoughts.'
          ]
        },
        {
          title: 'Goal completed',
          img: 'assets/shots/glassbox/result.jpg',
          what: 'Seven steps, 38.9 seconds: a summary sentence, the normalised table, the CSV name and the row count.',
          design: [
            'The result is an artefact, not a chat message: a real table in mono with the agent’s own columns, a file name and a count — 14 rows.',
            'The header pill turns to done and the rail to complete; the browser pane keeps the last page with “browser closed” beside it rather than going blank.',
            'Negative amounts are red; nothing else in the table is coloured.'
          ]
        },
        {
          title: 'What the agent flagged',
          img: 'assets/shots/glassbox/result-notes.jpg',
          what: 'Below the table, the anomalies in the agent’s words: a duplicate invoice number, a credit note kept as a negative row, four date formats, three currencies, inconsistent casing.',
          design: [
            'Notes are a list with a count badge and small arrow bullets in the accent — findings, not a paragraph.',
            'Download CSV is filled, New run is ghost: one primary action per state.'
          ]
        },
        {
          title: 'The sandbox portal',
          img: 'assets/shots/glassbox/sandbox-invoices.jpg',
          what: 'The deliberately messy billing portal that ships inside the app — the deterministic demo target the agent was reading.',
          design: [
            'Georgia on cream paper under a green masthead: styled as a dull client portal on purpose, so the control room and the thing it reads never look like the same product.',
            'The mess is modelled on real client data — US, ISO, German and long-form dates; dollar, euro and rupee amounts; PAID, pending, overdue; a duplicate number and a credit note — and every one is a trap the result has to name.'
          ]
        }
      ],
      more: ['First approval gate', 'Goal set, ready to run', 'Sandbox sign-in', 'Stop · Pause', 'Reject with a reason', 'Error cards (recovering / fatal)'],
      motion: [
        { name: 'Feed append', spec: 'New steps append at the bottom without moving what you are reading; the pane scrolls only if you were already at the end' },
        { name: 'Status pill', spec: 'ready → working → waiting for you → done; the dot changes colour, the pill never moves' },
        { name: 'Progress rail', spec: 'A hairline fills step by step against the 40-step cap, with the elapsed time or the pause reason at its end' },
        { name: 'Browser pane', spec: 'A new screenshot replaces the old one in place after every action — no slide, no fade, so a page change is the signal' },
        { name: 'Acting…', spec: 'The step in flight shows the word, not a spinner; a hang is the one thing the agent must never hide' }
      ],
      rejected: [
        { was: 'A spinner while the agent works', now: 'A feed that narrates before each action, with a live screenshot beside it', why: 'Most agent demos are a taxi with blacked-out windows; this one is the learner-driver car with a clear windscreen and a second brake.' },
        { was: 'Screenshots for the model', now: 'A distilled, numbered inventory of the page for the model; pixels for the human', why: 'The model reads text better and cheaper than pictures; the human trusts pictures. Same page, two views, each for its reader.' },
        { was: 'Several actions per turn', now: 'Exactly one action, then a pause — enforced at the API level, not requested in the prompt', why: 'If the agent did five things at once, Stop and Approve would be decoration.' },
        { was: 'A bare Reject button', now: 'Reject with a reason, delivered to the model as content it must address', why: 'A bare rejection makes it guess; a reason makes it adapt.' },
        { was: 'A result in a chat bubble', now: 'A real table with a CSV download and the anomalies listed beneath', why: 'The user is doing accounting, not chatting.' },
        { was: '“Undetectable” or hidden operation', now: 'A declared user agent, hard timeouts on everything, and failures reported in the feed as they happen', why: 'A hang is a silent failure wearing a spinner — the one outcome this agent must never produce.' }
      ]
    }
,

    /* ───────────────────────── ELYXIS ───────────────────────── */
    {
      id: 'elyxis',
      index: '08',
      name: 'Elyxis',
      kind: 'independent',
      device: 'phone',
      deviceHint: 'iPhone · iOS simulator · fixture account',
      kicker: 'A/B testing for humans — one habit, one honest verdict',
      period: 'Feb 2026 →',
      platform: 'Mobile app · Android + iOS · web',
      status: 'Live on Android · iOS on the simulator',
      accent: '94 107 255',
      accent2: '88 199 255',
      glyph: 'elyxis',
      meaning:
        'It started life as a folder called “A:B Testing”, and the computer refused it: the colon is the Unix PATH separator, so Python’s venv would not build and Node’s shims broke. The first thing the product lost was its literal name. What replaced it sits two letters from elixir, the thing every wellness shelf sells and nobody tests. An elixir promises; Elyxis checks. The Iris mark tells the same story: scattered particles are your unknowns, and as evidence accumulates they condense into a ring of light. The arc length is the probability, and the gap that stays open is the uncertainty the product refuses to hide, so the ring never closes.',
      plain:
        'You test one change — matcha instead of coffee, magnesium for sleep — over a length the AI protocol designer chooses. Each evening you give one five-second rating; wearables sync in the background; at the end Elyxis returns a Bayesian verdict in plain words — “likely helped, 78%” — with its honest range, and says “no clear effect” when that is the truth. The screens below are real captures: most from the iOS simulator during the iOS bring-up on the fixture account (Aisha K.), the 99% report from an Android device against the live service, and the clinical PDF as the build renders it.',
      brief:
        '“The AI does work for the user, never to them.” — the signed MVP spec. Every screen is built from a Claude Design canvas in the Iris direction and is only accepted when an on-device capture matches its canvas side by side, in light and in dark. “All tests pass” is never acceptance.',
      facts: ['5 tabs', 'Light + dark · AA in both', 'Bayesian verdicts', 'Day X of N, never a fixed 14', 'Clinical PDF for your doctor', 'Canvas-first builds'],
      system: {
        name: 'Iris',
        display: 'Sora',
        displayFont: "'Sora', Inter, sans-serif",
        ui: 'Geist',
        mono: 'Geist Mono',
        colors: [
          { name: 'Void', hex: '#06070D' },
          { name: 'Raised', hex: '#0D0F1A' },
          { name: 'Ion', hex: '#5E6BFF' },
          { name: 'Photon', hex: '#A06BFF' },
          { name: 'Spectra', hex: '#58C7FF' },
          { name: 'Porcelain', hex: '#EEF1FF' },
          { name: 'Aurora · helped', hex: '#3CE9B4', role: 'emerald' },
          { name: 'Silver · no effect', hex: '#A9B2D6' },
          { name: 'Ember · worse', hex: '#FF6B8F', role: 'ruby' }
        ],
        notes: [
          'The mark is the system. The confidence ring on every report is the Iris itself — Spectra → Ion → Photon along the arc, the probability as its length, and a gap that stays open because a verdict is never 100% certain.',
          '“No clear effect” has its own colour — Silver, not red. It is a real answer that usually saves the user money, never an error state; Aurora means likely helped and Ember is kept for “made it worse”.',
          'Obsidian glass on a near-black void: a 7% indigo fill under blur, a 1-px hairline, a specular top edge, 28-px card corners and a solid frosted fallback for reduce-transparency. Sora for headlines and numerals, Geist for the interface, Geist Mono for data and letterspaced kickers.'
        ],
        demo: 'iris'
      },
      heroShot: 'assets/shots/elyxis/report-verdict.jpg',
      scenes: [
        {
          title: 'Onboarding — a goal',
          img: 'assets/shots/elyxis/onboarding-goal.jpg',
          what: 'Step one of three: pick what you want more of. The first experiment will target it.',
          design: [
            'Four rows — Focus, Sleep, Energy, Calm — each with one line of meaning. Everything else can be tested later, and the screen says so.',
            'The cost is stated before it is paid: a three-step strip, “1 of 3 · ~60 sec”, and “No account needed yet” under the button.',
            'This flow exists because of a rejection: the first rebuild repainted the old onboarding in the new palette. The canvas was a new goal → curiosity → plan quiz, so the quiz was built.'
          ]
        },
        {
          title: 'Onboarding — curiosity',
          img: 'assets/shots/elyxis/onboarding-curiosity.jpg',
          what: 'Tap everything you have wondered about; the plan is designed around the goal you picked.',
          design: [
            'Each candidate carries a two-letter code in mono — A·B, Mg, Lt — like a table of elements, so the list reads as a set of variables rather than wellness tags.',
            'One rule is printed where the choice is made: “One variable at a time — that’s what makes the answer trustworthy.”',
            '“Not sure — surprise me” is a first-class exit, not a hidden link.'
          ]
        },
        {
          title: 'Your plan is ready',
          img: 'assets/shots/elyxis/plan-ready.jpg',
          what: 'The first experiment, designed: Matcha vs Coffee for Focus — the two conditions, a shuffled schedule and the reason.',
          design: [
            'The method is visible: the counter-balanced, shuffled schedule is drawn as A/B tiles, so “weekends and moods can’t tilt your result” is something you can see.',
            'A “Why” box explains the choice in plain words — fast-acting, so two weeks gives a clean read. The length comes from the protocol designer; no screen hardcodes it.',
            'One filled action, and “Swap the variable” as a quiet second door.'
          ]
        },
        {
          title: 'Start free — the verdict comes first',
          img: 'assets/shots/elyxis/paywall.jpg',
          what: 'The trial as a dated timeline: unlocked today, a reminder on Day 12, the first charge when the trial ends.',
          design: [
            'A timeline with real dates instead of a countdown — and the reminder date is computed, after a canvas-versus-build check found the reminder had been one day late.',
            '“Cancel in two taps · Private by design · Day-12 reminder” sits above the button; “Continue on the free plan instead” sits below it.',
            'Yearly is preselected and labelled, the monthly price is printed in full, and “$0 today” is the first thing in the fine print.'
          ]
        },
        {
          title: 'Today — the five-second check-in',
          img: 'assets/shots/elyxis/today.jpg',
          what: 'Day 8 of 14: where the experiment is leaning, tonight’s 1–10 rating, the one yes/no, and Save.',
          design: [
            '“Leaning: likely helps ~65%” over a shaded band labelled the honest range — never presented as a verdict before the protocol ends.',
            'The rating is a row of ten numbers and one condition question; the optional note is collapsed. The core loop stays five seconds.',
            'Data quality says “7 of 8 logged — missed Tuesday, fine. Honesty beats streaks.” A missed day is information, not a failure.'
          ]
        },
        {
          title: 'Light appearance',
          img: 'assets/shots/elyxis/today-light.jpg',
          what: 'The same screen in the light theme.',
          design: [
            'Light and dark are both first-class: every screen reads its colours from the theme, and AA contrast is tested in both.',
            'Glass turns to frost; the Iris ramps keep their order, so the verdict colours mean the same thing in either theme.'
          ]
        },
        {
          title: 'Active experiment',
          img: 'assets/shots/elyxis/experiment.jpg',
          what: 'Magnesium vs none, Day 8 of 14: the lean, the counter-balanced schedule, data quality and the verdict date.',
          design: [
            'The schedule grid marks today with a hairline ring, logged days in the A/B tint and missed days with a dash — the whole protocol at a glance.',
            '“Where it’s leaning · not a verdict yet” is an eyebrow on the card, not a footnote.',
            'The verdict date is stated (“Fri Jul 10, with Day 14’s last check-in”) so the end is concrete, and tonight’s instruction (“Condition B — follow tonight’s habit, then log your rating”) is one line.'
          ]
        },
        {
          title: 'Experiment Lab',
          img: 'assets/shots/elyxis/lab.jpg',
          what: 'Templates by goal — Sleep, Calm, Focus, Mood — with search, counts and a Start on every row.',
          design: [
            'Each row names the comparison honestly (“Blue-Light Glasses vs. Baseline for Sleep”) with its length and outcome scale in mono beneath.',
            'Long protocols that need a washout are shown with their real length and marked “Coming soon” rather than hidden or shortened — a capped protocol would produce a false “no clear effect”.'
          ]
        },
        {
          title: 'Reports',
          img: 'assets/shots/elyxis/reports.jpg',
          what: 'Every experiment with its ring and verdict chip — likely helped, no clear effect, likely hurt — and the one still running.',
          design: [
            'A running experiment is labelled “Day 9 of 14 · verdict in 5 days” and never counted as concluded.',
            'The footer counts only finished experiments: “2 of 5 completed showed no clear effect. That’s normal — and it saved you money.”',
            'Rings repeat the Iris grammar at list size, so a report is recognisable before its title is read.'
          ]
        },
        {
          title: 'Science Report — the verdict',
          img: 'assets/shots/elyxis/report-verdict.jpg',
          hint: 'Android · on device · live service',
          what: 'A finished experiment: 99%, likely helped, “+3.2 points on your 1–10 scale”, and the story in plain words.',
          design: [
            'Three layers of the same answer: a probability in the ring, an effect size in the user’s own units, and a paragraph that keeps the uncertainty (“somewhere between 0.9 and 5.4 points”).',
            'Result copy runs through a banned-terms check — no proof, proven, guaranteed or cure — enforced in the build, not left to the writer.',
            'The headline is set in Sora at display size with the outcome in the user’s own words (“your Sleep Quality”).'
          ]
        },
        {
          title: 'Science Report — honest range',
          img: 'assets/shots/elyxis/report-range.jpg',
          hint: 'Android · on device · live service',
          what: 'The range bar from “made it worse” through zero to “helped”, then what to do next.',
          design: [
            'The band is drawn on a scale that includes harm, so “helped” is always read against the possibility that it did not.',
            '“Take this to your doctor” is the primary card — a clean clinical PDF built for a five-minute visit — and “Keep it in my routine” follows.',
            'The footer states what the verdict rests on: “Shareable · 12/14 days logged”.'
          ]
        },
        {
          title: 'The clinical PDF',
          img: 'assets/shots/elyxis/doctor-pdf.jpg',
          frame: 'page',
          hint: 'Report PDF · page 1 · fixture data',
          what: 'Page one of the report a user can hand to a doctor: the verdict, the credible interval, what was tested and the data quality.',
          design: [
            'Paper, not glass: a report ID, the protocol, a 95% credible interval drawn as a band, and an on-day versus off-day chart whose whiskers are explained in a caption.',
            'Excluded days are listed with their reason (“Jun 27 excluded — illness, flagged by you”), so the data quality line can be checked, not trusted.',
            'Drawn to read identically in black and white, and to print on US Letter and A4.'
          ]
        },
        {
          title: 'Trends — honestly unavailable',
          img: 'assets/shots/elyxis/trends-unavailable.jpg',
          what: 'Biometric trends need on-device health data this build cannot read yet, so the tab says exactly that.',
          design: [
            'An unavailable state with a reason, what still works, and two exits — Check for an update, Back to Today.',
            'The line under them is the product in nine words: “We don’t fake data we can’t read.”'
          ]
        },
        {
          title: 'Settings',
          img: 'assets/shots/elyxis/settings.jpg',
          what: 'Wearables and data, the evening reminder, appearance, ambient motion, support and privacy.',
          design: [
            'Integrations say what they are — Connected, or Coming soon — instead of showing switches that do nothing.',
            'Ambient motion has its own toggle beside Appearance; sharing anonymised results is off by default; Export my data offers JSON and CSV.'
          ]
        }
      ],
      more: ['Age gate', 'Compliance step', 'Sign-up · Sign in with Apple', 'Health permissions priming', 'Reminder editor', 'Note sheet', 'Manage experiment', 'Export · delete account'],
      motion: [
        { name: 'Ring draw', spec: 'The confidence ring sweeps Spectra → Ion → Photon to its probability and stops short of closing' },
        { name: 'Press', spec: 'A scale-and-snap press with a haptic tick on every tappable surface' },
        { name: 'Shared element', spec: 'The ring on Today travels into the Science Report rather than reloading in place' },
        { name: 'Sheets', spec: 'Drag to dismiss and swipe back; reveals stagger on first paint only' },
        { name: 'Iris field', spec: 'Slow ambient particles behind the glass; switchable in Settings and off under reduced motion' }
      ],
      rejected: [
        { was: 'Re-skinning the existing screens in the new palette', now: 'Building each new flow from its Claude Design canvas, accepted only by an on-device side-by-side in light and dark', why: '“Right palette, wrong screen.” A re-theme cannot produce a new flow — the rule that came out of it is: build only what is designed, and make the build prove the match.' },
        { was: 'Liquid Carbon — mint on carbon', now: 'Iris — Ion, Photon and Spectra on a void', why: 'Signed over a second direction (Interval) on 16 Jun 2026: a ring that never closes says the product’s honesty in one mark.' },
        { was: 'A second, AI-opinion report', now: 'One report, with its window and its limits stated', why: 'The disclaimer it would need is itself the dark pattern — “consult a doctor before believing this” admits the content is medical.' },
        { was: 'Five to fifteen rated questions a day', now: 'One rated question; optional reflection questions only after it is saved', why: 'About ten usable days cannot carry five verdicts — roughly one in twenty would be a false “helped” by chance.' },
        { was: 'A fixed “14 days” in the copy', now: '“Day X of N” everywhere, with N set by the protocol designer', why: 'The length is a statistical decision, so no screen is allowed to assume it.' },
        { was: 'A match percentage for design fidelity', now: 'A gap list — Critical, Major, Minor — accepted at zero Critical and Major', why: 'A percentage invites negotiation; it is exactly the fake precision the product exists to reject.' }
      ]
    },

    /* ───────────────────────── I'M OKAY ───────────────────────── */
    {
      id: 'imokay',
      index: '09',
      name: 'I’m Okay',
      kind: 'independent',
      device: 'phone',
      deviceHint: 'Pixel 9 size · dark · demo household',
      kicker: 'An India-first daily safety check-in for parents who live alone, and the family who worry about them',
      period: 'Jan 2026 →',
      platform: 'PWA · Android + iOS · native Android',
      status: 'Live · imokay.in · 40 languages',
      accent: '255 107 53',
      accent2: '0 212 170',
      glyph: 'imokay',
      meaning:
        'It is the sentence the whole product is built to carry. A parent sends it to a worried son or daughter once a day with one tap; on the day it does not arrive, the app notices — quietly — and tells the family.',
      plain:
        'The person sets one check-in a day, anchored to a routine they already keep — chai, puja, a walk. If the window passes without a tap, the server, never the phone, starts a gentle escalation to family over WhatsApp (email on the free plan). Around it: meals, medicine and water, a weekly summary and PDF, a monthly report card, an AI assistant called Nora, SOS, an elder mode, forty languages, five plans from ₹0 to ₹299. The screens below were captured from the app running locally — the same web build the Android and iOS shells load — on a seeded demo household: Shanti Rao, her daughter and her son, three weeks of check-ins, fake numbers, no real person.',
      brief:
        'Four rules from the first specification, kept ever since: the backend is the absolute authority; no panic UX — no countdowns, no red alerts, no urgency indicators; exactly-once delivery; server time only. “No panic, no emergency services, just gentle reassurance.”',
      facts: ['One tap a day', 'WhatsApp-first escalation', '40 languages', 'Elder mode', '5 plans · ₹0–₹299', 'Native Android for alarms'],
      system: {
        name: 'Luminous glass',
        display: 'Inter',
        displayFont: "Inter, system-ui, sans-serif",
        ui: 'Inter',
        mono: 'Inter tabular',
        colors: [
          { name: 'Canvas', hex: '#050510' },
          { name: 'Coral', hex: '#FF6B35' },
          { name: 'Coral tail', hex: '#FF4E50' },
          { name: 'Teal · safe', hex: '#00D4AA' },
          { name: 'Light canvas', hex: '#FAF7F4' },
          { name: 'Light coral', hex: '#E85D2A' },
          { name: 'Success', hex: '#34D399', role: 'emerald' },
          { name: 'Warning', hex: '#FBBF24', role: 'amber' },
          { name: 'Error', hex: '#F87171', role: 'ruby' }
        ],
        notes: [
          'Warm coral is the one action colour — Preview check-in, Tap to log, the plan you choose. Teal means safe: the Protection active dot, the shield, All clear today. Solid red is spent on one thing only: SOS.',
          'Glass in five depths, from 3% to 15% white, over a slow mesh of violet, blue, green and a little red light; one token file serves the dark theme and the warm light theme, with every accent re-tuned for contrast on paper.',
          'No panic is a constraint on the components, not a tone of voice: the home card has no countdown, a late check-in is amber and counted rather than hidden, and the reminder leads to exactly one button.'
        ],
        demo: 'checkin'
      },
      heroShot: 'assets/shots/imokay/home.jpg',
      scenes: [
        {
          title: 'Home — all clear',
          img: 'assets/shots/imokay/home.jpg',
          what: 'The resting state: protection active, all clear today, and the small jobs of the day — water, meals, medicine — beneath.',
          design: [
            'The status card leads with reassurance (“Your family knows you’re safe”); its only button previews the check-in, so nothing on the home screen asks for urgency.',
            'SOS is the one red element, a pill in the header away from where the thumb rests.',
            'Water, meals and medicine are rows with an emoji anchor and “Tap to log” — for an elderly user the path is always a tap, never a form.'
          ]
        },
        {
          title: 'Time to check in',
          img: 'assets/shots/imokay/checkin.jpg',
          what: 'The window is open: one large coral button and an optional photo.',
          design: [
            'The copy says what the tap does for someone else: “Let your family know you’re okay. One tap is all it takes.”',
            'The window, its expiry and any escalation are decided by the server on server time; the app only draws the state, so a wrong phone clock cannot raise a false alarm or hide a real one.',
            'Attach Photo Proof is a quiet secondary control — optional, and never a condition of checking in.'
          ]
        },
        {
          title: 'Your week',
          img: 'assets/shots/imokay/week.jpg',
          what: 'Seven days of check-ins, meals and medicine, the streak, and this week against the last.',
          design: [
            'Each section is a row of seven cells — a tick for a confirmed day, a hollow cell for today — with a slim completion line under it.',
            'Medicine adherence reads 13 of 14 doses (93%) and the single missed dose stays visible in its own cell rather than being rounded away.',
            'A gap is flagged with a small pill (“Some missed”) inside its card — a note, not an alert.'
          ]
        },
        {
          title: 'Monthly report card',
          img: 'assets/shots/imokay/report-card.jpg',
          what: 'November at a glance: an A+ grade, 21 of 21 check-ins, on time, late and missed, and sharing with family.',
          design: [
            'A grade ring for the headline, then the three counts as bars — on time in emerald, late in amber, missed in red — so one late morning is counted, not hidden.',
            'Sharing is a deliberate act: Choose Contacts, then WhatsApp or email. Nothing goes out on its own.',
            'The best streak closes the page as encouragement, in warm ember rather than a badge.'
          ]
        },
        {
          title: 'Reminders',
          img: 'assets/shots/imokay/reminders.jpg',
          what: 'Meals, medicine and water as three tabs; each meal has its time, a Done state and a remove control.',
          design: [
            'A coral segmented control and one coral + in the header — the add action is always in the same place.',
            'Rows carry large emoji anchors (sunrise, sun, moon) so a meal is recognised before its label is read — written for people whose eyesight is not what it was.'
          ]
        },
        {
          title: 'Ask Nora',
          img: 'assets/shots/imokay/ask-nora.jpg',
          what: 'The AI care assistant, in the Help & Support tab, with four starter questions.',
          design: [
            'Starter questions as tappable rows — what happens if I miss a check-in, how WhatsApp windows work — so nobody has to compose a question to begin.',
            'The boundary is printed under the input: responses are automated, and urgent issues go to a human by email. Nora explains the app; she is not an emergency service.'
          ]
        },
        {
          title: 'Settings',
          img: 'assets/shots/imokay/settings.jpg',
          what: 'Appearance, language, the check-in schedule, “Send I’m Safe after check-in”, time zone, phone, pause and safety profile.',
          design: [
            'Every setting is a sentence with a one-line explanation beneath it; the phone number is masked (“+91 •••• ••05”) even to its owner.',
            'Pause check-ins is a first-class row for travel and hospital stays, so a planned absence never becomes a false alarm.'
          ]
        },
        {
          title: 'Choose your plan',
          img: 'assets/shots/imokay/pricing.jpg',
          what: 'Five plans in rupees; the current one marked, monthly or yearly, and what each one adds.',
          design: [
            'The free plan is complete — a check-in, one emergency contact, escalation by email — and the paid tiers are priced to cover WhatsApp delivery, the channel that costs money to send.',
            'Each tier is a card with a plain checklist; the current plan is stated at the top with its own Cancel Subscription control.'
          ]
        },
        {
          title: 'Legal disclaimer',
          img: 'assets/shots/imokay/disclaimer.jpg',
          what: 'The first onboarding step: what the app is, what it is not, and an explicit acceptance.',
          design: [
            'The boundary comes before any feature: a daily reassurance app, not a substitute for professional emergency services.',
            'Continue stays disabled until the box is ticked — the only place in the product where the user is made to stop and read.'
          ]
        },
        {
          title: 'Elder mode',
          img: 'assets/shots/imokay/elder-mode.jpg',
          what: 'The same home for an elderly user: bigger type, bigger targets, fewer tabs, today’s jobs as chips.',
          design: [
            'Titles and buttons grow (status titles from 1.25 to 1.75 rem, the check-in button to at least 80 px tall) and the tab bar drops to four — Home, Family, History, Settings.',
            'Meals, medicine and water become counters at the top (Meals 0/3, Meds 0/2) so the day can be read in one glance.'
          ]
        },
        {
          title: 'Light appearance',
          img: 'assets/shots/imokay/light-theme.jpg',
          hint: 'Pixel 9 size · light · demo household',
          what: 'The same home in the light theme — the app follows the system or a manual choice.',
          design: [
            'A warm paper canvas (#FAF7F4) instead of white, with coral deepened to #E85D2A and teal to #0D9373 so both clear contrast on light ground.',
            'Glass becomes frosted paper; the semantics do not move between themes.'
          ]
        }
      ],
      more: ['History', 'Contacts', 'Safety coins', 'Doctor visits', 'Caregiver portal', 'Weekly PDF over WhatsApp', 'SOS', 'Fall detection (native Android)'],
      motion: [
        { name: 'Spring', spec: 'A 500 ms spring (cubic-bezier(.34,1.56,.64,1)) for appearing cards and presses' },
        { name: 'Expo-out', spec: '150 / 280 / 400 ms on one expo curve for everything else' },
        { name: 'Check-in', spec: 'Confirming swaps the card to All clear in place — no page reload, no confetti' },
        { name: 'Mesh', spec: 'Soft violet, blue, green and red glows drift behind 40-px-blur glass' },
        { name: 'Calm by default', spec: 'No countdown timers or pulsing alarms on the home screen; the reminder is a gentle prompt that leads to one button' }
      ],
      rejected: [
        { was: 'A Capacitor-only mobile app', now: 'A second, fully native Android client — Kotlin, Compose, WorkManager, alarm receivers — beside the PWA', why: 'Android throttles background web views; for a safety product the alarm that does not fire is the whole failure mode.' },
        { was: 'Countdowns, red alerts and urgency', now: 'A gentle reminder, then a quiet sequential escalation to family', why: 'The product exists to remove anxiety; a UI that manufactures it would defeat the point.' },
        { was: 'Trusting the phone’s clock', now: 'Server time only — the client renders server state and makes no safety decisions', why: 'A missed check-in is a safety decision, and a wrong client clock must never be able to make it.' },
        { was: 'SMS and email as the main channel', now: 'WhatsApp first, email on the free plan', why: 'India-first: WhatsApp is where families already are.' },
        { was: 'Schedule details on the dashboard', now: 'Removed from the home screen', why: 'Asked for by the user — reassurance first, not more information to read.' },
        { was: 'A Lovable prototype (Vite + shadcn)', now: 'A Next.js + Express monorepo in which the backend owns every safety rule', why: 'The prototype proved the idea; the product needed one place that decides what is safe.' }
      ]
    },

    /* ───────────────────────── LEADSHALA ───────────────────────── */
    {
      id: 'leadshala',
      index: '10',
      name: 'LeadShala',
      kind: 'independent',
      kicker: 'The studio’s own website — “attention in, customers out”, told as one scroll-driven signal',
      period: 'Sep 2026',
      platform: 'Website · Next.js 16 · WebGL',
      status: 'Live · leadshala.com since 28 Sep 2026',
      accent: '255 90 31',
      accent2: '106 236 196',
      glyph: 'leadshala',
      meaning:
        'LeadShala is the studio; the site’s direction was called “Signal to Customer”. One point of light — the signal — enters with a visitor’s attention and travels through the three things the studio sells: ads that attract, pages that convert, apps that bring people back.',
      plain:
        'LeadShala designs, builds and markets apps and websites for businesses in the US, UK and Australia. The home page tells that as one machine: as you scroll, a WebGL particle signal runs through Attract (ads and search), Convert (a page assembling from wireframe to finished) and Retain (a loop inside a phone). Then service pages, the work, the studio’s own products, the story and a 30-minute call. Captured from the production build running locally, at 1600 × 1000.',
      brief:
        '“Rebuild the site as a production codebase; carry over what is real from the old WordPress site and leave out what is not.” The load-bearing rule of the rebuild: delete an unsourced claim, do not reword it. Every number that survived traces to a client report, a legal document or a confirmation.',
      facts: ['~10 kB WebGL engine', 'Static pages · one API route', 'No cookies · no banner', 'Lighthouse desktop 100', '43 real reviews kept', 'No prices on builds'],
      system: {
        name: 'Signal',
        display: 'Mona Sans',
        displayFont: "'Mona Sans', Inter, sans-serif",
        ui: 'Mona Sans',
        mono: 'Martian Mono',
        colors: [
          { name: 'Ink 950', hex: '#060609' },
          { name: 'Ink 850', hex: '#121417' },
          { name: 'Ink 700', hex: '#26292E' },
          { name: 'Paper', hex: '#F4F0E7' },
          { name: 'Mute', hex: '#9B9891' },
          { name: 'Ember', hex: '#FF5A1F' },
          { name: 'Ember hot', hex: '#FFC086' },
          { name: 'Ember deep', hex: '#E0470E' },
          { name: 'Radar', hex: '#6AECC4' }
        ],
        notes: [
          'One accent, and it is the signal: ember. Paper-white type on ink, and a cool radar green kept for instruments — the page-speed gauge — never for decoration.',
          'Every scene is a pure function of scroll progress: a CSS sticky stage holds the canvas and ScrollTrigger only reports p. No pinning, no pin-spacers, nothing that fights the page.',
          'Mona Sans for everything addressed to a buyer, Martian Mono for eyebrows and labels — both self-hosted variable fonts. The Latin subset has no → glyph, so large type is never allowed one.'
        ],
        demo: 'signal'
      },
      heroShot: 'assets/shots/leadshala/hero.jpg',
      scenes: [
        {
          title: 'Attention in. Customers out.',
          img: 'assets/shots/leadshala/hero.jpg',
          what: 'The hero: the promise in two lines, two calls to action, and the signal arriving on an arc.',
          design: [
            'The ember full stop is the only colour in the headline; the signal enters from the right and carries the eye down to the buttons.',
            'A 30-minute call is the primary action and a free growth teardown the secondary — the two ways a buyer actually starts.',
            'A mono strip along the bottom lists the commitments — fixed-scope sprints, weekly demos, you own the code, a 30-day money-back guarantee — and what the studio has built itself.'
          ]
        },
        {
          title: 'One team. One machine.',
          img: 'assets/shots/leadshala/one-team.jpg',
          what: 'The bridge into the engine: marketing, website and app, built by one team to hit one number.',
          design: [
            'A slow ember point waits in the dark while the line is read, then the scene begins as the page scrolls — the next section is a machine you run.',
            'Three stage tabs (01 Attract, 02 Convert, 03 Retain) appear top right with their own progress lines and stay for the whole engine.'
          ]
        },
        {
          title: '01 — Attract',
          img: 'assets/shots/leadshala/attract.jpg',
          what: 'Ads and search that bring in buyers, not just clicks: the signal streaks past ad cards into a dashboard.',
          design: [
            'Particles leave a trail through faint ad-card outlines; the destination is a small reporting card with a rising line — the thing a client actually checks.',
            'The services underneath are chips (Meta Ads, Google Ads, SEO, Conversion tracking) and one “Explore digital marketing →”.'
          ]
        },
        {
          title: '02 — Convert',
          img: 'assets/shots/leadshala/convert.jpg',
          what: 'Pages that load fast and ask clearly: a wireframe fills in, stage by stage, until a finished landing page stands in its place.',
          design: [
            'The page assembles from WIREFRAME → TYPE → IMAGERY → LIVE, the steps printed in mono beside it, ending on a paper-white page that reads “Your offer, said plainly.”',
            'A page-speed gauge in radar green turns as it loads — the one place the second colour is used.'
          ]
        },
        {
          title: '03 — Retain',
          img: 'assets/shots/leadshala/retain.jpg',
          what: 'An app that brings customers back after the first sale: the signal enters a phone outline and becomes a loop.',
          design: [
            'The stream that has been travelling in one direction for the whole engine turns into a ring — the repeat customer drawn as geometry.',
            'Under it: iOS, Android, cross-platform, dashboards and internal tools, and “Explore app development →”.'
          ]
        },
        {
          title: 'Service page',
          img: 'assets/shots/leadshala/service.jpg',
          what: 'Digital marketing: “Ads and search that bring in buyers.” — the stage eyebrow carried over from the home page.',
          design: [
            'Each service page opens on the same signal at rest and the same two actions, so arriving from search feels like arriving from the home page.',
            'Below the fold the offer is four cards — Meta Ads, Google Ads, SEO, Conversion tracking — each one sentence long.'
          ]
        },
        {
          title: 'Work — problem, build, result',
          img: 'assets/shots/leadshala/work.jpg',
          what: 'Websites and ads for home-service businesses and the studio’s own products, filterable by Apps, Websites and Marketing.',
          design: [
            'Every card uses a real client report or dashboard as its image, with the headline number set over it.',
            'Cards share one structure — problem, build, result — so a buyer can compare jobs without reading them.',
            'One client is named; the others are described by trade and city.'
          ]
        },
        {
          title: 'Our own products',
          img: 'assets/shots/leadshala/products.jpg',
          what: 'Elyxis, I’m Okay and GlassBox, each with what was built, the platforms and the stack.',
          design: [
            'The studio’s products are its proof of build: the same page that sells development shows apps it designed, built and shipped end to end.',
            'Each product is a two-column spread — what we built, platforms, stack, live link — beside its real screens.'
          ]
        },
        {
          title: 'About',
          img: 'assets/shots/leadshala/about.jpg',
          what: '“One team. Built in India. Focused on your growth.” — the story since 2018, as text.',
          design: [
            'No founder photo, no team grid, no head count: the team is described as a team, and the story carries the page.',
            'No working hours, time-zone promises or reply-time claims — a promise not made cannot be broken.'
          ]
        },
        {
          title: 'Contact',
          img: 'assets/shots/leadshala/contact.jpg',
          what: 'Book a 30-minute strategy call — a scheduler, and a short form for those who would rather write.',
          design: [
            'Forms are server actions with a honeypot and a minimum fill time; they work with JavaScript off and validate on the server.',
            'There is no phone number by design, and until lead delivery is configured the form says “book a call instead” rather than silently dropping the message.'
          ]
        }
      ],
      more: ['Website development', 'App development', 'Five case studies', 'Reviews', 'Project planner (/api/brief)', 'Privacy & Terms'],
      motion: [
        { name: 'Signal', spec: 'A hand-written point-sprite WebGL engine (~10 kB gzipped); the hero ran 15,620 particles at 120 fps on a 120 Hz Mac' },
        { name: 'Sticky stage', spec: 'Scenes are a function of scroll progress p on a CSS sticky stage — no pinning' },
        { name: 'Smooth scroll', spec: 'Lenis, with GSAP ScrollTrigger reporting progress' },
        { name: 'Curves', spec: 'Expo-out (.16, 1, .3, 1) for entrances, quart in-out between stages' },
        { name: 'Assembly', spec: 'The Convert page builds wireframe → type → imagery → live as the stage advances' }
      ],
      rejected: [
        { was: 'three.js + React Three Fiber', now: 'A plain WebGL point-sprite engine, about 10 kB gzipped', why: 'Over 150 kB for features a 2D point-sprite scene never uses — a budget decision dressed as a library choice.' },
        { was: 'GSAP pinning with pin-spacers', now: 'A CSS sticky stage; ScrollTrigger only reports progress', why: 'The scene is already a pure function of p, so pinning would add layout work for nothing.' },
        { was: '“1,000 organisations”, “5–10x ROI”, the counters', now: 'Deleted, not reworded', why: 'There was no source for any of them.' },
        { was: '58 client logos, 24 team members, 104 portfolio items', now: 'Dropped', why: 'Every one was WordPress theme demo content — the old social proof was furniture.' },
        { was: 'Prices on apps and websites', now: '“Quote after a call”; marketing keeps its published prices', why: 'Builds are scoped on a call; retainers are a known product.' },
        { was: 'Forms that quietly print to a server log', now: 'A visible “book a call instead” until delivery is configured', why: 'A visible fallback beats a black hole.' }
      ]
    },

    /* ───────────────────────── YC HIRING RADAR ───────────────────────── */
    {
      id: 'radar',
      index: '11',
      name: 'YC Hiring Radar',
      kind: 'independent',
      kicker: 'Every hiring YC company in one page, each role banded by whether it can actually hire me',
      period: 'Aug – Sep 2026',
      platform: 'Web dashboard · one HTML file',
      status: 'Personal tool · data as of 20 Sep 2026',
      accent: '242 102 37',
      accent2: '63 178 127',
      glyph: 'radar',
      meaning:
        'A radar sweeps a wide field and lights up only what is in range. That is the job: about 1,500 Y Combinator companies are hiring at any moment, and the page exists to show the few roles that fit, can be done from India and need no US visa, and to say plainly why the rest do not.',
      plain:
        'A searchable dashboard built from a scrape of the public YC directory: every hiring company, its open roles with salary, experience and visa terms, founders, careers page and, where one is published, a contact email. Each role gets one band (Apply now, Relocate, Stretch or Skip) with the reasons printed beside it. Each company gets a two-sentence opener written from its own job description, open GitHub issues a PR could start from, and Apply and Gmail-draft buttons. Nothing is sent from the page.',
      brief:
        'The question was where I could actually get hired. The first version tiered companies by fit and buried the answer: a quarter of every tier wanted six-plus years, and 231 new-grad roles never surfaced. The fix kept the tiers and added a band on every role, so the question is answered per job, not per company.',
      facts: ['1,477 hiring companies', '6,151 roles indexed', 'One band per role', 'Drafts only · nothing auto-sends', 'Dark + light', 'One self-contained file'],
      system: {
        name: 'Radar',
        display: 'Bricolage Grotesque',
        displayFont: "'Bricolage Grotesque', Inter, sans-serif",
        ui: 'Instrument Sans',
        mono: 'JetBrains Mono',
        colors: [
          { name: 'Ground', hex: '#0E1116' },
          { name: 'Panel', hex: '#151B23' },
          { name: 'Panel 2', hex: '#1B222C' },
          { name: 'Ink', hex: '#E9E6E0' },
          { name: 'Muted', hex: '#8D96A2' },
          { name: 'YC orange', hex: '#F26625' },
          { name: 'Fits · ok', hex: '#3FB27F', role: 'emerald' },
          { name: 'Info', hex: '#5A93FF' },
          { name: 'Stretch · warn', hex: '#E3A008', role: 'amber' },
          { name: 'Skip · bad', hex: '#E5484D', role: 'ruby' }
        ],
        notes: [
          'One accent, borrowed from the directory it reads: YC orange marks the title’s full stop, the active filter and the company card’s edge. Everything that judges a role uses the four state colours instead: green fits, blue informs, amber stretches, red skips.',
          'Numbers and machine words are set in JetBrains Mono: the stat strip, the batch, salary ranges, issue repos and every band label. Prose, including the tailored openers, is in Instrument Sans, so a reader can tell data from writing at a glance.',
          'Light and dark are both complete token sets, chosen by the system setting. The light theme darkens every state colour so each one still passes contrast on paper white.'
        ],
        demo: 'fitband'
      },
      heroShot: 'assets/shots/radar/overview.jpg',
      scenes: [
        {
          title: 'The radar, filtered to fit',
          img: 'assets/shots/radar/overview.jpg',
          what: 'The default view: Tier A (my lanes, remote worldwide, no visa needed), 78 companies and 102 roles out of 1,477 hiring.',
          design: [
            'The subtitle states the data’s age and sources before anything else: when the jobs were scraped, when the GitHub issues were last verified, and that the refresh only runs while the Mac is awake.',
            'The stat strip is the filter’s result, not a dashboard ornament. Every chip and dropdown recounts it, down to “0 contacted”.',
            'The tier legend sits under the toolbar in plain words, so A, B and D never have to be remembered.'
          ]
        },
        {
          title: 'One company, everything needed to act',
          img: 'assets/shots/radar/company-card.jpg',
          what: 'MixRank: the tailored opener, two roles banded Fits you, the apply channels, the founder, and a status and note row.',
          design: [
            'The opener is written from the company’s own job description and maps one real proof to the role. Under it, in italics, the fit check says where the claim is weak (here: probably over-qualified).',
            'Each role row reads left to right as a decision: tier, band, title, salary, location, experience, then the visa line in green or red.',
            'Where no address is published the card says so (“no address found: use founder LinkedIn”) instead of guessing one.'
          ]
        },
        {
          title: 'A lane at a time',
          img: 'assets/shots/radar/lane-qa.jpg',
          what: 'The QA/SDET lane chip: Anima’s Staff QA Engineer, banded Stretch because it asks for six-plus years.',
          design: [
            'Lane chips match the five kinds of role I apply for, so a session can stay in one lane.',
            'The reasons are printed, not implied: “6+ yrs needed · remote worldwide · over-levelled for your 0–5 yrs”.',
            'When the job description demands its own form, the apply button turns solid orange and says “REQUIRED form”.'
          ]
        },
        {
          title: 'A PR before the email',
          img: 'assets/shots/radar/pr-issues.jpg',
          what: 'The “can contribute a PR” filter: open, unassigned GitHub issues per company, with a lane tag where one matches my stack.',
          design: [
            'The issue block carries its own verification line: unassigned, checked on a stated date, dependency bumps removed.',
            'Issues outside my stack are labelled “outside your stack” rather than hidden, so the list stays honest about how much of it is reachable.',
            'Here Veryfi’s opener is flagged in amber as a weak fit; the page says so before I write to them.'
          ]
        },
        {
          title: 'Tier D — the relocation track',
          img: 'assets/shots/radar/relocate.jpg',
          what: 'Onsite roles kept only where the visa allows a move: Instacart’s iOS, front-end, infrastructure and Android roles, each banded Relocate.',
          design: [
            'Relocate gets its own band and colour, separate from Apply now, so a move abroad is never confused with a remote role.',
            'Onsite roles marked US citizen or US visa only are left out entirely, however good the fit.'
          ]
        },
        {
          title: 'Filters that recount',
          img: 'assets/shots/radar/filters.jpg',
          what: 'Fits me, has GitHub and the AI/LLM lane together: five companies, five roles, three issues a PR could start from.',
          design: [
            'Active chips take the orange ring; everything else stays quiet, so the current question is readable from the toolbar alone.',
            'The toolbar is sticky; the counts above it change with every click.'
          ]
        },
        {
          title: 'All companies',
          img: 'assets/shots/radar/all-companies.jpg',
          what: 'With the fit filter off: 1,547 companies, 6,151 roles, 224 published emails, 145 issues, 192 roles that fit.',
          design: [
            'The unfiltered view uses the same cards; nothing is redesigned for scale, only counted.',
            'Delisted companies stay in the data with a badge rather than disappearing between refreshes.'
          ]
        },
        {
          title: 'Coverage, honestly',
          img: 'assets/shots/radar/coverage.jpg',
          what: 'The footer: what was collected, for how many companies, how each badge is scored, and what is still missing.',
          design: [
            'It states the gaps: emails were found for some companies and none were guessed, contact details for about 1,300 companies are still queued, unverified GitHub name matches were rejected.',
            'Every badge on the page is defined here in one sentence, including what “Gmail draft” does: it opens a draft and sends nothing.'
          ]
        },
        {
          title: 'Light theme',
          img: 'assets/shots/radar/light-theme.jpg',
          what: 'The same MixRank card in the light theme, chosen from the system setting.',
          design: [
            'Paper white with warm panels; orange darkens to #E05A1B and every state colour is re-tuned for contrast on white.',
            'Nothing changes but the tokens: same layout, same type, same reading order.'
          ]
        }
      ],
      more: ['Status and notes per company', 'Gmail draft composer', 'Copy for LinkedIn DMs', 'Apply-channel filter', 'Twice-daily scheduled refresh'],
      motion: [
        { name: 'Recount', spec: 'Every filter change recounts the stat strip immediately; there is no loading state because the data ships inside the page' },
        { name: 'Sticky toolbar', spec: 'Search, tier, lanes and status stay pinned while the company cards scroll beneath' },
        { name: 'Copy', spec: '⧉ Copy turns into a confirmed state, so a pasted opener is never in doubt' }
      ],
      rejected: [
        { was: 'Tiers as the only answer', now: 'A band on every role: Apply now, Relocate, Stretch, Skip, with the reasons', why: '25–28% of every tier wanted six-plus years, and 231 “new grads ok” roles were never surfaced.' },
        { was: 'Every fit role as a lead', now: '1,209 onsite US-citizen-only roles left out', why: 'A role that cannot legally hire me is not a lead, however good the fit.' },
        { was: 'Guessed email addresses', now: 'Published addresses only; otherwise “use founder LinkedIn”', why: 'Most startups publish none, and a guessed address is a fabricated fact.' },
        { was: 'Dropping or overselling poor-fit openers', now: '76 openers dimmed with a written fit note', why: 'The honest note is more useful than a confident pitch I could not back up.' },
        { was: 'Removing delisted companies', now: 'Kept, with a badge', why: 'A delisting is information.' },
        { was: 'Sending from the dashboard', now: 'Gmail drafts and a copy button; nothing auto-sends', why: 'Every message goes out by hand, after I have read it.' }
      ]
    }


  ],

  process: [
    { n: '01', title: 'Read everything first', body: 'The SOP corpus, the old tool, the spreadsheet, the colleague’s script. Rules come from the source, never from general knowledge.' },
    { n: '02', title: 'Name it', body: 'A codename with a meaning — Hawkeye, HALO, Umbra, Pulse, Cue, Patchbay, Glassbox, Elyxis, I’m Okay — so the product has a character before it has a screen.' },
    { n: '03', title: 'Design the surfaces', body: 'Tokens first, then shapes, spacing, type and motion. A colour pass is not a design pass.' },
    { n: '04', title: 'Build with agents in the loop', body: 'Design documents, plans and implementation run through AI coding agents; I direct, review and correct.' },
    { n: '05', title: 'Judge from screenshots', body: 'Idle state, a run in flight, the finished verdict, the dense surfaces — in a real browser, before anything is called done.' },
    { n: '06', title: 'Record the rejection', body: 'What was rejected and why becomes a standing rule, so the next product starts from the lesson.' }
  ]
};
