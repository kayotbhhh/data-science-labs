"use client"

import { use } from "react"
import { useState } from "react"
import { labs } from "@/data/labs"
import Quiz from "@/components/Quiz"
import DataCleaningDetective from "@/components/DataCleaningDetective"


export default function LabPage({ params }) {
  const resolvedParams = use(params)
  const lab = labs.find((l) => l.id === resolvedParams.id)
  const [active, setActive] = useState("about")

  if (!lab) return <div>Lab not found</div>

  const sections = [
    { key: "about", label: "About", desc: "Learn about the lab" },
    { key: "reading", label: "Reading", desc: "Understand key concepts" },
    { key: "exercise", label: "Exercise", desc: "Try a hands-on exercise" },
    { key: "reinforcement", label: "Reinforcement", desc: "Keep learning" },
    { key: "quiz", label: "Quiz", desc: "Test your knowledge" },
  ]

  return (
    <div className="flex gap-12">

      {/* LEFT SIDEBAR */}
      <div className="w-72 bg-slate-100 p-8 rounded-2xl border border-slate-200 h-fit sticky top-6 self-start">
        <h2 className="text-2xl font-bold mb-6 text-slate-900">
          Table of Contents
        </h2>

        <div className="space-y-6">
          {sections.map((section) => (
            <div key={section.key}>
              <button
                onClick={() => setActive(section.key)}
                className={`block w-full text-left text-lg font-semibold ${
                  active === section.key
                    ? "bg-blue-300 px-2 py-1"
                    : "text-slate-900"
                }`}
              >
                {section.label}
              </button>
              <p className="text-slate-600 text-sm">
                {section.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CONTENT AREA */}
      <div className="flex-1 bg-white p-10 rounded-2xl border border-slate-200">

        {active === "about" && (
          <div className="space-y-10 max-w-4xl">
            <h1 className="text-3xl font-bold text-slate-900">
              Data Cleaning
            </h1>
            <p className="text-slate-700 leading-relaxed">
              In this lab, you will explore common data quality issues
              including missing values, noisy data, outliers, and
              inconsistencies. You will learn how to detect and fix
              these issues using statistical techniques and validation rules.
            </p>
          </div>
        )}

      {active === "reading" && (
  <div className="space-y-10 max-w-4xl">

    <h1 className="text-3xl font-bold text-slate-900">
      Understanding Data Cleaning
    </h1>

    <p className="text-lg text-slate-700">
      Data cleaning is one of the most important steps in the data science
      workflow. Before any analysis or machine learning model can be applied,
      the dataset must be inspected for errors, inconsistencies, and missing
      values. In real-world data, it is extremely common to encounter problems
      such as incomplete records, duplicate entries, incorrect formatting,
      or unrealistic values. If these issues are not corrected, they can lead
      to misleading conclusions and poor predictive models.
    </p>

    <p className="text-lg text-slate-700">
      Studies in data science estimate that analysts spend between
      <strong> 60% and 80% of their time cleaning and preparing data </strong>
      before performing any actual analysis. This makes data cleaning a
      fundamental skill for anyone working with data.
    </p>

    {/* IMAGE */}
    <div className="rounded-xl overflow-hidden shadow-lg">
      <img
        src="/images/Data Cleaning Cycle.avif"
        alt="Data Cleaning Cycle"
        className="w-full"
      />
    </div>

    <h2 className="text-2xl font-semibold text-slate-900">
      Common Data Quality Problems
    </h2>

    <ul className="list-disc pl-6 text-lg text-slate-700 space-y-2">
      <li>Missing values (empty fields or "N/A")</li>
      <li>Duplicate records</li>
      <li>Incorrect data formats</li>
      <li>Outliers or impossible values</li>
      <li>Inconsistent capitalization or spacing</li>
      <li>Encoding errors in text data</li>
    </ul>

    <p className="text-lg text-slate-700">
      For example, if a dataset contains ages such as <strong>-5</strong> or
      <strong> 200</strong>, these values are likely errors. Similarly, email
      addresses without an "@" symbol or names with extra spaces can cause
      problems during analysis.
    </p>

    {/* SECOND IMAGE */}
    <div className="rounded-xl overflow-hidden shadow-lg">
      <img
        src="https://images.unsplash.com/photo-1543286386-713bdd548da4"
        alt="Data cleaning process"
        className="w-full"
      />
    </div>

    <h2 className="text-2xl font-semibold text-slate-900">
      Why Data Cleaning Matters
    </h2>

    <p className="text-lg text-slate-700">
      Poor data quality can significantly affect the accuracy of statistical
      analysis and machine learning models. If a dataset contains incorrect
      values, duplicated rows, or inconsistent formatting, models trained on
      this data will learn incorrect patterns. As a result, predictions become
      unreliable and decision-making can suffer.
    </p>

    <p className="text-lg text-slate-700">
      Cleaning data improves reliability, ensures consistent formatting,
      and helps analysts uncover meaningful insights from their datasets.
    </p>

    {/* THIRD IMAGE */}
    <div className="rounded-xl overflow-hidden shadow-lg">
      <img
        src="/images/What-data-scientists-spend-the-most-time-doing.jpg"
        alt="Data cleaning process"
        className="w-full"
      />
    </div>

    <p className="text-lg text-slate-700">
      As illustrated above, a significant portion of a data scientist’s time
      is spent preparing and cleaning datasets. Although it may seem tedious,
      proper data cleaning ensures that the insights generated from the data
      are trustworthy and accurate.
    </p>

  </div>
)}

        {active === "exercise" && (
        <DataCleaningDetective />
      )}

       {active === "reinforcement" && (
  <div className="space-y-10 max-w-4xl">

    <h1 className="text-3xl font-bold mb-4 text-slate-700">
      Reinforcement: Learn More About Data Cleaning
    </h1>

    <p className="text-lg text-slate-700">
      Data cleaning is one of the most important skills in data science.
      The following videos explain common data quality issues and show
      practical techniques for preparing datasets before analysis.
      Watch these videos to strengthen your understanding of how
      real data scientists clean and prepare data.
    </p>

    {/* Video 1 */}
    <div className="space-y-3">
      <h2 className="text-xl font-semibold text-slate-700">
        What is Data Cleaning?
      </h2>

      <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
        <iframe
          className="w-full h-full"
          src="https://www.youtube.com/embed/WpX2F2BS3Qc"
          title="What is Data Cleaning"
          allowFullScreen
        />
      </div>
    </div>

    {/* Video 2 */}
      <div className="space-y-3">
    <h2 className="text-xl font-semibold text-slate-700">
      Practical Data Cleaning Walkthrough
    </h2>

    <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
      <iframe
        className="w-full h-full"
        src="https://www.youtube.com/embed/qxpKCBV60U4"
        title="Practical Data Cleaning Walkthrough"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  </div>

    {/* Video 3 */}
    <div className="space-y-3">
      <h2 className="text-xl font-semibold text-slate-700">
        Preparing Data for Analysis
      </h2>

      <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
        <iframe
          className="w-full h-full"
          src="https://www.youtube.com/embed/kCP-H8VRDCw"
          title="Preparing Data for Analysis"
          allowFullScreen
        />
      </div>
    </div>

  </div>
)}

        {active === "quiz" && (
          <Quiz questions={lab.quiz} />
        )}

      </div>
    </div>
  )
}


