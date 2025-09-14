import React from "react";
import ImageRecognition from "../reusableComponents/ImageRecognition";
import AIAssistant from "../reusableComponents/AIAssistant";

const Dashboard = () => {
  return (
    <div className="min-h-[calc(100vh-150px)] sm:px-4">
      {/* Main container with centering */}
      <div className="w-full sm:max-w-5xl mx-auto px-0">
        {/* Image Recognition Section */}
        <ImageRecognition />

        {/* PashuPechan AI Assistant */}
        <div className="mt-4 sm:mt-8 mb-2 sm:mb-4 w-full">
          <AIAssistant />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
