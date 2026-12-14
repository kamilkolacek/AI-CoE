// Build the CFO pitch deck for the Finance AI Center of Excellence.
// Usage: node scripts/build_deck.js   (from the repo root)
// Needs: pptxgenjs, react, react-dom, react-icons, sharp.
// Optional: set PPTX_SKILL to the pptx skill directory to write theme colors into the file.
const path = require("path");
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");

const OUT = path.join(__dirname, "..", "04-maturity-and-roadmap", "coe-pitch-deck.pptx");

const THEME = {
  name: "Finance AI CoE",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "1B2A41", lt1: "FFFFFF", dk2: "3C4A5E", lt2: "EEF2F5",
    accent1: "0F8B7C", accent2: "1B2A41", accent3: "C8A24A", accent4: "7A8899",
    accent5: "B5473A", accent6: "5C9E6E", hlink: "0F8B7C", folHlink: "3C4A5E",
  },
};
const HEX = THEME.colors;

async function icon(Comp, color) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { color: "#" + color, size: 256 }));
  const png = await sharp(Buffer.from(svg)).resize(256, 256).png().toBuffer();
  return "image/png;base64," + png.toString("base64");
}

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5
  pres.title = "The Case for a Finance AI Center of Excellence";
  pres.author = "Kamil Kolacek";
  pres.company = "Northwind Cloud, Inc. (fictional example)";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  const C = pres.SchemeColor;

  const FOOT = "Northwind Cloud, Inc. (fictional example) | Finance AI Center of Excellence";

  pres.defineSlideMaster({
    title: "DARK",
    background: { color: C.text1 },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.3, w: 11.7, h: 1.6, fontSize: 44, bold: true, color: C.background1, valign: "bottom", margin: 0 }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 4.1, w: 11.7, h: 1.2, fontSize: 20, color: C.accent1, valign: "top", margin: 0 }, text: "" } },
    ],
  });
  pres.defineSlideMaster({
    title: "CONTENT",
    background: { color: C.background1 },
    margin: [0.5, 0.6, 0.6, 0.6],
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.35, w: 12.1, h: 0.9, fontSize: 32, bold: true, color: C.text1, valign: "middle", margin: 0 }, text: "" } },
      { text: { text: FOOT, options: { x: 0.6, y: 7.0, w: 10, h: 0.3, fontSize: 10, color: C.accent4, margin: 0 } } },
    ],
    slideNumber: { x: 12.2, y: 7.0, w: 0.5, h: 0.3, fontSize: 10, color: C.accent4, align: "right" },
  });

  const ic = {
    users: await icon(fa.FaUsers, HEX.accent1),
    list: await icon(fa.FaClipboardList, HEX.accent1),
    cubes: await icon(fa.FaCubes, HEX.accent1),
    shield: await icon(fa.FaShieldAlt, HEX.accent1),
    chart: await icon(fa.FaChartLine, HEX.accent1),
    school: await icon(fa.FaGraduationCap, HEX.accent1),
  };

  const body = (slide, text, opts) => slide.addText(text, { isTextBox: true, fontSize: 15, color: C.text2, margin: 0, valign: "top", ...opts });
  const hdr = (t) => ({ text: t, options: { bold: true, color: HEX.lt1, fill: { color: HEX.dk1 }, fontSize: 14 } });

  // 1. Title
  pres.addSection({ title: "Proposal" });
  let s = pres.addSlide({ masterName: "DARK", sectionTitle: "Proposal" });
  s.addText("The case for a Finance AI Center of Excellence", { placeholder: "title" });
  s.addText("Proposal for CFO review  |  Northwind Cloud, Inc. (fictional example)", { placeholder: "body" });
  s.addNotes("Purpose: decide whether to stand up a permanent Finance AI CoE alongside the 12-month transformation program. 20 minutes including discussion.");

  // 2. Decisions
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Proposal" });
  s.addText("Three decisions stand up a permanent capability", { placeholder: "title" });
  const asks = [
    ["1", "Approve the CoE charter", "Mission, scope, decision rights and risk tiers. Signed by the CFO and CAO, acknowledged by Internal Audit."],
    ["2", "Name the leader and sponsors", "A Head of the CoE reporting to the CFO, with a dotted line to the CAO for anything touching financial reporting."],
    ["3", "Release Phase 1 staffing", "A hub of 5.5 to 7 FTE, mostly seconded or contract. Permanent headcount follows gate results."],
  ];
  asks.forEach(([n, h, t], i) => {
    const x = 0.6 + i * 4.1;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.6, w: 3.8, h: 4.6, fill: { color: C.background2 }, line: { color: C.background2 }, rectRadius: 0.12, objectName: `ask-card-${n}` });
    s.addText(n, { isTextBox: true, x: x + 0.35, y: 1.85, w: 1.2, h: 1.1, fontSize: 60, bold: true, color: C.accent1, fontFace: THEME.headFontFace, margin: 0 });
    s.addText(h, { isTextBox: true, x: x + 0.35, y: 3.05, w: 3.1, h: 0.9, fontSize: 20, bold: true, color: C.text1, margin: 0, valign: "top" });
    body(s, t, { x: x + 0.35, y: 4.0, w: 3.1, h: 2.0 });
  });
  s.addNotes("Team size follows the operating model sizing table. Ranges are planning figures; adjust to the size of the Finance organization.");

  // 3. Why a CoE
  pres.addSection({ title: "Case" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Case" });
  s.addText("Without a CoE, every team solves the same problems alone", { placeholder: "title" });
  const cols = [
    ["Without a CoE", C.text1, C.background1, [
      "Each team picks its own tools and rules",
      "The same prompts and tests are rebuilt again and again",
      "No single inventory, so audit finds AI by surprise",
      "Controls differ team by team",
      "Value claims cannot be validated",
    ]],
    ["With a CoE", C.accent1, C.background1, [
      "One front door and one inventory of AI in Finance",
      "Shared prompts, evaluation sets and agent patterns",
      "Tiered controls, with evidence kept as the work happens",
      "One scorecard, validated by FP&A",
      "The tenth use case is faster and safer than the first",
    ]],
  ];
  cols.forEach(([h, fill, txt, items], i) => {
    const x = 0.6 + i * 6.15;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.6, w: 5.95, h: 0.8, fill: { color: fill }, line: { color: fill }, rectRadius: 0.1, objectName: `col-head-${i + 1}` });
    s.addText(h, { isTextBox: true, x: x + 0.35, y: 1.6, w: 5.2, h: 0.8, fontSize: 22, bold: true, color: txt, valign: "middle", margin: 0 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.6, w: 5.95, h: 3.2, fill: { color: C.background2 }, line: { color: C.background2 }, rectRadius: 0.1, objectName: `col-body-${i + 1}` });
    s.addText(items.map((t, k) => ({ text: t, options: { bullet: true, breakLine: k < items.length - 1 } })), { isTextBox: true, x: x + 0.35, y: 2.8, w: 5.3, h: 2.8, fontSize: 16, color: C.text1, valign: "top", paraSpaceAfter: 8, margin: 0 });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 6.0, w: 12.1, h: 0.8, fill: { color: C.text1 }, line: { color: C.text1 }, rectRadius: 0.1, objectName: "so-what" });
  s.addText("The program delivers the first wave. The CoE keeps it safe, repeatable and valuable after the program ends.", { isTextBox: true, x: 0.9, y: 6.0, w: 11.5, h: 0.8, fontSize: 17, bold: true, color: C.background1, valign: "middle", margin: 0 });

  // 4. Operating model
  pres.addSection({ title: "Model" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Model" });
  s.addText("A small hub sets the standards; the teams do the work", { placeholder: "title" });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 1.55, w: 5.4, h: 5.2, fill: { color: C.text1 }, line: { color: C.text1 }, rectRadius: 0.12, objectName: "hub" });
  s.addText([{ text: "The hub", options: { bold: true, fontSize: 26, fontFace: THEME.headFontFace, breakLine: true } }, { text: "Finance AI CoE, 5.5 to 7 FTE in Phase 1", options: { fontSize: 14, color: "D5DCE4" } }], { isTextBox: true, x: 0.95, y: 1.8, w: 4.7, h: 1.0, color: C.background1, margin: 0, valign: "top" });
  const hub = ["Standards and risk tiering", "Intake, gates and shadow runs", "Shared prompts, evaluations and patterns", "Approved tools and monitoring", "Training and the champion network", "Value tracking and the scorecard"];
  s.addText(hub.map((t, k) => ({ text: t, options: { bullet: true, breakLine: k < hub.length - 1 } })), { isTextBox: true, x: 0.95, y: 3.1, w: 4.7, h: 3.3, fontSize: 16, color: C.background1, valign: "top", paraSpaceAfter: 9, margin: 0 });
  s.addText("The spokes", { isTextBox: true, x: 6.4, y: 1.55, w: 6.3, h: 0.5, fontSize: 24, bold: true, color: C.text1, fontFace: THEME.headFontFace, margin: 0 });
  body(s, "Champions and use-case owners in each finance sub-function", { x: 6.4, y: 2.1, w: 6.3, h: 0.4, fontSize: 14 });
  const spokes = ["Controllership", "FP&A", "Tax", "Treasury", "Procure-to-pay", "Order-to-cash", "Finance Systems"];
  const chipW = 1.95, chipGap = 0.2;
  spokes.forEach((n, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 6.4 + col * (chipW + chipGap), y = 2.7 + row * 0.75;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: chipW, h: 0.55, fill: { color: C.background2 }, line: { color: C.background2 }, rectRadius: 0.1, objectName: `spoke-${i + 1}` });
    s.addText(n, { isTextBox: true, x, y, w: chipW, h: 0.55, fontSize: 14, bold: true, color: C.accent1, align: "center", valign: "middle", margin: 0 });
  });
  s.addText("Spokes own", { isTextBox: true, x: 6.4, y: 4.75, w: 6.3, h: 0.4, fontSize: 16, bold: true, color: C.text1, margin: 0 });
  const own = ["Proposing and prioritizing use cases", "Supplying experts and test data", "The human review step on live use cases", "Reporting issues within one business day"];
  s.addText(own.map((t, k) => ({ text: t, options: { bullet: true, breakLine: k < own.length - 1 } })), { isTextBox: true, x: 6.4, y: 5.2, w: 6.3, h: 1.6, fontSize: 15, color: C.text2, valign: "top", paraSpaceAfter: 6, margin: 0 });
  s.addNotes("Federated hub-and-spoke chosen over centralized (bottleneck) and decentralized (inconsistent risk handling, audit exposure).");

  // 5. Decision rights by tier
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Model" });
  s.addText("Governance scales with risk: three tiers, clear approvers", { placeholder: "title" });
  const tiers = [
    [hdr("Tier"), hdr("What it covers"), hdr("Approved by"), hdr("Evidence required")],
    ["1", "Feeds the financial statements or a SOX key control", "Steering Committee and CAO", "ICFR scope assessment, evaluation, shadow run, control design and testing, audit trail"],
    ["2", "Informs management decisions; not reported financials", "AI Finance Council", "Evaluation, shadow run, named reviewer, monitoring"],
    ["3", "Personal or team productivity; no financial data of record", "CoE Leadership Team", "Acceptable-use acknowledgement; approved tool only"],
  ].map((r, i) => i === 0 ? r : r.map((c) => ({ text: c, options: { fontSize: 14, color: HEX.dk1, fill: { color: i % 2 === 0 ? HEX.lt2 : HEX.lt1 } } })));
  s.addTable(tiers, { x: 0.6, y: 1.55, w: 12.1, colW: [0.8, 4.0, 2.9, 4.4], border: { type: "solid", pt: 0.5, color: "C9D1DA" }, valign: "middle", margin: 0.08, rowH: 0.95 });
  body(s, "The CoE does not change accounting policy, accept a SOX deficiency or approve an enterprise model or vendor. Those stay with the CAO, the CFO and IT and Security. Year 1 rule: no agent posts entries, releases payments, changes master data or approves anything.", { x: 0.6, y: 5.75, w: 12.1, h: 0.9, fontSize: 15, color: C.text1 });

  // 6. Roadmap
  pres.addSection({ title: "Plan" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Plan" });
  s.addText("Four gated phases over twelve months", { placeholder: "title" });
  const phases = [
    ["Stand up", "Months 1 to 3", ["Charter and standards v1", "Core team and champions", "Inventory and baselines", "First shadow runs"]],
    ["Operate", "Months 4 to 6", ["First use cases live", "Council runs biweekly", "Monitoring in place", "Training under way"]],
    ["Scale", "Months 7 to 9", ["Shared assets reused", "Wave 2 use cases", "Champion in every function", "Internal Audit review"]],
    ["Embed", "Months 10 to 12", ["Absorb program forums", "Auditor walkthrough", "Annual value report", "Year 2 plan and budget"]],
  ];
  const pw = 2.85, gap = 0.233;
  phases.forEach(([name, months, items], i) => {
    const x = 0.6 + i * (pw + gap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.55, w: pw, h: 0.95, fill: { color: i === 0 ? C.accent1 : C.text1 }, line: { color: i === 0 ? C.accent1 : C.text1 }, rectRadius: 0.1, objectName: `phase-${i + 1}` });
    s.addText([{ text: name, options: { bold: true, fontSize: 17, breakLine: true } }, { text: months, options: { fontSize: 13 } }], { isTextBox: true, x: x + 0.2, y: 1.55, w: pw - 0.4, h: 0.95, color: C.background1, valign: "middle", margin: 0 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.7, w: pw, h: 2.75, fill: { color: C.background2 }, line: { color: C.background2 }, rectRadius: 0.1, objectName: `phase-${i + 1}-work` });
    s.addText(items.map((t, k) => ({ text: t, options: { bullet: true, breakLine: k < items.length - 1 } })), { isTextBox: true, x: x + 0.15, y: 2.85, w: pw - 0.3, h: 2.5, fontSize: 14, color: C.text1, valign: "top", paraSpaceAfter: 6, margin: 0 });
  });
  const gates = [["Gate 1 · Day 90", "Charter live; one shadow run passes"], ["Gate 2 · Month 6", "Two use cases live; value validated"], ["Gate 3 · Month 9", "Reuse and audit review complete"]];
  gates.forEach(([g, t], i) => {
    const cx = 0.6 + (i + 1) * (pw + gap) - gap / 2;
    s.addShape(pres.shapes.DIAMOND, { x: cx - 0.17, y: 5.65, w: 0.34, h: 0.34, fill: { color: C.accent3 }, line: { color: C.accent3 }, objectName: `gate-${i + 1}` });
    s.addText([{ text: g, options: { bold: true, breakLine: true } }, { text: t, options: {} }], { isTextBox: true, x: cx - 1.4, y: 6.05, w: 2.8, h: 0.8, fontSize: 12, color: C.text1, align: "center", margin: 0 });
  });

  // 7. Scorecard
  pres.addSection({ title: "Measures" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Measures" });
  s.addText("One scorecard balances value against quality and control", { placeholder: "title" });
  const tiles = [
    [ic.chart, "Value", "Validated hours returned; cycle time change", "Confirmed with FP&A before reporting"],
    [ic.list, "Quality", "Match rate; critical errors; reviewer override rate", "Zero critical errors"],
    [ic.shield, "Control and risk", "Tier 1 evidence complete; open audit findings; incidents", "100% evidence on Tier 1"],
    [ic.users, "Adoption", "Active users; trained staff; champion coverage", "A champion in every function"],
    [ic.cubes, "Delivery", "Intake-to-production time; reuse rate", "Falling each quarter"],
    [ic.school, "Cost", "Run cost per use case; value-to-cost ratio", "Above 1 by Year 2"],
  ];
  tiles.forEach(([img, h, m, t], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 0.6 + col * 4.1, y = 1.55 + row * 2.65;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 3.9, h: 2.45, fill: { color: C.background2 }, line: { color: C.background2 }, rectRadius: 0.12, objectName: `tile-${i + 1}` });
    s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: y + 0.28, w: 0.7, h: 0.7, fill: { color: C.background1 }, line: { color: C.background1 } });
    s.addImage({ data: img, x: x + 0.47, y: y + 0.45, w: 0.36, h: 0.36, altText: h });
    s.addText(h, { isTextBox: true, x: x + 1.2, y: y + 0.28, w: 2.5, h: 0.7, fontSize: 20, bold: true, color: C.text1, valign: "middle", margin: 0 });
    body(s, m, { x: x + 0.3, y: y + 1.15, w: 3.35, h: 0.75, fontSize: 14 });
    s.addText(t, { isTextBox: true, x: x + 0.3, y: y + 1.85, w: 3.35, h: 0.45, fontSize: 13, bold: true, color: C.accent1, margin: 0, valign: "top" });
  });
  s.addNotes("Reviewed monthly by the CFO and Steering Committee. Benefits are validated against baselines measured before each use case goes live. Report hours returned, not headcount savings.");

  // 8. Close
  pres.addSection({ title: "Next steps" });
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "Next steps" });
  s.addText("The first 30 days put the foundations in place", { isTextBox: true, x: 0.8, y: 0.6, w: 11.7, h: 1.2, fontSize: 34, bold: true, color: C.background1, fontFace: THEME.headFontFace, margin: 0, valign: "top" });
  const steps = [
    ["Week 1", "Confirm", "CFO sponsor and CAO partner; interview finance leaders; collect existing AI uses"],
    ["Week 2", "Draft", "Charter and operating model; start the inventory; engage Security and Legal"],
    ["Week 3", "Baseline", "Measure the first use cases; adopt policy and tool criteria; name champions"],
    ["Week 4", "Launch", "Present the plan to the CFO and CAO; open intake; brief the auditors"],
  ];
  steps.forEach(([d, h, t], i) => {
    const x = 0.8 + i * 3.0;
    s.addText(d, { isTextBox: true, x, y: 2.2, w: 2.7, h: 0.4, fontSize: 14, bold: true, color: C.accent1, margin: 0 });
    s.addText(h, { isTextBox: true, x, y: 2.65, w: 2.7, h: 0.6, fontSize: 26, bold: true, color: C.background1, fontFace: THEME.headFontFace, margin: 0 });
    s.addText(t, { isTextBox: true, x, y: 3.35, w: 2.7, h: 1.9, fontSize: 15, color: "D5DCE4", margin: 0, valign: "top" });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.8, y: 5.6, w: 11.7, h: 1.0, fill: { color: C.accent1 }, line: { color: C.accent1 }, rectRadius: 0.1, objectName: "ask-recap" });
  s.addText("Today: approve the charter  ·  name the leader and sponsors  ·  release Phase 1 staffing", { isTextBox: true, x: 1.1, y: 5.6, w: 11.1, h: 1.0, fontSize: 18, bold: true, color: C.background1, valign: "middle", margin: 0 });

  await pres.writeFile({ fileName: OUT });
  if (process.env.PPTX_SKILL) {
    const { applyTheme } = require(path.join(process.env.PPTX_SKILL, "scripts", "apply_theme.js"));
    await applyTheme(OUT, THEME);
  }
  console.log("built " + OUT);
})();
