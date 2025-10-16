// src/pages/PlanPricing.tsx
import React from "react";
import { ChevronRight, Check } from "lucide-react";

import logoImg from "../assets/logo/image_2115.png";
import createIcon from "../assets/icons/System Icons (1).svg";
import voiceIcon from "../assets/icons/System Icons (2).svg";
import bookIcon from "../assets/icons/book-01.svg";
import coinIcon from "../assets/icons/coin-unbroken.svg";
import diamondIcon from "../assets/icons/diamond.svg";
import notifyIcon from "../assets/icons/System Icons (3).svg";
import helpIcon from "../assets/icons/System Icons (4).svg";

const plans = [
  {
    id: "basic",
    title: "Basic",
    price: "₹5,000/month",
    desc: "Perfect for getting started with essentials.",
    features: [
      "100 free minutes",
      "₹40 per minute after free limit",
      "Only pre-built avatars",
    ],
    highlighted: false,
  },
  {
    id: "pro",
    title: "Pro",
    price: "₹10,000/month",
    desc: "Designed for consistent creators and growing use.",
    features: ["100 free minutes", "₹40 per minute after free limit", "Create up to 5 avatars"],
    highlighted: true,
  },
  {
    id: "max",
    title: "Max",
    price: "₹15,000/month",
    desc: "Perfect for getting started with essentials.",
    features: ["1,000 free minutes", "₹20 per minute after free limit", "Create up to 10 avatars"],
    highlighted: false,
  },
  {
    id: "enterprise",
    title: "Enterprise Plan",
    price: "Contact us",
    desc: "Perfect for getting started with essentials.",
    features: ["Custom free minutes", "Custom per-minute rate", "Unlimited avatars"],
    highlighted: false,
  },
];

const PlanPricing: React.FC = () => {
  return (
    <div className="flex h-screen bg-white font-sans text-gray-800">
      {/* Sidebar */}
      <aside className="w-56 bg-white border-r border-gray-200 flex flex-col">
        <div className="flex items-start justify-start px-6 pt-3 pb-1">
          <div className="w-28 h-auto">
            <img src={logoImg} alt="Logo" className="w-full h-auto object-contain block" />
          </div>
        </div>

        <div className="px-5 mb-6 mt-1">
          <button className="w-full bg-[#316BFF] hover:bg-[#275CE6] text-white py-3 rounded-lg text-sm font-medium flex items-center gap-3 justify-start pl-4 shadow-sm transition-colors">
            <img src={createIcon} alt="" className="w-4 h-4" />
            <span>Create Avatar</span>
          </button>
        </div>

        <nav className="flex-1 px-2">
          {[
            { name: "My Avatars", icon: createIcon },
            { name: "Voice Agent", icon: voiceIcon },
            { name: "Knowledge Base", icon: bookIcon },
            { name: "Wallet", icon: coinIcon },
          ].map((item) => (
            <button
              key={item.name}
              className="w-full flex items-center gap-3 px-4 py-3 mb-1 rounded-lg text-left transition-all text-gray-700 hover:bg-gray-50"
            >
              <img src={item.icon} alt={item.name} className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm">{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="px-3 pb-4">
          {[{ name: "Plan Pricing", icon: diamondIcon }, { name: "Notifications", icon: notifyIcon }, { name: "Help", icon: helpIcon }].map(
            (item) => (
              <button
                key={item.name}
                className="w-full flex items-center gap-3 px-4 py-3 mb-1 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-left"
              >
                <img src={item.icon} alt={item.name} className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm">{item.name}</span>
              </button>
            )
          )}

          <div className="border-t border-gray-200 pt-3 mt-3">
            <button className="w-full flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-gray-50 transition-colors">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
                alt="User"
                className="w-9 h-9 rounded-full object-cover flex-shrink-0"
              />
              <span className="text-sm font-medium text-gray-900 flex-1 truncate">Muhilarasa...</span>
              <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto bg-gray-50">
        <div className="max-w-7xl mx-auto px-10 pt-4 pb-10">
          <div className="mb-6">
            <h1 className="text-4xl font-semibold text-gray-900 mb-2">Plan Pricing</h1>
            <p className="text-gray-600 text-base max-w-2xl">
              Flexible pricing for every stage — from getting started to scaling your AI automation.
            </p>
          </div>

          <div className="flex gap-6">
            {plans.map((p) => {
              const isHighlighted = p.highlighted;
              return (
                <div
                  key={p.id}
                  className={`w-72 rounded-2xl shadow-lg transition-shadow ${
                    isHighlighted ? "bg-[#2E4CB8] text-white shadow-xl" : "bg-white text-gray-900"
                  }`}
                >
                  <div className={`p-6 ${isHighlighted ? "" : ""}`}>
                    <div className="text-sm font-medium mb-2">{p.title}</div>

                    <div className={`text-2xl font-extrabold mb-2 ${isHighlighted ? "text-white" : "text-2xl"}`}>
                      {p.price}
                    </div>

                    <div className={`text-sm mb-5 ${isHighlighted ? "text-blue-100/90" : "text-gray-500"}`}>{p.desc}</div>

                    <div className={`space-y-3 mb-6 ${isHighlighted ? "text-blue-100/90" : ""}`}>
                      {p.features.map((f) => (
                        <div key={f} className="flex items-start gap-3">
                          <span className={`mt-1 ${isHighlighted ? "bg-white/10 rounded-full p-1" : ""}`}>
                            <Check className={`${isHighlighted ? "text-white" : "text-[#316BFF]"}`} size={16} />
                          </span>
                          <div className={`text-sm ${isHighlighted ? "text-blue-100/90" : "text-gray-600"}`}>{f}</div>
                        </div>
                      ))}
                    </div>

                    <div className={isHighlighted ? "pt-2" : ""}>
                      {isHighlighted ? (
                        <button className="w-full bg-white text-[#2E4CB8] py-2 rounded-md font-medium">Choose</button>
                      ) : (
                        <button className="w-full bg-[#2E4CB8] hover:bg-[#2b47a8] text-white py-2 rounded-md font-medium">Choose</button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="h-24" />
        </div>
      </main>
    </div>
  );
};

export default PlanPricing;
