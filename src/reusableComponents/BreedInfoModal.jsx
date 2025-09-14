import React from "react";
import {
  FaCheckCircle,
  FaListUl,
  FaMapMarkedAlt,
  FaTimes,
} from "react-icons/fa";
import { GiMilkCarton } from "react-icons/gi";

const BreedInfoModal = ({ isOpen, onClose, breedData, imageUrl }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 animate-fadeIn"
      onClick={() => onClose()}
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        backdropFilter: "blur(2px)",
      }}
    >
      <div
        className="bg-white rounded-xl shadow-lg w-full max-w-2xl max-h-[95vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center px-6 py-3 bg-[#9C7F60] text-white">
          <h3 className="text-lg font-bold m-0">Breed Information</h3>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 transition-colors"
            aria-label="Close"
          >
            <FaTimes size={20} />
          </button>
        </div>

        <div className="p-6">
          {/* Two-column layout for image and basic info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
            {/* Image */}
            <div className="md:col-span-1">
              <img
                src={imageUrl}
                alt={breedData.breedName}
                className="w-full h-auto object-cover max-h-48"
              />
            </div>

            {/* Basic Info */}
            <div className="md:col-span-2">
              <div className="space-y-1.5">
                <div className="flex">
                  <span className="font-medium text-gray-700 w-32">
                    Breed Name:
                  </span>
                  <span className="font-semibold text-[#3A6A3B]">
                    {breedData.breedName}
                  </span>
                </div>

                <div className="flex items-center">
                  <span className="font-medium text-gray-700 w-32">
                    Accuracy:
                  </span>
                  <span className="flex items-center">
                    <FaCheckCircle
                      className="mr-1.5 text-green-600"
                      size={14}
                    />
                    {breedData.accuracy || "97.3%"}
                  </span>
                </div>

                <div className="flex">
                  <span className="font-medium text-gray-700 w-32">
                    Scientific Name:
                  </span>
                  <span className="text-gray-700 italic">
                    {breedData.scientificName}
                  </span>
                </div>

                {breedData.otherNames?.length > 0 && (
                  <div className="flex">
                    <span className="font-medium text-gray-700 w-32">
                      Also known as:
                    </span>
                    <span className="text-gray-700">
                      {breedData.otherNames.join(", ")}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Milk yield section */}
          <div className="flex items-center mt-3">
            <GiMilkCarton
              className="text-[#4A7C4B] mr-2 flex-shrink-0"
              size={16}
            />
            <div className="font-medium">Milk Yield: {breedData.milkYield}</div>
          </div>

          {/* Regions section */}
          <div className="flex items-start mt-1.5">
            <FaMapMarkedAlt
              className="text-[#4A7C4B] mr-2 flex-shrink-0 mt-0.5"
              size={16}
            />
            <div className="font-medium">
              Found in regions: {breedData.regions.join(", ")}
            </div>
          </div>

          {/* Key features */}
          <div className="mt-3">
            <div className="flex items-center">
              <FaListUl
                className="text-[#4A7C4B] mr-2 flex-shrink-0"
                size={16}
              />
              <div className="font-medium">Key Features:</div>
            </div>
            <ul className="list-disc pl-7 mt-1 space-y-0">
              {breedData.keyFeatures.map((feature, index) => (
                <li key={index} className="text-gray-700 text-sm">
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Additional information */}
          {breedData.additionalInfo && (
            <div className="mt-3 p-3 bg-[#F5F5DC] bg-opacity-50 rounded-md border border-[#CDB8A5] border-opacity-30">
              <h4 className="text-[#3A6A3B] font-medium mb-1">
                Additional Information:
              </h4>
              <p className="text-gray-700 text-sm">
                {breedData.additionalInfo}
              </p>
            </div>
          )}
        </div>

        {/* Footer buttons */}
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#9C7F60] hover:bg-[#8c7355] text-white rounded-lg transition-colors font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default BreedInfoModal;
