import { BsSendFill } from 'react-icons/bs'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Footer() {
  const navigate = useNavigate()
  const { userData } = useSelector((state) => state.user)

  const links = [
    { label: "Home", onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
    { label: "Pricing", onClick: () => navigate("/pricing") },
    // history needs a logged-in user, so only show it then
    ...(userData ? [{ label: "My Interviews", onClick: () => navigate("/history") }] : []),
  ]

  return (
    <div className='bg-[#f1f3fb] dark:bg-transparent flex justify-center px-4 pb-10 py-4 pt-10'>
      <div className='w-full max-w-6xl bg-white dark:bg-slate-900 rounded-[24px] shadow-sm border border-slate-200 dark:border-slate-700 py-8 px-6 text-center'>
        <div className='flex justify-center items-center gap-3 mb-3'>
          <div className='bg-indigo-600 text-white p-2 rounded-lg'><BsSendFill size={16} /></div>
          <h2 className='font-semibold'>InterviewPilot</h2>
        </div>

        <p className='text-slate-500 dark:text-slate-400 text-sm max-w-xl mx-auto'>
          Your AI practice partner for interviews: sharpen your communication, strengthen your technical answers and build real confidence.
        </p>

        <div className='flex flex-wrap justify-center gap-6 mt-6 text-sm'>
          {links.map((link) => (
            <button key={link.label}
              onClick={link.onClick}
              className='text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition'>
              {link.label}
            </button>
          ))}
        </div>

        <div className='h-px bg-slate-100 dark:bg-slate-800 my-6'></div>

        <p className='text-xs text-slate-400 dark:text-slate-500'>
          © {new Date().getFullYear()} InterviewPilot · Built by Shatakshi Saha
        </p>
      </div>
    </div>
  )
}

export default Footer
