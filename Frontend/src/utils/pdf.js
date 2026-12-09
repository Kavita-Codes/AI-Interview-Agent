import { jsPDF } from "jspdf";

const GREEN = [46, 125, 50];
const LIGHT_GREEN = [232, 245, 233];
const DARK = [31, 41, 55];
const GRAY = [107, 114, 128];

const MARGIN = 48;
const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;

const toBlobUrl = (doc) => URL.createObjectURL(doc.output("blob"));

const savePdf = (doc, filename) => {
  let url;
  try {
    url = toBlobUrl(doc);
  } catch (error) {
    console.error("PDF generation failed:", error);
    return;
  }

  try {
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    window.setTimeout(() => {
      if (link.parentNode) link.parentNode.removeChild(link);
      URL.revokeObjectURL(url);
    }, 15000);
  } catch (error) {
    console.error("PDF download failed, opening in a new tab instead:", error);
    window.open(url, "_blank");
  }
};

const openPdfInNewTab = (doc) => {
  try {
    const url = toBlobUrl(doc);
    const tab = window.open(url, "_blank");
    if (!tab) {
      window.location.assign(url);
      return;
    }
    window.setTimeout(() => URL.revokeObjectURL(url), 60000);
  } catch (error) {
    console.error("PDF preview failed:", error);
  }
};

const formatDate = (value) => {
  const date = value ? new Date(value) : new Date();
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const addHeader = (doc, subtitle) => {
  doc.setFillColor(...GREEN);
  doc.rect(0, 0, PAGE_WIDTH, 84, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("AceRound", MARGIN, 42);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text(subtitle, MARGIN, 64);
  doc.setTextColor(...DARK);
  return 116;
};

const addMetaRow = (doc, y, label, value) => {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...GRAY);
  doc.text(`${label}`, MARGIN, y);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...DARK);
  doc.text(String(value || "-"), MARGIN + 110, y);
  return y + 18;
};

const addSectionTitle = (doc, y, title) => {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(...GREEN);
  doc.text(title, MARGIN, y);
  doc.setDrawColor(...LIGHT_GREEN);
  doc.setLineWidth(1.5);
  doc.line(MARGIN, y + 6, PAGE_WIDTH - MARGIN, y + 6);
  return y + 26;
};

const addParagraph = (doc, y, text, options = {}) => {
  const { size = 10.5, color = DARK, lineHeight = 15 } = options;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(size);
  doc.setTextColor(...color);
  const lines = doc.splitTextToSize(text || "-", CONTENT_WIDTH);
  lines.forEach((line) => {
    if (y > PAGE_HEIGHT - MARGIN) {
      doc.addPage();
      y = MARGIN;
    }
    doc.text(line, MARGIN, y);
    y += lineHeight;
  });
  return y;
};

const addLabel = (doc, y, label, text, options = {}) => {
  const { size = 10, color = DARK, labelColor = GRAY } = options;
  if (y > PAGE_HEIGHT - MARGIN) {
    doc.addPage();
    y = MARGIN;
  }
  doc.setFont("helvetica", "bold");
  doc.setFontSize(size);
  doc.setTextColor(...labelColor);
  doc.text(label, MARGIN, y);
  y += 14;
  return addParagraph(doc, y, text, { color, size });
};

const addBullets = (doc, y, items) => {
  if (!items || !items.length) {
    return addParagraph(doc, y, "None", { color: GRAY });
  }
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(...DARK);
  items.forEach((item) => {
    const lines = doc.splitTextToSize(`\u2022  ${item}`, CONTENT_WIDTH);
    lines.forEach((line) => {
      if (y > PAGE_HEIGHT - MARGIN) {
        doc.addPage();
        y = MARGIN;
      }
      doc.text(line, MARGIN, y);
      y += 15;
    });
    y += 3;
  });
  return y + 6;
};

const renderReportPdf = (interview) => {
  const { report, questions = [] } = interview;
  const doc = new jsPDF({ unit: "pt", format: "a4" });

  let y = addHeader(doc, "AI Interview Performance Report");

  y = addMetaRow(doc, y, "Role", interview.role);
  y = addMetaRow(doc, y, "Experience", interview.experience);
  y = addMetaRow(doc, y, "Company preset", interview.company);
  y = addMetaRow(doc, y, "Round", interview.roundType);
  y = addMetaRow(doc, y, "Date", formatDate(interview.createdAt));
  y += 8;

  doc.setFillColor(...LIGHT_GREEN);
  doc.roundedRect(MARGIN, y, CONTENT_WIDTH, 62, 8, 8, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(...DARK);
  doc.text("Overall Score", MARGIN + 18, y + 26);
  doc.setFontSize(30);
  doc.setTextColor(...GREEN);
  doc.text(`${report?.overallScore ?? 0}/100`, MARGIN + 18, y + 52);
  y += 84;

  y = addSectionTitle(doc, y, "Skill Breakdown");
  const skills = [
    ["Technical", report?.skills?.technical],
    ["Communication", report?.skills?.communication],
    ["Confidence", report?.skills?.confidence],
    ["Problem Solving", report?.skills?.problemSolving],
    ["Clarity", report?.skills?.clarity],
  ];
  skills.forEach(([label, value]) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10.5);
    doc.setTextColor(...DARK);
    doc.text(label, MARGIN, y);
    doc.setFillColor(...LIGHT_GREEN);
    doc.roundedRect(MARGIN + 130, y - 9, 300, 12, 3, 3, "F");
    doc.setFillColor(...GREEN);
    doc.roundedRect(
      MARGIN + 130,
      y - 9,
      Math.max(6, (Number(value || 0) / 100) * 300),
      12,
      3,
      3,
      "F"
    );
    doc.setFont("helvetica", "bold");
    doc.text(`${value ?? 0}`, MARGIN + 440, y);
    y += 22;
  });
  y += 10;

  y = addSectionTitle(doc, y, "Strengths");
  y = addBullets(doc, y, report?.strengths);

  y = addSectionTitle(doc, y, "Areas To Improve");
  y = addBullets(doc, y, report?.weaknesses);

  y = addSectionTitle(doc, y, "Suggestions");
  y = addBullets(doc, y, report?.suggestions);

  if (report?.summary) {
    y = addSectionTitle(doc, y, "Summary");
    y = addParagraph(doc, y, report.summary);
    y += 8;
  }

  y = addSectionTitle(doc, y, "Question Review");
  questions.forEach((question, index) => {
    if (y > PAGE_HEIGHT - 150) {
      doc.addPage();
      y = MARGIN;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...DARK);
    const qLines = doc.splitTextToSize(
      `Q${index + 1}. ${question.question}`,
      CONTENT_WIDTH
    );
    qLines.forEach((line) => {
      doc.text(line, MARGIN, y);
      y += 15;
    });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(...GRAY);
    doc.text(`Score: ${question.score ?? 0}/100`, MARGIN, y);
    y += 18;

    y = addLabel(doc, y, "Your answer:", question.userAnswer || "Not answered.", {
      color: GRAY,
    });

    if (question.feedback) {
      y = addLabel(doc, y, "Feedback:", question.feedback, { color: GRAY });
    }

    if (question.expectedAnswer) {
      y = addLabel(doc, y, "Ideal answer (what to say):", question.expectedAnswer, {
        color: DARK,
        labelColor: GREEN,
      });
    }

    y += 12;
  });

  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...GRAY);
    doc.text(
      `Generated by AceRound  |  Page ${i} of ${pageCount}`,
      MARGIN,
      PAGE_HEIGHT - 24
    );
  }

  return {
    doc,
    filename: `AceRound-Report-${interview.role || "interview"}.pdf`,
  };
};

export const downloadReportPdf = (interview) => {
  const { doc, filename } = renderReportPdf(interview);
  savePdf(doc, filename);
};

export const openReportPdf = (interview) => {
  const { doc } = renderReportPdf(interview);
  openPdfInNewTab(doc);
};

const renderQuestionsPdf = (interview) => {
  const { questions = [] } = interview;
  const doc = new jsPDF({ unit: "pt", format: "a4" });

  let y = addHeader(doc, "Interview Question Paper");

  y = addMetaRow(doc, y, "Role", interview.role);
  y = addMetaRow(doc, y, "Experience", interview.experience);
  y = addMetaRow(doc, y, "Company preset", interview.company);
  y = addMetaRow(doc, y, "Round", interview.roundType);
  y = addMetaRow(doc, y, "Questions", questions.length);
  y += 10;

  questions.forEach((question, index) => {
    if (y > PAGE_HEIGHT - 130) {
      doc.addPage();
      y = MARGIN;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11.5);
    doc.setTextColor(...DARK);
    const qLines = doc.splitTextToSize(
      `Q${index + 1}. ${question.question}`,
      CONTENT_WIDTH
    );
    qLines.forEach((line) => {
      doc.text(line, MARGIN, y);
      y += 16;
    });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(...GREEN);
    doc.text(
      `${question.category || "General"}  |  ${question.difficulty || "Medium"}`,
      MARGIN,
      y
    );
    y += 20;
    doc.setDrawColor(220, 220, 220);
    doc.setLineWidth(0.8);
    for (let line = 0; line < 3; line++) {
      doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y);
      y += 18;
    }
    y += 16;
  });

  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...GRAY);
    doc.text(
      `Generated by AceRound  |  Page ${i} of ${pageCount}`,
      MARGIN,
      PAGE_HEIGHT - 24
    );
  }

  return {
    doc,
    filename: `AceRound-Questions-${interview.role || "interview"}.pdf`,
  };
};

export const downloadQuestionsPdf = (interview) => {
  const { doc, filename } = renderQuestionsPdf(interview);
  savePdf(doc, filename);
};

export const openQuestionsPdf = (interview) => {
  const { doc } = renderQuestionsPdf(interview);
  openPdfInNewTab(doc);
};
