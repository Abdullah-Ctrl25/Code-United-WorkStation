/* =====================================================================
   INTERIO HUB - chatbot.js   (prototype)
   One file. Add this line before </body> on every page:

       (a script tag with src="/chatbot.js")

   It builds its own button, window and styles, so there is nothing else
   to paste. It answers only from the facts written in the KNOWLEDGE
   section below (taken from the current website pages).
   Later, this same file can send the question to a real AI model.
   ===================================================================== */
(function () {
  "use strict";

  /* ---------------------------------------------------------------
     1. SETTINGS - edit these first
     --------------------------------------------------------------- */
  var CONFIG = {
    brand: "Interio Hub",
    root: "/",                      // where the website folder starts (see PAGES below)
    email: "info@interiohub.com",   // TODO: replace with the client's real email
    phone: "+92 300 1234567",       // TODO: replace with the client's real number
    city: "Karachi, Pakistan",
    hours: "Mon to Sat, 10am to 7pm"
  };

  // Page paths, relative to the repo root (same folders as GitHub).
  var PAGES = {
    services: "Qasim Shafiq/Services Page/newservice.html",
    projects: "Qasim Shafiq/Project Page/OurProject.html",
    products: "Rayyan Siddiqui/ProductsCategories.html",
    gallery: "Rayyan Siddiqui/Gallery.html",
    about: "Rayyan Siddiqui/Aboutus.html",
    contact: "Rania Farooq/furniture images/contact.html",
    login: "Rania Farooq/furniture images/login.html",
    signup: "Rania Farooq/furniture images/signup.html",
    installment: "Abdullah Zaman Khan/InstallmentPlan.html",
    delivery: "Abdullah Zaman Khan/DeliveryPage.html",
    privacy: "Abdullah Zaman Khan/PrivacyPolicy.html"
  };

  function url(key, hash) {
    return encodeURI(CONFIG.root + PAGES[key]) + (hash ? "#" + hash : "");
  }

  /* ---------------------------------------------------------------
     2. KNOWLEDGE - everything the bot knows
     Each topic: keys (words/phrases that trigger it), text (the answer),
     links (buttons that open a page), chips (suggested next questions).
     More specific topics come first, because a tie goes to the first one.
     --------------------------------------------------------------- */
  var C = {
    services: ["Our services", "services"],
    products: ["Products", "products"],
    price: ["Prices", "price"],
    delivery: ["Delivery", "delivery"],
    install: ["Installments", "installment"],
    projects: ["Our projects", "projects"],
    contact: ["Contact us", "contact"],
    choose: ["Help me choose", "help me choose"]
  };

  var TOPICS = [
    {
      id: "hello",
      keys: ["hello", "hi", "hey", "salam", "assalam", "assalamualaikum", "good morning", "good evening"],
      text: "Hello! I'm the " + CONFIG.brand + " assistant. I can help with our services, products, delivery, installments and contact details.",
      chips: ["choose", "services", "products", "delivery"]
    },
    {
      id: "thanks",
      keys: ["thanks", "thank", "thankyou", "shukriya", "bye", "goodbye"],
      text: "You're welcome! If you need anything else, I'm here. You can also reach our team on WhatsApp or from the Contact page.",
      chips: ["contact"]
    },
    {
      id: "choose",
      keys: ["help me choose", "recommend", "suggest", "which one", "not sure", "what should", "best for me", "guide me", "choose"],
      action: "startFlow"
    },
    {
      id: "kitchen",
      keys: ["kitchen", "kitchens", "cabinet", "cabinets", "cabinetry", "pantry", "worktop"],
      text: "Kitchens: we plan and fit home kitchens, including cabinets, worktops and appliances. In Products > Kitchen you'll see designs like Modern Kitchen Cabinetry, Kitchen Pantry Storage, Contemporary Kitchen Island and Warm Wood Kitchen Cabinets.",
      links: [["See kitchen designs", "products", "kitchen"], ["Kitchen projects", "projects"]],
      chips: ["price", "delivery", "install"]
    },
    {
      id: "bedroom",
      keys: ["bedroom", "wardrobe", "wardrobes", "bed", "beds", "dressing", "vanity", "living room", "sofa", "seating", "home furniture", "house", "console"],
      text: "Home and bedroom: we make beds, wardrobes and storage to fit your room's size, plus living room seating, console tables and dressing tables. See Products > Home, or Custom Furniture for made-to-order pieces.",
      links: [["See home furniture", "products", "home"], ["Bedroom projects", "projects"]],
      chips: ["price", "delivery", "install"]
    },
    {
      id: "school",
      keys: ["school", "schools", "classroom", "classrooms", "student", "students", "teacher", "college"],
      text: "Schools: Products > School has classroom chairs, student desk and chair sets, collaborative workstations, wooden student desks and teacher office desks, built to be durable.",
      links: [["See school furniture", "products", "school"]],
      chips: ["price", "delivery", "contact"]
    },
    {
      id: "office",
      keys: ["office", "offices", "desk", "desks", "workstation", "workstations", "executive", "reception", "partition", "partitions", "ceiling", "flooring"],
      text: "Offices: we design and manufacture office furniture (desks, workstations, storage and meeting tables) and provide office interior solutions such as partitions, ceilings, flooring and furniture for a complete workspace.",
      links: [["See office furniture", "products", "office"], ["Office projects", "projects"]],
      chips: ["price", "delivery", "install"]
    },
    {
      id: "restaurant",
      keys: ["restaurant", "restaurants", "cafe", "cafes", "café", "dining", "booth", "patio", "bar"],
      text: "Restaurants and cafes: we supply seating, counters and fit-outs that hold up to daily service. Products > Cafe & Restaurant includes outdoor dining sets, booth seating, bar counters and round table sets.",
      links: [["See cafe furniture", "products", "cafe"], ["Our services", "services"]],
      chips: ["price", "delivery", "install"]
    },
    {
      id: "shop",
      keys: ["shop", "shops", "retail", "showroom", "display", "displays", "counter", "counters", "rack", "racks", "boutique", "jewellery", "commercial", "store"],
      text: "Shops and commercial spaces: we make display counters, shelving and commercial racks for retail. Products > Commercial & Display has showroom interiors, jewellery counters, checkout counters and wall-mounted display shelving.",
      links: [["See commercial pieces", "products", "commercial"], ["Commercial projects", "projects"]],
      chips: ["price", "delivery", "install"]
    },
    {
      id: "custom",
      keys: ["custom", "bespoke", "made to order", "tailor", "tailored", "customised", "customized", "own design", "my design"],
      text: "Custom furniture: we make any piece in the material and finish you choose, built to your space. Made-to-order products take 5 to 10 working days in Karachi (17 to 24 in other cities); custom design packages are timed as agreed with your designer.",
      links: [["See custom pieces", "products", "custom"], ["Contact us", "contact"]],
      chips: ["price", "delivery", "contact"]
    },
    {
      id: "repair",
      keys: ["repair", "repairs", "modify", "modification", "restore", "restyle", "resize", "fix", "old furniture"],
      text: "Yes, we repair and modify furniture. We can restore, resize or restyle furniture you already own. Contact our team with a photo and your requirements.",
      links: [["Contact us", "contact"]],
      chips: ["price", "contact"]
    },
    {
      id: "works",
      keys: ["civil", "electrical", "plumbing", "mechanical", "infrastructure", "pre-engineered", "preengineered", "construction", "renovation", "fit-out", "fitout"],
      text: "Yes. Alongside interior projects we handle civil, electrical, plumbing and mechanical works, and pre-engineered and infrastructure works for larger commercial sites.",
      links: [["Our services", "services"]],
      chips: ["services", "contact"]
    },
    {
      id: "design",
      keys: ["interior design", "space planning", "layout", "colour", "color", "materials", "designer", "design"],
      text: "Interior design and space planning: we plan layouts, materials and colour schemes for homes and businesses. Installment orders include a free design.",
      links: [["Our services", "services"], ["Our projects", "projects"]],
      chips: ["price", "install", "contact"]
    },
    {
      id: "services",
      keys: ["service", "services", "offer", "what do you do", "provide", "work with", "what can you"],
      text: "Our services:\n\u2022 Custom office furniture design and manufacturing\n\u2022 Restaurant furniture and interior work\n\u2022 Home kitchen design and installation\n\u2022 Bedroom furniture and wardrobes\n\u2022 Interior design and space planning\n\u2022 Office interior solutions\n\u2022 Furniture repair and modification\n\u2022 Display counters and commercial racks\n\u2022 Custom furniture manufacturing\n\u2022 Civil, electrical, plumbing and mechanical works\n\u2022 Pre-engineered and infrastructure works",
      links: [["Open services page", "services"]],
      chips: ["kitchen", "office", "restaurant", "choose"]
    },
    {
      id: "products",
      keys: ["product", "products", "catalog", "catalogue", "collection", "furniture", "categories", "category", "items", "gallery"],
      text: "Our products come in 7 categories: Cafe & Restaurant, Commercial & Display, Custom Furniture, Home, Kitchen, Office and School. Each category shows designs you can browse.",
      links: [["Browse products", "products"], ["Gallery", "gallery"]],
      chips: ["kitchen", "office", "restaurant", "price"]
    },
    {
      id: "cart",
      keys: ["cart", "add to cart", "checkout", "order", "orders", "buy", "purchase", "place an order", "how to order"],
      text: "You can add products to the cart from the Products page. Online checkout isn't live yet, so to place an order please contact our team (WhatsApp, phone or the Contact page) and they'll confirm it with you.",
      links: [["Browse products", "products"], ["Contact us", "contact"]],
      chips: ["delivery", "install", "contact"]
    },
    {
      id: "installment_docs",
      keys: ["eligible", "eligibility", "document", "documents", "cnic", "apply", "guarantor", "salary slip", "requirements"],
      text: "Installment eligibility: you must be a Pakistani citizen and an adult with a valid CNIC and a regular source of income (business owner or self-employed are accepted).\n\nDocuments: CNIC copy (front and back), last salary slip or a 3-month statement, a recent utility bill as proof of address, and an employment letter or business proof.\n\nWhether a guarantor is needed is still to be confirmed. Please ask our team.",
      links: [["Installment page", "installment"], ["Contact us", "contact"]],
      chips: ["install", "contact"]
    },
    {
      id: "installment",
      keys: ["installment", "installments", "instalment", "instalments", "emi", "monthly", "pay later", "pay over time", "credit card", "down payment", "markup", "plans"],
      text: "Installments (0% markup):\n\u2022 Starter: 3 months\n\u2022 Standard: 6 months\n\u2022 Flexible: 12 months\n\u2022 Extended: 18 to 24 months\n\nA down payment of about 20% is planned (final figure and minimum order value to be confirmed). You get a response within 24 hours, no hidden charges, a free design with every installment order, and free delivery within the city.",
      links: [["Installment page", "installment"]],
      chips: ["installment_docs", "delivery", "contact"]
    },
    {
      id: "delivery",
      keys: ["delivery", "deliver", "shipping", "ship", "charges", "areas", "arrive", "how long", "how many days", "dispatch", "ready stock", "made to order", "other cities", "outside karachi"],
      text: "Delivery in Karachi:\n\u2022 Orders below Rs. 10,000: Rs. 2,000\n\u2022 Rs. 10,000 to 50,000: Rs. 1,000\n\u2022 Above Rs. 50,000: free\n\nOther locations: the charge depends on the location. Large items like sofa sets, beds, wardrobes and dining tables may have extra handling charges (amount to be confirmed).\n\nTime: ready-stock items take 1 to 2 working days in Karachi (7 to 14 in other cities); made-to-order products take 5 to 10 working days (17 to 24 in other cities). Installment orders get free delivery within the city.",
      links: [["Delivery page", "delivery"]],
      chips: ["install", "price", "contact"]
    },
    {
      id: "payment",
      keys: ["payment", "pay", "cod", "cash on delivery", "jazzcash", "easypaisa", "bank transfer", "refund", "return", "returns", "warranty", "cancel", "cancel my order", "cancellation"],
      text: "Payment methods, returns and warranty details are still being finalised, so I don't want to guess. Please ask our team directly and they'll confirm. If an item arrives damaged, report it with photos and we'll repair or replace it.",
      links: [["Contact us", "contact"]],
      chips: ["delivery", "install", "contact"]
    },
    {
      id: "price",
      keys: ["price", "prices", "cost", "costs", "quote", "quotation", "rate", "rates", "how much", "cheap", "affordable", "expensive", "budget", "estimate"],
      text: "We don't show fixed prices on the website because cost depends on size, material and finish. Share your requirements with our team for a quote.\n\nIf you tell me your budget (for example \"my budget is 80,000\"), I can tell you your delivery charge and whether installments make sense, or use Help me choose.",
      links: [["Get a quote", "contact"]],
      chips: ["choose", "install", "delivery"]
    },
    {
      id: "projects",
      keys: ["project", "projects", "portfolio", "past work", "previous work", "masterpieces", "residential", "villa", "experience", "clients", "happy clients"],
      text: "Our Projects page shows residential, commercial, kitchen and bedroom work, such as a luxury villa living room, a minimalist kitchen, a corporate office and an elegant bedroom. The page highlights 120+ projects, 15 years and 98% happy clients.",
      links: [["Our projects", "projects"], ["Gallery", "gallery"]],
      chips: ["services", "contact"]
    },
    {
      id: "about",
      keys: ["about us", "about you", "about the company", "who are you", "your company", "company", "history", "since 1990", "founded", "founder", "mission", "vision", "karachi based", "javed"],
      text: CONFIG.brand + " is a Karachi-based furniture manufacturing and interior solutions company. Our About page says we've worked in the industry since 1990, designing, making and delivering customised furniture and interiors for offices, restaurants, homes and commercial spaces. Our mission is stylish, comfortable and affordable interiors.",
      links: [["About us", "about"]],
      chips: ["services", "projects", "contact"]
    },
    {
      id: "contact",
      keys: ["contact", "phone", "call", "number", "email", "mail", "address", "location", "where", "visit", "map", "hours", "timing", "timings", "open", "whatsapp", "talk"],
      text: "Contact " + CONFIG.brand + ":\n\u2022 Location: " + CONFIG.city + "\n\u2022 Hours: " + CONFIG.hours + "\n\u2022 Email: " + CONFIG.email + "\n\u2022 Phone: " + CONFIG.phone + "\n\u2022 WhatsApp: use the green button on any page\n\nSend a message from the Contact page and we reply within one working day.",
      links: [["Contact page", "contact"]],
      chips: ["services", "price"]
    },
    {
      id: "account",
      keys: ["login", "log in", "signin", "sign in", "signup", "sign up", "account", "register", "password", "create account"],
      text: "You can create an account on the Sign up page and log in from the Login page. Accounts are still in prototype mode, so nothing is saved yet.",
      links: [["Sign up", "signup"], ["Log in", "login"]],
      chips: ["products", "contact"]
    },
    {
      id: "privacy",
      keys: ["privacy", "data", "personal information", "secure", "safe", "cookies", "policy", "terms"],
      text: "We collect details you give us (name, email, phone, delivery address, order details and, for installments, CNIC and income or address proofs) plus basic device and browsing information. Our Privacy Policy page explains how it's used and your choices.",
      links: [["Privacy policy", "privacy"]],
      chips: ["install", "contact"]
    },
    {
      id: "newsletter",
      keys: ["newsletter", "subscribe", "updates", "inbox", "ideas"],
      text: "You can join our monthly email with fresh room ideas using the \"Join\" box in the footer of any page.",
      chips: ["products", "contact"]
    }
  ];

  var FALLBACK = "Sorry, I'm not sure about that one. I can help with services, products, prices, delivery, installments, projects and contact details. For anything else, our team will be happy to help.";

  /* ---------------------------------------------------------------
     3. GUIDED "HELP ME CHOOSE" (prototype of the budget assistant)
     --------------------------------------------------------------- */
  var FLOW = {
    space: {
      "Home": { cat: ["home", "kitchen", "custom"], svc: ["Bedroom furniture and wardrobes", "Home kitchen design and installation", "Interior design and space planning"] },
      "Office": { cat: ["office"], svc: ["Custom office furniture design", "Office interior solutions"] },
      "Restaurant or cafe": { cat: ["cafe"], svc: ["Restaurant furniture and interior work"] },
      "Shop": { cat: ["commercial"], svc: ["Display counters and commercial racks"] },
      "School": { cat: ["school"], svc: ["Custom furniture manufacturing"] }
    },
    needs: ["New furniture", "Full interior (design + build)", "Repair or modify"],
    budgets: ["Under Rs. 50,000", "Rs. 50,000 to 200,000", "Over Rs. 200,000", "Not sure"]
  };
  var CAT_NAMES = {
    home: "Home", kitchen: "Kitchen", custom: "Custom Furniture", office: "Office",
    cafe: "Cafe & Restaurant", commercial: "Commercial & Display", school: "School"
  };

  var flow = null; // { step, space, need }

  /* ---------------------------------------------------------------
     4. HELPERS - understanding the question
     --------------------------------------------------------------- */
  function norm(s) {
    return " " + s.toLowerCase().replace(/[^a-z0-9\u00e9\-\s]/g, " ").replace(/\s+/g, " ").trim() + " ";
  }
  function stem(w) { return w.replace(/(es|s)$/, ""); }

  function score(topic, text, words) {
    var total = 0;
    topic.keys.forEach(function (k) {
      if (k.indexOf(" ") > -1) {
        if (text.indexOf(" " + k + " ") > -1) total += 2;
      } else {
        for (var i = 0; i < words.length; i++) {
          if (words[i] === k || stem(words[i]) === stem(k)) { total += 1; break; }
        }
      }
    });
    return total;
  }

  function findTopic(question) {
    var text = norm(question);
    var words = text.trim().split(" ");
    var best = null, bestScore = 0;
    TOPICS.forEach(function (t) {
      var s = score(t, text, words);
      if (s > bestScore) { best = t; bestScore = s; }
    });
    return best;
  }

  // Reads amounts like "80000", "80,000", "80k", "1.5 lakh", "Rs 2 million"
  function findAmount(question) {
    var t = question.toLowerCase().replace(/,/g, "");
    var m = t.match(/(\d+(?:\.\d+)?)\s*(k|thousand|lac|lacs|lakh|lakhs|million|m)?\b(?!\s*(?:month|months|day|days|year|years|projects|working))/);
    if (!m) return null;
    var n = parseFloat(m[1]), u = m[2];
    if (u === "k" || u === "thousand") n *= 1000;
    else if (u === "lac" || u === "lacs" || u === "lakh" || u === "lakhs") n *= 100000;
    else if (u === "million" || u === "m") n *= 1000000;
    return n >= 1000 ? n : null;
  }

  function rs(n) { return "Rs. " + Math.round(n).toLocaleString("en-PK"); }

  function deliveryFee(n) {
    if (n > 50000) return "free delivery in Karachi";
    if (n >= 10000) return "a Rs. 1,000 delivery charge in Karachi";
    return "a Rs. 2,000 delivery charge in Karachi";
  }

  function budgetAnswer(n) {
    var lines = ["For a budget of " + rs(n) + ": you'd have " + deliveryFee(n) + "."];
    if (n >= 50000) {
      lines.push("Installments (3 to 24 months, 0% markup) are available if you'd rather spread the cost, and they come with a free design and free delivery in the city.");
    } else {
      lines.push("Ready-stock items arrive in 1 to 2 working days in Karachi, which suits smaller budgets. Installments need a minimum order value that's still to be confirmed.");
    }
    lines.push("We don't list fixed prices online, so our team will give you an exact quote for what fits your budget.");
    return lines.join("\n\n");
  }

  /* ---------------------------------------------------------------
     5. THE WINDOW (styles + markup)
     --------------------------------------------------------------- */
  var css = "\
#ih-open,#ih-box,#ih-box *{box-sizing:border-box;font-family:'DM Sans','Segoe UI',system-ui,sans-serif}\
#ih-open{position:fixed;right:20px;bottom:90px;z-index:1100;display:flex;align-items:center;gap:8px;padding:13px 20px;border:0;border-radius:30px;background:#3e2c22;color:#fff;font-size:15px;cursor:pointer;box-shadow:0 6px 18px rgba(62,44,34,.35)}\
#ih-open:hover{background:#523b2e}\
#ih-box{position:fixed;right:20px;bottom:90px;z-index:1101;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100vh - 110px));display:flex;flex-direction:column;background:#fffaf4;color:#3e2c22;border:1px solid #c8a27a;border-radius:16px;overflow:hidden;box-shadow:0 12px 34px rgba(62,44,34,.3)}\
#ih-box[hidden]{display:none}\
#ih-head{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#e8dccb;padding:13px 14px}\
#ih-head strong{display:block;font-size:16px;font-weight:600}\
#ih-head span{font-size:12.5px;color:#6a5444}\
#ih-close{border:0;background:none;color:#3e2c22;font-size:24px;line-height:1;cursor:pointer;padding:2px 6px}\
#ih-log{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px}\
.ih-msg{max-width:88%;padding:9px 12px;border-radius:12px;font-size:14px;line-height:1.5;white-space:pre-line;overflow-wrap:anywhere}\
.ih-bot{background:#e8dccb;align-self:flex-start;border-bottom-left-radius:4px}\
.ih-user{background:#8a7059;color:#fff;align-self:flex-end;border-bottom-right-radius:4px}\
.ih-typing{display:flex;gap:4px;padding:12px 14px}\
.ih-typing i{width:6px;height:6px;border-radius:50%;background:#8a7059;animation:ih-b 1s infinite}\
.ih-typing i:nth-child(2){animation-delay:.15s}.ih-typing i:nth-child(3){animation-delay:.3s}\
@keyframes ih-b{0%,60%,100%{opacity:.3;transform:none}30%{opacity:1;transform:translateY(-3px)}}\
.ih-row{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start;max-width:96%}\
.ih-row button,.ih-row a{border:1px solid #8a7059;background:#fffaf4;color:#3e2c22;border-radius:20px;padding:6px 11px;font-size:13px;cursor:pointer;text-decoration:none}\
.ih-row button:hover,.ih-row a:hover{background:#e8dccb}\
.ih-row a{background:#3e2c22;border-color:#3e2c22;color:#fff}\
.ih-row a:hover{background:#523b2e}\
#ih-form{display:flex;gap:6px;padding:10px;border-top:1px solid #e8dccb;background:#fffaf4}\
#ih-input{flex:1;min-width:0;padding:10px;border:1px solid #c8a27a;border-radius:8px;font-size:14px;background:#fff;color:#3e2c22}\
#ih-input:focus{outline:2px solid #c8a27a;outline-offset:1px}\
#ih-form button{border:0;border-radius:8px;background:#3e2c22;color:#fff;padding:0 16px;font-size:14px;cursor:pointer}\
@media (max-width:480px){#ih-box{right:12px;bottom:84px}#ih-open{right:12px}}";

  var styleTag = document.createElement("style");
  styleTag.textContent = css;
  document.head.appendChild(styleTag);

  var wrap = document.createElement("div");
  wrap.innerHTML =
    '<button id="ih-open" type="button" aria-expanded="false" aria-controls="ih-box">' +
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12z"/></svg>Chat with AI</button>' +
    '<div id="ih-box" role="dialog" aria-label="' + CONFIG.brand + ' assistant" hidden>' +
    '<div id="ih-head"><div><strong>' + CONFIG.brand + ' assistant</strong><span>Ask about services, products, delivery and more</span></div>' +
    '<button id="ih-close" type="button" aria-label="Close chat">\u00d7</button></div>' +
    '<div id="ih-log" aria-live="polite"></div>' +
    '<form id="ih-form"><input id="ih-input" placeholder="Type your question" aria-label="Your question" autocomplete="off" maxlength="300">' +
    '<button type="submit">Send</button></form></div>';
  document.body.appendChild(wrap);

  var $ = function (id) { return document.getElementById(id); };
  var log = $("ih-log"), box = $("ih-box"), openBtn = $("ih-open"), input = $("ih-input");

  function scroll() { log.scrollTop = log.scrollHeight; }

  function addMessage(text, who) {
    var d = document.createElement("div");
    d.className = "ih-msg ih-" + who;
    d.textContent = text;
    log.appendChild(d);
    scroll();
  }

  function clearRows() {
    var rows = log.querySelectorAll(".ih-row");
    rows.forEach(function (r) { r.remove(); });
  }

  function addRow(buttons, links) {
    if (!buttons.length && !(links && links.length)) return;
    var row = document.createElement("div");
    row.className = "ih-row";
    (links || []).forEach(function (l) {
      var a = document.createElement("a");
      a.href = url(l[1], l[2]);
      a.textContent = l[0];
      row.appendChild(a);
    });
    buttons.forEach(function (b) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = b.label;
      btn.addEventListener("click", function () { ask(b.send || b.label); });
      row.appendChild(btn);
    });
    log.appendChild(row);
    scroll();
  }

  function chipsFor(ids) {
    return (ids || []).map(function (id) {
      if (C[id]) return { label: C[id][0], send: C[id][1] };
      var t = TOPICS.filter(function (x) { return x.id === id; })[0];
      return { label: id === "kitchen" ? "Kitchens" : id === "office" ? "Offices" : id === "restaurant" ? "Restaurants & cafes" : id === "installment_docs" ? "Who is eligible?" : id, send: t ? t.keys[0] : id };
    });
  }

  var MENU = ["choose", "services", "products", "price", "delivery", "install", "projects", "contact"];

  function botSay(text, chips, links) {
    clearRows();
    var typing = document.createElement("div");
    typing.className = "ih-msg ih-bot ih-typing";
    typing.innerHTML = "<i></i><i></i><i></i>";
    log.appendChild(typing);
    scroll();
    setTimeout(function () {
      typing.remove();
      addMessage(text, "bot");
      addRow(chips, links);
    }, 450);
  }

  /* ---------------------------------------------------------------
     6. GUIDED FLOW + MAIN REPLY
     --------------------------------------------------------------- */
  function startFlow() {
    flow = { step: "space" };
    botSay("Happy to help you choose. What kind of space is it for?",
      Object.keys(FLOW.space).map(function (s) { return { label: s }; }));
  }

  function flowReply(q) {
    var lower = q.toLowerCase();
    if (/^(cancel|menu|stop|exit|back)$/.test(lower.trim())) { flow = null; return false; }

    if (flow.step === "space") {
      var key = Object.keys(FLOW.space).filter(function (s) { return lower.indexOf(s.toLowerCase().split(" ")[0]) > -1; })[0];
      if (!key) { botSay("Please pick one of these options, or type \"menu\" to leave.", Object.keys(FLOW.space).map(function (s) { return { label: s }; })); return true; }
      flow.space = key; flow.step = "need";
      botSay("Got it, " + key.toLowerCase() + ". What do you need?", FLOW.needs.map(function (n) { return { label: n }; }));
      return true;
    }
    if (flow.step === "need") {
      var need = FLOW.needs.filter(function (n) { return lower.indexOf(n.toLowerCase().split(" ")[0]) > -1; })[0];
      if (!need) { botSay("Please pick one of these options, or type \"menu\" to leave.", FLOW.needs.map(function (n) { return { label: n }; })); return true; }
      flow.need = need; flow.step = "budget";
      botSay("And roughly what's your budget?", FLOW.budgets.map(function (b) { return { label: b }; }));
      return true;
    }
    if (flow.step === "budget") {
      var amount = findAmount(q);
      var bucket = null;
      if (/under/.test(lower)) bucket = 0;
      else if (/over/.test(lower)) bucket = 2;
      else if (/not sure|don.t know|unsure/.test(lower)) bucket = 3;
      else if (/50,?000 to/.test(lower)) bucket = 1;
      else if (amount !== null) bucket = amount < 50000 ? 0 : amount <= 200000 ? 1 : 2;
      if (bucket === null) { botSay("Please pick a budget range, or type an amount like 80,000.", FLOW.budgets.map(function (b) { return { label: b }; })); return true; }
      recommend(bucket);
      return true;
    }
    return false;
  }

  function recommend(bucket) {
    var s = FLOW.space[flow.space];
    var lines = [];
    var cats = s.cat.map(function (c) { return CAT_NAMES[c]; }).join(", ");

    if (/repair/i.test(flow.need)) {
      lines.push("For repairs, our Furniture repair and modification service can restore, resize or restyle what you already own. Send our team a photo and they'll advise.");
    } else if (/interior/i.test(flow.need)) {
      lines.push("For a full " + flow.space.toLowerCase() + " interior, start with Interior design and space planning, then build it with: " + s.svc.join("; ") + ".");
      lines.push("We can also handle civil, electrical, plumbing and mechanical works alongside.");
    } else {
      lines.push("For new " + flow.space.toLowerCase() + " furniture, browse Products > " + cats + ". Related services: " + s.svc.join("; ") + ".");
    }

    if (bucket === 0) {
      lines.push("With a budget under Rs. 50,000, ready-stock pieces are the best fit. They arrive in 1 to 2 working days in Karachi, and delivery is Rs. 1,000 to 2,000 depending on the order value.");
    } else if (bucket === 1) {
      lines.push("In the Rs. 50,000 to 200,000 range you get free delivery in Karachi, and installments (3 to 24 months, 0% markup) are available if you want to spread the cost.");
    } else if (bucket === 2) {
      lines.push("For a budget above Rs. 200,000, a custom or full design package makes sense. Installments of 6 to 24 months come with a free design and free delivery in the city.");
    } else {
      lines.push("Since you're not sure yet, our team can give you a free quote once they know your space and needs. Installments are available if you'd like to spread the cost.");
    }
    lines.push("We don't list fixed prices online, so the exact quote comes from our team.");

    var links = s.cat.slice(0, 2).map(function (c) { return ["See " + CAT_NAMES[c], "products", c]; });
    links.push(["Get a quote", "contact"]);
    flow = null;
    botSay(lines.join("\n\n"), chipsFor(["install", "delivery", "choose"]), links);
  }

  function ask(question) {
    question = (question || "").trim();
    if (!question) return;
    clearRows();
    addMessage(question, "user");

    if (flow && flowReply(question)) return;

    // budget in plain words, e.g. "my budget is 80k"
    var amount = findAmount(question);
    if (amount !== null && /budget|rs|pkr|afford|spend|rupee|have|under|around|about|price|cost/.test(question.toLowerCase())) {
      botSay(budgetAnswer(amount), chipsFor(["choose", "install", "delivery"]), [["Get a quote", "contact"]]);
      return;
    }

    var topic = findTopic(question);
    if (!topic) { botSay(FALLBACK, chipsFor(MENU)); return; }
    if (topic.action === "startFlow") { startFlow(); return; }
    botSay(topic.text, chipsFor(topic.chips), (topic.links || []));
  }

  /* ---------------------------------------------------------------
     7. EVENTS
     --------------------------------------------------------------- */
  var greeted = false;
  function toggle(open) {
    box.hidden = !open;
    openBtn.style.display = open ? "none" : "flex";
    openBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      if (!greeted) {
        greeted = true;
        botSay("Hi! I'm the " + CONFIG.brand + " assistant. How can I help with your space today?", chipsFor(MENU));
      }
      input.focus();
    } else {
      openBtn.focus();
    }
  }

  openBtn.addEventListener("click", function () { toggle(true); });
  $("ih-close").addEventListener("click", function () { toggle(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) toggle(false); });
  $("ih-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var v = input.value;
    input.value = "";
    ask(v);
  });
})();
