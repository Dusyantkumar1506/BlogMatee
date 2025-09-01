"use client";
import { UserCircle } from "lucide-react";

const avatars = [
  <UserCircle className="w-7 h-7 text-green-600" />,
  <UserCircle className="w-7 h-7 text-green-600" />,
  <UserCircle className="w-7 h-7 text-green-600" />,
  <UserCircle className="w-7 h-7 text-green-600" />,
];

const problems = [
  {
    text: (
      <>
        Expensive subscriptions for{" "}
        <span className="text-green-900 font-semibold">SEO tools</span>,{" "}
        <span className="text-green-900 font-semibold">design apps</span>, and{" "}
        <span className="text-green-900 font-semibold">content analyzers</span>{" "}
        drain your{" "}
        <span className="text-red-600 font-bold underline decoration-red-400 underline-offset-2">
          $ budget
        </span>
        .
      </>
    ),
    color: "border-green-200 bg-green-100",
    avatarIdx: 0,
  },
  {
    text: (
      <>
        Switching between many tools causes{" "}
        <span className="text-red-600 font-bold underline decoration-red-400 underline-offset-2">
          lost time
        </span>{" "}
        and{" "}
        <span className="text-red-600 font-bold underline decoration-red-400 underline-offset-2">
          extra work
        </span>
        .
      </>
    ),
    color: "border-green-200 bg-green-100",
    avatarIdx: 1,
  },
  {
    text: (
      <>
        Spending hours{" "}
        <span className="text-red-600 font-bold underline decoration-red-400 underline-offset-2">
          learning complex SEO tools
        </span>{" "}
        instead of growing your business.
      </>
    ),
    color: "border-green-200 bg-green-100",
    avatarIdx: 2,
  },
  {
    text: (
      <>
        Managing content and SEO feels{" "}
        <span className="text-red-600 font-bold underline decoration-red-400 underline-offset-2">
          confusing and hard
        </span>{" "}
        without a simple plan.
      </>
    ),
    color: "border-green-200 bg-green-100",
    avatarIdx: 3,
  },
];

const solutionFeatures = [
  "All-in-one dashboard for easier management",
  "Find keywords and blog ideas fast",
  "AI-powered writing and optimization",
  "Create eye-catching images quickly",
  "Publish everywhere with one click",
];

export default function ProblemsAndSolution() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Centered Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h4 className="uppercase tracking-wide text-green-900 text-sm font-semibold mb-3">
            Problems & Solution
          </h4>
          <h1 className="text-4xl font-extrabold text-green-900 mb-1">
            Your hurdles
            <span className="text-yellow-500 underline decoration-yellow-300 underline-offset-4">
              {" "}
              Our powerful answer
            </span>
          </h1>
        </div>

        {/* Problems & Solution side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Left: Problems */}
          <div className="flex flex-col justify-start space-y-8">
            {problems.map((p, i) => (
              <div
                key={i}
                className={`flex items-center gap-4 rounded-xl border ${p.color} px-6 py-5 shadow transition-all`}
              >
                <div className="flex-shrink-0 rounded-full bg-white p-1 shadow-sm border border-gray-100">
                  {avatars[p.avatarIdx]}
                </div>
                <p className="text-green-900 text-lg">{p.text}</p>
              </div>
            ))}
          </div>

          {/* Right: Solution */}
          <div className="flex justify-center md:justify-end">
            <div className="relative w-full max-w-md rounded-3xl p-6 shadow-[0_10px_30px_rgba(0,128,50,0.3)] bg-gradient-to-tr from-yellow-200 via-green-600 to-green-800 backdrop-blur-md border border-white/20">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 w-full h-1/3 rounded-t-3xl bg-white/10 blur-lg"
              />

              <h2 className="text-3xl font-extrabold mb-6 flex items-center gap-3 text-white drop-shadow-lg">
                <span className="bg-white/20 px-4 py-2 rounded-full text-lg font-semibold tracking-wide select-none shadow-sm">
                  BlogMatee
                </span>
                Solution Hub
              </h2>

              <p className="mb-8 text-yellow-100 text-lg leading-relaxed drop-shadow-sm">
                Replace costly, scattered tools with a unified platform for SEO
                and content:
              </p>

              <ul className="space-y-5 mb-10">
                {solutionFeatures.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-4">
                    <svg
                      className="w-6 h-6 flex-shrink-0 text-yellow-300 drop-shadow"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="font-semibold text-white drop-shadow">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className="w-full bg-white text-green-700 font-bold py-2 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300 ease-out"
                type="button"
              >
                Start Creating Blogs
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
