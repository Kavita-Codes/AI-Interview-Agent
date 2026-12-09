import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Step1 from "../components/Step1";
import Step2 from "../components/Step2";
import Step3 from "../components/Step3";

const InterviewPage = () => {
  const [step, setStep] = useState(1);
  const [interviewData, setInterviewData] = useState(null);

  const restart = () => {
    setInterviewData(null);
    setStep(1);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="flex-1">
        {step === 1 && (
          <Step1
            onStart={(data) => {
              setInterviewData(data);
              setStep(2);
            }}
          />
        )}

        {step === 2 && (
          <Step2
            interviewData={interviewData}
            onFinish={(interview) => {
              setInterviewData(interview);
              setStep(3);
            }}
          />
        )}

        {step === 3 && <Step3 report={interviewData} onRestart={restart} />}
      </div>

      {step === 1 && <Footer />}
    </div>
  );
};

export default InterviewPage;
