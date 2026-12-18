// Génère les 5 modèles de CV Word en anglais (US Letter) de cvlibre.com/en/resume-template-word/ (18 déc 2026, Jeremy).
// Usage : NODE_PATH=<dossier node_modules avec docx> node tools/en/word_templates.js <dossier de sortie>
const fs = require("fs"), path = require("path");
const D = require("docx");
const { Document, Packer, Paragraph, TextRun, AlignmentType, BorderStyle, Table, TableRow, TableCell, WidthType, ShadingType, LevelFormat } = D;
const OUT = process.argv[2] || "en/resume-template-word";
const PAGE = { size: { width: 12240, height: 15840 }, margin: { top: 900, bottom: 900, left: 1000, right: 1000 } };
const F = "Calibri";

const r = (text, o = {}) => new TextRun({ text, font: o.font || F, size: o.size || 21, bold: o.bold, italics: o.italics, color: o.color });
const p = (runs, o = {}) => new Paragraph({ children: Array.isArray(runs) ? runs : [runs], alignment: o.align, spacing: { before: o.before || 0, after: o.after == null ? 60 : o.after }, border: o.border, shading: o.shading, numbering: o.bullet ? { reference: "dots", level: 0 } : undefined, indent: o.indent });
const bullet = (txt, color) => p(r(txt, { color }), { bullet: true, after: 30 });
const NUM = { config: [{ reference: "dots", levels: [{ level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 240 } } } }] }] };

function head(txt, acc, style) {
  if (style === "band") return p(r(txt.toUpperCase(), { bold: true, size: 22, color: acc }), { before: 220, after: 80, border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: acc, space: 2 } } });
  if (style === "plain") return p(r(txt.toUpperCase(), { bold: true, size: 22, color: "111111" }), { before: 220, after: 80, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "333333", space: 2 } } });
  return p(r(txt, { bold: true, size: 24, color: acc }), { before: 220, after: 80 });
}
function job(role, co, dates, items, acc) {
  return [
    p([r(role, { bold: true }), r("  |  " + co)], { after: 20 }),
    p(r(dates, { italics: true, size: 19, color: "666666" }), { after: 40 }),
    ...items.map((x) => bullet(x)),
  ];
}
const JOB1 = ["[Job Title]", "[Company Name], [City, ST]", "[Month Year] - Present", ["[Start with an action verb and add a result, for example: Served 80+ customers per shift with a 98% satisfaction score]", "[Describe a responsibility and its impact, for example: Trained 4 new team members on store procedures]", "[Add a tool, a skill or a number that matches the job posting]"]];
const JOB2 = ["[Job Title]", "[Company Name], [City, ST]", "[Month Year] - [Month Year]", ["[Achievement with a number, for example: Cut order errors by 20% by double-checking tickets]", "[Responsibility that matches the job you want]"]];
const EDU = ["[Degree or Diploma, for example: Associate of Applied Science in Business]", "[School Name], [City, ST]", "[Year] or Expected [Month Year]"];

function contact(align, color) { return p(r("[City, ST]  |  [Phone]  |  [Email]  |  [LinkedIn URL]", { size: 19, color: color || "444444" }), { align, after: 120 }); }
function common(acc, style, skillsFirst) {
  const c = [];
  c.push(head("Professional Summary", acc, style));
  c.push(p(r("[2 or 3 sentences: your job title, years of experience, your strongest skills and the kind of role you want. Example: Customer service representative with 4 years of experience in phone and chat support, known for solving problems on the first contact.]")));
  if (skillsFirst) { c.push(head("Key Skills", acc, style)); c.push(p(r("[Skill 1]  \u2022  [Skill 2]  \u2022  [Skill 3]  \u2022  [Software or tool]  \u2022  [Certification]  \u2022  [Language]"))); }
  c.push(head("Work Experience", acc, style));
  c.push(...job(...JOB1, acc), ...job(...JOB2, acc));
  c.push(head("Education", acc, style));
  c.push(p(r(EDU[0], { bold: true }), { after: 20 }), p(r(EDU[1] + "  |  " + EDU[2], { size: 19, color: "666666" })));
  if (!skillsFirst) { c.push(head("Skills", acc, style)); c.push(p(r("[Skill 1], [Skill 2], [Skill 3], [Software or tool], [Language: Spanish, fluent]"))); }
  c.push(head("Certifications", acc, style));
  c.push(bullet("[Certification name], [Issuing organization], [Year]"));
  return c;
}

const T = {
  classic() {
    const c = [p(r("[YOUR NAME]", { bold: true, size: 44, color: "111111" }), { align: AlignmentType.CENTER, after: 20 }), p(r("[Target Job Title]", { size: 24, color: "333333" }), { align: AlignmentType.CENTER, after: 40 }), contact(AlignmentType.CENTER)];
    return c.concat(common("111111", "plain"));
  },
  modern() {
    const acc = "1F4FD8";
    const c = [p(r("[Your Name]", { bold: true, size: 48, color: acc }), { after: 20 }), p(r("[Target Job Title]", { bold: true, size: 24, color: "333333" }), { after: 40 }), contact(AlignmentType.LEFT)];
    return c.concat(common(acc, "band", true));
  },
  professional() {
    const acc = "1E3A8A", sh = { type: ShadingType.CLEAR, color: "auto", fill: acc };
    const c = [
      p(r("[YOUR NAME]", { bold: true, size: 44, color: "FFFFFF" }), { shading: sh, after: 0, indent: { left: 120, right: 120 } }),
      p(r("[Target Job Title]", { size: 24, color: "FFFFFF" }), { shading: sh, after: 0, indent: { left: 120, right: 120 } }),
      p(r("[City, ST]  |  [Phone]  |  [Email]  |  [LinkedIn URL]", { size: 19, color: "FFFFFF" }), { shading: sh, after: 160, indent: { left: 120, right: 120 } }),
    ];
    return c.concat(common(acc, "band"));
  },
  "two-column"() {
    const acc = "0F766E", fill = "E6F2F1";
    const L = [
      p(r("CONTACT", { bold: true, size: 20, color: acc }), { after: 60 }),
      ...["[Phone]", "[Email]", "[City, ST]", "[LinkedIn URL]"].map((x) => p(r(x, { size: 19 }), { after: 30 })),
      p(r("SKILLS", { bold: true, size: 20, color: acc }), { before: 200, after: 60 }),
      ...["[Skill 1]", "[Skill 2]", "[Skill 3]", "[Software or tool]", "[Skill 5]"].map((x) => bullet(x)),
      p(r("EDUCATION", { bold: true, size: 20, color: acc }), { before: 200, after: 60 }),
      p(r("[Degree or Diploma]", { bold: true, size: 19 }), { after: 20 }), p(r("[School Name]", { size: 19 }), { after: 20 }), p(r("[Year]", { size: 19, color: "666666" })),
      p(r("LANGUAGES", { bold: true, size: 20, color: acc }), { before: 200, after: 60 }),
      p(r("[English, native]", { size: 19 }), { after: 20 }), p(r("[Spanish, conversational]", { size: 19 })),
    ];
    const R = [
      p(r("[Your Name]", { bold: true, size: 44, color: acc }), { after: 20 }), p(r("[Target Job Title]", { bold: true, size: 24, color: "333333" }), { after: 120 }),
      head("Summary", acc, "band"),
      p(r("[2 or 3 sentences about your experience, your strongest skills and the role you want.]")),
      head("Work Experience", acc, "band"), ...job(...JOB1, acc), ...job(...JOB2, acc),
      head("Certifications", acc, "band"), bullet("[Certification name], [Issuing organization], [Year]"),
    ];
    const none = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" }, nb = { top: none, bottom: none, left: none, right: none };
    return [new Table({ width: { size: 10240, type: WidthType.DXA }, columnWidths: [3300, 6940], borders: { ...nb, insideHorizontal: none, insideVertical: none }, rows: [new TableRow({ children: [
      new TableCell({ width: { size: 3300, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, color: "auto", fill }, margins: { top: 200, bottom: 200, left: 200, right: 200 }, borders: nb, children: L }),
      new TableCell({ width: { size: 6940, type: WidthType.DXA }, margins: { top: 100, bottom: 100, left: 300, right: 100 }, borders: nb, children: R }),
    ] })] })];
  },
  "entry-level"() {
    const acc = "6D28D9";
    const c = [p(r("[Your Name]", { bold: true, size: 44, color: acc }), { after: 20 }), p(r("[Target Job Title or \"Seeking a part-time / entry-level role\"]", { size: 22, color: "333333" }), { after: 40 }), contact(AlignmentType.LEFT)];
    c.push(head("Objective", acc, "band"), p(r("[2 sentences: who you are (student, recent graduate), what you are good at and the role you want. Example: Recent high school graduate, reliable and friendly, looking for a cashier position with flexible hours.]")));
    c.push(head("Education", acc, "band"), p(r("[Diploma or Degree], [School Name], [City, ST]", { bold: true }), { after: 20 }), p(r("[Graduation year or Expected Month Year]  |  [GPA if 3.0 or higher]", { size: 19, color: "666666" }), { after: 40 }), bullet("[Relevant coursework, honors or clubs]"));
    c.push(head("Experience", acc, "band"), ...job("[Part-time Job, Internship or Summer Job]", "[Employer], [City, ST]", "[Month Year] - [Month Year]", ["[What you did, with a result, for example: Handled cash and card payments with no register errors]", "[A skill employers want: teamwork, punctuality, customer service]"], acc));
    c.push(head("Volunteering and Projects", acc, "band"), bullet("[Volunteer role or school project, organization, year: what you did]"), bullet("[Another activity that shows responsibility]"));
    c.push(head("Skills", acc, "band"), p(r("[Customer service], [Microsoft Office or Google Workspace], [Teamwork], [Language: Spanish, fluent]")));
    return c;
  },
};

fs.mkdirSync(OUT, { recursive: true });
(async () => {
  for (const [k, fn] of Object.entries(T)) {
    const doc = new Document({ creator: "CVLibre", title: "Resume template", numbering: NUM, styles: { default: { document: { run: { font: F, size: 21 } } } }, sections: [{ properties: { page: PAGE }, children: fn() }] });
    const f = path.join(OUT, "resume-template-" + k + ".docx");
    fs.writeFileSync(f, await Packer.toBuffer(doc));
    console.log("ok", f);
  }
})();
