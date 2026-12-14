// RGPV Guru - accessible, static website interactions.
const RESOURCE_DATA = {
  pyq: { title: "Previous Year Question Papers", intro: "Choose a subject to open its previous-year question papers. Links open in a new tab." },
  syllabus: { title: "First Year Syllabus", intro: "Open the first-year syllabus reference. Always confirm the applicable scheme with RGPV." },
  important: { title: "Unit-wise Important Questions", intro: "Select a subject and expand a unit to view the revision questions." },
  teachers: { title: "Best Teacher & Study Guide", intro: "Subject-wise teacher recommendations and learning resources.", empty: "Teacher recommendations will be added after checking syllabus coverage and teaching quality." }
};

const PYQ_LINKS = {
  AIML: [
    { subject: "Physics", code: "BT-201", url: "https://career-shiksha.com/post/rgpv-question-papers-bt-201-engineering-physics/" },
    { subject: "Computer", code: "BT-205", url: "https://career-shiksha.com/post/rgpv-previous-year-question-paper-bt-205-basic-computer-engineering/" },
    { subject: "Maths", code: "BT-102", url: "https://career-shiksha.com/post/rgpv-previous-year-question-paper-bt-102-mathematics-i/" },
    { subject: "Civil", code: "BT-204", url: "https://career-shiksha.com/post/rgpv-previous-year-question-paper-bt-204-basic-civil-engineering-and-engineering-mechanics/" },
    { subject: "Mechanical", code: "BT-203", url: "https://career-shiksha.com/post/rgpv-previous-year-question-paper-bt-203-basic-mechanical-engineering-bme/" }
  ],
  CSE: [
    { subject: "Chemistry", code: "BT-101", url: "https://career-shiksha.com/post/rgpv-question-papers-bt-101-engineering-chemistry/" },
    { subject: "Maths 2", code: "BT-202", url: "https://career-shiksha.com/post/rgpv-previous-year-question-paper-bt-202-mathematics-ii/" },
    { subject: "English", code: "BT-103", url: "https://career-shiksha.com/post/rgpv-previous-year-question-papers-bt-103-english-for-communication/" },
    { subject: "BEEE", code: "BT-104", url: "https://career-shiksha.com/post/rgpv-previous-year-question-papers-bt-104-basic-electrical-electronics-engineering/" },
    { subject: "ED", code: "BT-105", url: "https://career-shiksha.com/post/rgpv-previous-year-question-paper-bt-105-engineering-graphics/" }
  ]
};

const SYLLABUS_LINK = {
  text: "RGPV First Year – All Branches Syllabus",
  tag: "1ST YEAR",
  url: "https://career-shiksha.com/post/syllabus-of-i-year-all-branch-all-subjects-rgpv/"
};

const EXAM_EXAMPLES = [
  {
    branch: "CSE", semester: "1", subject: "Basic Electrical & Electronics Engineering", code: "BT-104",
    question: "State and explain Ohm's Law with a neat circuit diagram.",
    diagram: `<svg viewBox="0 0 520 180" role="img" aria-label="Simple circuit showing a battery, resistor and current direction"><path d="M95 45 H215 M305 45 H425 V135 H95 V45" fill="none" stroke="currentColor" stroke-width="3"/><path d="M215 45 l10 -13 15 26 15 -26 15 26 15 -26 15 13" fill="none" stroke="#7258df" stroke-width="4"/><path d="M95 75 V105 M82 82 H108 M86 98 H104" stroke="#e18a3b" stroke-width="4"/><path d="M160 45 l12 -7 v14 z" fill="#278b68"/><text x="255" y="25" text-anchor="middle" font-size="14" fill="currentColor">Resistor (R)</text><text x="65" y="125" font-size="13" fill="currentColor">Cell</text><text x="255" y="160" text-anchor="middle" font-size="14" fill="currentColor">Closed circuit</text><text x="170" y="68" font-size="13" fill="#278b68">I</text><text x="255" y="88" text-anchor="middle" font-size="14" fill="currentColor">V = I × R</text></svg>`,
    steps: ["Write the statement: at constant temperature, current is directly proportional to voltage.", "Write the mathematical form: V ∝ I, therefore V = IR.", "Define V (voltage), I (current) and R (resistance), with SI units.", "Draw and label the simple circuit diagram.", "Add one suitable numerical or practical application, then conclude."]
  },
  {
    branch: "AIML", semester: "1", subject: "Mathematics-I", code: "BT-102",
    question: "State Rolle's Theorem and verify it for a suitable function.",
    diagram: `<svg viewBox="0 0 520 180" role="img" aria-label="Smooth curve joining equal endpoint values with a horizontal tangent between them"><path d="M65 145 H465 M90 155 V20" fill="none" stroke="currentColor" stroke-width="2"/><path d="M105 120 C165 15 340 15 425 120" fill="none" stroke="#7258df" stroke-width="4"/><path d="M250 52 H315" stroke="#278b68" stroke-width="3"/><circle cx="105" cy="120" r="5" fill="#e18a3b"/><circle cx="425" cy="120" r="5" fill="#e18a3b"/><text x="105" y="143" font-size="13" fill="currentColor">a</text><text x="425" y="143" font-size="13" fill="currentColor">b</text><text x="280" y="40" text-anchor="middle" font-size="13" fill="#278b68">f′(c) = 0</text><text x="450" y="166" font-size="12" fill="currentColor">x</text><text x="73" y="20" font-size="12" fill="currentColor">y</text></svg>`,
    steps: ["State the three conditions: continuity on [a,b], differentiability on (a,b), and f(a) = f(b).", "Write the conclusion: at least one c in (a,b) exists such that f′(c) = 0.", "Choose the given function and verify continuity and differentiability.", "Calculate f(a) and f(b) and show they are equal.", "Differentiate, solve f′(c) = 0, and confirm c lies inside (a,b)."]
  },
  {
    branch: "CSE", semester: "2", subject: "Mathematics-II", code: "BT-202",
    question: "Solve a first-order linear differential equation using the standard method.",
    diagram: `<div class="formula-visual"><span>Standard form</span><strong>dy/dx + P(x)y = Q(x)</strong><span>Integrating factor</span><strong>IF = e<sup>∫P(x)dx</sup></strong><span>Solution</span><strong>y × IF = ∫Q(x) × IF dx + C</strong></div>`,
    steps: ["Arrange the equation in standard form: dy/dx + Py = Q.", "Identify P and Q clearly.", "Find the integrating factor: IF = e to the power ∫P dx.", "Multiply the complete equation by the integrating factor.", "Integrate both sides, add the constant C, and write the final solution."]
  },
  {
    branch: "AIML", semester: "2", subject: "Basic Mechanical Engineering", code: "BT-203",
    question: "State and derive Bernoulli's Equation for incompressible fluid flow.",
    diagram: `<svg viewBox="0 0 520 190" role="img" aria-label="Fluid flowing through a horizontal pipe with a narrow middle section"><path d="M35 48 H150 L235 82 H320 L405 48 H485 V142 H405 L320 108 H235 L150 142 H35 Z" fill="#e9e5ff" stroke="#7258df" stroke-width="3"/><path d="M60 95 H450" stroke="#278b68" stroke-width="3" stroke-dasharray="9 7"/><path d="M440 87 l14 8 -14 8" fill="none" stroke="#278b68" stroke-width="3"/><text x="95" y="32" font-size="13" fill="currentColor">Section 1</text><text x="255" y="70" text-anchor="middle" font-size="13" fill="currentColor">Section 2</text><text x="425" y="32" font-size="13" fill="currentColor">Flow</text><text x="260" y="175" text-anchor="middle" font-size="14" fill="currentColor">P/ρg + v²/2g + z = constant</text></svg>`,
    steps: ["State assumptions: steady, incompressible and non-viscous flow along a streamline.", "Explain pressure head, velocity head and datum head.", "Apply conservation of energy between sections 1 and 2.", "Write Bernoulli's equation: P/ρg + v²/2g + z = constant.", "Draw a labelled pipe diagram and explain one practical application."]
  }
];

const branchSelect = document.getElementById("branchSelect");
const semesterSelect = document.getElementById("semesterSelect");
const selectionNote = document.getElementById("selectionNote");
const detailPanel = document.getElementById("detailPanel");
const detailTitle = document.getElementById("detailTitle");
const detailIntro = document.getElementById("detailIntro");
const detailContent = document.getElementById("detailContent");
const detailEyebrow = document.getElementById("detailEyebrow");

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function safeExternalURL(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" ? parsed.href : "#";
  } catch {
    return "#";
  }
}
function linkCard(item, label, cta) {
  const url = safeExternalURL(item.url);
  return `<a class="link-card" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">
    <span class="link-code">${escapeHTML(label)}</span><b>${escapeHTML(item.title)}</b><span class="link-cta">${escapeHTML(cta)} <span aria-hidden="true">↗</span></span></a>`;
}
function currentPath() {
  return `${branchSelect.value} · ${semesterSelect.value === "1" ? "1st" : "2nd"} Semester`;
}
function updateSelection() {
  selectionNote.textContent = `Showing ${currentPath()} resources`;
  detailPanel.hidden = true;
}
branchSelect.addEventListener("change", updateSelection);
semesterSelect.addEventListener("change", updateSelection);

function showImportantQuestions() {
  const branch = branchSelect.value;
  const semester = semesterSelect.value;
  const subjects = Object.entries(IMPORTANT_QUESTIONS).filter(([, subject]) => subject.mappings ? subject.mappings.some(mapping => mapping.branch === branch && mapping.semester === semester) : subject.branch === branch && subject.semester === semester);
  detailTitle.textContent = "Unit-wise Important Questions";
  detailEyebrow.textContent = "PASS-FOCUSED REVISION";
  detailIntro.innerHTML = `<div class="pass-note"><strong>PASS-FOCUSED REVISION LIST</strong><br>These questions are for revision guidance only. They are not guaranteed exam questions or a guarantee of passing. For better marks, study the complete syllabus as well.</div>`;
  if (!subjects.length) {
    detailContent.innerHTML = `<div class="empty-state">No question set is available for this selection yet.</div>`;
    return;
  }
  detailContent.innerHTML = `<div class="subject-list">${subjects.map(([code, subject], index) => `
    <details class="subject-accordion" ${index === 0 ? "open" : ""}>
      <summary><span><b>${escapeHTML(subject.name)}</b><small>${escapeHTML(code)} · ${subject.units.length} Units</small></span><span class="accordion-mark" aria-hidden="true">＋</span></summary>
      <div class="unit-list">${subject.units.map(([unit, questions], i) => `
        <details class="unit-accordion">
          <summary><b>Unit ${i + 1}: ${escapeHTML(unit)}</b><span>${questions.length} Questions　＋</span></summary>
          <ol>${questions.map(question => `<li>${escapeHTML(question)}</li>`).join("")}</ol>
        </details>`).join("")}</div>
    </details>`).join("")}</div>`;
}

function showExamGuide() {
  const branch = branchSelect.value;
  const semester = semesterSelect.value;
  const examples = EXAM_EXAMPLES.filter(example => example.branch === branch && example.semester === semester);
  detailTitle.textContent = "7-Mark Exam Writing Guide";
  detailEyebrow.textContent = "EXAM FORMAT + EXAMPLES";
  detailIntro.textContent = `A practical answer-writing structure for ${currentPath()}. Marks and required depth depend on the actual question and official marking scheme.`;
  const structure = `<div class="answer-structure"><h3>Recommended answer structure</h3><ol><li><b>Introduction / Definition</b><span>Topic ka short introduction aur correct definition likho.</span></li><li><b>Main explanation</b><span>Headings aur numbered points mein concept explain karo.</span></li><li><b>Diagram / Formula</b><span>Jahan relevant ho, neat labelled diagram ya formula do.</span></li><li><b>Example / Application</b><span>Ek relevant example, numerical ya practical use add karo.</span></li><li><b>Conclusion</b><span>2–3 lines mein main result ya concept summarise karo.</span></li></ol></div>`;
  const sampleCards = examples.map(example => `<article class="example-card"><div class="example-top"><span>${escapeHTML(example.code)}</span><small>${escapeHTML(example.subject)}</small></div><h3>${escapeHTML(example.question)}</h3><div class="example-diagram">${example.diagram}</div><h4>Answer mein ye points cover karo</h4><ol>${example.steps.map(step => `<li>${escapeHTML(step)}</li>`).join("")}</ol></article>`).join("");
  detailContent.innerHTML = `${structure}<div class="examples-heading"><h3>Subject-wise sample answers</h3><p>Use these as answer outlines; practise the complete derivation or numerical yourself.</p></div><div class="example-grid">${sampleCards || `<div class="empty-state">Is branch aur semester ke sample examples jaldi add kiye jayenge. Upar diya answer structure abhi use kar sakte ho.</div>`}</div><p class="marking-note">Important: Ye presentation guide hai, fixed marks distribution nahi. Answer ko question ke exact demand aur RGPV ke current paper pattern ke hisaab se likhna.</p>`;
}

function showSection(section) {
  const data = RESOURCE_DATA[section];
  if (!data && section !== "writing") return;
  if (section === "writing") {
    showExamGuide();
  } else if (section === "pyq") {
    const branch = branchSelect.value;
    const branchName = branchSelect.options[branchSelect.selectedIndex].text;
    const subjects = PYQ_LINKS[branch].filter(item => IMPORTANT_QUESTIONS[item.code]?.semester === semesterSelect.value);
    detailTitle.textContent = data.title;
    detailEyebrow.textContent = "PREVIOUS YEAR PAPERS";
    detailIntro.textContent = data.intro;
    detailContent.innerHTML = `<p class="link-note">${escapeHTML(branchName)} · ${semesterSelect.value === "1" ? "1st" : "2nd"} Semester</p><div class="link-grid">${subjects.map(item => linkCard({ title: item.subject, url: item.url }, item.code, "Open papers")).join("") || `<div class="empty-state">No PYQ link is available for this selection yet.</div>`}</div><p class="external-note">These are external study-resource pages, not official RGPV pages. Check the paper year and scheme before using a paper for practice.</p>`;
  } else if (section === "syllabus") {
    detailTitle.textContent = data.title;
    detailEyebrow.textContent = "SYLLABUS REFERENCE";
    detailIntro.textContent = data.intro;
    detailContent.innerHTML = `<div class="link-grid link-grid-single">${linkCard({ title: SYLLABUS_LINK.text, url: SYLLABUS_LINK.url }, SYLLABUS_LINK.tag, "Open syllabus")}</div><p class="external-note">The linked page is a third-party reference and includes first-year subjects. Verify the current applicable syllabus and scheme through the university before exam preparation.</p>`;
  } else if (section === "important") {
    showImportantQuestions();
  } else {
    detailTitle.textContent = data.title;
    detailEyebrow.textContent = "TEACHER RECOMMENDATIONS";
    detailIntro.textContent = data.intro;
    detailContent.innerHTML = `<div class="empty-state"><strong>Coming soon</strong>${escapeHTML(data.empty)}<br><br><b>Selected:</b> ${escapeHTML(currentPath())}</div>`;
  }
  detailPanel.hidden = false;
  detailPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.querySelectorAll("[data-open]").forEach(button => button.addEventListener("click", () => showSection(button.dataset.open)));
document.getElementById("closeDetail").addEventListener("click", () => { detailPanel.hidden = true; });
document.getElementById("year").textContent = new Date().getFullYear();
