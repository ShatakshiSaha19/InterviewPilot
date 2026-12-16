import React, { useState } from 'react'
import { FaArrowLeft, FaCheckCircle } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import { motion } from "motion/react"
import { ServerURL } from '../App'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/userSlice'

function Pricing() {
  const navigate = useNavigate()
  const [selectedPlan, setSelectedPlan] = useState("free")
  const [loadingPlan, setLoadingPlan] = useState(null);
  const dispatch=useDispatch()
  
  const plans = [
    {
      id: "free",
      name: "Free",
      price: "₹0",
      credits: 100,
      description: "Perfect for beginners starting interview preparation.",
      features: [
        "100 AI Interview Credits",
        "Basic Performance Report",
        "Voice Interview Access",
        "Limited History Tracking",
      ],
      default: true,
    },
    {
      id: "basic",
      name: "Starter Pack",
      price: "₹100",
      credits: 150,
      description: "Great for focused practice and skill improvement.",
      features: [
        "150 AI Interview Credits",
        "Detailed Feedback",
        "Performance Analytics",
        "Full Interview History",
      ],
    },
    {
      id: "pro",
      name: "Pro Pack",
      price: "₹500",
      credits: 650,
      description: "Best value for serious job preparation.",
      features: [
        "650 AI Interview Credits",
        "Advanced AI Feedback",
        "Skill Trend Analysis",
        "Priority AI Processing",
      ],
      badge: "Best Value",
    },
  ];
  const handlePayment = async (plan) => {
    try {
      setLoadingPlan(plan.id)

      const amount =
        plan.id === "basic" ? 100 :
          plan.id === "pro" ? 500 : 0;
      const result = await axios.post(ServerURL + "/api/payment/order", {
        planId: plan.id,
        amount: amount,
        credits: plan.credits,
      }, { withCredentials:true })
     

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: result.data.amount,
        currency: "INR",
        name: "InterviewPilot",
        description: `${plan.name} - ${plan.credits} Credits`,
        order_id: result.data.id,


        handler: async function (response) {
          const verifypay = await axios.post(ServerURL + "/api/payment/verify" , response , {withCredentials:true})
dispatch(setUserData(verifypay.data.user))

  alert("Payment Successful 🎉 Credits Added!");
  navigate("/")
        },
        theme: {
          color: "#6366f1",
        },


      }

      const rzp = new window.Razorpay(options)
      rzp.open()
      setLoadingPlan(null)

    
    } catch (error) {
      console.log(error)
      setLoadingPlan(null)
  }
}

return (
  <div className='min-h-screen bg-gradient-to-br from-slate-50 dark:from-slate-950 to-violet-50 dark:to-slate-900 py-16 px-6'>

    <div className='max-w-6xl mx-auto mb-14 flex items-start gap-4'>

      <button onClick={() => navigate("/")} className='mt-2 p-3 rounded-full bg-white dark:bg-slate-900 shadow hover:shadow-md transition'>
        <FaArrowLeft className='text-slate-600 dark:text-slate-300' />
      </button>
      <div className="text-center w-full">
        <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100">
          Choose Your Plan
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-3 text-lg">
          Flexible pricing to match your interview preparation goals.
        </p>
      </div>
    </div>
    <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>

      {plans.map((plan) => {
        const isSelected = selectedPlan === plan.id

        return (
          <motion.div key={plan.id}
            whileHover={!plan.default && { scale: 1.03 }}
            onClick={() => !plan.default && setSelectedPlan(plan.id)}

            className={`relative rounded-3xl p-8 transition-all duration-300 border
  ${isSelected
                ? "border-violet-600 shadow-2xl bg-white dark:bg-slate-900"
                : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-md"
              }
  ${plan.default ? "cursor-default" : "cursor-pointer"}
`}
          >
            {/* Badge */}
            {plan.badge && (
              <div className="absolute top-6 right-6 bg-violet-600 text-white text-xs px-4 py-1 rounded-full shadow">
                {plan.badge}
              </div>
            )}

            {/* Default Tag */}
            {plan.default && (
              <div className="absolute top-6 right-6 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs px-3 py-1 rounded-full">
                Default
              </div>
            )}

            {/* Plan Name */}
            <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">
              {plan.name}
            </h3>

            {/* Price */}
            <div className="mt-4">
              <span className="text-3xl font-bold text-violet-600 dark:text-violet-400">
                {plan.price}
              </span>
              <p className="text-slate-500 dark:text-slate-400 mt-1">
                {plan.credits} Credits
              </p>
            </div>

            {/* Description */}
            <p className="text-slate-500 dark:text-slate-400 mt-4 text-sm leading-relaxed">
              {plan.description}
            </p>

            {/* Features */}
            <div className="mt-6 space-y-3 text-left">
              {plan.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <FaCheckCircle className="text-violet-500 text-sm" />
                  <span className="text-slate-700 dark:text-slate-200 text-sm">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
            {!plan.default &&
              <button
                disabled={loadingPlan === plan.id}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!isSelected) {
                    setSelectedPlan(plan.id)
                  } else {
                    handlePayment(plan)
                  }

                }}
                className={`w-full mt-8 py-3 rounded-xl font-semibold transition ${isSelected
                  ? "bg-violet-600 text-white hover:opacity-90"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-violet-50 dark:hover:bg-violet-500/10"
                  }`}>

                {loadingPlan === plan.id
                  ? "Processing..."
                  : isSelected
                    ? "Proceed to Pay"
                    : "Select Plan"}



              </button>}


          </motion.div>
        )
      })}
    </div>


  </div>


)
}

export default Pricing