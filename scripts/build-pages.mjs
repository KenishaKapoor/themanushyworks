// Regenerates every page in docs/ with the shared header, optional contact sideline,
// cassette ending and footer. Run: node scripts/build-pages.mjs
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const DOCS = join(dirname(fileURLToPath(import.meta.url)), "..", "docs");

const PHONE = "+91 98997 89506";
const TEL = "tel:+919899789506";
const WA = "https://wa.me/919899789506";
const MAP = "https://maps.google.com/?q=Dwarka+Sector+6,+New+Delhi";

const NAV = [
  ["index.html", "Home"],
  ["shop.html", "Shop"],
  ["projects.html", "Projects"],
  ["pricing.html", "Pricing"],
  ["reviews.html", "Reviews"],
  ["faq.html", "FAQ"],
];

const img = (file, alt, w, h, extra = "") =>
  `<img src="images/${file}" alt="${alt}" width="${w}" height="${h}" loading="lazy" decoding="async"${extra}>`;

const header = (active) => `
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <a class="brand" href="index.html">The Manushy Works</a>
  <button class="menu-toggle" aria-expanded="false" aria-controls="site-nav">
    <span class="sr-only">Open menu</span><span class="bars" aria-hidden="true"></span>
  </button>
  <nav id="site-nav" class="site-nav" aria-label="Main">
    <ul>
      ${NAV.map(([href, label]) => `<li><a href="${href}"${href === active ? ' aria-current="page"' : ""}>${label}</a></li>`).join("\n      ")}
    </ul>
    <a class="btn btn-call" href="${TEL}"><span class="ring-icon" aria-hidden="true">&#9742;</span> Call us</a>
  </nav>
</header>`;

const sideline = `
<aside class="sideline" aria-labelledby="ring-title">
  <figure class="sideline-photo">
    ${img("pink-phone.jpg", "A pink rotary telephone with its handset off the hook on a lilac background", 691, 1037)}
    <span class="sticker sticker-mint wiggle" aria-hidden="true">RING RING!</span>
  </figure>
  <h2 id="ring-title" class="sideline-title">Just give us a ring.</h2>
  <p class="sideline-copy">Ask anything. Order anything. <em class="signoff">We pick up. Promise.</em></p>
  <a class="sideline-number" href="${TEL}">${PHONE}</a>
  <p class="sideline-links">
    <a href="${WA}" target="_blank" rel="noopener">WhatsApp us</a>
    <span aria-hidden="true">/</span>
    <a href="${MAP}" target="_blank" rel="noopener">Find us</a>
  </p>
  <p class="sideline-foot">Walk-ins welcome. <em class="signoff">Glitter not optional.</em></p>
</aside>`;

const cassette = `
<section class="cassette" aria-labelledby="cassette-title">
  <div class="cassette-text reveal">
    <p class="cassette-eyebrow">THAT&apos;S THE END OF SIDE A</p>
    <h2 id="cassette-title" class="cassette-title">Now it&apos;s your turn to talk.</h2>
    <p class="cassette-copy">Call or WhatsApp. Tell us what you need and by when. <em class="signoff">We&apos;ll handle the panic part.</em></p>
    <div class="cassette-actions">
      <a class="btn btn-ink" href="${TEL}">Call ${PHONE}</a>
      <a class="btn btn-mint" href="${WA}" target="_blank" rel="noopener">WhatsApp</a>
    </div>
  </div>
  <div class="cassette-art">
    ${img("smile-headphones.jpg", "A pink cassette tape wearing pink headphones with a microphone, above a drawn smile", 736, 1308)}
    <span class="mic-cord" aria-hidden="true"></span>
    <span class="on-air" aria-hidden="true"><span class="on-air-dot"></span>ON AIR</span>
    <a class="typed-number" href="${TEL}" data-number="${PHONE}" aria-label="Call ${PHONE}"><span class="typed-text">${PHONE}</span><span class="caret" aria-hidden="true"></span></a>
  </div>
</section>`;

const footer = `
<footer class="site-footer">
  <p><strong>The Manushy Works</strong></p>
  <p>Dwarka Sector 6, New Delhi</p>
  <p>&copy; <span data-year>2026</span> The Manushy Works</p>
</footer>`;

const splash = `
<div class="splash" role="dialog" aria-label="Welcome" tabindex="-1">
  <div class="splash-inner">
    <p class="splash-hey">Hey!</p>
    <p class="splash-line">
      <span>Looking</span> <span>for</span> <span>something</span> <span>for</span> <span>a</span> <span>loved</span> <span>one&hellip;</span>
      <span>or</span> <mark>totally forgotten</mark> <span>an</span> <span>important</span> <span>project?</span>
    </p>
    <p class="splash-aside"><em>(no judgement. happens to the best of us.)</em></p>
    <div class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
    <p class="splash-skip">tap anywhere to skip</p>
  </div>
</div>`;

const page = ({ file, title, description, body, withSideline = false, withSplash = false }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#AD81BE">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Nunito:ital,wght@0,400;0,600;0,700;1,600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
</head>
<body${withSplash ? ' class="has-splash"' : ""}>
${withSplash ? splash : ""}
${header(file)}
<div class="layout${withSideline ? " layout-sideline" : ""}">
  <main id="main">
${body}
  </main>${withSideline ? sideline : ""}
</div>
${cassette}
${footer}
<script src="script.js" defer></script>
</body>
</html>
`;

const marquee = (words) => `
<div class="marquee" aria-hidden="true"><div class="marquee-track">
  ${[...words, ...words].map((w) => `<span>${w}</span><span class="star">&#10022;</span>`).join("")}
</div></div>`;

/* ---------- HOME ---------- */
const home = `
<section class="hero">
  <div class="hero-copy reveal">
    <p class="eyebrow">Dwarka Sector 6 &middot; New Delhi</p>
    <h1 class="display">Your everyday <mark class="hl hl-mint">stationery</mark> &amp; <mark class="hl hl-sooth">gift shop.</mark></h1>
    <p class="lead">Pens, papers, cards, wrapping and all the little bits you suddenly need. <em class="signoff">The boring-but-essential aisle, sorted.</em></p>
    <p class="lead">Pop in, pick up, go.</p>
  </div>
  <div class="hero-photos">
    <figure class="polaroid tilt-l float reveal">
      ${img("rhinestone-envelopes-collage.jpeg", "Rhinestone-decorated paper envelopes in pastel colours", 1600, 1600)}
      <figcaption>rhinestone envelopes</figcaption>
    </figure>
    <figure class="polaroid tilt-r float float-delay reveal">
      ${img("teachers-day-floral-card.jpeg", "A handmade Teacher's Day card decorated with paper flowers", 1080, 1431)}
      <figcaption>made by hand</figcaption>
    </figure>
    <span class="sticker sticker-sooth wiggle hero-sticker" aria-hidden="true">HANDMADE!</span>
  </div>
</section>
${marquee(["notebooks", "greeting cards", "gift wrap", "project files", "envelopes", "last-minute saves"])}

<section class="twist">
  <p class="kicker reveal">plot twist</p>
  <h2 class="display-md reveal">We keep your quick buys. We also make your <mark class="hl hl-mint">thoughtful</mark> <span class="aside">(or totally forgotten)</span> projects.</h2>
  <div class="twist-flow">
    <p class="reveal"><strong>Not your generic shop.</strong> We customise to your liking. <em class="signoff">Your idea, our glue gun.</em></p>
    <p class="reveal"><strong>Need something instant?</strong> Visit in store at Dwarka Sector 6.</p>
    <p class="reveal"><strong>Your one-stop shop</strong> for loved ones <em>or</em> rushed ones. <em class="signoff">We don&apos;t ask which one you are.</em></p>
  </div>
</section>

<section class="walk-in" aria-labelledby="walk-title">
  <h2 id="walk-title" class="display-md reveal">Walk right in.</h2>
  <p class="lead reveal">The door&apos;s open, the shelves are stocked. <em class="signoff">Yes, you can just browse.</em></p>
  <div class="walk-cta reveal">
    <svg class="cheeky-arrow" viewBox="0 0 160 90" aria-hidden="true">
      <path class="arrow-line" d="M6 18 C 40 0, 70 70, 105 52 S 140 40, 148 58" />
      <path class="arrow-head" d="M134 52 L 149 60 L 138 72" />
    </svg>
    <a class="walk-link" href="${MAP}" target="_blank" rel="noopener">this way to Dwarka Sector 6</a>
  </div>
</section>

<section class="glance" aria-labelledby="glance-title">
  <h2 id="glance-title" class="display-md reveal">The good stuff, at a glance.</h2>
  <p class="lead reveal">A peek at what leaves our counter. <em class="signoff">Drag it, swipe it, admire it.</em></p>
  <div class="reel" data-reel tabindex="0" aria-label="Product photos, scroll sideways">
    <figure class="reel-item tilt-l">${img("teachers-day-strip-cards.jpeg", "Strip-style Teacher's Day cards", 1200, 1600)}<figcaption>greeting cards</figcaption></figure>
    <figure class="reel-item tilt-r">${img("rhinestone-envelopes-tray.jpeg", "A tray of rhinestone envelopes", 974, 796)}<figcaption>envelope sets</figcaption></figure>
    <figure class="reel-item tilt-l">${img("mass-media-cover.jpeg", "A decorated Mass Media project file cover", 1200, 1600)}<figcaption>project files</figcaption></figure>
    <figure class="reel-item tilt-r">${img("subject-files-trio.jpeg", "Three decorated subject files side by side", 1600, 1200)}<figcaption>subject files</figcaption></figure>
  </div>
</section>

<section class="here-for" aria-labelledby="here-title">
  <h2 id="here-title" class="display-md reveal">What are you here for today?</h2>
  <ul class="choices">
    <li class="reveal"><a href="shop.html"><span class="choice-big">Something for a loved one</span><span class="choice-small">cards, envelopes, little crafts &rarr;</span></a></li>
    <li class="reveal"><a href="projects.html"><span class="choice-big">A project due soon <span class="aside">(or yesterday)</span></span><span class="choice-small">files that get noticed &rarr;</span></a></li>
    <li class="reveal"><a href="pricing.html"><span class="choice-big">Just checking prices</span><span class="choice-small">no surprises &rarr;</span></a></li>
  </ul>
</section>`;

/* ---------- SHOP ---------- */
const shopRow = (cls, file, alt, w, h, title, copy, sticker = "") => `
<article class="zig ${cls}">
  <figure class="polaroid ${cls === "zig-r" ? "tilt-r" : "tilt-l"} reveal">
    ${img(file, alt, w, h)}
    ${sticker ? `<span class="sticker sticker-mint wiggle" aria-hidden="true">${sticker}</span>` : ""}
  </figure>
  <div class="zig-copy reveal">
    <h2 class="display-md">${title}</h2>
    ${copy}
  </div>
</article>`;

const shop = `
<section class="page-hero">
  <p class="eyebrow reveal">the shop</p>
  <h1 class="display reveal">Little handmade things for <mark class="hl hl-sooth">big moments.</mark></h1>
  <p class="lead reveal">Birthdays, Teacher&apos;s Day, thank-yous, sorry-I-forgots. <em class="signoff">We cover all of them.</em></p>
</section>
${shopRow("zig-l", "teachers-day-floral-card.jpeg", "A handmade floral Teacher's Day card", 1080, 1431, "Greeting cards", `<p>Folded, layered, flowered. Made for the person, not the shelf. <em class="signoff">Store-bought could never.</em></p>`, "HANDMADE!")}
${shopRow("zig-r", "rhinestone-envelopes-collage.jpeg", "Pastel paper envelopes decorated with rhinestones", 1600, 1600, "Rhinestone envelopes", `<p>Customised paper envelopes with a little sparkle on top.</p>`)}
${shopRow("zig-l", "rhinestone-envelopes-tray.jpeg", "A tray holding a set of decorated envelopes", 974, 796, "Envelope sets", `<p>Matching sets for gifting, money envelopes or party favours. <em class="signoff">Bulk is our love language.</em></p>`)}
${shopRow("zig-r", "teachers-day-strip-cards.jpeg", "Personalised strip cards for Teacher's Day", 1200, 1600, "Personalised cards &amp; crafts", `<p>Names, themes, colours, inside jokes. Tell us and we make it.</p>`, "A+ VIBES")}
<p class="note reveal">Greeting cards and envelopes are generally sold as a set, not individually.</p>`;

/* ---------- PROJECTS ---------- */
const projects = `
<section class="page-hero">
  <p class="eyebrow reveal">custom projects</p>
  <h1 class="display reveal">Project files that make teachers <mark class="hl hl-mint">stop and look twice.</mark></h1>
  <p class="lead reveal">Neat pages, proper decoration, zero last-night chaos. <em class="signoff">Well, less chaos.</em></p>
  <span class="sticker sticker-sooth wiggle page-sticker" aria-hidden="true">DEADLINE SAVED</span>
</section>

<section class="make" aria-labelledby="make-title">
  <h2 id="make-title" class="display-md reveal">What we make</h2>
  <ul class="make-list">
    <li class="reveal">Summer holiday homework files</li>
    <li class="reveal">School project files</li>
    <li class="reveal">Lab manuals</li>
  </ul>
  <p class="lead reveal">Simple and elegant, or fully decorated. <em class="signoff">You pick the drama level.</em></p>
</section>

<section class="fame" aria-labelledby="fame-title">
  <div class="fame-head">
    <h2 id="fame-title" class="display-md reveal">The wall of fame</h2>
    <div class="reel-arrows">
      <button class="reel-btn" data-reel-prev aria-label="Previous project">&larr;</button>
      <button class="reel-btn" data-reel-next aria-label="Next project">&rarr;</button>
    </div>
  </div>
  <div class="reel reel-tall" data-reel tabindex="0" aria-label="Project file photos, scroll sideways">
    <figure class="reel-item tilt-l">${img("mass-media-cover.jpeg", "Decorated Mass Media project file cover", 1200, 1600)}<figcaption>Mass Media file</figcaption></figure>
    <figure class="reel-item tilt-r">${img("english-cover.jpeg", "Decorated English project file cover", 1200, 1600)}<figcaption>English file</figcaption></figure>
    <figure class="reel-item tilt-l">${img("subject-files-trio.jpeg", "Three decorated subject files", 1600, 1200)}<figcaption>the whole set</figcaption></figure>
    <figure class="reel-item tilt-r">${img("third-level-project.jpeg", "A detailed, layered project page", 1220, 1280)}<figcaption>next-level detail</figcaption></figure>
  </div>
  <p class="hint">drag or swipe sideways</p>
</section>

<section class="steps" aria-labelledby="steps-title">
  <h2 id="steps-title" class="display-md reveal">Three steps, zero panic.</h2>
  <ol class="steps-list">
    <li class="reveal"><span><strong>Tell us the brief.</strong> Subject, pages, theme, deadline. <em class="signoff">Screenshots of the teacher&apos;s instructions welcome.</em></span></li>
    <li class="reveal"><span><strong>Pick the decoration level.</strong> Minimal, semi or fully decorated.</span></li>
    <li class="reveal"><span><strong>Collect it.</strong> Usually ready in 3&ndash;4 days to a week. <em class="signoff">Then take all the credit.</em></span></li>
  </ol>
</section>`;

/* ---------- PRICING ---------- */
const pricing = `
<section class="page-hero">
  <p class="eyebrow reveal">pricing</p>
  <h1 class="display reveal">Honest prices. <mark class="hl hl-sooth">No surprises.</mark></h1>
  <span class="sticker sticker-mint wiggle page-sticker" aria-hidden="true">NO SURPRISES</span>
</section>

<section class="prices" aria-labelledby="files-title">
  <p class="lead reveal">The pricing depends on the number of pages, level of decoration, and the customer&apos;s requirements.</p>
  <h2 id="files-title" class="display-sm reveal">Project files</h2>
  <dl class="price-list">
    <div class="reveal"><dt>20-page fully decorated project file:</dt><dd>₹1,000–₹1,200 approximately.</dd></div>
    <div class="reveal"><dt>30–40-page fully decorated project file:</dt><dd>Around ₹1,500.</dd></div>
    <div class="reveal"><dt>30–40-page semi-decorated project file:</dt><dd>₹1,000–₹1,200.</dd></div>
    <div class="reveal"><dt>20-page minimally decorated project file:</dt><dd>Around ₹800–₹900.</dd></div>
  </dl>
  <p class="reveal">The final price may vary depending on the design, materials, and customisation requested.</p>

  <h2 class="display-sm reveal">Envelopes &amp; cards</h2>
  <p class="reveal">Customised paper envelopes, including rhinestone-decorated envelopes, are available at approximately ₹30 per envelope. Bulk orders can be priced accordingly, depending on the quantity and design requirements.</p>
  <p class="reveal">Greeting cards are also available in different designs and packaging options, with prices depending on the customisation and quantity ordered.</p>
  <p class="note reveal">Shipping fees are charged extra.</p>
</section>`;

/* ---------- REVIEWS ---------- */
const review = (file, alt, w, h, quote, cls) => `
<figure class="review ${cls} reveal">
  ${img(file, alt, w, h)}
  <blockquote>${quote}</blockquote>
</figure>`;

const reviews = `
<section class="page-hero">
  <p class="eyebrow reveal">reviews</p>
  <h1 class="display reveal">Straight from the <mark class="hl hl-mint">chats.</mark></h1>
  <p class="lead reveal">Real messages, unedited. <em class="signoff">Typos and all.</em></p>
  <span class="sticker sticker-sooth wiggle page-sticker" aria-hidden="true">REAL CHATS</span>
</section>
<section class="reviews">
  ${review("review-english.jpeg", "WhatsApp screenshot of a customer review about the English project file", 540, 1170, "Myyy goddd · How beautiful ❤️ it is · So nice so nice · Excellent work", "tilt-l")}
  ${review("review-mass-media.jpeg", "WhatsApp screenshot of a customer review about the Mass Media project file", 832, 1280, "Awesomeee 😎 · Nice · I think crafting is so beautiful here 😊✨", "tilt-r")}
  ${review("review-video.jpeg", "WhatsApp screenshot of a customer review after seeing a video of the work", 1080, 977, "No wordsss so beautiful 😭🙏 · Even I could not have such ideas · Too good · Mtlb sachme ngl tooo good", "tilt-l")}
</section>`;

/* ---------- FAQ ---------- */
const faqs = [
  ["How many days does it take to make a project file?", "Usually 3–4 days to a week, depending on the level of decoration and customisation."],
  ["Can I customise the pages according to my requirements?", "Yes! We offer customised pages, colours and designs based on the customer's preferences."],
  ["Do you make only heavily decorated files or simple ones too?", "We make both! From simple and elegant to heavily decorated files. The price varies according to the design and effort involved."],
  ["Are greeting cards and envelopes available separately?", "Greeting cards and customised envelopes are generally provided as a set, not individually."],
  ["Can I choose my own theme or design?", "Absolutely! You can share your preferred theme, colour combination or reference pictures."],
  ["Do you take bulk orders?", "Yes, bulk orders can be accommodated with prior notice."],
  ["Can I place an urgent order?", "Yes, depending on the workload and time available. Urgent orders can be discussed beforehand."],
  ["How is the price decided?", "Pricing depends on the materials, size, decoration, design complexity and level of customisation."],
];
const faq = `
<section class="page-hero">
  <p class="eyebrow reveal">FAQ</p>
  <h1 class="display reveal">Questions? <mark class="hl hl-sooth">Fair.</mark></h1>
  <span class="sticker sticker-mint wiggle page-sticker" aria-hidden="true">ASK AWAY</span>
</section>
<section class="faq">
  ${faqs.map(([q, a]) => `<details class="reveal"><summary>${q}</summary><p>${a.replace(/'/g, "&apos;")}</p></details>`).join("\n  ")}
  <p class="note reveal">Shipping fees are charged. A customised project takes at least about 3 days, depending on the work.</p>
</section>`;

const pages = [
  { file: "index.html", title: "The Manushy Works — Stationery & Gift Shop, Dwarka Sector 6", description: "Everyday stationery and gifts in Dwarka Sector 6, New Delhi, plus handmade cards, rhinestone envelopes and custom project files.", body: home, withSideline: true, withSplash: true },
  { file: "shop.html", title: "Shop — The Manushy Works", description: "Handmade greeting cards, rhinestone envelopes, envelope sets and personalised crafts.", body: shop },
  { file: "projects.html", title: "Custom Projects — The Manushy Works", description: "Decorated school project files, summer holiday homework files and lab manuals.", body: projects },
  { file: "pricing.html", title: "Pricing — The Manushy Works", description: "Prices for custom project files, rhinestone envelopes and greeting cards.", body: pricing, withSideline: true },
  { file: "reviews.html", title: "Reviews — The Manushy Works", description: "Real customer reviews from WhatsApp chats.", body: reviews },
  { file: "faq.html", title: "FAQ — The Manushy Works", description: "Turnaround times, customisation, bulk and urgent orders, and pricing.", body: faq, withSideline: true },
];

for (const p of pages) writeFileSync(join(DOCS, p.file), page(p));
console.log(`Built ${pages.length} pages into docs/`);
