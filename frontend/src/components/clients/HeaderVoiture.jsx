import React from 'react'

export default function HeaderVoiture() {
  return (
    <div
        className="border border-yellow-500 rounded-lg p-4 flex items-center space-x-4"
        style={{ display: "flex", backgroundColor: "rgb(255, 255, 255)" }}
        >
        {/* Left Section */}
        <div className="flex flex-col" style={{ paddingRight: "40px" }}>
            <span className="font-semibold" style={{ color: "black" }}>
            Rabat
            </span>
            <br />
            <span className="text-gray-500">sam. 21 sept. 2024, 10:00</span>
        </div>

        {/* Chevron Section */}
        <div
            className="text-gray-500"
            style={{ paddingRight: "40px", paddingTop: "10px" }}
        >
            <i className="fas fa-chevron-right"></i>
        </div>

        {/* Right Section */}
        <div className="flex flex-col" style={{ paddingRight: "900px" }}>
            <span className="font-semibold" style={{ color: "black" }}>
            Marrakech
            </span>
            <br />
            <span className="text-gray-500">sam. 28 sept. 2024, 10:00</span>
        </div>

        {/* Button */}
        <button
            className="bg-green-600 text-white px-4 py-2"
            style={{ backgroundColor: "rgb(255, 0, 0)", borderRadius: "10px" }}
        >
            Modifier
        </button>
        </div>

  )
}
