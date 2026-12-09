import Interview from "../models/interview.model.js";
import User from "../models/user.model.js";
import { askAiJson } from "../services/openRouter.services.js";

const INTERVIEW_COST = 10;
const QUESTION_COUNTS = [10, 20, 30];
const DEFAULT_QUESTION_COUNT = 10;

const clampScore = (value) => {
  const num = Number(value);
  if (Number.isNaN(num)) return 0;
  return Math.max(0, Math.min(100, Math.round(num)));
};

const normalizeQuestionCount = (value) => {
  const num = Number(value);
  return QUESTION_COUNTS.includes(num) ? num : DEFAULT_QUESTION_COUNT;
};

const asStringArray = (value) => {
  if (!Array.isArray(value)) return [];
  return value.map((item) => String(item).trim()).filter(Boolean).slice(0, 6);
};

const normalizeDifficulty = (value) => {
  const text = String(value || "").toLowerCase();
  if (text.startsWith("easy")) return "Easy";
  if (text.startsWith("hard")) return "Hard";
  return "Medium";
};

const buildQuestionPrompt = ({
  role,
  experience,
  company,
  roundType,
  mode,
  resumeText,
  questionCount,
}) => {
  const lines = [
    `Role: ${role}`,
    `Experience level: ${experience}`,
    `Target company style: ${company || "General"}`,
    `Interview round: ${roundType || "Technical"}`,
    `Interview mode: ${mode || "Technical"}`,
  ];

  if (resumeText && resumeText.trim()) {
    lines.push(
      `Candidate resume summary: ${resumeText.trim().slice(0, 4000)}`
    );
  }

  return [
    `Generate exactly ${questionCount} interview questions for the candidate below.`,
    "Mix different difficulty levels. Include a couple of follow-up style questions.",
    "Do not repeat the same question. Cover different topics and skills." +
      (questionCount > 10
        ? " Keep the questions varied across the whole set."
        : ""),
    "If a resume summary is provided, include at least two questions that dig into the candidate's real projects and skills.",
    "",
    ...lines,
    "",
    'Respond ONLY with JSON in this exact shape:',
    '{"questions":[{"question":"...","category":"...","difficulty":"Easy|Medium|Hard","expectedAnswer":"..."}]}',
  ].join("\n");
};

const normalizeReport = (data, questions) => {
  const skills = data?.skills || {};
  const technical = clampScore(skills.technical ?? data?.technicalScore);
  const communication = clampScore(
    skills.communication ?? data?.communicationScore
  );
  const confidence = clampScore(skills.confidence ?? data?.confidenceScore);
  const problemSolving = clampScore(
    skills.problemSolving ?? data?.problemSolvingScore
  );
  const clarity = clampScore(skills.clarity ?? communication);

  const answeredCount = questions.filter((q) => q.userAnswer).length;
  const answeredRatio = questions.length
    ? answeredCount / questions.length
    : 0;
  const rawOverall = clampScore(data?.overallScore);
  const overall = rawOverall
    ? Math.round(rawOverall * 0.8 + answeredRatio * 100 * 0.2)
    : Math.round((technical + communication + confidence + problemSolving) / 4);

  return {
    overallScore: overall,
    technicalScore: technical,
    communicationScore: communication,
    confidenceScore: confidence,
    problemSolvingScore: problemSolving,
    skills: { technical, communication, confidence, problemSolving, clarity },
    strengths: asStringArray(data?.strengths),
    weaknesses: asStringArray(data?.weaknesses),
    suggestions: asStringArray(data?.suggestions),
    summary: String(data?.summary || "").trim(),
  };
};

const buildEvaluationPrompt = (payload) =>
  [
    "You are a senior interview coach. Evaluate the candidate's answers.",
    "Score each dimension from 0 to 100. Be fair but rigorous.",
    "Reward specific, structured answers; penalise vague or empty ones.",
    "",
    `Questions and answers: ${JSON.stringify(payload)}`,
    "",
    "Respond ONLY with JSON in this exact shape:",
    '{"overallScore":0,"technicalScore":0,"communicationScore":0,"confidenceScore":0,"problemSolvingScore":0,"skills":{"technical":0,"communication":0,"confidence":0,"problemSolving":0,"clarity":0},"strengths":["..."],"weaknesses":["..."],"suggestions":["..."],"summary":"...","questionFeedback":[{"index":0,"score":0,"feedback":"..."}]}',
  ].join("\n");

export const extractPdfText = async (buffer) => {
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const data = new Uint8Array(buffer);
  const doc = await pdfjs.getDocument({
    data,
    useSystemFonts: true,
    isEvalSupported: false,
    disableFontFace: true,
  }).promise;

  let text = "";
  for (let pageNumber = 1; pageNumber <= doc.numPages; pageNumber++) {
    const page = await doc.getPage(pageNumber);
    const content = await page.getTextContent();
    text += content.items.map((item) => item.str).join(" ") + "\n";
  }

  return text.replace(/\s+/g, " ").trim();
};

export const parseResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please upload a PDF resume" });
    }

    const text = await extractPdfText(req.file.buffer);

    if (!text || text.length < 20) {
      return res.status(422).json({
        message:
          "Could not read text from this PDF. Try a text-based PDF or paste your resume manually.",
      });
    }

    return res.status(200).json({
      text: text.slice(0, 6000),
      characters: text.length,
    });
  } catch (error) {
    console.error("Resume parse error:", error.message);
    return res.status(500).json({
      message: "Failed to parse resume. Please try again.",
    });
  }
};

export const generateQuestions = async (req, res) => {
  try {
    const {
      role,
      experience,
      company,
      roundType,
      mode,
      resumeText,
      questionCount,
    } = req.body;

    if (!role || !experience) {
      return res.status(400).json({
        message: "Role and experience level are required",
      });
    }

    const total = normalizeQuestionCount(questionCount);

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.credits < INTERVIEW_COST) {
      return res.status(403).json({
        message: "Not enough credits. Please recharge to continue.",
      });
    }

    const data = await askAiJson([
      {
        role: "system",
        content:
          "You are an expert technical interviewer who crafts realistic, role-specific interview questions. You always reply with valid JSON only.",
      },
      {
        role: "user",
        content: buildQuestionPrompt({
          role,
          experience,
          company,
          roundType,
          mode,
          resumeText,
          questionCount: total,
        }),
      },
    ]);

    const rawQuestions = Array.isArray(data)
      ? data
      : Array.isArray(data?.questions)
        ? data.questions
        : [];

    const questions = rawQuestions
      .map((item) => ({
        question: String(item?.question || "").trim(),
        category: String(item?.category || "General").trim(),
        difficulty: normalizeDifficulty(item?.difficulty),
        expectedAnswer: String(
          item?.expectedAnswer || item?.answer || ""
        ).trim(),
      }))
      .filter((item) => item.question)
      .slice(0, total);

    if (!questions.length) {
      return res.status(502).json({
        message: "AI could not generate questions. Please try again.",
      });
    }

    const interview = await Interview.create({
      user: user._id,
      role: String(role).trim(),
      experience: String(experience).trim(),
      company: String(company || "General").trim(),
      roundType: String(roundType || "Technical").trim(),
      mode: String(mode || "Technical").trim(),
      resumeText: resumeText ? String(resumeText).slice(0, 6000) : "",
      questions,
      status: "in-progress",
    });

    user.credits -= INTERVIEW_COST;
    await user.save();

    return res.status(201).json({
      interviewId: interview._id,
      role: interview.role,
      experience: interview.experience,
      company: interview.company,
      roundType: interview.roundType,
      mode: interview.mode,
      credits: user.credits,
      questions: interview.questions.map((q, index) => ({
        index,
        question: q.question,
        category: q.category,
        difficulty: q.difficulty,
      })),
    });
  } catch (error) {
    console.error("Generate questions error:", error.message);
    return res.status(500).json({
      message: "Failed to generate questions. Please try again.",
    });
  }
};

export const submitAnswers = async (req, res) => {
  try {
    const { answers } = req.body;

    const interview = await Interview.findOne({
      _id: req.params.id,
      user: req.userId,
    });

    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    const answerList = Array.isArray(answers) ? answers : [];

    interview.questions.forEach((question, index) => {
      const match = answerList.find((item) => Number(item?.index) === index);
      question.userAnswer = match?.answer ? String(match.answer).trim() : "";
    });

    const payload = interview.questions.map((question, index) => ({
      index,
      question: question.question,
      expectedAnswer: question.expectedAnswer,
      userAnswer: question.userAnswer,
    }));

    const rawReport = await askAiJson([
      {
        role: "system",
        content:
          "You are a strict but constructive interview evaluator. You always reply with valid JSON only.",
      },
      { role: "user", content: buildEvaluationPrompt(payload) },
    ]);

    const report = normalizeReport(rawReport, interview.questions);

    const feedbackList = Array.isArray(rawReport?.questionFeedback)
      ? rawReport.questionFeedback
      : [];

    interview.questions.forEach((question, index) => {
      const match = feedbackList.find(
        (item) => Number(item?.index) === index
      );
      question.score = clampScore(match?.score);
      question.feedback = String(match?.feedback || "").trim();
    });

    interview.report = report;
    interview.status = "completed";
    await interview.save();

    return res.status(200).json({ interview });
  } catch (error) {
    console.error("Submit answers error:", error.message);
    return res.status(500).json({
      message: "Failed to evaluate the interview. Please try again.",
    });
  }
};

export const getInterviewHistory = async (req, res) => {
  try {
    const interviews = await Interview.find({ user: req.userId })
      .sort({ createdAt: -1 })
      .select(
        "role experience company roundType status createdAt report.overallScore"
      )
      .lean();

    return res.status(200).json({ interviews });
  } catch (error) {
    console.error("History error:", error.message);
    return res.status(500).json({ message: "Failed to load history" });
  }
};

export const getInterviewById = async (req, res) => {
  try {
    const interview = await Interview.findOne({
      _id: req.params.id,
      user: req.userId,
    });

    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    return res.status(200).json({ interview });
  } catch (error) {
    console.error("Get interview error:", error.message);
    return res.status(500).json({ message: "Failed to load interview" });
  }
};
