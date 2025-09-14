import React, { useState } from "react";
import { FaEye, FaTrash } from "react-icons/fa";
import Card from "../reusableComponents/Card";
import BreedInfoModal from "../reusableComponents/BreedInfoModal";
import breedDefinitions from "../data/breedDefinitions";

const HistoryPage = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedBreed, setSelectedBreed] = useState(null);

  // Mock data for demonstration with local images from public folder
  const historyData = [
    {
      id: 1,
      imageUrl: "/gir.webp",
      breed: "Gir",
      accuracy: "92.5%",
      date: "2023-10-27",
    },
    {
      id: 2,
      imageUrl: "/Sahiwala.jpeg",
      breed: "Sahiwal",
      accuracy: "89.1%",
      date: "2023-10-26",
    },
    {
      id: 3,
      imageUrl: "/murrah_buffalo.webp",
      breed: "Murrah Buffalo",
      accuracy: "95.8%",
      date: "2023-10-25",
    },
    {
      id: 4,
      imageUrl: "/red_sindhi.webp",
      breed: "Red Sindhi",
      accuracy: "91.2%",
      date: "2023-10-24",
    },
  ];

  const handleViewDetails = (item) => {
    // Get the full breed name
    const breedName = item.breed;

    // Get breed data from definitions
    const breedData = breedDefinitions[breedName];

    if (breedData) {
      // Add accuracy from the history item
      const completeBreedData = {
        ...breedData,
        accuracy: item.accuracy,
      };

      setSelectedBreed({
        data: completeBreedData,
        imageUrl: breedData.imageUrl, // Use imageUrl from breed definitions
      });
      setModalOpen(true);
    } else {
      console.error(`Breed definition not found for: ${breedName}`);
    }
  };

  return (
    <>
      <Card title="Recognition History">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 border-b border-gray-300 font-bold text-[#3A6A3B]">
                  Preview
                </th>
                <th className="px-6 py-4 border-b border-gray-300 font-bold text-[#3A6A3B]">
                  Breed Name
                </th>
                <th className="px-6 py-4 border-b border-gray-300 font-bold text-[#3A6A3B]">
                  Accuracy
                </th>
                <th className="px-6 py-4 border-b border-gray-300 font-bold text-[#3A6A3B]">
                  Date
                </th>
                <th className="px-6 py-4 border-b border-gray-300 font-bold text-[#3A6A3B]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {historyData.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 border-b border-gray-300 align-middle">
                    <img
                      src={item.imageUrl}
                      alt={item.breed}
                      className="w-24 h-18 object-cover rounded-lg shadow-sm"
                    />
                  </td>
                  <td className="px-6 py-4 border-b border-gray-300 align-middle text-gray-800">
                    {item.breed}
                  </td>
                  <td className="px-6 py-4 border-b border-gray-300 align-middle text-gray-800">
                    {item.accuracy}
                  </td>
                  <td className="px-6 py-4 border-b border-gray-300 align-middle text-gray-800">
                    {item.date}
                  </td>
                  <td className="px-6 py-4 border-b border-gray-300 align-middle">
                    <div className="flex space-x-3">
                      <button
                        className="p-2 border-none cursor-pointer text-lg rounded-full flex items-center justify-center transition-colors duration-300 hover:bg-gray-100 text-[#3A6A3B]"
                        title="View Details"
                        onClick={() => handleViewDetails(item)}
                      >
                        <FaEye />
                      </button>
                      <button
                        className="p-2 border-none cursor-pointer text-lg rounded-full flex items-center justify-center transition-colors duration-300 hover:bg-gray-100 text-red-600"
                        title="Delete"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Breed Info Modal */}
      {selectedBreed && (
        <BreedInfoModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          breedData={selectedBreed.data}
          imageUrl={selectedBreed.imageUrl}
        />
      )}
    </>
  );
};

export default HistoryPage;
