/**
 * ╔══════════════════════════════════════════════════════╗
 * ║           content.js  —  YOUR CONTENT FILE           ║
 * ╚══════════════════════════════════════════════════════╝
 *
 * This file is written by the site editor (editor/). Run it with:
 *     cd editor && go run . -open
 *
 * The data below is plain JSON assigned to a global, so it is also safe to
 * edit by hand — just keep it valid JSON.
 */

const SITE = {
  "title": "Kristofers Desktop",
  "subtitle": "3D Printing · Electronics · Fabrication · Software",
  "social": {
    "github": {
      "url": "https://github.com/krissibt",
      "label": "GitHub"
    },
    "instagram": {
      "url": "https://instagram.com/kristoferHenry",
      "label": "Instagram"
    },
    "linkedin": {
      "url": "https://linkedin.com/in/kristofer-henry-aa2963165",
      "label": "LinkedIn"
    }
  },
  "shortcuts": [
    {
      "id": "gym",
      "label": "Gym Map",
      "icon": "💪",
      "url": "http://kristofer.is/gymMap/"
    },
    {
      "id": "qr",
      "label": "Open source qr code generator",
      "icon": "🖊️",
      "url": "http://kristofer.is/qr/"
    },
    {
      "id": "meshcore-line-of-sight-map",
      "label": "Meshcore line of sight map ",
      "icon": "📡",
      "url": "https://krissibt.github.io/LOSmap/"
    }
  ],
  "folders": [
    {
      "id": "3d-printing",
      "label": "3D Printing",
      "icon": "🖨️"
    },
    {
      "id": "electronics",
      "label": "Electronics",
      "icon": "⚡"
    },
    {
      "id": "kristofer",
      "label": "Kristofer",
      "icon": "🤵"
    },
    {
      "id": "random-stuff",
      "label": "Random Stuff",
      "icon": "📁"
    },
    {
      "id": "tinkering",
      "label": "Tinkering",
      "icon": "🪛"
    },
    {
      "id": "cars",
      "label": "Cars",
      "icon": "🚗"
    }
  ],
  "posts": [
    {
      "id": "arduino-led-matrix",
      "title": "My first pcb",
      "folder": "electronics",
      "date": "2019-12-19",
      "excerpt": "Building a scrolling text display with a MAX7219 8×8 LED matrix.",
      "content": "<h2>ESP LED Matrix Display</h2>\n<p>this is my first ever pcb </p>\n<img src=\"assets/images/pasted-1787273156830.png\" alt=\"\">\n"
    },
    {
      "id": "job-munasafn",
      "title": "Munasafn RVK Tool Library",
      "folder": "kristofer",
      "date": "2021-03-01",
      "excerpt": "Technical Lead · Chief Technology Officer · 5 yrs 2 months",
      "content": "<h2>Munasafn RVK Tool Library</h2>\n        <p class=\"post-meta\">📍 Reykjavík, Iceland &nbsp;·&nbsp; 5 years 2 months</p>\n\n        <h3>Chief Technology Officer</h3>\n        <p class=\"post-meta\">August 2022 – Present</p>\n        <p>Leading the technical direction of the organisation — architecture decisions,\n        infrastructure, and tooling across all digital systems.</p>\n\n        <h3>Technical Lead</h3>\n        <p class=\"post-meta\">March 2021 – Present</p>\n        <p>Hands-on technical leadership: building and maintaining the platforms that\n        power the tool library's operations and member-facing services.</p>"
    },
    {
      "id": "job-hopp",
      "title": "Hopp",
      "folder": "kristofer",
      "date": "2019-05-01",
      "excerpt": "Head of Engineering · Franchise Consultant · 2 yrs 5 months",
      "content": "<h2>Hopp</h2>\n        <p class=\"post-meta\">📍 Reykjavík, Iceland &nbsp;·&nbsp; 2 years 5 months</p>\n\n        <h3>Head of Engineering</h3>\n        <p class=\"post-meta\">May 2019 – May 2021</p>\n        <p>Built and led the engineering team at Hopp, overseeing product development\n        and technical operations across the platform.</p>\n\n        <h3>Franchise Consultant</h3>\n        <p class=\"post-meta\">May 2021 – September 2021</p>\n        <p>Advised on technical requirements and processes for franchise operations\n        following the transition from the engineering leadership role</p>"
    },
    {
      "id": "job-innovation-center",
      "title": "Innovation Center Iceland",
      "folder": "kristofer",
      "date": "2019-01-01",
      "excerpt": "Technical Specialist · 5 months",
      "content": "<h2>Innovation Center Iceland</h2>\n        <p class=\"post-meta\">📍 Iceland &nbsp;·&nbsp; 5 months</p>\n\n        <h3>Technical Specialist</h3>\n        <p class=\"post-meta\">January 2019 – May 2019</p>\n        <p>Provided programming and IT support for Verksmiðjan — an innovation\n        competition for children aged 13 to 16. Helped young participants bring\n        their project ideas to life through hands-on technical guidance.</p>"
    },
    {
      "id": "job-advania",
      "title": "Advania Data Centers",
      "folder": "kristofer",
      "date": "2017-08-01",
      "excerpt": "Technician · 1 yr 6 months",
      "content": "<h2>Advania Data Centers</h2>\n        <p class=\"post-meta\">📍 Iceland &nbsp;·&nbsp; 1 year 6 months</p>\n\n        <h3>Technician</h3>\n        <p class=\"post-meta\">August 2017 – January 2019</p>\n        <p>Data center operations and technical maintenance at one of Iceland's\n        leading data center providers.</p>"
    },
    {
      "id": "job-koder",
      "title": "Kóder",
      "folder": "kristofer",
      "date": "2016-02-01",
      "excerpt": "Teacher · Vice Chairman · 3 years",
      "content": "<h2>Kóder</h2>\n        <p class=\"post-meta\">📍 Iceland &nbsp;·&nbsp; 3 years</p>\n\n        <h3>Vice Chairman</h3>\n        <p class=\"post-meta\">June 2017 – January 2019</p>\n        <p>Board-level role helping shape the direction of Kóder's programmes\n        and community initiatives.</p>\n\n        <h3>Teacher</h3>\n        <p class=\"post-meta\">February 2016 – January 2019</p>\n        <p>Teaching programming and technology skills as part of Kóder's\n        mission to spread coding education in Iceland.</p>"
    },
    {
      "id": "job-genesis",
      "title": "Genesis Mining",
      "folder": "kristofer",
      "date": "2016-04-01",
      "excerpt": "Technician · 1 yr 5 months",
      "content": "<h2>Genesis Mining</h2>\n        <p class=\"post-meta\">📍 Iceland &nbsp;·&nbsp; 1 year 5 months</p>\n\n        <h3>Technician</h3>\n        <p class=\"post-meta\">April 2016 – August 2017</p>\n        <p>Hardware operations and maintenance at one of the world's largest\n        cloud mining operations, based in Iceland.</p>"
    },
    {
      "id": "minecraft-compass",
      "title": "Minecraft compass",
      "folder": "3d-printing",
      "date": "2025-06-24",
      "excerpt": "A Compass that finds your bed or your buddy ",
      "wip": true,
      "updates": [
        {
          "date": "2026-09-05T17:48",
          "content": "<h1>Assembly day</h1>\n<p><em>Date: September 5, 2026</em></p>\n\n<h2>Summary</h2>\n<p>Today we worked on populating and soldering our addressable LED board using the custom stencil we cut out last night. Solder paste was applied to the board, components were placed into position, and the board was heated with a hot air station to reflow the solder. However, alignment errors and solder bridging caused multiple short circuits, leaving the board currently non-operational.</p>\n\n<h2>Process Log</h2>\n\n<h3>1. Solder Paste Alignment Error</h3>\n<p><img src=\"assets/images/pasted-1788640854144.png\" alt=\"Solder paste placed offset by one row\"></p>\n<p><em>Figure 1: Solder paste applied to the board, accidentally offset by one row.</em></p>\n\n<h3>2. Component Placement</h3>\n<p><img src=\"assets/images/pasted-1788641144155.png\" alt=\"Magnus placing diodes on solder paste\"></p>\n<p><em>Figure 2: Magnus carefully placing diodes onto the correctly realigned solder paste pads before reflow.</em></p>\n\n<h3>3. Reflow and Short Circuit Troubleshooting</h3>\n<p><img src=\"assets/images/pasted-1788640896626.png\" alt=\"Attempting to clear short circuits\"></p>\n<p><img src=\"assets/images/pasted-1788640935821.png\" alt=\"Clearing tiny solder bridges\"></p>\n<p><em>Figures 3 & 4: Inspecting and attempting to fix tiny short circuits created during hot air reflow.</em></p>\n\n<h2>Current Status and Next Steps</h2>\n<p>The board is currently not working due to unidentified shorts across the traces. The lack of a solder mask on our CNC milled board makes solder bridging much easier during reflow.</p>\n\n<ul>\n  <li>Continue troubleshooting and isolating the remaining short circuits on this board.</li>\n  <li>Alternatively, remake the PCB using laser etching instead of CNC milling to achieve cleaner isolation lines and reduce bridging.</li>\n</ul>"
        },
        {
          "date": "2026-09-17T15:50",
          "content": "<h1>Finding the source of the issue </h1>\n<img src=\"assets/images/pasted-1789660558196.png\" alt=\"\">\n<p>\nits funny how much more apparent the issue on my home microscope. its obvious that the surface tencion of the solder did not pull the components into place as much as we though they would \n</p>\n<img src=\"assets/images/pasted-1789660725214.png\" alt=\"\">\n<p>\nmy next task is to perhaps going trough all of them and estimating the damage to figure out if its worth it to sort this out by hand or to just start from the beginning.\n</p>\n\n"
        }
      ],
      "content": "<h2>Minecraft compass</h2>\n<p class=\"post-meta\">📅 August 21, 2026 &nbsp;·&nbsp; 🖨️ 3D Printing</p>\n\n<p>The Minecraft compass is an iconic item that always points you back to your spawn point. I wanted to bring this into the real world, not just as a static prop, but as a fully functional navigation tool that guides you to a designated target.</p>\n\n<h3>Functionality</h3>\n<img src=\"assets/images/pasted-1787271902130.png\" alt=\"Minecraft Compass Design\">\n\n<p>\nThe Minecraft compass works by utilizing the Seeed Studio XIAO ESP32 (<a href=\"https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C5-p-6609.html\" target=\"_blank\" rel=\"noopener\">https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C5-p-6609.html</a>) and the ESP-NOW protocol. ESP-NOW is a connectionless Wi-Fi communication protocol that allows multiple ESP32 boards to talk to each other instantly without needing a router. This means we can have a target node broadcasting its coordinates directly to the compass in real-time.\n</p>\n\n<p><strong>The Hardware Stack:</strong></p>\n<ul>\n  <li><strong>The Brains:</strong> XIAO ESP32-C5 (compact enough to hide inside the prop while packing enough power for Wi-Fi and complex LED math).</li>\n  <li><strong>The Magnetometer (QMC5883L):</strong> To know which way the compass is currently facing in the real world, we need a digital compass sensor to read magnetic north.</li>\n  <li><strong>The Location Data (GPS):</strong> The compass calculates the distance and angle between its current location and the target location (either via a built-in GPS module or a companion phone app).</li>\n</ul>\n<img src=\"assets/images/pasted-1787272944901.png\" alt=\"\">\n\n\n<h3>The Display Illusion</h3>\n<p>\nInstead of using a mechanical motor or slapping a standard LCD screen on top, I wanted this to feel authentic to the game's aesthetic.\n</p>\n\n<p>\nThe display uses a custom grid of addressable LEDs (like WS2812Bs) arranged perfectly to match the pixels of the in-game compass. Over the top of these LEDs sits a layer of semi-transparent, diffused glass (or acrylic). When the LEDs light up in the shape of the red and gray needle, the diffusion blends the light so it looks exactly like the shifting pixels of the in-game item. As you turn around, the code updates which LEDs are illuminated, making the needle \"spin\" across the pixel grid.\n</p>\n\n<h3>The Math Behind the Magic</h3>\n<p>To make the needle point at our target, the system performs three operations continuously:</p>\n<ol>\n  <li><strong>Calculate Bearing:</strong> Use the Haversine formula to find the absolute angle between our current GPS coordinates and the target's GPS coordinates.</li>\n  <li><strong>Read Heading:</strong> Read the QMC5883L magnetometer to figure out which direction the compass itself is currently pointing relative to true North.</li>\n  <li><strong>Find the Difference:</strong> Subtract our heading from the target bearing to get the <em>relative angle</em>. We then map this angle (0–360 degrees) to our specific LED layout to light up the correct pixels.</li>\n</ol>\n\n<h3>Closing Thoughts</h3>\n<p>\nMerging 3D printing, custom LED matrices, and wireless geolocation into a handheld prop has been an incredible challenge. Whether we end up pulling the GPS data from a dedicated module or offloading that heavy lifting to a smartphone, the core illusion remains exactly the same. It feels like holding a piece of the game right in the palm of your hand.\n</p>\n"
    },
    {
      "id": "font",
      "title": "Font",
      "folder": "random-stuff",
      "date": "2026-09-04",
      "excerpt": "",
      "content": "<h1>I needed a font for branding my leatherman so i had claude help me generate one </h1>\n<img src=\"assets/images/preview.png\" alt=\"\">\nlink here <a href=\"http://kristofer.is/MultitoolHeavy.ttf\" target=\"_blank\" rel=\"noopener\">Multi tool heavy </a>"
    },
    {
      "id": "asembeling-the-core-one-indx",
      "title": "Asembeling the Core One INDX",
      "folder": "tinkering",
      "date": "2026-09-30",
      "excerpt": "",
      "content": "<h1>Building a Prusa Core One INDX upgrade, one evening at a time</h1>\n<p><em>A friend's early production kit, a firmware bug, a stuck nozzle, and why I still want one of my own.</em></p>\n\n<p>The other day I helped a friend install his INDX upgrade on his Prusa Core One. He has a family, so we couldn't sit down and power through it in one go. We chipped away at it over a few days whenever we had time. Added up, the actual build took about five hours.</p>\n\n<p>If you haven't followed the INDX, it's a toolchanger developed by Bondtech together with Prusa. Instead of swapping filament through a single nozzle, the printer carries one \"Smart Head\" on the gantry and picks up separate nozzle tools from docks on the side of the machine. The clever part is that the tools themselves are passive. They have no heater of their own; the head heats whichever nozzle it's holding using induction, like an induction cooktop. That keeps each tool simple and cheap, and it means very little waste when you change colors or materials. The Core One can take up to eight tools.</p>\n\n<figure>\n  <img src=\"assets/images/2fec4963-67d3-4ff2-a33e-8bd5d693d952_1_105_c.jpg\" alt=\"A tablet showing a step in the Prusa assembly instructions telling the builder to eat some gummy bears\">\n  <figcaption>Prusa tradition holds: at certain steps, the manual tells you to eat a few gummy bears. We followed the instructions to the letter.</figcaption>\n</figure>\n\n<h2>The assembly</h2>\n<p>The instructions were a bit all over the place at times. More than once we were sent off to do things in an order that felt wrong, and we'd find ourselves wondering why a step hadn't come earlier or later. Even so, once all the pieces were in place, the system came together and the kit felt solid.</p>\n\n<figure>\n  <img src=\"assets/images/9cd7f47e-ce11-4dba-b0bb-639d49c28a7d_1_105_c.jpg\" alt=\"A Prusa Core One with the INDX upgrade almost fully assembled\">\n  <figcaption>Nearly there. The hardware went together without much drama.</figcaption>\n</figure>\n\n<h2>The firmware bug</h2>\n<p>Getting the hardware assembled turned out to be the easy part. It took us another full day to figure out why the printer refused to finish its homing calibration and gantry squareness check.</p>\n\n<p>The Core One doesn't use physical endstop switches. It homes by detecting when the motors hit the end of travel, a kind of virtual endstop. On the firmware we were running, those virtual endstops were far too sensitive. The printer kept deciding it had reached the end before it actually had, which made the calibrations impossible to complete. We weren't the only ones either: other INDX owners have reported homing failures, and a later firmware release included a homing fix along with a new gantry squareness wizard. Once we got past that, the printer finally came to life.</p>\n\n<figure>\n  <img src=\"assets/images/43067dd7-8aef-4516-a5de-586a750cd259_1_105_c.jpg\" alt=\"Close-up of the Core One screen during a firmware update\">\n  <figcaption>Watching the firmware update. We got to know this screen well.</figcaption>\n</figure>\n\n<h2>The first print</h2>\n<p>Of course, the first print didn't go smoothly either. During a tool change, the head failed to let go of the nozzle tool, and we ended up disassembling the tool head to free it. Not the triumphant first print we'd hoped for, but after the repair the machine was up and running.</p>\n\n<p>In hindsight, it's a known enough problem that Prusa has a help article for it: <a href=\"https://help.prusa3d.com/article/nozzle-tool-remains-attached-to-the-print-head-core-one-indx_1077657\">Nozzle tool remains attached to the print head</a>. It describes a manual release method that doesn't require taking the head apart. If this happens to you, read that before reaching for the screwdriver.</p>\n\n<figure>\n  <img src=\"assets/images/a7523c09-ce9a-42da-a844-23395e2c0362_1_105_c.jpg\" alt=\"The fully assembled Core One INDX with three filament spools attached\">\n  <figcaption>Done: the finished Core One INDX with three spools loaded.</figcaption>\n</figure>\n\n<h2>So, would I buy one?</h2>\n<p>Yes, and I'm genuinely excited to. Despite everything, watching the head swap nozzles in a few seconds is a real thrill, and it's the kind of multi-material setup that doesn't bury you in purge waste. My friend's kit was one of the first to come off the production line, so some rough edges aren't too surprising. The firmware has already improved since our build, and I'm hoping that by the time mine arrives, the manufacturing will be a little more careful too.</p>"
    },
    {
      "id": "linear-rails",
      "title": "Linear Rails",
      "folder": "3d-printing",
      "date": "2026-10-21",
      "excerpt": "Experimenting with fully 3d printed linear rails",
      "content": "\n<h2>Printed Linear Rails</h2>\n<p class=\"post-meta\">📅 October 21, 2026 &nbsp;·&nbsp; 🖨️ 3D Printing</p>\n\n<p>Experimenting with fully locally manufactured linear rails using 3D-printed components and standard printing filament.</p>\n\n<h2>V1 – Initial Design</h2>\n\n<p>I recently came across an almost entirely 3D-printed linear rail system online that uses PTFE tubing as a guiding interface between the moving parts.</p>\n\n<img src=\"assets/images/pasted-1792578869171.png\" alt=\"3D-printed linear rail system using PTFE tubing\">\n\n<p>This inspired me to try designing and printing a similar system, but with one key difference: instead of using PTFE tubing, I want to use strands of standard 3D-printing filament as the guiding interface.</p>\n\n<p>My main concern with this approach is friction. PTFE has excellent low-friction properties, whereas standard printing filament may introduce considerably more resistance. It will be interesting to see how well this works in practice.</p>\n\n<img src=\"assets/images/pasted-1792579393030.png\" alt=\"Initial CAD design of the 3D-printed linear rail\">\n\n<p>The collection of dimensions on the right side of the CAD model defines the filament slot. It is designed around standard 1.75 mm filament, with a parametric clearance setting that can be adjusted as needed.</p>\n\n<p>At this stage, the clearance is set to 1 mm. Having this parameter adjustable should make it easier to experiment with different tolerances without redesigning the entire rail.</p>\n\n<img src=\"assets/images/pasted-1792579652826.png\" alt=\"CAD view showing the linear rail geometry\">\n\n<img src=\"assets/images/pasted-1792579663210.png\" alt=\"Additional view of the initial linear rail design\">\n"
    },
    {
      "id": "niva-white-floor-repair",
      "title": "White Niva: Emergency floor repair",
      "folder": "cars",
      "date": "2018-01-07",
      "excerpt": "The seat was wobbling because there wasn't much floor left to hold it.",
      "content": "<h2>White Niva: Emergency floor repair</h2>\n\n<p class=\"post-meta\">📅 January 7, 2018 &nbsp;·&nbsp; 🚗 Cars</p>\n\n<p>The white Niva is my daily driver, and lately the driver's seat has started wobbling. That's never a good sign in an old Lada. When I pulled the carpet back today, the floor around the seat mounts had rusted through, and the bolts are holding on to not much at all.</p>\n\n<p>This isn't a restoration. It's an emergency patch to keep the seat bolted to the car and the car on the road. I cut out the worst of it, welded in new metal, and the seat is solid again.</p>\n\n<figure>\n  <img src=\"assets/images/niva-white-floor-weld.jpg\" alt=\"Welding the rusted floor pan from inside the white Niva, sparks under the driver's seat area\">\n  <figcaption>Not the most comfortable welding position, but the seat wasn't going to fix itself.</figcaption>\n</figure>"
    },
    {
      "id": "niva-red-suspension-tire-wear",
      "title": "Red Niva: The part that ate a tire in a day",
      "folder": "cars",
      "date": "2018-03-04",
      "excerpt": "Lada parts are almost all backwards compatible. Almost.",
      "content": "<h2>Red Niva: The part that ate a tire in a day</h2>\n\n<p class=\"post-meta\">📅 March 4, 2018 &nbsp;·&nbsp; 🚗 Cars</p>\n\n<p>After the last inspection I had to replace a part in the front suspension, so I swapped in one from an older Lada. That's normally a safe bet. Nivas have barely changed over the decades, and nearly every part fits every year. What I didn't know is that this particular part is dimensionally different between the older and the newer model.</p>\n\n<figure>\n  <img src=\"assets/images/niva-red-suspension-stands.jpg\" alt=\"Maroon Lada Niva in a workshop with the front wheels off and tools spread across the floor\">\n  <figcaption>The \"I'll just quickly fix it tonight\" setup.</figcaption>\n</figure>\n\n<p>It bolted right in, so nothing looked wrong until the tires started wearing at a ridiculous rate. I ate a tire <strong>down to the steel wire in a single day</strong>. Wear like that means the wheels aren't pointing where they should, so the tire scrubs along the road instead of rolling.</p>\n\n<p>So tonight I'm lengthening the car to compensate. Fingers crossed the tires behave after this.</p>\n\n<figure>\n  <img src=\"assets/images/niva-red-suspension-3am.jpg\" alt=\"Front of the maroon Niva on jack stands, seen head-on\">\n  <figcaption>It's 2:49 in the morning.</figcaption>\n</figure>"
    },
    {
      "id": "niva-white-hood-repaint",
      "title": "White Niva: My first proper rust repair",
      "folder": "cars",
      "date": "2019-03-15",
      "excerpt": "Grinding, sanding, ship paint, and a teaching run with no bonnet.",
      "content": "<h2>White Niva: My first proper rust repair</h2>\n\n<p class=\"post-meta\">📅 March 15–18, 2019 &nbsp;·&nbsp; 🚗 Cars</p>\n\n<p><em>Grinding, sanding, ship paint, and a teaching run with no bonnet.</em></p>\n\n<p>This weekend is my first go at properly fixing rust instead of just covering it up. The hood on the white Niva has rust spots all over it, so it came off the car and went onto a pair of sawhorses.</p>\n\n<figure>\n  <img src=\"assets/images/niva-white-hood-off.jpg\" alt=\"White Lada Niva in a workshop with the hood removed and the engine exposed\">\n  <figcaption>Patient on the table, hood removed.</figcaption>\n</figure>\n\n<p>I've spent a lot of time at YouTube University testing different ways to get rid of rust for good. One was a vinegar and water soak, which is supposed to dissolve rust. Instead, the bare metal rusted again almost instantly. Turns out that's a known trap: the acid strips everything off, and freshly exposed steel is extremely reactive, so unless you rinse, neutralize and dry it right away, it flash rusts in front of your eyes.</p>\n\n<figure>\n  <img src=\"assets/images/niva-white-hood-leopard.jpg\" alt=\"White Niva hood on sawhorses with dozens of rust spots ground down to bare metal\">\n  <figcaption>The leopard phase.</figcaption>\n</figure>\n\n<p>What worked was simpler. Grind and sand down to clean metal, wipe everything with isopropyl alcohol, and get acid etching primer onto the bare steel as fast as possible, before it has a chance to oxidize.</p>\n\n<figure>\n  <video src=\"assets/videos/niva-white-hood-primer-spray.mp4\" controls muted playsinline preload=\"metadata\"></video>\n  <figcaption>Spot priming the bare metal.</figcaption>\n</figure>\n\n<figure>\n  <img src=\"assets/images/niva-white-hood-respirator.jpg\" alt=\"Kristofer in a respirator and gloves posing next to the primed hood\">\n  <figcaption>Safety first. Style a close second.</figcaption>\n</figure>\n\n<figure>\n  <img src=\"assets/images/niva-white-hood-primed.jpg\" alt=\"The hood covered in patchy grey primer\">\n  <figcaption>The camouflage phase.</figcaption>\n</figure>\n\n<figure>\n  <video src=\"assets/videos/niva-white-hood-sanding.mp4\" controls muted playsinline preload=\"metadata\"></video>\n  <figcaption>Sanding the primer smooth.</figcaption>\n</figure>\n\n<p>For the top coat I used ship paint. My thinking is that if it can keep a ship from rusting to death while it sits in seawater, it should do fine on a car driving salted Icelandic roads. A corner of the workshop became a spray booth with the help of a lot of bin bags.</p>\n\n<figure>\n  <img src=\"assets/images/niva-white-hood-booth.jpg\" alt=\"Primed hood inside a makeshift spray booth made of black bin bags taped to the walls\">\n  <figcaption>Professional spray booth. Very professional.</figcaption>\n</figure>\n\n<figure>\n  <img src=\"assets/images/niva-white-hood-gloss.jpg\" alt=\"The hood after painting, glossy white inside the bin-bag booth\">\n  <figcaption>Shiny.</figcaption>\n</figure>\n\n<figure>\n  <video src=\"assets/videos/niva-white-hood-gloss.mp4\" controls muted playsinline preload=\"metadata\"></video>\n  <figcaption>The finished gloss.</figcaption>\n</figure>\n\n<h3>The teaching run</h3>\n\n<p>While the paint was still drying, I got a call for an emergency fill-in at Kóder, the company I run with friends where we teach programming to kids. The Niva is my daily driver, so I drove it to the library to teach with no bonnet and the engine out in the open. A few people filmed me on the road. If you're one of them and have a clip of a hoodless white Niva heading to the library, please send it my way.</p>\n\n<figure>\n  <img src=\"assets/images/niva-white-no-hood-parking.jpg\" alt=\"The white Niva parked outside with no hood, engine exposed, between normal cars\">\n  <figcaption>Parked like nothing's wrong.</figcaption>\n</figure>"
    },
    {
      "id": "niva-red-rust-bodywork",
      "title": "Red Niva: Rust and bodywork",
      "folder": "cars",
      "date": "2019-08-09",
      "excerpt": "Cutting out holes, fabricating patches, and chocolate milk where the taillight goes.",
      "content": "<h2>Red Niva: Rust and bodywork</h2>\n\n<p class=\"post-meta\">📅 April – August 2019 &nbsp;·&nbsp; 🚗 Cars</p>\n\n<p>It's summer, and time to deal with the red Niva's body properly. I pulled the grille badge back in April and found rust creeping along under the hood lip, and now that I'm measuring and poking at things, the list keeps getting longer.</p>\n\n<figure>\n  <img src=\"assets/images/niva-red-badge-rust.jpg\" alt=\"Hand holding the Lada grille badge, with a line of rust along the edge above the grille\">\n  <figcaption>It starts with the badge and goes downhill from there.</figcaption>\n</figure>\n\n<figure>\n  <img src=\"assets/images/niva-red-measuring-rust.jpg\" alt=\"Tape measure across a rust hole on the rear quarter panel\">\n</figure>\n\n<figure>\n  <img src=\"assets/images/niva-red-rear-primer.jpg\" alt=\"Rear of the maroon Niva with grey primer patches and the bumper and lights removed\">\n</figure>\n\n<figure>\n  <img src=\"assets/images/niva-red-side.jpg\" alt=\"Side of the maroon Niva with the door open, primer patches on the rear quarter\">\n</figure>\n\n<figure>\n  <img src=\"assets/images/niva-red-sill-patch.jpg\" alt=\"Hand holding a sheet metal patch panel up to a rusted sill\">\n</figure>\n\n<p>Next to the fuel filler there's a huge hole, so that section has to be cut out completely and replaced with a patch I'm fabricating.</p>\n\n<figure>\n  <img src=\"assets/images/niva-red-filler-hole.jpg\" alt=\"Square section cut out of the body around the fuel filler neck\">\n  <figcaption>A huge hole that has to be cut out, with a patch fabricated to replace it.</figcaption>\n</figure>\n\n<p>The rear quarter has clearly had paint repair before, and the rust underneath goes deep, so the body filler is going on thick.</p>\n\n<figure>\n  <img src=\"assets/images/niva-red-body-filler.jpg\" alt=\"Thick body filler spread over the rear quarter panel\">\n  <figcaption>Going on thick.</figcaption>\n</figure>\n\n<p>Then it's time to weld.</p>\n\n<figure>\n  <video src=\"assets/videos/niva-red-welding.mp4\" controls muted playsinline preload=\"metadata\"></video>\n  <figcaption>Welding in patch panels.</figcaption>\n</figure>\n\n<figure>\n  <img src=\"assets/images/niva-red-welding-rear.jpg\" alt=\"Welding at the rear corner of the Niva inside a plastic-sheeted workshop\">\n  <figcaption>Welding in the patch panel.</figcaption>\n</figure>\n\n<figure>\n  <img src=\"assets/images/niva-red-welding-milk.jpg\" alt=\"Welding beside the empty taillight hole, which has a carton of chocolate milk sitting in it\">\n  <figcaption>Funny how every available surface becomes a table. Exhibit A: chocolate milk stored where the taillight is supposed to go.</figcaption>\n</figure>"
    },
    {
      "id": "niva-red-orange-paint",
      "title": "Red Niva: It's orange now",
      "folder": "cars",
      "date": "2019-08-12",
      "excerpt": "Painting until 6am to beat the start of university.",
      "content": "<h2>Red Niva: It's orange now</h2>\n\n<p class=\"post-meta\">📅 August 11–12, 2019 &nbsp;·&nbsp; 🚗 Cars</p>\n\n<p>After all the patching and sanding, I'm running out of time. The car needs to be on the road soon because I'll be driving it to university. I went with ship paint again, orange this time.</p>\n\n<p>I was prepping and painting until 6am. By the end, my friend who's helping me out was asleep in his car outside the workshop.</p>\n\n<figure>\n  <img src=\"assets/images/niva-orange-painted.jpg\" alt=\"The Niva freshly painted bright orange, windows and engine bay masked in plastic\">\n  <figcaption>Painted. 5:59am.</figcaption>\n</figure>\n\n<p>The paint has one problem. It's taking forever to harden, and I can still mark it with a fingernail. Next time I'm definitely using a hardener.</p>\n\n<figure>\n  <img src=\"assets/images/niva-orange-unmasked.jpg\" alt=\"The orange Niva unmasked with the hood open and spare tire in the engine bay\">\n  <figcaption>Panels up, after some sleep.</figcaption>\n</figure>"
    },
    {
      "id": "niva-orange-first-winter",
      "title": "Orange Niva: First winter and a forklift car lift",
      "folder": "cars",
      "date": "2019-12-05",
      "excerpt": "The paint survived its first snow. And a forklift makes a great car lift.",
      "content": "<h2>Orange Niva: First winter and a forklift car lift</h2>\n\n<p class=\"post-meta\">📅 October – December 2019 &nbsp;·&nbsp; 🚗 Cars</p>\n\n<p>A couple of months in, the paint is holding up nicely through the first snow.</p>\n\n<figure>\n  <img src=\"assets/images/niva-orange-snow.jpg\" alt=\"Snow on the window ledges of the orange Niva's doors at night\">\n  <figcaption>Paint is looking nice after a bit of time.</figcaption>\n</figure>\n\n<p>This winter the alternator has started giving me trouble, which means getting under the front of the car. No lift? No problem.</p>\n\n<figure>\n  <img src=\"assets/images/niva-orange-forklift-close.jpg\" alt=\"Forklift forks lifting the front bumper of the orange Niva\">\n  <figcaption>If you have a rugged car, access to a forklift is amazing. It makes a great dirty car lift.</figcaption>\n</figure>\n\n<figure>\n  <img src=\"assets/images/niva-orange-forklift-wide.jpg\" alt=\"Wide shot of a yellow forklift holding up the front of the orange Niva\">\n</figure>"
    },
    {
      "id": "niva-orange-rust-2025",
      "title": "Orange Niva: Six years later, the rust is back",
      "folder": "cars",
      "date": "2025-03-01",
      "excerpt": "It's hard to stay calm when you tap with a hammer and chunks fall off.",
      "content": "<h2>Orange Niva: Six years later, the rust is back</h2>\n\n<p class=\"post-meta\">📅 March 1–2, 2025 &nbsp;·&nbsp; 🚗 Cars</p>\n\n<p>Six years on, I'm working on getting the orange Niva back on the road, and the rust has come back with a vengeance. I have access to a tiny shop for now, so I'm making the most of it.</p>\n\n<figure>\n  <img src=\"assets/images/niva-orange-2025-rocker-rust.jpg\" alt=\"Rocker panel under the driver's door rotted through with rust\">\n  <figcaption>Massive rust.</figcaption>\n</figure>\n\n<figure>\n  <img src=\"assets/images/niva-orange-2025-rear-sill.jpg\" alt=\"Rear of the Niva with a new sheet metal panel tacked in below the tailgate\">\n  <figcaption>The rear is mostly rust. It's quite anxiety-inducing when you tap it with a hammer and chunks start falling off.</figcaption>\n</figure>\n\n<figure>\n  <img src=\"assets/images/niva-orange-2025-welding.jpg\" alt=\"Friend in a welding helmet welding a new rocker panel onto the Niva\">\n  <figcaption>My friend helping me weld.</figcaption>\n</figure>\n\n<p>One new discovery this time is zinc primer. Zinc protects steel sacrificially: it corrodes first, so the steel underneath doesn't. Weld-through zinc primer goes on bare metal before you weld overlapping panels, which protects seams you can't reach afterward. It won't reverse rust that's already there, so rotten metal still has to be cut out, but it goes a long way toward keeping the new metal from going the same way.</p>\n\n<figure>\n  <img src=\"assets/images/niva-orange-2025-garage.jpg\" alt=\"The faded orange Niva in a small garage on jack stands\">\n  <figcaption>I love these cars. They look like a child's drawing, and that's part of the charm.</figcaption>\n</figure>"
    },
    {
      "id": "lost-pla-casting-bitcoin",
      "title": "Lost PLA casting: a Bitcoin pendant",
      "folder": "3d-printing",
      "date": "2017-12-14",
      "excerpt": "Printing a Bitcoin in PLA, then swapping it for bronze.",
      "content": "<h2>Lost PLA casting: a Bitcoin pendant</h2>\n<p class=\"post-meta\">📅 December 14, 2017 &nbsp;·&nbsp; 🖨️ 3D Printing</p>\n\n<p><em>I printed a Bitcoin in plastic, burned the plastic out, and poured bronze where it used to be.</em></p>\n\n<p>I've been experimenting with lost PLA casting. It's the same idea as lost wax casting, just with a 3D print standing in for the wax. You print the part, bury it in plaster, then heat the whole thing in a furnace until the PLA burns away. What's left is a hollow in the exact shape of your print, and you fill that with molten metal.</p>\n\n<h3>The print</h3>\n<p>The model is a Bitcoin logo, printed in PLA. Then I took a braided strand of PLA and welded it onto the coin with a lighter. That strand is a vent. When the bronze pours in, the air inside the mold needs somewhere to go, or it gets trapped and leaves holes. Once the PLA burns out, the braid leaves a thin channel the air can escape through. Welding plastic with a lighter is about as precise as it sounds, but plastic sticks to plastic, and it held.</p>\n\n<h3>Plaster, fire, bronze</h3>\n<p>The coin and its braid went into plaster. Once the plaster set, the mold went into the furnace to burn the PLA out. After that I poured in the bronze.</p>\n\n<figure>\n  <img src=\"assets/images/pla-casting-breakout.jpg\" alt=\"A broken plaster mold on dark asphalt at night, with a bronze Bitcoin coin and a lumpy bronze pour still stuck in the plaster\">\n  <figcaption>The only way to get the coin out is to smash the mold on the concrete outside. Once again, a project of mine runs well past midnight.</figcaption>\n</figure>\n\n<h3>How it came out</h3>\n<p>Better than I expected. The B and the ring around it came out crisp, and you can even see the texture from the print layers. The bronze filled the air vent all the way, so the coin now has a twisted bronze tail. There's one hole in the rim on the lower left where the metal didn't fill all the way, but the rest of the coin is solid.</p>\n\n<figure>\n  <img src=\"assets/images/pla-casting-coin-front.jpg\" alt=\"Close-up of a bronze Bitcoin coin with a braided bronze stub at the bottom and a small hole in the rim, lying on black fabric\">\n  <figcaption>The finished coin. The hole on the left is free of charge.</figcaption>\n</figure>\n\n<figure>\n  <img src=\"assets/images/pla-casting-coin-angle.jpg\" alt=\"Low-angle close-up of the bronze Bitcoin coin showing the raised B and the twisted braid curling off the side\">\n  <figcaption>Another angle. The air vent filled with bronze too, so the coin now has a braided tail.</figcaption>\n</figure>\n\n<h3>So, was it worth it?</h3>\n<p>Yes. Getting a plastic print to come back out as bronze is a pretty great feeling, even with the hole. Next time I want to figure out what caused that void and get a casting with none at all.</p>"
    },
    {
      "id": "the-three-day-oil-change",
      "title": "The Three-Day Oil Change",
      "folder": "cars",
      "date": "2026-12-15",
      "excerpt": "How to turn a one-hour job into a three-day project, with a stick welder.",
      "content": "<h2>The Three-Day Oil Change</h2>\n<p class=\"post-meta\">📅 December 10, 2026 &nbsp;·&nbsp; 🚗 Cars</p>\n<p><em>The oil came out of the pan. Just not through the drain plug.</em></p>\n<p>Before taking the orange Lada to the new workshop, I wanted to give it a quick oil change. It's about the simplest job you can do on a car: undo the drain plug, let the old oil out, put the plug back, fill it up. An hour, tops.</p>\n<p>It took three days.</p>\n\n<figure>\n  <img src=\"assets/images/the-three-day-oil-change-p03.jpg\" alt=\"Underside of the orange Lada, showing the gearbox, exhaust pipes and heavily rusted steering linkage\">\n  <figcaption>The work area. Roomy by Lada standards.</figcaption>\n</figure>\n\n<h3>The missing hex key</h3>\n<p>The drain plug on the Lada's oil pan takes a hex key instead of a normal socket. I couldn't find mine anywhere. I drove around all the farms looking for one like a madman and came home empty-handed.</p>\n<p>So I came up with a plan B. My little brother would stick weld a stainless steel rod onto the drain plug, and then we could grab the rod with a vise grip and turn the plug out that way. What's the worst that could happen?</p>\n\n<h3>What's the worst that could happen</h3>\n<p>There isn't much room to work under the car, and while he was welding, my little brother accidentally grazed the oil pan with the stick welder. The arc went straight through and blew a hole in the pan.</p>\n<p>On the plus side, that took care of step one of the oil change. The oil drained out on its own, so we never had to get the plug out after all. On the minus side, I now had oil everywhere and a hole in the oil pan.</p>\n<p>Nothing caught fire, for the record. It was a very undramatic way to wreck an oil pan.</p>\n\n<figure>\n  <img src=\"assets/images/the-three-day-oil-change-p02.jpg\" alt=\"Oil-soaked underside of the engine, with the hex drain plug and the small hole blown in the oil pan next to it\">\n  <figcaption>The drain plug, and right next to it, the new and improved drain hole.</figcaption>\n</figure>\n\n<h3>Cleaning up with a laser</h3>\n<p>Luckily I recently got the xTool MetalFab, which has a laser cleaning mode. It strips oil, dirt and rust off metal without you having to scrub at anything, which is great when the area you need to clean is tucked behind a crossmember and you can barely get your hand in there. My thinking was that a properly clean surface would give the JB Weld something good to grip.</p>\n\n<figure>\n  <img src=\"assets/images/the-three-day-oil-change-p01.jpg\" alt=\"xTool MetalFab laser cleaning head aimed at the oil pan from under the car, with a cleaned shiny patch around the hole\">\n  <figcaption>Not the use case they show in the marketing, but it worked.</figcaption>\n</figure>\n\n<p>There was one more delay. Of course I put the hole in the pan in the evening, so there was nowhere open to buy JB Weld. That got me a whole extra day of fun. I highly recommend timing it like that if you want to get the most out of your oil change.</p>\n\n<h3>Patching it in the cold</h3>\n<p>Once I had the JB Weld, I patched the hole. The catch was that it was around 1°C where I was working, and JB Weld doesn't want to cure when it's that cold. I put a space heater under the car to warm up the area around the oil pan enough for it to set.</p>\n\n<figure>\n  <img src=\"assets/images/the-three-day-oil-change-p04.jpg\" alt=\"Grey JB Weld patch on the oil pan right beside the rusty hex-socket drain plug\">\n  <figcaption>The patch, next to the drain plug that started all of this and never actually came out.</figcaption>\n</figure>\n\n<h3>So, was it worth it?</h3>\n<p>The oil is out, and the pan has a patch it didn't have last week. So far it's holding. As for what I learned: if a part needs a special tool, find the tool before you start, and maybe don't run a stick welder a few centimetres from a thin pan full of oil. Next stop for the orange Lada is the new workshop.</p>"
    }
  ]
}; // ← end of SITE config
