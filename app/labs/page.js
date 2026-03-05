import Link from "next/link"
import { labs } from "@/data/labs"

export default function LabsPage() {
  return (
    <div className="space-y-12">

      {/* HEADER */}
      <section>
        <h1 className="text-4xl font-bold dark:text-sky-400/100">
          Course Labs
        </h1>
        <p className="mt-3 text-slate-200 max-w-2xl text-slate-900">
          Each lab follows a structured format: About, Reading, Exercise,
          Reinforcement, and Quiz. Work through them sequentially to
          build strong foundational skills in Data Science.
        </p>
      </section>

      {/* LAB GRID */}
      <section className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
        {labs.map((lab, index) => (
          <Link
            key={lab.id}
            href={`/labs/${lab.id}`}
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">
                Lab {index + 1}
              </span>
              <span className="h-2 w-2 rounded-full bg-blue-600 group-hover:bg-blue-700 transition" />
            </div>

            <h2 className="mt-4 text-xl font-semibold text-slate-900 group-hover:text-blue-600 transition">
              {lab.title}
            </h2>

            <p className="mt-3 text-slate-700 text-sm leading-relaxed">
              Click to explore this lab and complete the activities.
            </p>

            <div className="mt-6 flex gap-2 text-xs text-slate-500">
              <span className="px-2 py-1 bg-slate-100 rounded">
                Reading
              </span>
              <span className="px-2 py-1 bg-slate-100 rounded">
                Exercise
              </span>
              <span className="px-2 py-1 bg-slate-100 rounded">
                Quiz
              </span>
            </div>
          </Link>
        ))}
      </section>

    </div>
  )
}
