import Image from "next/image"
import Link from "next/link"

export default function Home() {
  return (
    <div className="space-y-16">

      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-amber-50" />

        <div className="relative grid md:grid-cols-2 gap-10 p-10 md:p-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Spring 2026 · Data Science Course
            </div>

            <h1 className="mt-5 text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
              Data Science Labs
            </h1>

            <p className="mt-4 text-lg leading-relaxed text-slate-700">
              A hands on lab hub for learning Python, data analysis, visualization, and machine learning.
              Each lab includes readings, exercises, reinforcement practice, and auto graded quizzes.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/labs"
                className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white shadow hover:bg-blue-700 transition"
              >
                View Labs
              </Link>

              <a
                href="#about-course"
                className="rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-800 hover:bg-slate-50 transition"
              >
                Learn More
              </a>
            </div>

            <p className="mt-5 text-sm text-slate-600">
              Instructor: <span className="font-semibold text-slate-800">Dr. Anwar</span>
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-white">
            <Image
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
              alt="Data dashboard"
              width={900}
              height={650}
              className="h-full w-full object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* ABOUT COURSE */}
      <section id="about-course" className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <h2 className="text-3xl font-bold text-slate-1900">
            What is Data Science?
          </h2>
          <p className="mt-3 text-slate-1000 leading-relaxed">
            Data Science combines statistics, programming, and domain knowledge to turn raw data into insight.
            You will learn how to explore datasets, communicate findings, and build models that predict outcomes.
          </p>
        </div>

        <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Learn by doing
            </h3>
            <p className="mt-2 text-slate-700">
              Every topic comes with guided tasks and hands on practice using real datasets.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Practice and reinforcement
            </h3>
            <p className="mt-2 text-slate-700">
              Reinforcement activities help you build confidence through repetition and challenge problems.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Auto graded quizzes
            </h3>
            <p className="mt-2 text-slate-700">
              Quick quizzes help you check your understanding before moving to the next lab.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Clear structure
            </h3>
            <p className="mt-2 text-slate-700">
              Each lab follows the same format: About, Reading, Exercise, Reinforcement, Quiz.
            </p>
          </div>
        </div>
      </section>

      {/* INSTRUCTOR */}
      <section className="rounded-3xl border border-slate-200 bg-white p-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              Meet Your Instructor
            </h2>
            <p className="mt-3 text-slate-700 leading-relaxed max-w-2xl">
              This course is taught by <span className="font-semibold text-slate-900">Dr. Anwar</span>.
              The labs are designed to help students build practical skills step by step, using real world examples
              and a structured workflow that makes learning feel clear and consistent.
            </p>
          </div>

          <Link
            href="/labs"
            className="rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-800 transition w-fit"
          >
            Start a Lab
          </Link>
        </div>
      </section>

    </div>
  )
}
