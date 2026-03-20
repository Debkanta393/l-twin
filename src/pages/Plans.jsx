import React, {useState} from "react";
import SubscriptionForm from "../components/SubscriptionForm"

const plans = [
  {
    name: "Starter",
    tagline: "Simple Needs APP (SNAPP)",
    price: "$12/month or $97/year",
    desc: "A private way to chat with your data and get quick insights.",
    color: "from-gray-700 to-gray-900 border-gray-500",
    button: "Current Plan",
    features: [
      "Basic AI insights",
      "1 business model",
      "Limited automation",
      "Email support"
    ],
    isCurrent: true,
  },
  {
    name: "Growth",
    tagline: "APP-rentice",
    price: "$979 start-up + $116.40/mo or $97/mo (yearly)",
    desc: "Streamline your workflows into one smart app.",
    color: "from-yellow-600 to-amber-800 border-yellow-500",
    button: "Upgrade to Gold",
    features: [
      "Advanced analytics",
      "Up to 5 workflows",
      "Smart automation tools",
      "Priority support",
    ],
  },
  {
    name: "Scale",
    tagline: "Con-TextMiner",
    price: "$9,797 start-up + $596.40/mo or $497/mo (yearly)",
    desc: "Turn messy docs & emails into a searchable brain.",
    color: "from-purple-700 to-indigo-900 border-purple-500",
    button: "Upgrade to Platinum",
    features: [
      "Full business twin modeling",
      "Unlimited workflows",
      "Predictive AI engine",
      "Dedicated success manager",
    ],
  },
  {
    name: "Enterprise",
    tagline: "Pro-FitMiner",
    price: "$49,797 start-up + $1,174.80/mo or $979/mo (yearly)",
    desc: "Model your operations, simulate fixes & scale profitably.",
    color: "from-blue-700 to-cyan-900 border-blue-500",
    button: "Upgrade to Diamond",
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white py-16 px-6">
      <div className="max-w-7xl mx-auto text-center mb-14">
        <h1 className="text-4xl font-extrabold mb-4">Flexible Plans for Every Stage</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Choose the plan that fits your growth — from personal insights to full business optimization.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-2xl border ${plan.color} bg-gradient-to-br p-[1px] hover:scale-102 transition-transform`}
          >
            {plan.name === "Growth" &&
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-500 to-indigo-600 text-xs uppercase px-3 py-1 rounded-full font-semibold tracking-wider">
            Recommended
          </div>
            }
            <div className="h-full rounded-2xl bg-gray-950 p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">{plan.name}</h2>
                <p className="text-sm text-gray-400 mb-3">{plan.tagline}</p>
                <p className="text-xl font-semibold mb-2">{plan.price}</p>
                <p className="text-gray-400 text-sm mb-6">{plan.desc}</p>
                <ul className="space-y-2 text-left">
                  {plan.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start space-x-2 text-gray-300"
                    >
                      <span className="text-green-400 mt-1">✔</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                className={`mt-8 w-full py-2.5 rounded-xl font-semibold text-sm transition-colors ${
                  plan.isCurrent
                    ? "bg-gray-700 cursor-default text-gray-300"
                    : "bg-gradient-to-r from-amber-400 to-[#cdb383] hover:from-[#cdb383] hover:to-amber-400 hover:opacity-90 cursor-pointer"
                }`}
                onClick={()=> {setButtonType(plan.name); setShowForm(true)}}
              >
                {plan.button}
              </button>
            </div>
          </div>
        ))}
      </div>
      <SubscriptionForm showForm={showForm} setShowForm={setShowForm} buttonType={buttonType}/>
    </div>
  );
};

export default Plans;
