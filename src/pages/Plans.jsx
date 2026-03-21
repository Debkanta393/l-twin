import React, { useState } from "react";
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

const Plans = () => {
  const [showForm, setShowForm] = useState(false);
  const [buttonType, setButtonType] = useState(null);
  const [isYearly, setIsYearly] = useState(false);

  const getPrice = (monthly) => {
    if (!monthly) return "Contact Us";

    if (isYearly) {
      const yearly = monthly * 12;
      const discounted = yearly * 0.85; // 15% discount
      return `$${discounted.toFixed(0)}/year`;
    }

    return `$${monthly}/month`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white py-16 px-6">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-10">
        <h1 className="text-4xl font-extrabold mb-4">
          Flexible Plans for Every Stage
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Choose the plan that fits your growth.
        </p>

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

      {/* Plans */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-2xl border ${plan.color} bg-gradient-to-br p-[1px]`}
          >
            <div className="h-full rounded-2xl bg-gray-950 p-6 flex flex-col justify-between">
              
              <div>
                <h2 className="text-2xl font-bold mb-2">{plan.name}</h2>

                <p className="text-xl font-semibold mb-2">
                  {getPrice(plan.monthly)}
                </p>

                <p className="text-gray-400 text-sm mb-6">{plan.desc}</p>

                <ul className="space-y-2 text-left">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex space-x-2 text-gray-300">
                      <span className="text-green-400">✔</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                className="mt-8 w-full py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-amber-400 to-[#cdb383]"
                onClick={() => {
                  setButtonType(plan.name);
                  setShowForm(true);
                }}
              >
                {plan.button}
              </button>
            </div>
          </div>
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

export default Plans;