// src/pages/AvatarLibrary.tsx
import React, { useState } from "react";
import { ChevronRight, Plus } from "lucide-react";

// --- local avatar images (inside src/assets/avatarimages) ---
import image1 from "../assets/avatarimages/image2.png";
import image2 from "../assets/avatarimages/image1.png";
import image3 from "../assets/avatarimages/image3.png";

// --- icons & logo ---
import logoImg from "../assets/logo/image_2115.png";
import createIcon from "../assets/icons/System Icons (1).svg";
import voiceIcon from "../assets/icons/System Icons (2).svg";
import bookIcon from "../assets/icons/book-01.svg";
import coinIcon from "../assets/icons/coin-unbroken.svg";
import diamondIcon from "../assets/icons/diamond.svg";
import notifyIcon from "../assets/icons/System Icons (3).svg";
import helpIcon from "../assets/icons/System Icons (4).svg";

interface Avatar {
  id: string;
  name: string;
  image: string;
  objectPosition?: string;
}

const AvatarLibrary: React.FC = () => {
  const [avatars] = useState<Avatar[]>([
    { id: "1", name: "Kumar", image: image2, objectPosition: "object-center" },
    { id: "2", name: "Priya", image: image1, objectPosition: "object-center" },
    { id: "3", name: "Sathya", image: image3, objectPosition: "object-top" }, // keep head visible
  ]);

  const [activeMenu, setActiveMenu] = useState("My Avatars");

  const menuItems = [
    { name: "My Avatars", icon: createIcon },
    { name: "Voice Agent", icon: voiceIcon },
    { name: "Knowledge Base", icon: bookIcon },
    { name: "Wallet", icon: coinIcon },
  ];

  const bottomMenuItems = [
    { name: "Plan Pricing", icon: diamondIcon },
    { name: "Notifications", icon: notifyIcon },
    { name: "Help", icon: helpIcon },
  ];

  return (
    <div className="flex h-screen bg-white font-sans text-gray-800">
      {/* Sidebar */}
      <aside className="w-56 bg-white border-r border-gray-200 flex flex-col">
        {/* Logo only */}
        <div className="flex items-start justify-start px-6 pt-5 pb-5">
          <div className="w-28 h-auto">
            <img
              src={logoImg}
              alt="Logo"
              className="w-full h-auto object-contain block"
            />
          </div>
        </div>

        {/* Create Avatar Button */}
        <div className="px-5 mb-6">
          <button
            className="w-full bg-blue-900 hover:bg-[#275CE6] text-white py-3 rounded-lg text-sm font-medium flex items-center gap-3 justify-start pl-4 shadow-sm transition-colors"
            aria-label="Create Avatar"
          >
            <img src={createIcon} alt="" className="w-4 h-4" />
            <span>Create Avatar</span>
          </button>
        </div>

        {/* Main Menu */}
        <nav className="flex-1 px-2">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveMenu(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 mb-1 rounded-lg text-left transition-all ${
                activeMenu === item.name
                  ? "bg-blue-50 text-[#316BFF] font-medium"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <img src={item.icon} alt={item.name} className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm">{item.name}</span>
            </button>
          ))}
        </nav>

        {/* Bottom Menu + Profile */}
        <div className="px-3 pb-4">
          {bottomMenuItems.map((item) => (
            <button
              key={item.name}
              className="w-full flex items-center gap-3 px-4 py-3 mb-1 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-left"
            >
              <img src={item.icon} alt={item.name} className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm">{item.name}</span>
            </button>
          ))}

          <div className="border-t border-gray-200 pt-3 mt-3">
            <button className="w-full flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-gray-50 transition-colors">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
                alt="User"
                className="w-9 h-9 rounded-full object-cover flex-shrink-0"
              />
              <span className="text-sm font-medium text-gray-900 flex-1 truncate">
                Muhilarasa...
              </span>
              <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-gray-50">
        <div className="max-w-7xl mx-auto px-10 py-8">
          <div className="mb-6">
            <h1 className="text-4xl font-semibold text-gray-900 mb-2">
              Your Avatar Library
            </h1>
            <p className="text-gray-600 text-base max-w-2xl">
              All the avatars you've created are stored here. Manage, edit, or duplicate
              them anytime.
            </p>
          </div>

          {/* Avatar Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {avatars.map((a) => (
              <div
                key={a.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="w-full h-56 relative overflow-hidden bg-gray-50 rounded-t-2xl">
                  <img
                    src={a.image}
                    alt={a.name}
                    className={`w-full h-full object-cover ${a.objectPosition || "object-center"}`}
                  />
                </div>

                <div className="bg-white px-6 py-4 text-center border-t border-gray-100 rounded-b-2xl">
                  <h3 className="text-base font-medium text-gray-900">
                    {a.name} - Interactive Avatar
                  </h3>
                </div>
              </div>
            ))}

            {/* Create New Avatar Card */}
            <div className="bg-white rounded-2xl border-2 border-dashed border-blue-100 hover:border-blue-200 transition-colors cursor-pointer overflow-hidden">
              <div className="w-full h-56 flex items-center justify-center">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full border-2 border-gray-200 flex items-center justify-center mb-4">
                    <Plus className="w-7 h-7 text-gray-400" />
                  </div>
                  <span className="text-gray-600 text-base font-medium">
                    Create New Avatar
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="h-20" />
        </div>
      </main>
    </div>
  );
};

export default AvatarLibrary;
