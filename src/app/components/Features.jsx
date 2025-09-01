"use client";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    feature: "Real-time Blog Discovery",
    description:
      "AI-powered scanning of 100,000+ sources to find trending content in any niche within seconds",
    benefit: "Never miss a trending topic again",
  },
  {
    feature: "Visual Keyword Highlighting",
    description:
      "Automatically highlights high-value keywords in blog posts with color-coded importance levels",
    benefit: "Spot money keywords instantly",
  },
  {
    feature: "SEO Metrics Integration",
    description:
      "Search volume, difficulty scores, and trend data displayed right next to each keyword",
    benefit: "Make informed keyword decisions",
  },
  {
    feature: "Trend Ranking System",
    description:
      "Blogs ranked by virality score, engagement rate, and growth velocity across platforms",
    benefit: "Focus on content that converts",
  },
  {
    feature: "AI Content Rewriter",
    description:
      "Advanced GPT-powered rewriting that maintains SEO value while creating unique content",
    benefit: "Publish optimized content in minutes",
  },
  {
    feature: "Multi-format Export",
    description:
      "Export to WordPress, Medium, Webflow, or any CMS with proper formatting and metadata",
    benefit: "Seamless publishing workflow",
  },
  {
    feature: "Competitor Analysis",
    description:
      "Track what's working for competitors and identify content gaps in your niche",
    benefit: "Stay ahead of the competition",
  },
  {
    feature: "Keyword Performance Tracking",
    description:
      "Monitor how your selected keywords perform over time with trend predictions",
    benefit: "Optimize for long-term success",
  },
  {
    feature: "Team Collaboration",
    description:
      "Share discoveries, assign content tasks, and collaborate on content strategies",
    benefit: "Scale your content operation",
  },
  {
    feature: "API & Integrations",
    description:
      "Connect with your existing tools via our robust API and 50+ integrations",
    benefit: "Enhance your current workflow",
  },
];

const Features = () => {
  return (
    <section className="py-24 ">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 px-5 py-1 bg-green-200 text-green-700 rounded-full shadow-none text-base uppercase tracking-widest inline-block">
            Features Overview
          </Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight text-green-900">
            Everything You Need in{" "}
            <span className="text-yellow-500 underline decoration-yellow-300 underline-offset-4">
              One Platform
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            From discovery to publication, every feature is designed to make
            your content creation faster, smarter, and more profitable.
          </p>
        </motion.div>

        {/* Features Table */}
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="overflow-x-auto"
          >
            <table className="w-full backdrop-blur-sm bg-white/60 dark:bg-slate-900/60 rounded-2xl shadow-xl border border-green-200 overflow-hidden">
              <thead>
                <tr className="bg-green-100">
                  <th className="text-left p-5 font-semibold text-lg text-green-800">
                    Feature
                  </th>
                  <th className="text-left p-5 font-semibold text-lg text-green-800">
                    Description
                  </th>
                  <th className="text-left p-5 font-semibold text-lg text-green-800">
                    Benefit
                  </th>
                </tr>
              </thead>
              <tbody>
                {features.map((feature, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    viewport={{ once: true }}
                    className="border-b border-green-200 last:border-b-0 group hover:bg-green-50/90 dark:hover:bg-slate-800/70 transition-colors"
                  >
                    <td className="p-5">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="font-semibold text-green-900">
                          {feature.feature}
                        </span>
                      </div>
                    </td>
                    <td className="p-5 text-slate-700">
                      {feature.description}
                    </td>
                    <td className="p-5">
                      <Badge className="bg-yellow-100 border border-yellow-300 text-yellow-800 rounded-full px-5 py-2 font-medium text-sm shadow-none group-hover:scale-105 transition-transform">
                        {feature.benefit}
                      </Badge>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-lg text-slate-500">
            And we're adding new features every month based on user feedback.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
