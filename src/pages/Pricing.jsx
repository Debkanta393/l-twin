import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import SubscriptionForm from "../components/SubscriptionForm";

const plans = [
  {
    name: "Starter",
    monthly: 29,
    desc: "A private way to chat with your data and get quick insights.",
    color: "from-gray-700 to-gray-900 border-gray-500",
    button: "Choose Plan",
    features: [
      "Basic AI insights",
      "1 business model",
      "Limited automation",
      "Email support"
    ],
  },
  {
    name: "Growth",
    monthly: 59,
    desc: "Streamline your workflows into one smart app.",
    color: "from-yellow-600 to-amber-800 border-yellow-500",
    button: "Upgrade",
    features: [
      "Advanced analytics",
      "Up to 5 workflows",
      "Smart automation tools",
      "Priority support",
    ],
  },
  {
    name: "Scale",
    monthly: 99,
    desc: "Turn messy docs & emails into a searchable brain.",
    color: "from-purple-700 to-indigo-900 border-purple-500",
    button: "Upgrade",
    features: [
      "Full business twin modeling",
      "Unlimited workflows",
      "Predictive AI engine",
      "Dedicated success manager",
    ],
  },
  {
    name: "Enterprise",
    monthly: null,
    desc: "Custom solutions for large-scale businesses.",
    color: "from-blue-700 to-cyan-900 border-blue-500",
    button: "Contact Us",
    features: [
      "Custom AI solutions",
      "Dedicated infrastructure",
      "Full integration support",
      "Strategic AI consulting",
    ],
  },
];

const Pricing = () => {
  const [showForm, setShowForm] = useState(false);
  const [buttonType, setButtonType] = useState(null);
  const [isYearly, setIsYearly] = useState(false);

  const navigate = useNavigate();

  const getPrice = (monthly) => {
    if (!monthly) return "Contact Us";

    if (isYearly) {
      const yearly = monthly * 12;
      const discounted = yearly * 0.85;
      return `$${discounted.toFixed(0)}/year`;
    }

    return `$${monthly}/month`;
  };

  const handleCardClick = (plan) => {
    navigate(`${plan.name.toLowerCase()}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white py-20 px-6">
      
      {/* Header */}
      <div className="text-center max-w-4xl mx-auto mb-12">
        <h1 className="text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#e7d3a4] to-[#cdb383]">
          Upgrade Your Experience
        </h1>

        {/* Toggle */}
        <div className="flex items-center justify-center mt-6 gap-4">
          <span className={!isYearly ? "text-white" : "text-gray-400"}>
            Monthly
          </span>

          <button
            onClick={() => setIsYearly(!isYearly)}
            className="w-14 h-7 bg-gray-700 rounded-full relative"
          >
            <div
              className={`h-6 w-6 bg-white rounded-full absolute top-0.5 transition-all ${
                isYearly ? "left-7" : "left-0.5"
              }`}
            />
          </button>

          <span className={isYearly ? "text-white" : "text-gray-400"}>
            Yearly (15% off)
          </span>
        </div>
      </div>

      {/* Plans Grid (2 per row) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleCardClick(plan)}
            className={`relative p-[2px] rounded-3xl bg-gradient-to-br ${plan.color} border shadow-lg cursor-pointer`}
          >
            {plan.name === "Growth" && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-500 to-indigo-600 text-xs px-3 py-1 rounded-full font-semibold">
                Recommended
              </div>
            )}

            <div className="bg-black/80 rounded-3xl p-8 flex flex-col h-full">
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-1">{plan.name}</h2>
                <p className="text-amber-400 mb-4">{plan.tagline}</p>

                {/* Dynamic Price */}
                <p className="text-2xl font-semibold mb-2">
                  {getPrice(plan.monthly)}
                </p>

                <p className="text-gray-400 mb-6">{plan.desc}</p>

                <ul className="list-disc list-inside text-gray-300 space-y-2 mb-8">
                  {plan.features.map((f, index) => (
                    <li key={index}>{f}</li>
                  ))}
                </ul>
              </div>

              <button
                disabled={plan.isCurrent}
                onClick={(e) => {
                  e.stopPropagation();
                  setButtonType(plan.name);
                  setShowForm(true);
                }}
                className={`py-3 rounded-xl text-lg font-semibold ${
                  plan.isCurrent
                    ? "bg-gray-700 text-gray-300 cursor-not-allowed"
                    : "bg-gradient-to-r from-amber-400 to-[#cdb383]"
                }`}
              >
                {plan.button}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <SubscriptionForm
        showForm={showForm}
        setShowForm={setShowForm}
        buttonType={buttonType}
      />
    </div>
  );
};

export default Pricing;