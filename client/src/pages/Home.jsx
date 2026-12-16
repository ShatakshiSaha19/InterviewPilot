import React from 'react'
import Navbar from '../components/Navbar.jsx'
import { useSelector } from 'react-redux'

import { motion } from "motion/react";
import { useState } from 'react';
import AuthModel from '../components/AuthModel.jsx';
import { useNavigate } from 'react-router-dom';


import {
  BsRobot,
  BsMic,
  BsClock,
  BsBarChart,
  BsFileEarmarkText,
  BsListCheck,
  BsSpeedometer2,
  BsFiletypePdf,
  BsChevronDown
} from "react-icons/bs";

import { HiSparkles } from "react-icons/hi";
import hrImg from "../assets/InterviewFree Images/HR.png";
import techImg from "../assets/InterviewFree Images/tech.png";
import confidenceImg from "../assets/InterviewFree Images/confi.png";
import creditImg from "../assets/InterviewFree Images/credit.png";
import evalImg from "../assets/InterviewFree Images/ai-ans.png";
import resumeImg from "../assets/InterviewFree Images/resume.png";
import pdfImg from "../assets/InterviewFree Images/pdf.png";
import analyticsImg from "../assets/InterviewFree Images/history.png";
import Footer from '../components/Footer.jsx';

function Home() {
  const { userData } = useSelector((state) => state.user)
  const [showAuth, setShowAuth] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)
  const navigate = useNavigate()

  // same rule for every button: ask to log in first, otherwise open the page
  const goTo = (path) => {
    if (!userData) {
      setShowAuth(true)
      return;
    }
    navigate(path)
  }

  const highlights = [
    { icon: <BsListCheck size={16} />, text: "5 tailored questions" },
    { icon: <BsSpeedometer2 size={16} />, text: "3 skill scores per answer" },
    { icon: <BsMic size={16} />, text: "Timed voice answers" },
    { icon: <BsFiletypePdf size={16} />, text: "Instant PDF report" },
  ]

  const faqs = [
    {
      q: "Is InterviewPilot free to use?",
      a: "Yes, to start. Every new account gets 100 free credits and one interview uses 50, so your first 2 interviews are free. You can buy more credits from the Pricing page anytime."
    },
    {
      q: "Do I need to upload my resume?",
      a: "No, it is optional. If you upload a PDF resume, the AI reads your projects and skills and asks questions about them. Without it, questions are based on your role and experience."
    },
    {
      q: "Which browser works best?",
      a: "Use Chrome or Edge to answer by voice, since they support speech recognition. In other browsers you can simply type your answers."
    },
    {
      q: "How are my answers scored?",
      a: "Each answer is scored from 0 to 10 on confidence, communication and correctness, with short feedback. Your final score is the average across all questions."
    },
    {
      q: "How long does one interview take?",
      a: "About 10 minutes. You get 5 questions, from easy to hard, with 60 to 120 seconds to answer each one."
    },
    {
      q: "Can I see my past interviews?",
      a: "Yes. The History page lists every interview with your progress chart, and you can reopen any report or download it as a PDF."
    },
  ]

  return (
    <div className='min-h-screen bg-[#f1f3fb] dark:bg-transparent flex flex-col'>
      <Navbar />
      <div className='flex-1 px-6 py-20'>
        <div className='max-w-6xl mx-auto'>
          <div className='flex justify-center mb-6'>
            <div className='bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-sm px-4 py-2 rounded-full flex items-center gap-2'>
              <HiSparkles size={16} className='bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400' />
              Your Personal AI Interview Coach
            </div>
          </div>
          <div className='text-center mb-28'>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className='text-4xl md:text-6xl font-semibold leading-tight max-w-4xl mx-auto'>
              Ace Your Next Interview with{" "}
              <span className='relative inline-block'>
                <span className='bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 px-5 py-1 rounded-full'>
                  AI Practice
                </span>
              </span>

            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className='text-slate-500 dark:text-slate-400 mt-6 max-w-2xl mx-auto text-lg'>
              Mock interviews tailored to your role and resume, with
              questions that get tougher as you go and instant
              feedback on every answer.
            </motion.p>
            <div className='flex flex-wrap justify-center gap-4 mt-10'>
              <motion.button
                onClick={() => goTo('/interview')}
                whileHover={{ opacity: 0.9, scale: 1.03 }}
                whileTap={{ opacity: 1, scale: 0.98 }}
                className='bg-indigo-600 text-white px-10 py-3 rounded-full hover:opacity-90 transition shadow-md'>
                Start Mock Interview
              </motion.button>
              <motion.button
                onClick={() => goTo('/history')}
                whileHover={{ opacity: 0.9, scale: 1.03 }}
                whileTap={{ opacity: 1, scale: 0.98 }}
                className='border border-slate-300 dark:border-slate-600 px-10 py-3 rounded-full
hover:bg-slate-100 dark:hover:bg-slate-800 transition'>
                My Interviews
              </motion.button>
            </div>

            {/* highlights strip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className='flex flex-wrap justify-center gap-3 mt-10'>
              {highlights.map((item) => (
                <div key={item.text}
                  className='flex items-center gap-2 bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900 text-slate-600 dark:text-slate-300 text-sm px-4 py-2 rounded-full shadow-sm'>
                  <span className='text-indigo-600 dark:text-indigo-400'>{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </motion.div>

          </div>
          <div className='flex flex-col md:flex-row justify-center items-center gap-10 mb-28'>
            {
              [
                {
                  icon: <BsRobot size={24} />,
                  step: "STEP 1",
                  title: "Pick Your Role & Level",
                  desc: "Questions are tuned to the job and experience you choose."
                },
                {
                  icon: <BsMic size={24} />,
                  step: "STEP 2",
                  title: "Talk to Your AI Interviewer",
                  desc: "Hear each question aloud and answer in your own voice."
                },
                {
                  icon: <BsClock size={24} />,
                  step: "STEP 3",
                  title: "Beat the Clock",
                  desc: "A countdown on every question builds real interview pressure."
                }
              ].map((item, index) => (
                <motion.div key={index}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 + index * 0.2 }}
                  whileHover={{ rotate: 0, scale: 1.06 }}
                  className={`
    relative bg-white dark:bg-slate-900 rounded-3xl border-2 border-indigo-100 dark:border-indigo-900
    hover:border-indigo-500 p-10 w-80 max-w-[90%] shadow-md
    hover:shadow-2xl
    transition-all duration-300
    ${index === 0 ? "rotate-[-4deg]" : ""}
    ${index === 1 ? "rotate-[3deg] md:-mt-6 shadow-xl" : ""}
    ${index === 2 ? "rotate-[-3deg]" : ""}
  `}>
                  <div className='absolute -top-8 left-1/2 -translate-x-1/2 bg-white dark:bg-slate-900 border-2 border-indigo-500 text-indigo-600 dark:text-indigo-400 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg'>
                    {item.icon}</div>
                  <div className='pt-10 text-center'>
                    <div className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold mb-2 tracking-wider">{item.step}</div>
                    <h3 className="font-semibold mb-3 text-lg">{item.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>

                  </div>


                </motion.div>
              ))

            }
          </div>

          <div className='mb-32'>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className='text-4xl font-semibold text-center mb-16'
            >
              Everything You Need to{" "}
              <span className="text-indigo-600 dark:text-indigo-400">Prepare</span>
            </motion.h2>
            <div className='grid md:grid-cols-2 gap-10'>
              {
                [
                  {
                    image: evalImg,
                    icon: <BsBarChart size={20} />,
                    title: "Instant Answer Scoring",
                    desc: "Every answer is rated on confidence, communication and correctness."
                  },
                  {
                    image: resumeImg,
                    icon: <BsFileEarmarkText size={20} />,
                    title: "Questions From Your Resume",
                    desc: "Upload your resume and get asked about your own projects and skills."
                  },
                  {
                    image: pdfImg,
                    icon: <BsFileEarmarkText size={20} />,
                    title: "Report You Can Keep",
                    desc: "Download a PDF with your scores, feedback and tips to improve."
                  },
                  {
                    image: analyticsImg,
                    icon: <BsBarChart size={20} />,
                    title: "Progress Tracking",
                    desc: "See all past interviews and watch your score trend over time."
                  }
                ].map((item, index) => (
                  <motion.div key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className=' bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all'>
                    <div className='flex flex-col md:flex-row items-center gap-8'>
                      <div className='w-full md:w-1/2 flex justify-center'>
                        <img src={item.image} alt={item.title}
                          className='w-full h-auto object-contain max-h-64' />
                      </div>

                      <div className='w-full md:w-1/2'>
                        <div className='bg-indigo-50 dark:bg-indigo-500/10  text-indigo-600 dark:text-indigo-400 w-12 h-12
  rounded-xl flex items-center justify-center mb-6'>
                          {item.icon}
                        </div>
                        <h3 className='font-semibold mb-3 text-xl'>{item.title}
                        </h3>
                        <p className='text-slate-500 dark:text-slate-400 text-sm leading-relaxed'>
                          {item.desc}</p>
                      </div>

                    </div>

                  </motion.div>
                ))
              }
            </div>

          </div>
          <div className='mb-32'>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className='text-4xl font-semibold text-center mb-16'
            >
              Practice{" "}
              <span className="text-indigo-600 dark:text-indigo-400">Your Way</span>
            </motion.h2>
            <div className='grid md:grid-cols-2 gap-10'>
              {
                [
                  {
                    img: hrImg,
                    title: "HR Round",
                    desc: "Behavioural questions that test how you communicate."
                  },
                  {
                    img: techImg,
                    title: "Technical Round",
                    desc: "In-depth questions on the skills your role needs."
                  },
                  {
                    img: confidenceImg,
                    title: "Confidence Score",
                    desc: "Find out how clear and confident your answers sound."
                  },
                  {
                    img: creditImg,
                    title: "Flexible Credits",
                    desc: "Start free, then top up whenever you need more sessions."
                  }
                ].map((mode, index) => (
                  <motion.div key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -6 }}
                    className=' bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all'>

                    <div className='flex items-center justify-between gap-6'>
                      <div className="w-1/2">
                        <h3 className="font-semibold text-xl mb-3">
                          {mode.title}
                        </h3>

                        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                          {mode.desc}
                        </p>
                      </div>
                      {/* RIGHT IMAGE */}
                      <div className="w-1/2 flex justify-end">
                        <img
                          src={mode.img}
                          alt={mode.title}
                          className="w-28 h-28 object-contain"
                        />
                      </div>


                    </div>

                  </motion.div>
                ))
              }
            </div>

          </div>

          {/* FAQ */}
          <div className='mb-32'>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className='text-4xl font-semibold text-center mb-16'
            >
              Frequently Asked{" "}
              <span className="text-indigo-600 dark:text-indigo-400">Questions</span>
            </motion.h2>
            <div className='max-w-3xl mx-auto space-y-4'>
              {faqs.map((item, index) => {
                const isOpen = openFaq === index
                return (
                  <motion.div key={item.q}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className='bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm'>
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className='w-full flex items-center justify-between gap-4 text-left px-6 py-5 font-medium text-slate-800 dark:text-slate-100'>
                      {item.q}
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className='text-indigo-600 dark:text-indigo-400 shrink-0'>
                        <BsChevronDown size={16} />
                      </motion.span>
                    </button>
                    {isOpen && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className='px-6 pb-5 text-sm text-slate-500 dark:text-slate-400 leading-relaxed'>
                        {item.a}
                      </motion.p>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* call-to-action banner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className='bg-gradient-to-r from-indigo-600 to-violet-600 rounded-3xl px-8 py-14 text-center text-white shadow-xl'>
            <h2 className='text-3xl md:text-4xl font-semibold'>
              Ready for your next interview?
            </h2>
            <p className='text-indigo-100 mt-4 max-w-xl mx-auto'>
              Practise today and walk in confident tomorrow. Your first 2 interviews are on us.
            </p>
            <motion.button
              onClick={() => goTo('/interview')}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className='mt-8 bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 font-semibold px-10 py-3 rounded-full shadow-md hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition'>
              Start Mock Interview
            </motion.button>
          </motion.div>

        </div>
      </div>
      {showAuth && <AuthModel onClose={() => setShowAuth(false)} />}
        <Footer />
    </div >
  )

}

export default Home
