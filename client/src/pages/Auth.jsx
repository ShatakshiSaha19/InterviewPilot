import React from 'react'
import { BsSendFill } from "react-icons/bs";
import { IoSparkles } from "react-icons/io5";
import { motion } from "motion/react"
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../utils/firebase';
import axios from 'axios';
import { ServerURL } from '../App';
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/userSlice.js';
function Auth({ isModel = false }) {

  const disPatch = useDispatch()
  const handleGoogleAuth = async () => {
    try {
      const response = await signInWithPopup(auth, provider);
      let User = response.user;
      let name = User.displayName;
      let email = User.email;
      const result = await axios.post(ServerURL + "/api/auth/google", { name, email }, { withCredentials: true })
      disPatch(setUserData(result.data))
    } catch (error) {
      console.log(error)
      disPatch(setUserData(null))
    }
  }
  return (
    <div className={`
  w-full
  ${isModel ? "py-4" : "min-h-screen bg-[#f1f3fb] dark:bg-transparent flex items-center justify-center px-6 py-20"}
`}>
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}//upar se niche aane ka effect -40 to 0
        transition={{ duration: 1.05 }}
        className={`
  w-full
  ${isModel ? "max-w-md p-8 rounded-3xl" : "max-w-lg p-12 rounded-[32px]"}
  bg-white dark:bg-slate-900 shadow-2xl border border-slate-200 dark:border-slate-700
`}>

        <div className='flex items-center justify-center gap-3 mb-6'>
          <div className='bg-indigo-600 text-white p-2 rounded-lg'>
            <BsSendFill size={18} />
          </div>
          <h2 className='font-semibold text-lg'>InterviewPilot</h2>

        </div>
        <h1 className='text-2xl md:text-3xl font-semibold text-center leading-snug mb-4'>
          Continue with{" "}
          <span className='bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 px-3 py-1 rounded-full inline-flex items-center gap-2'>
            <IoSparkles size={16} />
            AI Smart Interview
          </span>
        </h1>
        <p className='text-slate-500 dark:text-slate-400 text-center text-sm md:text-base leading-relaxed mb-8'>
          Sign in to start AI-powered mock interviews,
          track your progress, and unlock detailed performance insights.
        </p>
        <motion.button
          onClick={handleGoogleAuth}
          whileHover={{ opacity: 0.9, scale: 1.03 }}
          whileTap={{ opacity: 1, scale: 0.98 }}
          className='w-full flex items-center justify-center gap-3 py-3 bg-indigo-600 text-white rounded-full shadow-md '>
          <FcGoogle size={20} />
          Continue with Google
        </motion.button>
      </motion.div>

    </div>
  )
}

export default Auth
