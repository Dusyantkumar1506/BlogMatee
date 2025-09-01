"use client";

const steps = [
  {
    icon: "🌐",
    color: "bg-green-100",
    step: "Step 1",
    title: "Website Analysis",
    desc: "Paste your website URL and get business type, niche, and content gap analysis.",
    features: [
      "Business type detection",
      "Niche identification",
      "Content gap analysis",
    ],
  },
  {
    icon: "📈",
    color: "bg-green-50",
    step: "Step 2",
    title: "Blog Topic Suggestions",
    desc: "Get 10 trending blog topics based on your niche with search volume and difficulty scores.",
    features: ["Trending topics", "Search volume data", "Keyword difficulty"],
  },
  {
    icon: "🔍",
    color: "bg-green-100",
    step: "Step 3",
    title: "Competitor Analysis",
    desc: "Analyze top-ranking blogs and keyword heatmaps to find content opportunities.",
    features: ["Top 10 competitor blogs", "Keyword heatmap", "Content gaps"],
  },
  {
    icon: "🤖",
    color: "bg-green-50",
    step: "Step 4",
    title: "AI Blog Writing",
    desc: "Generate human-like content with real-time SEO and keyword optimization.",
    features: ["Auto outline generation", "Human-like tone", "Real-time SEO"],
  },
  {
    icon: "✨",
    color: "bg-green-100",
    step: "Step 5",
    title: "Content Optimization",
    desc: "Perfect your blog with humanizer, AI detector, and SEO tools.",
    features: ["AI content detection", "Content humanizer", "SEO optimization"],
  },
  {
    icon: "📤",
    color: "bg-green-50",
    step: "Step 6",
    title: "Publishing & Distribution",
    desc: "Export to WordPress and schedule posts for maximum reach.",
    features: ["WordPress export", "Post scheduling", "Social snippets"],
  },
];

export default function BlogWorkflowSteps() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-6 text-green-900">
        From Website to Published Blog in{" "}
        <span className="text-yellow-500 underline decoration-yellow-300 underline-offset-4">
          6 Simple Steps
        </span>
      </h2>
      <p className="text-center text-slate-700 max-w-2xl mx-auto mb-16 text-base md:text-lg leading-relaxed">
        Our AI-powered workflow transforms your website into a content creation
        powerhouse in under 10 minutes.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {steps.map((step, idx) => (
          <article
            key={idx}
            className="rounded-2xl shadow-sm border border-green-100 bg-white p-8 flex flex-col gap-5 transition hover:shadow-lg hover:scale-[1.03] transform-gpu will-change-transform"
            tabIndex={0} // Focusable for accessibility
            aria-label={`${step.step}: ${step.title}`}
          >
            <div className="flex items-center gap-4 mb-4">
              <span
                className={`text-3xl w-12 h-12 ${step.color} flex items-center justify-center rounded-xl select-none`}
                aria-hidden="true"
              >
                {step.icon}
              </span>
              <span className="text-sm text-green-700 font-semibold tracking-wide select-none">
                {step.step}
              </span>
            </div>
            <h3 className="font-bold text-xl text-gray-900">{step.title}</h3>
            <p className="text-slate-600 text-sm">{step.desc}</p>
            <ul className="space-y-2 mt-auto list-none">
              {step.features.map((f, fi) => (
                <li key={fi} className="flex items-center gap-3 text-green-700">
                  <span className="inline-block h-3 w-3 rounded-full bg-green-400 flex-shrink-0" />
                  <span className="text-sm text-gray-800">{f}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
