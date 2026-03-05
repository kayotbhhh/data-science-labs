"use client"

import { useState, useEffect } from "react"
import confetti from "canvas-confetti"

export default function DataCleaningDetective() {

  const initialData = [
    { id: 1001, name: "Smith ", email: "john@example.com", age: 25, salary: "$50000", date: "12/31/2023" },
    { id: 1002, name: "Mary", email: "mary.gmail.com", age: -5, salary: 42000, date: "31/12/2023" },
    { id: 1003, name: "JosÃ©", email: "jose@example.com", age: 30, salary: 50000, date: "10/11/2023" },
    { id: 1003, name: "Anna", email: "anna@example.com", age: 28, salary: 48000, date: "11/10/2023" },
  ]

  const [data, setData] = useState(initialData)
  const [selectedCell, setSelectedCell] = useState(null)
  const [foundIssues, setFoundIssues] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [feedback, setFeedback] = useState("")
  const [score, setScore] = useState(0)
  const [time, setTime] = useState(0)

  // ⏱ Timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => prev + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const issues = {
    "Smith ": {
      problem: "Trailing space in name",
      corrected: "Smith"
    },
    "mary.gmail.com": {
      problem: "Invalid email format",
      corrected: "mary@gmail.com"
    },
    "-5": {
      problem: "Impossible age",
      corrected: 22
    },
    "$50000": {
      problem: "Currency symbol in numeric field",
      corrected: 50000
    },
    "JosÃ©": {
      problem: "Invalid naming format",
      corrected: "José"
    },
    "1003-duplicate": {
      problem: "Duplicate ID",
      corrected: 1004
    },
    "31/12/2023": {
      problem: "Swapped day/month date format",
      corrected: "12/31/2023"
    }
  }

  const handleCellClick = (value, rowIndex, key) => {

    // Duplicate ID special case
    if (key === "id" && value === 1003 && rowIndex === 3 && !foundIssues.includes("1003-duplicate")) {
      setSelectedCell({ value: "1003-duplicate", rowIndex, key })
      setShowModal(true)
      return
    }

    if (issues[value] && !foundIssues.includes(value)) {
      setSelectedCell({ value, rowIndex, key })
      setShowModal(true)
      setFeedback("")
    }
  }

  const handleFix = (choice) => {
    const issue = issues[selectedCell.value]

    if (choice === issue.problem) {

      const updated = [...data]

      if (selectedCell.value === "1003-duplicate") {
        updated[selectedCell.rowIndex][selectedCell.key] = issue.corrected
      } else {
        updated[selectedCell.rowIndex][selectedCell.key] = issue.corrected
      }

      setData(updated)
      setFoundIssues([...foundIssues, selectedCell.value])
      setScore(score + 10)
      setFeedback("Correct! Issue fixed.")
    } else {
      setScore(score - 2)
      setFeedback("Incorrect. -2 points.")
    }
  }

  const handleContinue = () => {
  setShowModal(false)
  setSelectedCell(null)
  setFeedback("")
}

  useEffect(() => {
    if (foundIssues.length === 7) {
      confetti({
        particleCount: 200,
        spread: 120
      })
    }
  }, [foundIssues])

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold text-slate-900">
        🕵🏽 Cleaning Detective Challenge
      </h1>

     <div className="flex gap-8 text-lg font-bold text-slate-900">
  <div className="px-4 py-2 bg-yellow-200 rounded-lg shadow">
    🏆 Score: {score}
  </div>

  <div className="px-4 py-2 bg-green-200 rounded-lg shadow">
    ⏱ Time: {time}s
  </div>

  <div className="px-4 py-2 bg-blue-200 rounded-lg shadow">
    🧩 Issues Found: {foundIssues.length} / 7
  </div>
</div>


      <div className="overflow-x-auto rounded-2xl shadow-lg border border-blue-200 bg-white">
        <table className="min-w-full text-sm text-slate-800">

            <thead className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
            <tr>
                <th className="p-4 text-left">ID</th>
                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Email</th>
                <th className="p-4 text-left">Age</th>
                <th className="p-4 text-left">Salary</th>
                <th className="p-4 text-left">Date</th>
            </tr>
            </thead>

            <tbody>
            {data.map((row, rowIndex) => (
                <tr
                key={rowIndex}
                className={`border-t transition ${
                    rowIndex % 2 === 0 ? "bg-blue-50" : "bg-indigo-50"
                } hover:bg-yellow-100`}
                >
                {Object.entries(row).map(([key, value], colIndex) => {

                    const isSuspicious =
                    issues[value] ||
                    (key === "id" && value === 1003 && rowIndex === 3)

                    return (
                    <td
                        key={colIndex}
                        onClick={() => handleCellClick(value, rowIndex, key)}
                        className={`p-4 cursor-pointer font-medium transition ${
                        isSuspicious
                            ? "text-red-600 hover:bg-red-100"
                            : "text-slate-800"
                        }`}
                    >
                        {value}
                    </td>
                    )
                })}
                </tr>
            ))}
            </tbody>
        </table>
        </div>


      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-white p-8 rounded-2xl w-96 space-y-6 shadow-2xl border border-blue-200">
            <h2 className="text-2xl font-bold text-slate-900">Identify the issue:</h2>

            {Object.values(issues).map((issue, index) => (
              <button
                key={index}
                onClick={() => handleFix(issue.problem)}
                className="block w-full text-left px-5 py-3 rounded-xl border border-blue-200 bg-blue-50 text-slate-900 font-semibold hover:bg-blue-200 transition"
              >
                {issue.problem}
              </button>
            ))}

            {feedback && (
              <div className="mt-4 text-sm font-semibold text-blue-600">
                {feedback}
              </div>
            )}

            {feedback && (
            <button
              onClick={handleContinue}
              className="w-full mt-4 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              Continue →
            </button>
          )}
          </div>
        </div>
      )}

      {foundIssues.length === 7 && (
        <div className="p-6 bg-green-100 border border-green-200 rounded-xl font-bold text-green-800">
          🎉 Dataset fully cleaned! You are officially a Data Cleaning Detective!
        </div>
      )}

    </div>
  )
}
