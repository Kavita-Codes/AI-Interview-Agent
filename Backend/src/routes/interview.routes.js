import express from "express";
import isAuth from "../middleware/isAuth.js";
import { upload } from "../middleware/multer.js";
import {
  generateQuestions,
  getInterviewById,
  getInterviewHistory,
  parseResume,
  submitAnswers,
} from "../controllers/interview.controller.js";

const interviewRouter = express.Router();

interviewRouter.post("/resume", isAuth, upload.single("resume"), parseResume);
interviewRouter.post("/generate", isAuth, generateQuestions);
interviewRouter.get("/history", isAuth, getInterviewHistory);
interviewRouter.post("/:id/submit", isAuth, submitAnswers);
interviewRouter.get("/:id", isAuth, getInterviewById);

export default interviewRouter;
