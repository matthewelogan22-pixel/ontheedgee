/* Front Desk: a receptionist for a small business's website (On The Edge, 30 Dec 2026).
 *
 * It answers ONLY from the business's own facts (the profile), takes the job details and passes them on.
 * It is a set of rules, not a language model: no running cost, and it cannot make up a price, a time or a licence.
 * It says it is automated, and never confirms a booking: the owner does that.
 *
 * Embed:
 *   <div class="fd"><script type="application/json">{ ...profile... }</script></div>
 *   <script src="receptionist.js" defer></script>
 *   data-mode="button"   a "Ask us" button in the corner that opens it (default: sits in the page)
 *   data-demo="preview"  nothing is sent; the page gets an "fd:lead" event instead
 *
 * Profile: see profiles.json for full examples.
 *   business, owner, phone            required
 *   country                           "AU" (default) or "NZ"
 *   timezone, hours                   { Mon: ["7:00","17:00"], ... } a missing day means closed
 *   closures                          [{ from:"2026-12-24", to:"2027-01-04", say:"..." }]
 *   visit                             "them" = we go to the customer (asks for a suburb), "us" = they come in
 *   area { say, suburbs }             address (for "us")
 *   services [{ name, words, about, price }]    price is the FULL price in the owner's words, or left out
 *   notDone  [{ words, say }]         work they turn down
 *   urgent   [{ words, say }]         what to do first
 *   faqs     [{ words, say }]
 *   licence, insurance, payment, replyTime      one sentence each, or left out
 *   post                              Office Helper web address. Left out: the customer sends it by text instead
 */
(function () {
  "use strict";
  var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var DANGER = ["on fire", "in flames", "caught fire", "catch fire", "catching fire", "caught alight", "house fire", "gas leak", "smell gas", "smelling gas", "smell of gas", "smells of gas", "smells like gas", "smell like gas", "gas smell", "electric shock", "electrocuted", "unconscious", "not breathing", "can't breathe", "cant breathe", "chest pain", "sparks", "sparking", "live wire", "burning smell", "smoke coming", "smoke everywhere", "full of smoke", "smells like burning", "smell burning", "got zapped", "got shocked", "bleeding badly", "bleeding a lot", "lot of blood", "heart attack", "having a stroke", "passed out", "collapsed on", "trapped", "drowning", "carbon monoxide", "powerline down", "power line down", "ambulance", "overdose"];
  /* "There is a fire" is danger. "There is a fire pit" or "a fire door" is a job. */
  var FIRE = /[^a-z0-9](there is|theres|there was|its|is|got|have|had|started|starting|small|big|kitchen|electrical|car|engine|oven|stove|grease|help) (a |an |the )?((small|big|kitchen|electrical|car|engine|oven|stove|grease) )?fires? (?!pit|place|alarm|door|extinguisher|blanket|hose|hydrant|safety|damage|damaged|wood|sprinkler|exit|rated|rating|inspection|service|equipment|system|panel|wall|table|heater|box|sale|truck|and |or )|^ (fire )+$|^ (help )?fire (help|in|at|now|please) /;
  var CRISIS = ["suicide", "suicidal", "kill myself", "end my life", "hurt myself"];

  function norm(t) { return " " + String(t == null ? "" : t).toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/\?/g, " ? ").replace(/[^a-z0-9'$?]+/g, " ").trim() + " "; }
  /* "mens" matches "men's" and "wont" matches "won't": people skip apostrophes on a phone. */
  function hit(t, words) {
    t = t.replace(/'/g, "");
    return (words || []).some(function (w) { return new RegExp("[^a-z0-9]" + norm(w).replace(/'/g, "").trim().replace(/[$?]/g, "\\$&") + "(s|es|ing|ed)?(?![a-z0-9])").test(t); });
  }
  function danger(t) { return hit(t, DANGER) || FIRE.test(t.replace(/'/g, "")); }
  /* The longest match wins, so "pet safe" beats "products". */
  function find(t, list) {
    var best, len = 0;
    (list || []).forEach(function (x) { x.words.forEach(function (w) { if (w.length > len && hit(t, [w])) { best = x; len = w.length; } }); });
    return best;
  }
  /* Services mentioned, best match first. "Men's cut" beats plain "cut". */
  function services(p, t) {
    var got = p.services.map(function (x) { return { x: x, w: x.words.filter(function (w) { return hit(t, [w]); }).sort(function (a, b) { return b.length - a.length; })[0] }; }).filter(function (g) { return g.w; });
    return got.filter(function (g) { return !got.some(function (o) { return o !== g && o.w.length > g.w.length && norm(o.w).indexOf(norm(g.w)) >= 0; }); }).map(function (g) { return g.x; });
  }
  function clean(t, max) { return String(t == null ? "" : t).replace(/\s+/g, " ").trim().slice(0, max || 300); }
  function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function asks(t) { return /\?/.test(t) || /^ (what|what's|whats|when|whens|how|hows|where's|wheres|who's|whos|is there|do|does|can|are|is|where|will|which|who|why|would|could|have|did) /.test(t); }

  /* A question that "yes, we do that" would not answer. */
  function other(t) { return / if /.test(t) || (/^ (how|what|what's|whats|why|which|who|when|where) /.test(t) && !/ (what|how) about /.test(t)); }

  function phoneIn(text, country) {
    var all = String(text).match(/\+?\(?\d[\d\s().-]{4,}\d/g) || [];
    for (var i = 0; i < all.length; i++) {
      var d = all[i].replace(/\D/g, "").replace(/^(0011|00)?(61|64)(?=\d{8,10}$)/, "0").replace(/^00/, "0");
      if (country === "NZ" ? /^0(2\d{7,9}|[34679]\d{7})$/.test(d) || /^0(508|800)\d{6}$/.test(d) : /^0[234578]\d{8}$/.test(d) || /^1[38]00\d{6}$/.test(d) || /^13\d{4}$/.test(d)) return d;
    }
    return "";
  }
  function cardIn(text) { return /(?:\d[ -]?){13,19}/.test(String(text)); }
  function pretty(d) { return /^04\d{8}$/.test(d) ? d.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3") : /^0\d{9}$/.test(d) ? d.replace(/(\d{2})(\d{4})(\d{4})/, "$1 $2 $3") : d; }

  /* ---------- opening hours, in the business's own time zone ---------- */
  function mins(s) { var p = String(s).split(":"); return +p[0] * 60 + (+p[1] || 0); }
  function clock(s) { var m = mins(s), h = Math.floor(m / 60), n = m % 60; return (h % 12 || 12) + (n ? ":" + (n < 10 ? "0" : "") + n : "") + (h < 12 || h === 24 ? "am" : "pm"); }
  function local(now, tz) {
    var o = {};
    new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now).forEach(function (p) { o[p.type] = p.value; });
    return { day: DAYS.indexOf(o.weekday), date: o.year + "-" + o.month + "-" + o.day, min: +o.hour * 60 + +o.minute };
  }
  function closure(p, now) { var d = local(now, p.timezone).date; return (p.closures || []).filter(function (c) { return d >= c.from && d <= c.to; })[0]; }
  function hoursList(p) {
    var out = [], order = [1, 2, 3, 4, 5, 6, 0], i = 0;
    while (i < 7) {
      var h = p.hours[DAYS[order[i]]], j = i;
      while (j < 6 && String(p.hours[DAYS[order[j + 1]]]) === String(h)) j++;
      if (h) out.push((i === j ? LONG[order[i]] : LONG[order[i]] + (j - i === 1 ? " and " : " to ") + LONG[order[j]]) + " " + clock(h[0]) + " to " + clock(h[1]));
      i = j + 1;
    }
    return out.join(", ");
  }
  function hoursSay(p, now, t) {
    var c = closure(p, now); if (c) return c.say;
    var l = local(now, p.timezone), h = p.hours[DAYS[l.day]], s, ask = -1;
    LONG.forEach(function (d, i) { if (t && hit(t, [d.toLowerCase()])) ask = i; });
    if (t && ask < 0 && hit(t, ["tomorrow"])) ask = (l.day + 1) % 7;
    if (t && hit(t, ["public holiday", "christmas", "easter", "new year"])) return "Our normal hours are " + hoursList(p) + ". Holidays can be different, so please check with " + p.owner + ".";
    if (t && ask < 0 && hit(t, ["weekend"])) { var we = [6, 0].filter(function (i) { return p.hours[DAYS[i]]; }).map(function (i) { return LONG[i] + " " + clock(p.hours[DAYS[i]][0]) + " to " + clock(p.hours[DAYS[i]][1]); }); return we.length ? "On weekends we're open " + we.join(" and ") + "." : "We're closed on weekends. Our hours are " + hoursList(p) + "."; }
    if (ask >= 0) { var a = p.hours[DAYS[ask]]; return (a ? "On " + LONG[ask] + " we're open " + clock(a[0]) + " to " + clock(a[1]) + "." : "We're closed on " + LONG[ask] + ".") + (a ? "" : " Our hours are " + hoursList(p) + "."); }
    s = h && l.min >= mins(h[0]) && l.min < mins(h[1]) ? "We're open now, until " + clock(h[1]) + " today." : "We're closed right now.";
    return s + " Our hours are " + hoursList(p) + ".";
  }

  /* ---------- problems that would tell a customer something wrong. Empty list = safe to use ---------- */
  function blank(v) { return typeof v === "string" ? /\[|\]|TODO|XXX/.test(v) : v && typeof v === "object" ? Object.keys(v).some(function (k) { return blank(v[k]); }) : false; }
  function check(p) {
    var bad = [];
    if (!p || typeof p !== "object") return ["no profile"];
    ["business", "owner", "phone", "timezone", "hours", "services"].forEach(function (k) { if (!p[k]) bad.push(k + " is missing"); });
    if (bad.length) return bad;
    if (blank(p)) bad.push("a blank still needs filling in");
    if (!phoneIn(p.phone, p.country)) bad.push("the phone number doesn't look right");
    try { local(new Date(), p.timezone); } catch (e) { bad.push("the time zone isn't one the browser knows"); }
    Object.keys(p.hours).forEach(function (d) { var h = p.hours[d]; if (DAYS.indexOf(d) < 0 || !Array.isArray(h) || !(mins(h[1]) > mins(h[0]))) bad.push("hours for " + d + " don't make sense"); });
    if (!p.services.length) bad.push("no services");
    p.services.forEach(function (s) {
      if (!s.name || !(s.words || []).length) bad.push("a service needs a name and words");
      if (s.price && /(\+|plus|ex|excl\w*)\.? ?gst/i.test(s.price)) bad.push(s.name + ": show the full price with GST in it");
    });
    if (p.visit !== "us" && !(p.area && p.area.say)) bad.push("say which area they cover");
    if (p.visit === "us" && !p.address) bad.push("address is missing");
    if (p.post && !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(p.post)) bad.push("post must be the Office Helper web address ending in /exec");
    return bad;
  }

  /* Common questions the owner's facts don't answer yet. Ask the owner these before it goes live. */
  var COMMON = ["Do you give free quotes?", "How long does it take?", "Do you have a guarantee?", "How can I pay?", "Are you insured?", "Are you licensed?", "What products or brands do you use?", "Do you do discounts?"];
  var COMING = ["Do I need to be home?", "Is there a call out fee?"], VISITING = ["Where do I park?", "Do you take walk ins?", "Do you sell gift vouchers?", "Can I bring my kids?"];
  function gaps(p) { return COMMON.concat(p.visit === "us" ? VISITING : COMING).filter(function (q) { return !answer(p, norm(q), new Date()); }); }

  /* ---------- the conversation ---------- */
  var ASK = {
    job: function (p) { return "What do you need done?"; },
    suburb: function () { return "Which suburb is it in?"; },
    name: function () { return "What's your name?"; },
    phone: function (p) { return "What's the best number for " + p.owner + " to ring you on?"; },
    when: function () { return "When would suit you?"; }
  };
  var LABEL = { job: "Job", suburb: "Suburb", name: "Name", phone: "Phone", when: "When" };
  function order(p) { return p.visit === "us" ? ["job", "name", "phone", "when"] : ["job", "suburb", "name", "phone", "when"]; }
  function starters(p) { return ["Get a quote or book", "Are you open?", "What do you do?", p.visit === "us" ? "Where are you?" : "Where do you work?"]; }

  function start(p) {
    return { state: { slot: null, lead: {}, notes: [], tries: 0, sent: false }, say: ["Hi, I'm the automated assistant for " + p.business + ". Ask me a question, or leave your details and " + p.owner + " will get back to you."], chips: starters(p) };
  }

  function suburbIn(p, t) { return ((p.area || {}).suburbs || []).slice().sort(function (a, b) { return b.length - a.length; }).filter(function (s) { return hit(t, [s]); })[0]; }
  function summary(p, s) {
    var l = order(p).filter(function (k) { return s.lead[k]; }).map(function (k) { return LABEL[k] + ": " + (k === "phone" ? pretty(s.lead[k]) : s.lead[k]); });
    if (s.notes.length) l.push("Also asked: " + s.notes.join(" / "));
    return l.join("\n");
  }
  function payload(p, s) { var l = s.lead; return { name: l.name, phone: l.phone, suburb: l.suburb || "", job: l.job, when: l.when, notes: s.notes.join(" / "), urgent: !!s.urgent, from: "Front Desk" }; }
  function textFor(p, s) { return "Hi " + p.owner + ", " + (s.urgent ? "this is urgent. " : "") + "I used the assistant on your website.\n" + summary(p, s); }

  /* The next thing to ask, or the check before sending. */
  function next(p, s, say) {
    var k = order(p).filter(function (x) { return !s.lead[x] && !(s.short && (x === "suburb" || x === "when")); })[0]; // short = about an existing job
    s.slot = k || "confirm"; s.tries = 0;
    if (k) return { state: s, say: say.concat(ASK[k](p)), chips: k === "when" ? ["As soon as you can", "This week", "Next week", "I'm flexible"] : [] };
    return { state: s, say: say.concat("Here's what I'll pass on to " + p.owner + ":\n" + summary(p, s), "Is that right?"), chips: ["Yes, that's right", "Change something"] };
  }

  /* An answer from the profile, or null. Never anything the owner didn't write. */
  function answer(p, t, now) {
    var f, s;
    if (/ (who are you|who is this|who's this|whos this) /.test(t)) return { say: "I'm the automated assistant for " + p.business + ". " + p.owner + " reads what you leave here." };
    if (/ (your|the|a|contact|phone) (phone |mobile |contact )?number /.test(t) && asks(t) && !/ licen[cs]e| abn /.test(t)) return { say: "The number is " + p.phone + ".", call: true };
    if (/ (robot|bot|chatbot|ai|automated|computer|real person|a human|a person) /.test(t) && / (are|is|am|you|this|r u) /.test(t) && !/ (speak|talk|get|want|need) /.test(t)) return { say: "I'm automated, not a person. I only know what " + p.owner + " has told me. To talk to a person, ring " + p.phone + ".", call: true };
    if (/ (human|real person|someone|somebody|operator|speak to|speak with|talk to|talk with) /.test(t)) return { say: "Ring " + p.phone + " to talk to " + p.owner + ". If there's no answer, leave your details here and I'll pass them on.", call: true };
    if ((f = find(t, p.faqs))) return { say: f.say };
    if ((f = find(t, p.notDone))) return { say: f.say, no: true };
    var many = services(p, t); s = many[0];
    if (/ (how much|price|prices|pricing|cost|costs|charge|charges|rate|rates|fee|fees|quote for|ballpark|roughly|\$\d*) /.test(t) && !/ (get|want|need|like|after|have) (a |an |some )?(free )?(quote|price) /.test(t)) {
      if (s) return { service: s, say: many.map(function (x) { return x.price ? x.name + ": " + x.price : "I don't have a set price for " + x.name.toLowerCase() + ". " + p.owner + " prices it once they know the job."; }).join("\n") };
      var priced = p.services.filter(function (x) { return x.price; });
      return { say: priced.length ? priced.map(function (x) { return x.name + ": " + x.price; }).join("\n") : p.owner + " prices each job once they know what's needed." };
    }
    if (/ (photos?|pictures?|pics?|video) /.test(t) && / (send|text|email|attach|show|upload) /.test(t) && /^0(4|2[0-9])/.test(phoneIn(p.phone, p.country)) && (p.country === "NZ" || /^04/.test(phoneIn(p.phone)))) return { say: "Yes, text photos to " + p.phone + " with your name, so " + p.owner + " knows whose they are." };
    if (/ (licen[cs]ed?|licen[cs]e number|qualified|registered|abn) /.test(t) && p.licence) return { say: p.licence };
    if (/ (insured|insurance) /.test(t) && p.insurance) return { say: p.insurance };
    if (/ (pay|payment|payments|eftpos|cash|card|cards|afterpay|bank transfer) /.test(t) && p.payment) return { say: p.payment };
    if (/ (open|opening|hours|close|closing|closed|weekends?|public holidays?) /.test(t) || (asks(t) && !s && / (saturday|sunday|monday|tuesday|wednesday|thursday|friday)s? /.test(t))) return { say: hoursSay(p, now, t) };
    if (p.visit === "us" ? / (where|address|located|location|find you|parking|directions) /.test(t) : / (where|area|areas|suburbs?|travel|come to|come out to|how far|cover|service|local) /.test(t) || (asks(t) && !s && suburbIn(p, t))) {
      if (p.visit === "us") return { say: "We're at " + p.address + "." };
      var sub = suburbIn(p, t); return { say: (sub ? "Yes, " + sub + " is in our area. " : "") + p.area.say, suburb: sub };
    }
    if (/ (what do you do|what can you do|services|what work|what jobs|do you offer) /.test(t)) return { say: "We do " + p.services.map(function (x) { return x.name.toLowerCase(); }).join(", ") + "." };
    // "Do you do X?" gets a yes. "How many...", "what brand..." is a different question, so it gets passed on instead.
    if (s && asks(t) && !other(t)) return { say: "Yes, we do " + s.name.toLowerCase() + "." + (s.about ? " " + s.about : "") + (s.price ? " " + s.price : ""), service: s };
    return null;
  }

  function reply(p, state, text, now) {
    var s = JSON.parse(JSON.stringify(state)), raw = clean(text, 400), t = norm(raw).replace(/ ur /g, " your ").replace(/ u /g, " you ").replace(/ r /g, " are ").replace(/ (tmrw|tmr|tmoz|2moro|tomoz) /g, " tomorrow "), say = [], a, u, ph, sub, was = s.slot;
    now = now || new Date();
    if (!raw) return { state: s, say: ["Type a question, or tap one below."], chips: starters(p) };
    if (cardIn(raw)) return { state: s, say: ["Please don't type card numbers here. I haven't kept it."].concat(ASK[was] ? ASK[was](p) : []), chips: [], mask: true };

    // danger always comes first, whatever was being asked
    if (hit(t, CRISIS)) return { state: s, say: ["I'm an automated assistant, so please talk to a person now. " + (p.country === "NZ" ? "Ring or text 1737 any time, or 111 if you're in danger." : "Ring Lifeline on 13 11 14 any time, or 000 if you're in danger.")], chips: [] };
    u = find(t, p.urgent);
    if (danger(t) || u) {
      s.urgent = true; if (!s.lead.job) s.lead.job = raw;
      if (danger(t)) say.push("If anyone is in danger, ring " + (p.country === "NZ" ? "111" : "000") + " now. Don't wait for a reply here.");
      if (u) say.push(u.say);
      say.push("Then ring " + p.owner + " on " + p.phone + ". Ringing is quicker than typing.");
      s.slot = null; s.offer = true;
      return { state: s, say: say, chips: ["Leave my details too"], call: true };
    }
    if (/ (start again|start over|never ?mind|forget it) /.test(t)) { var z = start(p); z.say = ["No problem, I've cleared that. What can I help with?"]; return z; }

    // the last check before sending
    if (was === "confirm") {
      if (/^ (yes|yep|yeah|yup|correct|right|send|send it|ok|okay|that's right|looks good|sure)\b/.test(t)) { s.slot = "sending"; return { state: s, say: [], chips: [], lead: payload(p, s), text: textFor(p, s) }; }
      if (/ (change|no|nope|wrong|edit|fix) /.test(t)) { s.slot = "change"; return { state: s, say: ["What should I change?"], chips: order(p).map(function (k) { return LABEL[k]; }) }; }
    }
    if (was === "change") {
      var pick = order(p).filter(function (k) { return hit(t, [LABEL[k]]); })[0];
      if (pick) { delete s.lead[pick]; return next(p, s, []); }
      return { state: s, say: ["Tap the one to change."], chips: order(p).map(function (k) { return LABEL[k]; }) };
    }

    // pick up a number or suburb wherever it is typed
    ph = phoneIn(raw, p.country); sub = suburbIn(p, t);

    // in the middle of taking details
    if (ASK[was]) {
      var mine = was === "job" ? services(p, t)[0] : null, no = was === "job" && find(t, p.notDone);
      if (no) { s.slot = null; return { state: s, say: [no.say], chips: starters(p) }; }
      if (asks(t) && !mine && !(was === "when" && / (saturday|sunday|monday|tuesday|wednesday|thursday|friday|tomorrow|today|week|morning|afternoon) /.test(t))) {
        a = answer(p, t, now);
        if (!a) s.notes.push(clean(raw, 160));
        return { state: s, say: [a ? a.say : "I don't know that one, so I won't guess. I'll pass the question on to " + p.owner + ".", ASK[was](p)], chips: [], call: a && a.call };
      }
      if (was === "phone") {
        if (!ph) { s.tries++; return { state: s, say: [s.tries > 1 ? "That still doesn't look like a full number. You can also ring " + p.phone + "." : "That doesn't look like a full phone number. Can you check it?"], chips: [], call: s.tries > 1 }; }
        s.lead.phone = ph; return next(p, s, []);
      }
      if (ph) s.lead.phone = ph;
      // a suburb typed when we asked for the name fixes the suburb, and the name is asked again
      if (was === "name" && sub && p.visit !== "us" && norm(raw) === norm(sub)) { s.lead.suburb = sub; return next(p, s, ["Thanks, I've put the suburb as " + sub + "."]); }
      if (was === "name") {
        var nm = clean(raw.replace(/\+?\(?\d[\d\s().-]{4,}\d/g, " ").replace(/^\s*(hi|hey|hello)?[,\s]*(my name is|my name's|name is|name's|i'm|i am|im|it's|its|this is)\s+/i, "").replace(/[^\p{L}' .-]/gu, " "), 60).replace(/[ .-]+$/, "");
        if (!/\p{L}/u.test(nm) || nm.split(" ").length > 5) return { state: s, say: ["Just your name is fine."], chips: [] };
        s.lead.name = nm; return next(p, s, ["Thanks, " + nm.split(" ")[0] + "."]);
      }
      if (was === "suburb") {
        s.lead.suburb = sub || cap(clean(raw.replace(/^\s*(i'm|im|it's|its|we're|i am|it is)?\s*(in|at|near)\s+/i, ""), 60));
        return next(p, s, sub || !((p.area || {}).suburbs || []).length ? [] : ["I'm not sure that's in our area. " + p.owner + " will let you know."]);
      }
      if (was === "job") { s.lead.job = raw; if (sub && p.visit !== "us") s.lead.suburb = sub; return next(p, s, []); }
      s.lead.when = raw; return next(p, s, [p.owner + " will confirm the time with you."]);
    }

    // open conversation
    if (s.sent && !asks(t) && / (thanks|thank you|thx|cheers|ta|bye|great|ok|okay|perfect) /.test(t)) return { state: s, say: ["You're welcome."], chips: [] };
    if (s.offer && /^ (yes|yep|yeah|sure|ok|okay|please|leave my details too|leave my details)\b/.test(t)) { s.offer = false; return next(p, s, []); }
    if (/ (cancel|reschedule|running late|be late) | (move|change|swap) (my|the|our) (booking|appointment|time|day|clean|groom|wash|job|visit) /.test(t)) { s.short = true; s.lead.job = raw; return next(p, s, ["I can't change bookings myself, but I'll pass it on to " + p.owner + ". If it's for today, ring " + p.phone + "."]); }
    if (/ (complain|complaint|unhappy|not happy|refund|disappointed|damaged|terrible|dodgy) /.test(t)) { s.short = true; s.lead.job = raw; return next(p, s, ["I'm sorry to hear that. I'll pass it straight to " + p.owner + "."]); }
    // "can Dave come today", "can I get in Saturday for foils", "call me back": take the details, promise no time
    var svc = services(p, t)[0], late = / (today|tonight|tomorrow|asap|how soon|earliest|this week|next week|this arvo|this afternoon|(mon|tues|wednes|thurs|fri|satur|sun)day) /.test(t);
    var visitAsk = / (can|could|would|will|when|how soon|earliest) /.test(t) && / (come|get in|get me in|fit me in|fit us in|squeeze me in|book|make it|be here|get here|get out here) /.test(t) && (late || !suburbIn(p, t)) && !/ (how much|price|cost|charge|open|come to|cancel) /.test(t) && !find(t, p.faqs) && !find(t, p.notDone);
    var ring = / (call|ring|phone|text|contact) me /.test(t) || !!ph;
    if (!visitAsk && !find(t, p.faqs) && / (next (spot|appointment|opening|gap|free)|are you busy|any (spots|gaps|openings|appointments|availability)) /.test(t)) visitAsk = true;
    if (visitAsk || (ring && !find(t, p.notDone))) {
      if (ph) s.lead.phone = ph; if (sub && p.visit !== "us") s.lead.suburb = sub;
      if (svc) s.lead.job = raw; else if (late) s.notes.push(clean(raw, 160));
      return next(p, s, [visitAsk ? "I can't see " + p.owner + "'s diary, so " + p.owner + " will confirm the time. I'll take a few details." : "Sure. I'll take a few details for " + p.owner + "."]);
    }
    a = answer(p, t, now);
    if (!a && / (invoice|receipt|my job|my booking|my appointment|my quote) /.test(t)) { s.short = true; s.lead.job = raw; return next(p, s, ["I can't look that up, but I'll pass it on to " + p.owner + "."]); }
    if (!a && /^ (hi|hello|hey|g'day|gday|good morning|good afternoon|hi there|hey there|ok|okay|yes|yep|hmm) $/.test(t)) return { state: s, say: [/^ (ok|okay|yes|yep|hmm) /.test(t) ? "What can I help with?" : "Hi. What can I help with?"], chips: starters(p) };
    if (!a && /^ (thanks|thank you|thx|cheers|ta|bye|no|nope)\b/.test(t) && t.trim().split(" ").length < 5 && !services(p, t).length) return { state: s, say: ["No worries."], chips: starters(p) };
    if (a) {
      s.offer = true;
      if (a.suburb) s.lead.suburb = a.suburb;
      if (a.service && !s.lead.job) s.lead.job = a.service.name;
      return { state: s, say: [a.say], chips: a.no ? starters(p) : ["Leave my details"].concat(starters(p).slice(1).filter(function (c) { return norm(c) !== t; })), call: a.call };
    }
    var wants = / (quote|book|booking|appointment|call me|ring me|call back|callback|come out|available|availability|leave my details|message|need|want|looking for|after|help) /.test(t) && !/ (free|beat|match) /.test(t);
    if ((svc && !other(t)) || (wants && !(asks(t) && !/ (quote|book|booking|appointment|come out|available|availability|help) /.test(t)))) {
      if (ph) s.lead.phone = ph; if (sub && p.visit !== "us") s.lead.suburb = sub;
      if (svc || t.trim().split(" ").length > 6) s.lead.job = raw;
      return next(p, s, [svc ? "We can help with that. I'll take a few details for " + p.owner + "." : "Sure. I'll take a few details for " + p.owner + "."]);
    }
    // "my water pressure is low": a problem, not a question, so take it down as the job
    if (!asks(t) && t.trim().split(" ").length > 2 && /^ (hi |hey |hello )?(my|our|the|i have|i've|ive|i've got|we have|we've|there's|theres|there is|got) /.test(t)) {
      if (ph) s.lead.phone = ph; if (sub && p.visit !== "us") s.lead.suburb = sub; s.lead.job = raw;
      return next(p, s, ["I'll pass that on so " + p.owner + " can tell you what's needed. I'll take a few details."]);
    }
    s.notes.push(clean(raw, 160)); s.offer = true;
    return { state: s, say: ["I don't know that one, so I won't guess. " + p.owner + " can tell you. Leave your details and I'll pass the question on, or ring " + p.phone + "."], chips: ["Leave my details"].concat(starters(p).slice(1)), call: true };
  }

  /* After sending: ok = true only when the business has really received it. */
  function sent(p, state, ok) {
    var s = JSON.parse(JSON.stringify(state)); s.slot = null; s.offer = false; s.sent = ok;
    if (ok) { var ph = s.lead.phone; s.lead = {}; s.notes = []; s.urgent = false; s.short = false; return { state: s, say: ["Done. " + p.owner + " has your details and will ring you on " + pretty(ph) + "." + (p.replyTime ? " " + p.replyTime : "")], chips: starters(p).slice(1) }; }
    s.slot = "confirm";
    return { state: s, say: ["One last step: tap the button and press send in your text app. " + p.owner + " gets it straight from you."], chips: ["Change something"] };
  }

  var api = { check: check, gaps: gaps, start: start, reply: reply, sent: sent, hoursSay: hoursSay, hoursList: hoursList, phoneIn: phoneIn, textFor: textFor, order: order };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; return; }

  /* ---------- on the page ---------- */
  var CSS = ":where(.fd){--fd-accent:#1d5b79;--fd-on:#fff;--fd-ink:#1b1f23;--fd-muted:#545d65;--fd-bg:#fff;--fd-soft:#edf0f2;--fd-line:#c9cfd3;--fd-field:#7b848c;--fd-radius:6px;--fd-height:560px;--fd-bottom:16px}" +
    ".fd,.fd *{box-sizing:border-box}.fd [hidden]{display:none!important}.fd{font-size:16px;line-height:1.45;color:var(--fd-ink)}" +
    ".fd .fd-box{display:flex;flex-direction:column;height:var(--fd-height);max-height:calc(100dvh - 24px);background:var(--fd-bg);border-radius:var(--fd-radius);overflow:hidden}" +
    ".fd .fd-top{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid var(--fd-line)}.fd .fd-top p{margin:0;flex:1;min-width:0}.fd .fd-top b{display:block}.fd .fd-top span{font-size:14px;color:var(--fd-muted)}" +
    ".fd .fd-log{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:16px;display:flex;flex-direction:column;gap:8px}" +
    ".fd .fd-m{max-width:86%;padding:10px 13px;margin:0;border-radius:var(--fd-radius);background:var(--fd-soft);white-space:pre-line;overflow-wrap:anywhere;align-self:flex-start}.fd .fd-me{align-self:flex-end;background:var(--fd-accent);color:var(--fd-on)}" +
    ".fd .fd-chips{display:flex;flex-wrap:wrap;gap:8px;padding:0 16px 12px}.fd .fd-chips:empty{display:none}" +
    ".fd button,.fd .fd-call{font:inherit;font-weight:600;min-height:44px;padding:9px 14px;border:0;border-radius:var(--fd-radius);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none;background:var(--fd-accent);color:var(--fd-on)}" +
    ".fd .fd-chips button{background:var(--fd-bg);color:var(--fd-ink);box-shadow:inset 0 0 0 1px var(--fd-field);font-weight:500}.fd .fd-chips button:hover{box-shadow:inset 0 0 0 2px var(--fd-accent)}" +
    ".fd .fd-form{display:flex;gap:8px;padding:12px 16px 8px;border-top:1px solid var(--fd-line);margin:0}.fd .fd-form input{flex:1;min-width:0;min-height:46px;padding:9px 12px;font:inherit;font-size:16px;color:inherit;background:var(--fd-bg);border:1px solid var(--fd-field);border-radius:var(--fd-radius)}" +
    ".fd :focus-visible{outline:3px solid var(--fd-accent);outline-offset:2px}.fd .fd-fine{margin:0;padding:0 16px 12px;font-size:13px;color:var(--fd-muted)}.fd .fd-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}" +
    ".fd[data-mode=button]{position:fixed;right:16px;bottom:var(--fd-bottom);z-index:60}.fd[data-mode=button] .fd-box{width:min(380px,calc(100vw - 32px));height:min(560px,calc(100dvh - var(--fd-bottom) - 24px));box-shadow:0 10px 40px rgba(0,0,0,.28)}.fd .fd-close{background:none;color:var(--fd-ink);padding:9px;min-width:44px}";

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  function mount(root) {
    if (root.fdOn) return; root.fdOn = true;
    var p, inner = root.querySelector('script[type="application/json"]');
    try { p = JSON.parse(inner ? inner.textContent : "{}"); } catch (e) { p = null; }
    var bad = p ? check(p) : ["the profile is not valid JSON"];
    root.textContent = "";
    if (bad.length) { // never answer a customer from a half-filled profile
      if (window.console) console.error("receptionist: " + bad.join("; "));
      if (p && p.phone && phoneIn(p.phone, p.country)) { var c = el("a", "fd-call", "Call " + p.phone); c.href = "tel:" + phoneIn(p.phone, p.country); root.appendChild(c); }
      return;
    }
    var tel = phoneIn(p.phone, p.country), preview = root.getAttribute("data-demo") === "preview", floating = root.getAttribute("data-mode") === "button";
    var box = el("div", "fd-box"), top = el("div", "fd-top"), who = el("p"), log = el("div", "fd-log"), chips = el("div", "fd-chips"), form = el("form", "fd-form"), input = el("input"), lab = el("label", "fd-sr", "Your message"), go = el("button", "", "Send"), call = el("a", "fd-call", "Call"), open;
    who.append(el("b", "", p.business), el("span", "", "Automated assistant"));
    call.href = "tel:" + tel; call.setAttribute("aria-label", "Call " + p.business + " on " + p.phone); top.append(who, call);
    log.setAttribute("role", "log"); log.setAttribute("aria-live", "polite"); log.setAttribute("aria-label", "Conversation"); log.tabIndex = 0;
    input.type = "text"; input.maxLength = 400; input.autocomplete = "off"; input.placeholder = "Type a message"; input.id = "fd-in-" + Math.random().toString(36).slice(2, 8); lab.htmlFor = input.id; go.type = "submit";
    form.append(lab, input, go);
    box.append(top, log, chips, form, el("p", "fd-fine", "Your details go only to " + p.business + ". Please don't send card or medical details."));
    root.appendChild(box);
    if (floating) {
      open = el("button", "fd-open", "Ask us"); open.type = "button"; root.appendChild(open); box.hidden = true; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Ask " + p.business);
      var x = el("button", "fd-close", "\u2715"); x.type = "button"; x.setAttribute("aria-label", "Close"); top.appendChild(x);
      var toggle = function (on) { box.hidden = !on; open.hidden = on; (on ? input : open).focus(); };
      open.onclick = function () { toggle(true); }; x.onclick = function () { toggle(false); };
      root.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) toggle(false); });
    }
    var st, busy = false;
    function line(text, me) { log.appendChild(el("p", "fd-m" + (me ? " fd-me" : ""), text)); log.scrollTop = log.scrollHeight; }
    function show(r) {
      st = r.state; r.say.forEach(function (t) { line(t); }); chips.textContent = "";
      if (r.sms) { var b = el("a", "fd-call", "Text this to " + p.owner); b.href = r.sms; chips.appendChild(b); }
      r.chips.forEach(function (c) { var b = el("button", "", c); b.type = "button"; b.onclick = function () { say(c); }; chips.appendChild(b); });
      if (r.call) { var k = el("a", "fd-call", "Call " + p.phone); k.href = "tel:" + tel; chips.prepend(k); }
      log.scrollTop = log.scrollHeight;
    }
    function finish(ok, text) { var r = sent(p, st, ok); if (!ok) r.sms = "sms:" + tel + "?&body=" + encodeURIComponent(text); show(r); busy = false; }
    function say(text) {
      if (busy || !text.trim()) return;
      var r = reply(p, st, text); line(r.mask ? "(card number removed)" : text.trim(), true); show(r);
      if (!r.lead) return;
      busy = true;
      if (preview) { root.dispatchEvent(new CustomEvent("fd:lead", { bubbles: true, detail: { lead: r.lead, text: r.text } })); return finish(true); }
      if (!p.post) return finish(false, r.text);
      line("Sending..."); var wait = log.lastChild, ctl = window.AbortController ? new AbortController() : null, timer = setTimeout(function () { if (ctl) ctl.abort(); }, 20000);
      fetch(p.post, { method: "POST", body: JSON.stringify(r.lead), signal: ctl ? ctl.signal : undefined }).then(function (x) { return x.json(); }).then(function (d) { return d.ok === true; }, function () { return false; })
        .then(function (ok) { clearTimeout(timer); wait.remove(); finish(ok, r.text); });
    }
    form.addEventListener("submit", function (e) { e.preventDefault(); var v = input.value; input.value = ""; say(v); });
    show(start(p));
  }
  window.FrontDesk = { mount: mount, api: api };
  var style = el("style"); style.textContent = CSS; document.head.appendChild(style);
  function init() { Array.prototype.forEach.call(document.querySelectorAll(".fd"), mount); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
