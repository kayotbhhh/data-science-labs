"use client"

import { useState } from "react"

export default function Quiz({ questions }) {
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(0)

  const handleSelect = (questionIndex, option) => {
    if (submitted) return

    setAnswers({
      ...answers,
      [questionIndex]: option,
    })
  }

  const handleSubmit = () => {
    let correct = 0

    questions.forEach((q, index) => {
      if (answers[index] === q.answer) {
        correct++
      }
    })

    setScore(correct)
    setSubmitted(true)
  }

  const handleRetry = () => {
    setAnswers({})
    setSubmitted(false)
    setScore(0)
  }

  return (
    <div className="space-y-8 max-w-3xl">

      <h1 className="text-3xl font-bold text-slate-900">
        Quiz
      </h1>

      {questions.map((q, index) => (
        <div
          key={index}
          className="p-6 border border-slate-200 rounded-xl bg-slate-50 text-slate-900"
        >
          <p className="font-semibold mb-4">
            {index + 1}. {q.question}
          </p>

          <div className="space-y-2">
            {q.options.map((option, i) => {

              let style = "bg-white hover:bg-slate-100"

              if (submitted) {
                if (option === q.answer) {
                  style = "bg-green-500 text-white"
                } 
                else if (answers[index] === option && option !== q.answer) {
                  style = "bg-red-500 text-white"
                }
              } else if (answers[index] === option) {
                style = "bg-blue-600 text-white"
              }

              return (
                <button
                  key={i}
                  onClick={() => handleSelect(index, option)}
                  className={`block w-full text-left px-4 py-2 rounded-lg border transition ${style}`}
                >
                  {option}
                </button>
              )
            })}
          </div>
        </div>
      ))}

      {!submitted && (
        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-semibold"
        >
          Submit Quiz
        </button>
      )}

      {submitted && (
        <div className="p-6 rounded-xl border space-y-4 bg-slate-100 text-slate-900">

          <p className="text-xl font-bold">
            Your Score: {score} / {questions.length}
          </p>

          {score >= 3 ? (
            <p className="text-green-700 font-semibold">
              🎉 Congratulations! Thank you for finishing the Data Cleaning Lab.
            </p>
          ) : (
            <div className="space-y-3">
              <p className="text-red-700 font-semibold">
                You scored below the passing threshold. Try again to improve your understanding.
              </p>

              <button
                onClick={handleRetry}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
              >
                Try Again
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  )
}