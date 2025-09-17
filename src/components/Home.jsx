import React from "react";
import { Link } from "react-router-dom";
import {
  FaCamera,
  FaBrain,
  FaCheckCircle,
  FaRobot,
  FaCloudSun,
  FaPlug,
  FaMobile,
  FaWifi,
  FaBook,
  FaDatabase,
  FaUserCog,
  FaChartLine,
  FaDollarSign,
  FaEye,
  FaSearch,
  FaChartBar,
  FaPlay,
  FaQuestionCircle,
  FaClipboardList,
  FaGlobeAmericas,
  FaNetworkWired,
  FaComments,
  FaSyncAlt,
  FaCog,
  FaLeaf,
  FaHeart,
  FaShieldAlt,
  FaLightbulb,
  FaTachometerAlt,
  FaHandsHelping,
  FaLayerGroup,
  FaTint,
  FaMapMarkerAlt,
  FaStethoscope,
  FaShekelSign,
  FaGraduationCap,
  FaGlobeEurope,
} from "react-icons/fa";

const Home = () => {
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-blue-50 w-full overflow-x-hidden"
      style={{
        backgroundImage:
          "url('https://www.transparenttextures.com/patterns/clean-gray-paper.png')",
      }}
    >
      {/* Hero Section */}
      <section className="relative py-8 md:py-16 lg:py-14 px-4 w-full max-w-7xl mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-[#3A6A3B] mb-4 md:mb-6 leading-tight px-2">
            Accurate Breed Identification is Now as{" "}
            <span className="text-[#9C7F60]">Simple as a Snapshot</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 mb-6 md:mb-8 max-w-4xl mx-auto leading-relaxed px-4">
            First-of-its-kind offline + online hybrid AI system for cattle &
            buffalo breed identification, designed to seamlessly integrate with
            the Bharat Pashudhan App and empower Field Level Workers with
            instant breed recognition, confidence scores, and comprehensive
            breed information.
          </p>

          {/* Mobile Mockup */}
          <div className="relative max-w-xs mx-auto mb-6 md:mb-8 px-4">
            <div className="bg-white rounded-xl p-6 shadow-[0_25px_60px_rgba(0,0,0,0.15)] hover:shadow-[0_35px_80px_rgba(0,0,0,0.18)] transition-all duration-300 border border-gray-200/50 backdrop-blur-sm">
              <div className="text-center mb-4">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-[#4A7C4B] rounded-full mx-auto mb-3 flex items-center justify-center">
                  <FaCamera className="text-white text-lg md:text-2xl" />
                </div>
                <p className="text-xs md:text-sm text-gray-600">
                  Camera Interface
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-2 md:p-4 mb-3 md:mb-4">
                <img
                  src="/Sahiwala.jpeg"
                  alt="Sahiwal cow"
                  className="w-full h-24 md:h-32 object-cover rounded-lg mb-2"
                />
              </div>
              <div className="bg-green-50 border border-[#4A7C4B]/20 rounded-lg p-3 mb-3">
                <p className="text-sm font-semibold text-[#3A6A3B] flex items-center">
                  <FaCheckCircle className="mr-2 text-green-600" />
                  Breed Identified: Sahiwal
                </p>
                <p className="text-xs text-gray-600">(87% Confidence)</p>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-2">
                <p className="text-xs text-gray-700 flex items-center">
                  <FaTint className="mr-2 text-[#4A7C4B]" />
                  High Milk Producer
                </p>
                <p className="text-xs text-gray-700 flex items-center">
                  <FaMapMarkerAlt className="mr-2 text-[#4A7C4B]" />
                  Punjab, Haryana
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-12 md:py-16 bg-white/70 backdrop-blur-sm border-y border-gray-100/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#3A6A3B] mb-4 px-2">
              Inaccurate Data is Hindering Our{" "}
              <span className="text-red-600">National Livestock Programs</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            <div className="text-center bg-white rounded-xl p-6 md:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.12)] hover:shadow-[0_35px_80px_rgba(0,0,0,0.15)] transition-all duration-300 border border-gray-100/50 backdrop-blur-sm">
              <div className="w-16 md:w-20 h-16 md:h-20 bg-red-100 rounded-full mx-auto mb-4 md:mb-6 flex items-center justify-center">
                <FaSearch className="text-red-600 text-2xl md:text-3xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Manual Errors in Rural Areas
              </h3>
              <p className="text-gray-600 leading-relaxed">
                With 50+ indigenous cattle and 19 buffalo breeds, manual
                identification by Field Level Workers becomes challenging,
                especially in low literacy and limited training environments.
              </p>
            </div>

            <div className="text-center bg-white rounded-xl p-8 shadow-[0_25px_60px_rgba(0,0,0,0.12)] hover:shadow-[0_35px_80px_rgba(0,0,0,0.15)] transition-all duration-300 border border-gray-100/50 backdrop-blur-sm">
              <div className="w-20 h-20 bg-red-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                <FaDatabase className="text-red-600 text-3xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Unreliable Data Collection
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Incorrect breed entries in the Bharat Pashudhan App lead to
                compromised national livestock databases, affecting research and
                policy decisions.
              </p>
            </div>

            <div className="text-center bg-white rounded-xl p-8 shadow-[0_25px_60px_rgba(0,0,0,0.12)] hover:shadow-[0_35px_80px_rgba(0,0,0,0.15)] transition-all duration-300 border border-gray-100/50 backdrop-blur-sm">
              <div className="w-20 h-20 bg-red-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                <FaChartBar className="text-red-600 text-3xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Impact on Livestock Programs
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Data inaccuracies hinder genetic research, disease control
                measures, breed conservation efforts, and evidence-based policy
                making for the dairy sector.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-white to-green-50/30 relative">
        <div className="absolute inset-0 bg-white/50 backdrop-blur-sm"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#3A6A3B] mb-4 md:mb-6 px-2">
              Introducing{" "}
              <span className="text-[#9C7F60]">Pashu Pehchan AI</span>: Clarity
              Through the Lens
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-5xl mx-auto leading-relaxed px-2">
              Our hybrid offline + online AI system provides instant breed
              detection with top-3 predictions and confidence scores. Beyond
              classification, it offers comprehensive breed information, "Ask a
              Doubt" support for FLWs, and continuously improves through
              feedback loops - making it the first combined breed recognition
              and knowledge support tool for Indian livestock.
            </p>
          </div>

          {/* Enhanced 4-Step Flow Chart */}
          <div className="flex flex-col lg:flex-row items-center justify-center space-y-4 lg:space-y-0 lg:space-x-4 max-w-7xl mx-auto px-2">
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] text-center hover:shadow-xl transition-shadow duration-300 flex-1 max-w-xs w-full border border-gray-100">
              <FaCamera className="text-[#4A7C4B] text-3xl md:text-5xl mx-auto mb-3" />
              <p className="font-semibold text-base md:text-lg">
                Photo Capture
              </p>
              <p className="text-xs md:text-sm text-gray-600 mt-2">
                FLW captures animal image
              </p>
            </div>

            <div className="text-[#4A7C4B] text-xl lg:text-3xl transform lg:rotate-0 rotate-90">
              →
            </div>

            <div className="bg-white rounded-xl p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] text-center hover:shadow-xl transition-shadow duration-300 flex-1 max-w-xs border border-gray-100">
              <FaBrain className="text-[#4A7C4B] text-5xl mx-auto mb-3" />
              <p className="font-semibold text-lg">AI Breed Detection</p>
              <p className="text-sm text-gray-600 mt-2">
                Top-3 predictions with confidence
              </p>
            </div>

            <div className="text-[#4A7C4B] text-2xl lg:text-3xl transform lg:rotate-0 rotate-90">
              →
            </div>

            <div className="bg-white rounded-xl p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] text-center hover:shadow-xl transition-shadow duration-300 flex-1 max-w-xs border border-gray-100">
              <FaClipboardList className="text-[#4A7C4B] text-5xl mx-auto mb-3" />
              <p className="font-semibold text-lg">Breed Info Shown</p>
              <p className="text-sm text-gray-600 mt-2">
                Milk yield, region, features
              </p>
            </div>

            <div className="text-[#4A7C4B] text-2xl lg:text-3xl transform lg:rotate-0 rotate-90">
              →
            </div>

            <div className="bg-white rounded-xl p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] text-center hover:shadow-xl transition-shadow duration-300 flex-1 max-w-xs border border-gray-100">
              <FaQuestionCircle className="text-[#4A7C4B] text-5xl mx-auto mb-3" />
              <p className="font-semibold text-lg">Ask Doubt + BPA Update</p>
              <p className="text-sm text-gray-600 mt-2">
                Query support & data saving
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#3A6A3B] mb-4">
              How Our <span className="text-[#9C7F60]">AI System Works</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              From capture to confirmation - a seamless 4-step process that
              works offline and online
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            <div className="text-center bg-white rounded-xl p-8 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="relative mb-6">
                <div className="w-24 h-24 bg-[#4A7C4B] rounded-full mx-auto flex items-center justify-center">
                  <FaCamera className="text-white text-3xl" />
                </div>
                <div className="absolute -top-2 -right-2 w-10 h-10 bg-[#9C7F60] text-white rounded-full flex items-center justify-center text-lg font-bold">
                  1
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                CAPTURE
              </h3>
              <p className="text-gray-600 leading-relaxed">
                FLW opens camera within BPA and captures animal photo with
                simple interface.
              </p>
            </div>

            <div className="text-center bg-white rounded-xl p-8 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="relative mb-6">
                <div className="w-24 h-24 bg-[#4A7C4B] rounded-full mx-auto flex items-center justify-center">
                  <FaBrain className="text-white text-3xl" />
                </div>
                <div className="absolute -top-2 -right-2 w-10 h-10 bg-[#9C7F60] text-white rounded-full flex items-center justify-center text-lg font-bold">
                  2
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                AI DETECTION
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Hybrid offline/online AI provides top-3 breed predictions with
                confidence percentages.
              </p>
            </div>

            <div className="text-center bg-white rounded-xl p-8 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="relative mb-6">
                <div className="w-24 h-24 bg-[#4A7C4B] rounded-full mx-auto flex items-center justify-center">
                  <FaClipboardList className="text-white text-3xl" />
                </div>
                <div className="absolute -top-2 -right-2 w-10 h-10 bg-[#9C7F60] text-white rounded-full flex items-center justify-center text-lg font-bold">
                  3
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                BREED INFO
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Display milk yield, geographical presence, key identifying
                features & breed descriptions.
              </p>
            </div>

            <div className="text-center bg-white rounded-xl p-8 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="relative mb-6">
                <div className="w-24 h-24 bg-[#4A7C4B] rounded-full mx-auto flex items-center justify-center">
                  <FaQuestionCircle className="text-white text-3xl" />
                </div>
                <div className="absolute -top-2 -right-2 w-10 h-10 bg-[#9C7F60] text-white rounded-full flex items-center justify-center text-lg font-bold">
                  4
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                ASK & SAVE
              </h3>
              <p className="text-gray-600 leading-relaxed">
                "Ask a Doubt" support for queries, FLW confirms breed, data
                saved to BPA with feedback loop.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Innovation & Uniqueness Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#3A6A3B] mb-4">
              Why We're{" "}
              <span className="text-[#9C7F60]">Uniquely Different</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              First-of-its-kind solution combining breed recognition with
              knowledge support and learning
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] hover:shadow-xl transition-shadow duration-300 text-center border border-gray-100">
              <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaNetworkWired className="text-[#4A7C4B] text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Hybrid Online/Offline
              </h3>
              <p className="text-gray-600">
                Works seamlessly in rural areas with poor connectivity using
                offline AI models.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] hover:shadow-xl transition-shadow duration-300 text-center border border-gray-100">
              <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaTachometerAlt className="text-[#4A7C4B] text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Top-3 Predictions
              </h3>
              <p className="text-gray-600">
                Confidence-based predictions minimize misclassification risks
                with multiple options.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] hover:shadow-xl transition-shadow duration-300 text-center border border-gray-100">
              <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaSyncAlt className="text-[#4A7C4B] text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Feedback Loop Learning
              </h3>
              <p className="text-gray-600">
                Every FLW correction improves model accuracy through continuous
                learning.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] hover:shadow-xl transition-shadow duration-300 text-center border border-gray-100">
              <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaGlobeAmericas className="text-[#4A7C4B] text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Localized for India
              </h3>
              <p className="text-gray-600">
                Specifically trained for Indian breeds and crossbreds with
                regional expertise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-16 bg-white/80 backdrop-blur-sm border-y border-gray-100/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#3A6A3B] mb-4">
              Complete{" "}
              <span className="text-[#9C7F60]">
                Breed Recognition Ecosystem
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Beyond just identification - comprehensive breed information,
              learning support, and intelligent assistance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="w-12 h-12 bg-[#4A7C4B] rounded-lg mb-4 flex items-center justify-center">
                <FaRobot className="text-white text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                AI-Powered Classification
              </h3>
              <p className="text-gray-600">
                Advanced TensorFlow/Keras models trained on vast India-specific
                livestock datasets.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="w-12 h-12 bg-[#4A7C4B] rounded-lg mb-4 flex items-center justify-center">
                <FaHeart className="text-white text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-[#3A6A3B] mb-2">
                Comprehensive Breed Info
              </h3>
              <p className="text-gray-600 flex items-center">
                <FaTint className="mr-2 text-[#4A7C4B]" />
                Milk production,{" "}
                <FaMapMarkerAlt className="mx-2 text-[#4A7C4B]" />
                geographic presence,{" "}
                <FaSearch className="mx-2 text-[#4A7C4B]" />
                identifying features for each breed.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="w-12 h-12 bg-[#4A7C4B] rounded-lg mb-4 flex items-center justify-center">
                <FaComments className="text-white text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-[#3A6A3B] mb-2">
                "Ask a Doubt" Support
              </h3>
              <p className="text-gray-600">
                Interactive query resolution with AI chatbot for FLW guidance
                and learning.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="w-12 h-12 bg-[#4A7C4B] rounded-lg mb-4 flex items-center justify-center">
                <FaNetworkWired className="text-white text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-[#3A6A3B] mb-2">
                Offline + Online Hybrid
              </h3>
              <p className="text-gray-600">
                Lightweight models work without internet, sync when connected
                for rural accessibility.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="w-12 h-12 bg-[#4A7C4B] rounded-lg mb-4 flex items-center justify-center">
                <FaHandsHelping className="text-white text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-[#3A6A3B] mb-2">
                Low Literacy Friendly
              </h3>
              <p className="text-gray-600">
                Intuitive interface designed for minimal training requirements
                in rural environments.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="w-12 h-12 bg-[#4A7C4B] rounded-lg mb-4 flex items-center justify-center">
                <FaPlug className="text-white text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-[#3A6A3B] mb-2">
                Seamless BPA Integration
              </h3>
              <p className="text-gray-600">
                Direct integration with Bharat Pashudhan App for instant data
                updating and sync.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#3A6A3B] mb-4">
              Complete{" "}
              <span className="text-[#9C7F60]">Development Methodology</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              End-to-end process flow from login to breed confirmation with
              integrated chatbot support
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-[#4A7C4B] text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  1
                </div>
                <h3 className="font-semibold text-[#3A6A3B]">FLW Login</h3>
              </div>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Frontend:</strong> React Login Page
                <br />
                <strong>Backend:</strong> Flask credential verification
                <br />
                <strong>Database:</strong> MongoDB Atlas Authentication
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-[#4A7C4B] text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  2
                </div>
                <h3 className="font-semibold text-[#3A6A3B]">
                  Dashboard Access
                </h3>
              </div>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Frontend:</strong> React Dashboard
                <br />
                <strong>Data:</strong> FLW profile & records from MongoDB
                <br />
                <strong>Features:</strong> Previous scan history
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-[#4A7C4B] text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  3
                </div>
                <h3 className="font-semibold text-[#3A6A3B]">Photo Capture</h3>
              </div>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Frontend:</strong> React Camera Module
                <br />
                <strong>Backend:</strong> Flask API receives image
                <br />
                <strong>Processing:</strong> Image preprocessing
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-[#9C7F60] text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  4
                </div>
                <h3 className="font-semibold text-[#3A6A3B]">
                  AI Breed Prediction
                </h3>
              </div>
              <p className="text-sm text-gray-600 mb-2">
                <strong>AI Model:</strong> TensorFlow/Keras via Flask
                <br />
                <strong>Output:</strong> Top-3 breeds + confidence %<br />
                <strong>Mode:</strong> Offline/Online hybrid
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-[#9C7F60] text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  5
                </div>
                <h3 className="font-semibold text-[#3A6A3B]">
                  Breed Information Display
                </h3>
              </div>
              <p className="text-sm text-gray-600 mb-2">
                <strong>UI:</strong> React displays milk yield, region, features
                <br />
                <strong>Database:</strong> Breed descriptions from MongoDB
                <br />
                <strong>Features:</strong> Visual breed characteristics
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-[#9C7F60] text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  6
                </div>
                <h3 className="font-semibold text-[#3A6A3B]">
                  Ask Doubt & Save
                </h3>
              </div>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Frontend:</strong> Query form in React
                <br />
                <strong>Backend:</strong> Flask API stores queries
                <br />
                <strong>AI:</strong> Chatbot answers + BPA integration
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section className="py-16 bg-white/70 backdrop-blur-sm border-y border-gray-100/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#3A6A3B] mb-4">
              Powered by Modern, Scalable{" "}
              <span className="text-[#9C7F60]">Technology</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center h-full">
              <div className="bg-white rounded-lg p-6 mb-4 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] border border-gray-100 h-full flex flex-col">
                <h3 className="text-lg font-semibold text-[#3A6A3B] mb-3">
                  Frontend
                </h3>
                <div className="space-y-2 flex-grow flex flex-col justify-center">
                  <span className="inline-block bg-green-100 text-[#3A6A3B] px-3 py-1 rounded-full text-sm">
                    React
                  </span>
                  <span className="inline-block bg-green-100 text-[#3A6A3B] px-3 py-1 rounded-full text-sm">
                    HTML/CSS/JS
                  </span>
                  <span className="inline-block bg-green-100 text-[#3A6A3B] px-3 py-1 rounded-full text-sm">
                    Mobile-First UI
                  </span>
                </div>
              </div>
            </div>

            <div className="text-center h-full">
              <div className="bg-white rounded-lg p-6 mb-4 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] border border-gray-100 h-full flex flex-col">
                <h3 className="text-lg font-semibold text-[#3A6A3B] mb-3">
                  Backend & API
                </h3>
                <div className="space-y-2 flex-grow flex flex-col justify-center">
                  <span className="inline-block bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm">
                    Python Flask
                  </span>
                  <span className="inline-block bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm">
                    REST APIs
                  </span>
                  <span className="inline-block bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm">
                    Image Processing
                  </span>
                </div>
              </div>
            </div>

            <div className="text-center h-full">
              <div className="bg-white rounded-lg p-6 mb-4 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] border border-gray-100 h-full flex flex-col">
                <h3 className="text-lg font-semibold text-[#3A6A3B] mb-3">
                  AI/ML & Data
                </h3>
                <div className="space-y-2 flex-grow flex flex-col justify-center">
                  <span className="inline-block bg-green-100 text-[#4A7C4B] px-3 py-1 rounded-full text-sm">
                    TensorFlow
                  </span>
                  <span className="inline-block bg-green-100 text-[#4A7C4B] px-3 py-1 rounded-full text-sm">
                    Keras
                  </span>
                  <span className="inline-block bg-green-100 text-[#4A7C4B] px-3 py-1 rounded-full text-sm">
                    Pandas/NumPy
                  </span>
                </div>
              </div>
            </div>

            <div className="text-center h-full">
              <div className="bg-white rounded-lg p-6 mb-4 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] border border-gray-100 h-full flex flex-col">
                <h3 className="text-lg font-semibold text-[#3A6A3B] mb-3">
                  Database & Cloud
                </h3>
                <div className="space-y-2 flex-grow flex flex-col justify-center">
                  <span className="inline-block bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm">
                    MongoDB Atlas
                  </span>
                  <span className="inline-block bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm">
                    Cloud Deployment
                  </span>
                  <span className="inline-block bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm">
                    Scalable Storage
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Future Scope Section */}
      <section
        className="py-16 bg-gray-50"
        style={{
          backgroundImage:
            "url(https://www.transparenttextures.com/patterns/natural-paper.png)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#3A6A3B] mb-4">
              Future <span className="text-[#9C7F60]">Expansion & Scope</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Scaling beyond cattle to transform entire livestock ecosystem with
              AI-powered solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] hover:shadow-xl transition-shadow duration-300 text-center border border-gray-100">
              <div className="w-16 h-16 bg-amber-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaLayerGroup className="text-[#9C7F60] text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-[#3A6A3B] mb-3">
                <FaCheckCircle className="inline mr-2 text-[#4A7C4B]" />
                Extended Breed Support
              </h3>
              <p className="text-gray-600">
                Support for more breeds, complex crossbreds, and regional
                variations across India.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] hover:shadow-xl transition-shadow duration-300 text-center border border-gray-100">
              <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaLeaf className="text-[#4A7C4B] text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-[#3A6A3B] mb-3">
                <FaLeaf className="inline mr-2 text-[#4A7C4B]" />
                Multi-Livestock Platform
              </h3>
              <p className="text-gray-600">
                Extend AI solution to goats, sheep, poultry, and other livestock
                animals.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] hover:shadow-xl transition-shadow duration-300 text-center border border-gray-100">
              <div className="w-16 h-16 bg-red-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaShieldAlt className="text-red-600 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-[#3A6A3B] mb-3">
                <FaStethoscope className="inline mr-2 text-red-600" />
                Health & Productivity AI
              </h3>
              <p className="text-gray-600">
                AI modules for disease detection, health monitoring, and
                productivity prediction.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] hover:shadow-xl transition-shadow duration-300 text-center border border-gray-100">
              <div className="w-16 h-16 bg-red-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaComments className="text-red-600 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-[#3A6A3B] mb-3">
                <FaRobot className="inline mr-2 text-[#4A7C4B]" />
                Smart Advisory Chatbot
              </h3>
              <p className="text-gray-600">
                Advanced chatbot for FLW query resolution and intelligent
                livestock advisory.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] hover:shadow-xl transition-shadow duration-300 text-center border border-gray-100">
              <div className="w-16 h-16 bg-amber-50 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaChartLine className="text-[#9C7F60] text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-[#3A6A3B] mb-3">
                <FaChartBar className="inline mr-2 text-[#9C7F60]" />
                Government Policy Data
              </h3>
              <p className="text-gray-600">
                Reliable data for government policy, breed conservation, and
                research initiatives.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] hover:shadow-xl transition-shadow duration-300 text-center border border-gray-100">
              <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaLightbulb className="text-[#4A7C4B] text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-[#3A6A3B] mb-3">
                <FaGlobeEurope className="inline mr-2 text-[#4A7C4B]" />
                Global Livestock Platform
              </h3>
              <p className="text-gray-600">
                Expand internationally as a comprehensive livestock management
                solution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50/30 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-white/60 backdrop-blur-sm">
          <div className="absolute top-0 left-0 w-full h-full">
            <div
              className="w-full h-full"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d97706' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                backgroundRepeat: "repeat",
              }}
            ></div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block p-3 bg-green-100 rounded-full mb-6">
              <FaChartLine className="text-4xl text-[#3A6A3B]" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-[#3A6A3B]">
              Transforming India's{" "}
              <span className="text-[#9C7F60]">Livestock Ecosystem</span>
            </h2>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
              Comprehensive impact across technical, operational, economic,
              social, and environmental dimensions - creating a sustainable
              future for livestock management in India
            </p>
          </div>

          {/* Impact Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 mb-16">
            <div className="bg-white rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 border border-gray-100 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)]">
              <div className="w-20 h-20 bg-gradient-to-br from-[#3A6A3B] to-[#4A7C4B] rounded-full mx-auto mb-6 flex items-center justify-center transform hover:scale-110 transition-transform duration-300">
                <FaCog className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-[#3A6A3B]">
                Technical Viability
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Lightweight, scalable AI models ready for more breeds and
                offline deployment across rural India.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 border border-gray-100 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)]">
              <div className="w-20 h-20 bg-gradient-to-br from-[#4A7C4B] to-green-600 rounded-full mx-auto mb-6 flex items-center justify-center transform hover:scale-110 transition-transform duration-300">
                <FaHandsHelping className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-[#3A6A3B]">
                Operational Ease
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Minimal training requirements, low-network compatibility,
                intuitive design for FLWs in rural areas.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 border border-gray-100 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)]">
              <div className="w-20 h-20 bg-gradient-to-br from-[#9C7F60] to-[#8B6F54] rounded-full mx-auto mb-6 flex items-center justify-center transform hover:scale-110 transition-transform duration-300">
                <FaDollarSign className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-[#3A6A3B]">
                Economic Impact
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Reduces training costs, eliminates identification errors,
                enables cost-effective open-source deployment.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 border border-gray-100 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)]">
              <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-pink-500 rounded-full mx-auto mb-6 flex items-center justify-center transform hover:scale-110 transition-transform duration-300">
                <FaHeart className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-[#3A6A3B]">
                Social Empowerment
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Empowers FLWs, builds farmer trust, improves rural livelihoods
                and community development.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 border border-gray-100 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)]">
              <div className="w-20 h-20 bg-gradient-to-br from-[#4A7C4B] to-green-600 rounded-full mx-auto mb-6 flex items-center justify-center transform hover:scale-110 transition-transform duration-300">
                <FaLeaf className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-[#3A6A3B]">
                Environmental
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Promotes sustainable practices, supports breed diversity
                conservation and ecological balance.
              </p>
            </div>
          </div>

          {/* Key Statistics */}
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="bg-white rounded-xl p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] border border-gray-100">
              <div className="text-4xl font-bold text-[#9C7F60] mb-2">50+</div>
              <p className="text-gray-600">
                Indigenous Cattle Breeds Supported
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] border border-gray-100">
              <div className="text-4xl font-bold text-[#9C7F60] mb-2">19</div>
              <p className="text-gray-600">Buffalo Breeds Identified</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] border border-gray-100">
              <div className="text-4xl font-bold text-[#9C7F60] mb-2">95%+</div>
              <p className="text-gray-600">AI Accuracy Rate</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] border border-gray-100">
              <div className="text-4xl font-bold text-[#9C7F60] mb-2">24/7</div>
              <p className="text-gray-600">Offline Functionality</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#3A6A3B] to-[#2d5530] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Revolutionize Livestock Management in India?
          </h2>
          <p className="text-xl mb-8 text-green-100">
            Join the first-ever hybrid offline/online AI system that combines
            breed recognition with comprehensive knowledge support, designed
            specifically for India's livestock ecosystem.
          </p>

          <div className="space-y-4 md:space-y-0 md:space-x-4 md:flex md:justify-center">
            <Link
              to="/register"
              className="bg-white text-[#3A6A3B] px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg inline-block"
            >
              Get Started Today
            </Link>
            <Link
              to="/dashboard"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-[#3A6A3B] transition-colors duration-300 inline-block"
            >
              Try AI Demo
            </Link>
          </div>

          <div className="mt-8 text-green-100">
            <p className="text-sm flex items-center justify-center space-x-4">
              <span className="flex items-center">
                <FaGraduationCap className="mr-2" />
                Backed by ICAR research
              </span>
              <span className="flex items-center">
                <FaGlobeEurope className="mr-2" />
                FAO standards
              </span>
              <span className="flex items-center">
                <FaHandsHelping className="mr-2" />
                Government of India integration
              </span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
