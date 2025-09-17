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
} from "react-icons/fa";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 width-full">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Accurate Breed Identification is Now as{" "}
            <span className="text-[#3A6A3B]">Simple as a Snapshot</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
            First-of-its-kind offline + online hybrid AI system for cattle &
            buffalo breed identification, designed to seamlessly integrate with
            the Bharat Pashudhan App and empower Field Level Workers with
            instant breed recognition, confidence scores, and comprehensive
            breed information.
          </p>

          {/* Mobile Mockup */}
          <div className="relative max-w-sm mx-auto mb-8">
            <div className="bg-gray-900 rounded-3xl p-2 shadow-2xl">
              <div className="bg-white rounded-2xl p-6 relative">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-[#3A6A3B] rounded-full mx-auto mb-3 flex items-center justify-center">
                    <FaCamera className="text-white text-2xl" />
                  </div>
                  <p className="text-sm text-gray-600">Camera Interface</p>
                </div>
                <div className="bg-gray-100 rounded-lg p-4 mb-4">
                  <img
                    src="/Sahiwala.jpeg"
                    alt="Sahiwal cow"
                    className="w-full h-32 object-cover rounded-lg mb-2"
                  />
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-3">
                  <p className="text-sm font-semibold text-green-800">
                    Breed Identified: Sahiwal
                  </p>
                  <p className="text-xs text-green-600">(87% Confidence)</p>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-2">
                  <p className="text-xs text-blue-800">🥛 High Milk Producer</p>
                  <p className="text-xs text-blue-800">📍 Punjab, Haryana</p>
                </div>
              </div>
            </div>
          </div>

          <button className="bg-[#3A6A3B] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#2d5530] transition-colors duration-300 shadow-lg inline-flex items-center space-x-2">
            <FaPlay className="text-sm" />
            <span>Watch the Demo</span>
          </button>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 bg-red-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Inaccurate Data is Hindering Our{" "}
              <span className="text-red-600">National Livestock Programs</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="text-center bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-20 h-20 bg-red-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                <FaSearch className="text-red-600 text-3xl" />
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

            <div className="text-center bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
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

            <div className="text-center bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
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
      <section className="py-16 bg-green-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Introducing{" "}
              <span className="text-[#3A6A3B]">Pashu Pehchan AI</span>: Clarity
              Through the Lens
            </h2>
            <p className="text-xl text-gray-600 max-w-5xl mx-auto leading-relaxed">
              Our hybrid offline + online AI system provides instant breed
              detection with top-3 predictions and confidence scores. Beyond
              classification, it offers comprehensive breed information, "Ask a
              Doubt" support for FLWs, and continuously improves through
              feedback loops - making it the first combined breed recognition
              and knowledge support tool for Indian livestock.
            </p>
          </div>

          {/* Enhanced 4-Step Flow Chart */}
          <div className="flex flex-col lg:flex-row items-center justify-center space-y-6 lg:space-y-0 lg:space-x-4 max-w-7xl mx-auto">
            <div className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow duration-300 flex-1 max-w-xs">
              <div className="text-5xl mb-3">📸</div>
              <FaCamera className="text-[#3A6A3B] text-3xl mx-auto mb-3" />
              <p className="font-semibold text-lg">Photo Capture</p>
              <p className="text-sm text-gray-600 mt-2">
                FLW captures animal image
              </p>
            </div>

            <div className="text-[#3A6A3B] text-2xl lg:text-3xl transform lg:rotate-0 rotate-90">
              →
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow duration-300 flex-1 max-w-xs">
              <div className="text-5xl mb-3">🤖</div>
              <FaBrain className="text-[#3A6A3B] text-3xl mx-auto mb-3" />
              <p className="font-semibold text-lg">AI Breed Detection</p>
              <p className="text-sm text-gray-600 mt-2">
                Top-3 predictions with confidence
              </p>
            </div>

            <div className="text-[#3A6A3B] text-2xl lg:text-3xl transform lg:rotate-0 rotate-90">
              →
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow duration-300 flex-1 max-w-xs">
              <div className="text-5xl mb-3">📋</div>
              <FaClipboardList className="text-[#3A6A3B] text-3xl mx-auto mb-3" />
              <p className="font-semibold text-lg">Breed Info Shown</p>
              <p className="text-sm text-gray-600 mt-2">
                Milk yield, region, features
              </p>
            </div>

            <div className="text-[#3A6A3B] text-2xl lg:text-3xl transform lg:rotate-0 rotate-90">
              →
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow duration-300 flex-1 max-w-xs">
              <div className="text-5xl mb-3">❓</div>
              <FaQuestionCircle className="text-[#3A6A3B] text-3xl mx-auto mb-3" />
              <p className="font-semibold text-lg">Ask Doubt + BPA Update</p>
              <p className="text-sm text-gray-600 mt-2">
                Query support & data saving
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How Our <span className="text-[#3A6A3B]">AI System Works</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              From capture to confirmation - a seamless 4-step process that
              works offline and online
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            <div className="text-center bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="relative mb-6">
                <div className="w-24 h-24 bg-[#3A6A3B] rounded-full mx-auto flex items-center justify-center">
                  <FaCamera className="text-white text-3xl" />
                </div>
                <div className="absolute -top-2 -right-2 w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center text-lg font-bold">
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

            <div className="text-center bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="relative mb-6">
                <div className="w-24 h-24 bg-[#3A6A3B] rounded-full mx-auto flex items-center justify-center">
                  <FaBrain className="text-white text-3xl" />
                </div>
                <div className="absolute -top-2 -right-2 w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center text-lg font-bold">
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

            <div className="text-center bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="relative mb-6">
                <div className="w-24 h-24 bg-[#3A6A3B] rounded-full mx-auto flex items-center justify-center">
                  <FaClipboardList className="text-white text-3xl" />
                </div>
                <div className="absolute -top-2 -right-2 w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center text-lg font-bold">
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

            <div className="text-center bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="relative mb-6">
                <div className="w-24 h-24 bg-[#3A6A3B] rounded-full mx-auto flex items-center justify-center">
                  <FaQuestionCircle className="text-white text-3xl" />
                </div>
                <div className="absolute -top-2 -right-2 w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center text-lg font-bold">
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
      <section className="py-16 bg-gradient-to-r from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why We're{" "}
              <span className="text-[#3A6A3B]">Uniquely Different</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              First-of-its-kind solution combining breed recognition with
              knowledge support and learning
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaNetworkWired className="text-blue-600 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Hybrid Online/Offline
              </h3>
              <p className="text-gray-600">
                Works seamlessly in rural areas with poor connectivity using
                offline AI models.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaTachometerAlt className="text-green-600 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Top-3 Predictions
              </h3>
              <p className="text-gray-600">
                Confidence-based predictions minimize misclassification risks
                with multiple options.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaSyncAlt className="text-purple-600 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Feedback Loop Learning
              </h3>
              <p className="text-gray-600">
                Every FLW correction improves model accuracy through continuous
                learning.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaGlobeAmericas className="text-orange-600 text-2xl" />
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
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Complete{" "}
              <span className="text-[#3A6A3B]">
                Breed Recognition Ecosystem
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Beyond just identification - comprehensive breed information,
              learning support, and intelligent assistance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-[#3A6A3B] rounded-lg mb-4 flex items-center justify-center">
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

            <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-[#3A6A3B] rounded-lg mb-4 flex items-center justify-center">
                <FaHeart className="text-white text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Comprehensive Breed Info
              </h3>
              <p className="text-gray-600">
                🥛 Milk production, 📍 geographic presence, 🔎 identifying
                features for each breed.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-[#3A6A3B] rounded-lg mb-4 flex items-center justify-center">
                <FaComments className="text-white text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                "Ask a Doubt" Support
              </h3>
              <p className="text-gray-600">
                Interactive query resolution with AI chatbot for FLW guidance
                and learning.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-[#3A6A3B] rounded-lg mb-4 flex items-center justify-center">
                <FaNetworkWired className="text-white text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Offline + Online Hybrid
              </h3>
              <p className="text-gray-600">
                Lightweight models work without internet, sync when connected
                for rural accessibility.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-[#3A6A3B] rounded-lg mb-4 flex items-center justify-center">
                <FaHandsHelping className="text-white text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Low Literacy Friendly
              </h3>
              <p className="text-gray-600">
                Intuitive interface designed for minimal training requirements
                in rural environments.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-[#3A6A3B] rounded-lg mb-4 flex items-center justify-center">
                <FaPlug className="text-white text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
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
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Complete{" "}
              <span className="text-[#3A6A3B]">Development Methodology</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              End-to-end process flow from login to breed confirmation with
              integrated chatbot support
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  1
                </div>
                <h3 className="font-semibold text-gray-900">FLW Login</h3>
              </div>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Frontend:</strong> React Login Page
                <br />
                <strong>Backend:</strong> Flask credential verification
                <br />
                <strong>Database:</strong> MongoDB Atlas Authentication
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  2
                </div>
                <h3 className="font-semibold text-gray-900">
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

            <div className="bg-white rounded-lg p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  3
                </div>
                <h3 className="font-semibold text-gray-900">Photo Capture</h3>
              </div>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Frontend:</strong> React Camera Module
                <br />
                <strong>Backend:</strong> Flask API receives image
                <br />
                <strong>Processing:</strong> Image preprocessing
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  4
                </div>
                <h3 className="font-semibold text-gray-900">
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

            <div className="bg-white rounded-lg p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  5
                </div>
                <h3 className="font-semibold text-gray-900">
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

            <div className="bg-white rounded-lg p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  6
                </div>
                <h3 className="font-semibold text-gray-900">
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
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Powered by Modern, Scalable{" "}
              <span className="text-[#3A6A3B]">Technology</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-50 rounded-lg p-6 mb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Frontend
                </h3>
                <div className="space-y-2">
                  <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    React
                  </span>
                  <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    HTML/CSS/JS
                  </span>
                  <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    Mobile-First UI
                  </span>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="bg-green-50 rounded-lg p-6 mb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Backend & API
                </h3>
                <div className="space-y-2">
                  <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    Python Flask
                  </span>
                  <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    REST APIs
                  </span>
                  <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    Image Processing
                  </span>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="bg-purple-50 rounded-lg p-6 mb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  AI/ML & Data
                </h3>
                <div className="space-y-2">
                  <span className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                    TensorFlow
                  </span>
                  <span className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                    Keras
                  </span>
                  <span className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                    Pandas/NumPy
                  </span>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="bg-orange-50 rounded-lg p-6 mb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Database & Cloud
                </h3>
                <div className="space-y-2">
                  <span className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">
                    MongoDB Atlas
                  </span>
                  <span className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">
                    Cloud Deployment
                  </span>
                  <span className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">
                    Scalable Storage
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Future Scope Section */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Future <span className="text-[#3A6A3B]">Expansion & Scope</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Scaling beyond cattle to transform entire livestock ecosystem with
              AI-powered solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaLayerGroup className="text-green-600 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                ✅ Extended Breed Support
              </h3>
              <p className="text-gray-600">
                Support for more breeds, complex crossbreds, and regional
                variations across India.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaLeaf className="text-blue-600 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                🐐 Multi-Livestock Platform
              </h3>
              <p className="text-gray-600">
                Extend AI solution to goats, sheep, poultry, and other livestock
                animals.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaShieldAlt className="text-purple-600 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                🩺 Health & Productivity AI
              </h3>
              <p className="text-gray-600">
                AI modules for disease detection, health monitoring, and
                productivity prediction.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaComments className="text-red-600 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                🤖 Smart Advisory Chatbot
              </h3>
              <p className="text-gray-600">
                Advanced chatbot for FLW query resolution and intelligent
                livestock advisory.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaChartLine className="text-orange-600 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                📊 Government Policy Data
              </h3>
              <p className="text-gray-600">
                Reliable data for government policy, breed conservation, and
                research initiatives.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaLightbulb className="text-teal-600 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                🌍 Global Livestock Platform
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
      <section className="py-16 bg-[#3A6A3B] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Transforming India's Livestock Ecosystem
            </h2>
            <p className="text-lg text-green-100 max-w-3xl mx-auto">
              Comprehensive impact across technical, operational, economic,
              social, and environmental dimensions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaCog className="text-white text-2xl" />
              </div>
              <h3 className="text-lg font-semibold mb-3">
                Technical Viability
              </h3>
              <p className="text-green-100 text-sm">
                Lightweight, scalable AI models ready for more breeds and
                offline deployment.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaHandsHelping className="text-white text-2xl" />
              </div>
              <h3 className="text-lg font-semibold mb-3">Operational Ease</h3>
              <p className="text-green-100 text-sm">
                Minimal training, low-network compatibility, intuitive for FLWs
                in rural areas.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaDollarSign className="text-white text-2xl" />
              </div>
              <h3 className="text-lg font-semibold mb-3">Economic Impact</h3>
              <p className="text-green-100 text-sm">
                Reduces training costs, errors, and enables cost-effective
                open-source deployment.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaHeart className="text-white text-2xl" />
              </div>
              <h3 className="text-lg font-semibold mb-3">Social Empowerment</h3>
              <p className="text-green-100 text-sm">
                Empowers FLWs, builds farmer trust, improves livelihoods and
                rural development.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaLeaf className="text-white text-2xl" />
              </div>
              <h3 className="text-lg font-semibold mb-3">Environmental</h3>
              <p className="text-green-100 text-sm">
                Promotes sustainable practices, supports breed diversity and
                conservation efforts.
              </p>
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
            <p className="text-sm">
              🏛️ Backed by ICAR research • 🌍 FAO standards • 🇮🇳 Government of
              India integration
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
