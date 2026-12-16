import { useMemo } from 'react'
import { motion } from "motion/react"
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts"
import { FaClipboardList, FaChartLine, FaTrophy } from "react-icons/fa"

function ProgressSummary({ interviews }) {

  // only completed interviews have a meaningful final score
  const completed = useMemo(
    () => interviews.filter((item) => item.status === "completed"),
    [interviews]
  )

  const stats = useMemo(() => {
    if (completed.length === 0) {
      return { average: 0, best: 0 }
    }
    const scores = completed.map((item) => item.finalScore || 0)
    const total = scores.reduce((sum, score) => sum + score, 0)

    return {
      average: Number((total / scores.length).toFixed(1)),
      best: Number(Math.max(...scores).toFixed(1)),
    }
  }, [completed])

  // API sends newest first, chart should read oldest -> newest (left to right)
  const chartData = useMemo(
    () =>
      [...completed].reverse().map((item, index) => ({
        name: `#${index + 1}`,
        score: Number((item.finalScore || 0).toFixed(1)),
        role: item.role,
        date: new Date(item.createdAt).toLocaleDateString(),
      })),
    [completed]
  )

  const cards = [
    {
      icon: <FaClipboardList size={18} />,
      label: "Interviews Taken",
      value: interviews.length,
    },
    {
      icon: <FaChartLine size={18} />,
      label: "Average Score",
      value: `${stats.average}/10`,
    },
    {
      icon: <FaTrophy size={18} />,
      label: "Best Score",
      value: `${stats.best}/10`,
    },
  ]

  return (
    <div className='mb-10 space-y-6'>
      <h2 className='text-xl font-semibold text-slate-800 dark:text-slate-100'>My Progress</h2>

      <div className='grid grid-cols-1 sm:grid-cols-3 gap-6'>
        {cards.map((card, index) => (
          <motion.div key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className='bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-md border border-slate-100 dark:border-slate-800 flex items-center gap-4'>
            <div className='bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 w-12 h-12 rounded-xl flex items-center justify-center'>
              {card.icon}
            </div>
            <div>
              <p className='text-2xl font-bold text-slate-800 dark:text-slate-100'>{card.value}</p>
              <p className='text-xs text-slate-400 dark:text-slate-500'>{card.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className='bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-md border border-slate-100 dark:border-slate-800'>
        <h3 className='text-base font-semibold text-slate-700 dark:text-slate-200 mb-4'>Score Trend</h3>

        {chartData.length < 2 ? (
          <p className='text-sm text-slate-500 dark:text-slate-400 text-center py-10'>
            Complete at least 2 interviews to see your score trend.
          </p>
        ) : (
          <div className='h-64'>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 10]} />
                <Tooltip
                  formatter={(value) => [`${value}/10`, "Score"]}
                  labelFormatter={(label, payload) =>
                    payload?.[0]?.payload
                      ? `${payload[0].payload.role} • ${payload[0].payload.date}`
                      : label
                  }
                />
                <Line type="monotone"
                  dataKey="score"
                  stroke="#6366f1"
                  strokeWidth={3}
                  dot={{ r: 4, fill: "#6366f1" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </motion.div>
    </div>
  )
}

export default ProgressSummary
