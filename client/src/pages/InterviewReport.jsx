import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from "axios"
import { ServerURL } from '../App';
import Step3Report from '../components/Step3Report';
function InterviewReport() {
  const { id } = useParams()
  const [report, setReport] = useState(null);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const result = await axios.get(ServerURL + "/api/interview/report/" + id, { withCredentials: true })

        console.log(result.data)
        setReport({
          ...result.data,
          finalScore: Number((result.data.finalScore || 0).toFixed(1))
        })
      } catch (error) {
        console.log(error)
      }
    }

    fetchReport()
  },[])
  if (!report) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500 dark:text-slate-400 text-lg">
          Loading Report...
        </p>
      </div>
    );
  }

  return <Step3Report report={report}/>
}

export default InterviewReport