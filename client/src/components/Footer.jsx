import { BsRobot } from 'react-icons/bs'
import { FaGithub } from 'react-icons/fa'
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
    <div className='bg-[#f1f3fb] flex justify-center px-4 pb-10 py-4 pt-10'>
      <div className='w-full max-w-6xl bg-white rounded-[24px] shadow-sm border border-slate-200 py-8 px-6 text-center'>
        <div className='flex justify-center items-center gap-3 mb-3'>
          <div className='bg-indigo-600 text-white p-2 rounded-lg'><BsRobot size={16} /></div>
          <h2 className='font-semibold'>InterviewIQ.AI</h2>
        </div>

        <p className='text-slate-500 text-sm max-w-xl mx-auto'>
          Your AI practice partner for interviews: sharpen your communication, strengthen your technical answers and build real confidence.
        </p>

        <div className='flex flex-wrap justify-center gap-6 mt-6 text-sm'>
          {links.map((link) => (
            <button key={link.label}
              onClick={link.onClick}
              className='text-slate-600 hover:text-indigo-600 transition'>
              {link.label}
            </button>
          ))}
          <a href="https://github.com/ShatakshiSaha19/interviewIQ"
            target="_blank"
            rel="noopener noreferrer"
            className='flex items-center gap-1 text-slate-600 hover:text-indigo-600 transition'>
            <FaGithub size={15} /> GitHub
          </a>
        </div>

        <div className='h-px bg-slate-100 my-6'></div>

        <p className='text-xs text-slate-400'>
          © {new Date().getFullYear()} InterviewIQ.AI · Built by Shatakshi Saha
        </p>
      </div>
    </div>
  )
}

export default Footer
