import React from "react";
import Card from "../reusableComponents/Card";

const SettingsPage = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card title="Account Information">
        <form className="space-y-6">
          <div>
            <label
              htmlFor="fullName"
              className="block font-bold mb-2 text-gray-800"
            >
              Full Name
            </label>
            <input
              type="text"
              id="fullName"
              defaultValue="John Doe"
              className="w-full p-3 border border-gray-300 rounded-lg text-base box-border focus:outline-none focus:ring-2 focus:ring-[#3A6A3B] focus:border-transparent"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block font-bold mb-2 text-gray-800"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              defaultValue="john.doe@example.com"
              className="w-full p-3 border border-gray-300 rounded-lg text-base box-border focus:outline-none focus:ring-2 focus:ring-[#3A6A3B] focus:border-transparent"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#4A7C4B]   text-white border-none px-6 py-3 font-bold rounded-lg cursor-pointer transition-colors duration-300 hover:bg-[#3A6A3B]"
          >
            Update Profile
          </button>
        </form>
      </Card>

      <Card title="Notification Preferences">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-gray-800">New Feature Announcements</span>
            <label className="relative inline-block w-15 h-8">
              <input
                type="checkbox"
                defaultChecked
                className="opacity-0 w-0 h-0 peer"
              />
              <span className="absolute cursor-pointer top-0 left-0 right-0 bottom-0 bg-gray-300 transition-all duration-300 rounded-full peer-checked:bg-[#3A6A3B] before:absolute before:content-[''] before:h-6 before:w-6 before:left-1 before:bottom-1 before:bg-white before:transition-all before:duration-300 before:rounded-full peer-checked:before:translate-x-7"></span>
            </label>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-800">Weekly Activity Summary</span>
            <label className="relative inline-block w-15 h-8">
              <input type="checkbox" className="opacity-0 w-0 h-0 peer" />
              <span className="absolute cursor-pointer top-0 left-0 right-0 bottom-0 bg-gray-300 transition-all duration-300 rounded-full peer-checked:bg-[#3A6A3B] before:absolute before:content-[''] before:h-6 before:w-6 before:left-1 before:bottom-1 before:bg-white before:transition-all before:duration-300 before:rounded-full peer-checked:before:translate-x-7"></span>
            </label>
          </div>
        </div>
      </Card>

      <Card title="Unit Measurements">
        <form className="space-y-6">
          <div>
            <label className="block font-bold mb-2 text-gray-800">Weight</label>
            <div className="space-y-2">
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="weight"
                  value="kg"
                  defaultChecked
                  className="text-[#3A6A3B] focus:ring-[#3A6A3B]"
                />
                <span>Kilograms (Kg)</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="weight"
                  value="lbs"
                  className="text-[#3A6A3B] focus:ring-[#3A6A3B]"
                />
                <span>Pounds (Lbs)</span>
              </label>
            </div>
          </div>
          <div>
            <label className="block font-bold mb-2 text-gray-800">Height</label>
            <div className="space-y-2">
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="height"
                  value="cm"
                  defaultChecked
                  className="text-[#3A6A3B] focus:ring-[#3A6A3B]"
                />
                <span>Centimeters (cm)</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="height"
                  value="in"
                  className="text-[#3A6A3B] focus:ring-[#3A6A3B]"
                />
                <span>Inches (in)</span>
              </label>
            </div>
          </div>
        </form>
      </Card>

      <Card title="Account Actions">
        <div className="space-y-4">
          <button className="w-full bg-transparent text-[#4A7C4B] border-2 border-[#4A7C4B] px-6 py-3 font-bold rounded-lg cursor-pointer transition-colors duration-300 hover:bg-green-50">
            Change Password
          </button>
          <button className="w-full bg-[#E74C3C] text-white border-none px-6 py-3 font-bold rounded-lg cursor-pointer transition-colors duration-300 hover:bg-[#C0392B]">
            Delete Account
          </button>
        </div>
      </Card>
    </div>
  );
};

export default SettingsPage;
