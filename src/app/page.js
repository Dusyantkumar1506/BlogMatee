import BlogWorkflowSteps from "./components/BlogWorkflowSteps";
import HeroSection from "./components/HeroSection";
import HowItWorksVideo from "./components/HowItWorksVideo";
import Navbar from "./components/Navbar";
import BlogmateeBenefits from "./components/BlogmateeBenefits";
import Features from "./components/Features";
import ProbSolution from "./components/ProbSolution";
import Testimonials from "./components/Testimonials";

export default function Home() {
  return (
    <div className="bg-gradient-to-br from-green-100 via-white to-green-200 min-h-screen">
      <Navbar />
      <HeroSection />
      <HowItWorksVideo />
      <ProbSolution />
      <BlogWorkflowSteps />
      <BlogmateeBenefits />
      <Features />
      <Testimonials />
    </div>
  );
}
