import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap, Users, Shield, Code2, Check, TrendingUp, Globe, Clock, Award } from "lucide-react";
import { motion } from "framer-motion";

export default function Landing() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 overflow-hidden font-[Inter]">
      {/* Floating Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-orange-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob" />
        <div className="absolute top-60 right-10 w-[500px] h-[500px] bg-orange-400/10 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000" />
        <div className="absolute bottom-20 left-1/3 w-[500px] h-[500px] bg-orange-300/10 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000" />
      </div>

      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0A0B0F]/90 backdrop-blur-xl border-b border-gray-800/50"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900 tracking-tight">Draftly</span>
          </div>

          <div className="hidden md:flex items-center gap-10 text-sm">
            <a href="#features" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">
              Platform
            </a>
            <a href="#demo" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">
              Demo
            </a>
            <a href="#pricing" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">
              Pricing
            </a>
            <a href="#contact" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a href="https://www.linkedin.com/in/piyush-singh-023507359" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-orange-600 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-white font-semibold text-sm shadow-lg shadow-orange-500/30 transition-all px-6">
              Book Demo
            </Button>
          </div>
        </nav>
      </motion.header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-32 pb-20">
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-lg rounded-full border border-blue-500/20 shadow-lg"
            >
              <Award className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-gray-300 font-medium">Trusted by 500+ design teams</span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] tracking-tight">
              Ship UI 10x Faster
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                With AI-Powered Design
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-normal">
              Transform text prompts into production-ready UI layouts instantly. 
              <br className="hidden md:block" />
              Built for enterprise teams who move fast.
            </p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold px-10 py-7 text-base shadow-2xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 transition-all group"
              >
                Start Free Trial
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-gray-700 bg-white/5 text-white hover:bg-white/10 hover:border-gray-600 font-semibold px-10 py-7 text-base transition-all backdrop-blur-sm"
              >
                Watch Demo
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap items-center justify-center gap-8 pt-8 text-sm"
            >
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-400" />
                <span className="text-gray-400">No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-400" />
                <span className="text-gray-400">14-day free trial</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-400" />
                <span className="text-gray-400">Cancel anytime</span>
              </div>
            </motion.div>

            {/* Demo Screenshot */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="relative mt-20 max-w-6xl mx-auto"
            >
              {/* Main Dashboard Preview */}
              <div className="relative bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-2xl rounded-3xl border border-gray-700/50 shadow-2xl shadow-blue-500/10 p-4 md:p-6">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 rounded-3xl" />
                
                {/* Browser Chrome */}
                <div className="relative bg-[#0A0B0F] rounded-2xl border border-gray-800 overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800 bg-gray-900/50">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500/80" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                      <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    </div>
                    <div className="flex-1 flex items-center justify-center">
                      <div className="bg-gray-800/50 rounded-lg px-4 py-1.5 text-xs text-gray-500 border border-gray-700/50 max-w-md w-full">
                        app.draftly.ai/dashboard
                      </div>
                    </div>
                  </div>
                  
                  {/* Dashboard Content */}
                  <div className="p-6 bg-gradient-to-br from-gray-900 to-[#0A0B0F]">
                    {/* Top Bar */}
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-white font-bold text-lg mb-1">Welcome back, Sarah</h3>
                        <p className="text-gray-500 text-xs">Your team created 47 layouts this week</p>
                      </div>
                      <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs px-4 py-2">
                        <Sparkles className="w-3 h-3 mr-1.5" />
                        New Layout
                      </Button>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-4 gap-3 mb-6">
                      {[
                        { label: "Layouts Created", value: "1,247", trend: "+23%" },
                        { label: "Time Saved", value: "340h", trend: "+18%" },
                        { label: "Team Members", value: "24", trend: "+4" },
                        { label: "Export Rate", value: "94%", trend: "+8%" },
                      ].map((stat, idx) => (
                        <div key={idx} className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700/50 rounded-xl p-3">
                          <p className="text-gray-500 text-xs mb-1">{stat.label}</p>
                          <div className="flex items-baseline gap-2">
                            <span className="text-white font-bold text-lg">{stat.value}</span>
                            <span className="text-green-400 text-xs font-medium">{stat.trend}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Recent Projects */}
                    <div className="space-y-2">
                      <h4 className="text-gray-400 text-xs font-semibold mb-3">Recent Projects</h4>
                      {[
                        { name: "E-commerce Dashboard", status: "Completed", time: "2h ago" },
                        { name: "Mobile App Login Flow", status: "In Progress", time: "5h ago" },
                        { name: "SaaS Landing Page", status: "Completed", time: "1d ago" },
                      ].map((project, idx) => (
                        <div key={idx} className="flex items-center justify-between bg-gray-800/30 border border-gray-700/30 rounded-lg p-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg flex items-center justify-center border border-blue-500/20">
                              <Code2 className="w-4 h-4 text-blue-400" />
                            </div>
                            <div>
                              <p className="text-white text-xs font-medium">{project.name}</p>
                              <p className="text-gray-500 text-xs">{project.time}</p>
                            </div>
                          </div>
                          <div className={`px-2 py-1 rounded-full text-xs ${
                            project.status === "Completed" 
                              ? "bg-green-500/10 text-green-400 border border-green-500/20" 
                              : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                          }`}>
                            {project.status}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="hidden lg:block absolute -left-20 top-1/4 bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-2xl p-5 border border-gray-700/50 shadow-2xl w-56"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center">
                    <Clock className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-bold">10x Faster</p>
                    <p className="text-gray-500 text-xs">Design Speed</p>
                  </div>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full w-4/5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full" />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4, duration: 0.8 }}
                className="hidden lg:block absolute -right-20 top-1/2 bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-2xl p-5 border border-gray-700/50 shadow-2xl w-56"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-bold">94% ROI</p>
                    <p className="text-gray-500 text-xs">First Quarter</p>
                  </div>
                </div>
                <p className="text-gray-400 text-xs">Average customer payback in 3 months</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="relative py-16 px-6 border-y border-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-gray-500 text-sm mb-8 font-medium">TRUSTED BY LEADING TEAMS</p>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-50 grayscale">
            {["Stripe", "Notion", "Figma", "Linear", "Vercel", "Shopify"].map((company, idx) => (
              <div key={idx} className="text-gray-600 font-bold text-2xl tracking-tight">
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Enterprise-grade
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                design infrastructure
              </span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Built for teams that need speed, scale, and security
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Sparkles,
                title: "AI-Powered Generation",
                description: "Advanced models trained on millions of designs create pixel-perfect layouts from natural language",
              },
              {
                icon: Users,
                title: "Team Collaboration",
                description: "Real-time co-editing, version control, and seamless handoff between designers and developers",
              },
              {
                icon: Shield,
                title: "Enterprise Security",
                description: "SOC 2 Type II certified with SSO, audit logs, and dedicated cloud infrastructure",
              },
              {
                icon: Code2,
                title: "Production-Ready Code",
                description: "Export clean React, Vue, or HTML with your design system tokens and component libraries",
              },
              {
                icon: Zap,
                title: "Lightning Performance",
                description: "Generate complex layouts in under 3 seconds with 99.9% uptime SLA guarantee",
              },
              {
                icon: Globe,
                title: "Global CDN",
                description: "Assets deployed across 200+ edge locations for instant loading worldwide",
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm rounded-2xl p-8 border border-gray-800/50 shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 hover:border-gray-700/50 transition-all duration-300 h-full">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-blue-500/20">
                    <feature.icon className="w-7 h-7 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-sm">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="relative py-32 px-6 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              See it in{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                action
              </span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              From prompt to production in seconds
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[
              { title: "E-commerce Dashboard", desc: "Full analytics dashboard with charts and metrics", time: "2.4s" },
              { title: "SaaS Landing Page", desc: "Conversion-optimized hero and pricing sections", time: "3.1s" },
              { title: "Mobile App Screens", desc: "Complete user flow with navigation and forms", time: "2.8s" },
              { title: "Admin Panel", desc: "Data tables, filters, and CRUD operations", time: "2.6s" },
            ].map((demo, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl rounded-2xl p-6 border border-gray-800/50 shadow-xl hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 overflow-hidden">
                  <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl mb-5 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500 border border-gray-700/50">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10" />
                    {/* Mock UI Elements */}
                    <div className="relative w-full h-full p-4">
                      <div className="grid grid-cols-3 gap-2 mb-2">
                        <div className="h-2 bg-gray-700/50 rounded" />
                        <div className="h-2 bg-gray-700/50 rounded" />
                        <div className="h-2 bg-blue-500/30 rounded" />
                      </div>
                      <div className="h-16 bg-gray-700/30 rounded mb-2" />
                      <div className="grid grid-cols-2 gap-2">
                        <div className="h-12 bg-gray-700/20 rounded" />
                        <div className="h-12 bg-gray-700/20 rounded" />
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 px-2 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-xs text-green-400 font-medium">
                      {demo.time}
                    </div>
                  </div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-base font-bold text-white mb-1">{demo.title}</h4>
                      <p className="text-sm text-gray-500">{demo.desc}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-blue-400 group-hover:translate-x-2 transition-transform flex-shrink-0 mt-1" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Scale with{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                confidence
              </span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Flexible plans for teams of all sizes
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                name: "Starter",
                price: "$49",
                period: "/month",
                description: "For small teams getting started",
                features: [
                  "Up to 5 team members",
                  "100 layouts per month",
                  "Basic components library",
                  "React & Vue export",
                  "Email support",
                  "7-day version history"
                ],
                cta: "Start Free Trial",
                highlight: false,
              },
              {
                name: "Professional",
                price: "$199",
                period: "/month",
                description: "For growing design teams",
                features: [
                  "Up to 20 team members",
                  "Unlimited layouts",
                  "Premium components",
                  "All framework exports",
                  "Priority support",
                  "Advanced collaboration",
                  "Custom design tokens",
                  "SSO & audit logs"
                ],
                cta: "Start Free Trial",
                highlight: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                description: "For large organizations",
                features: [
                  "Unlimited team members",
                  "Unlimited everything",
                  "Custom components",
                  "Dedicated support",
                  "99.9% SLA guarantee",
                  "Advanced security",
                  "Custom integrations",
                  "Training & onboarding"
                ],
                cta: "Contact Sales",
                highlight: false,
              },
            ].map((plan, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`relative ${plan.highlight ? "md:-mt-4" : ""}`}
              >
                <div
                  className={`bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl rounded-3xl p-8 border ${
                    plan.highlight
                      ? "border-blue-500/30 shadow-2xl shadow-blue-500/20"
                      : "border-gray-800/50 shadow-lg"
                  } hover:shadow-2xl transition-all duration-300 h-full flex flex-col`}
                >
                  {plan.highlight && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-lg">
                      Most Popular
                    </div>
                  )}
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-white mb-3">{plan.name}</h3>
                    <div className="flex items-baseline gap-2 mb-3">
                      <span className="text-5xl font-bold text-white">{plan.price}</span>
                      {plan.period && <span className="text-gray-500 text-lg">{plan.period}</span>}
                    </div>
                    <p className="text-gray-400 text-sm">{plan.description}</p>
                  </div>

                  <ul className="space-y-4 mb-8 flex-grow">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3">
                        <div className="w-5 h-5 bg-blue-500/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 border border-blue-500/20">
                          <Check className="w-3 h-3 text-blue-400" />
                        </div>
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={`w-full py-6 text-base font-semibold ${
                      plan.highlight
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg shadow-blue-500/30"
                        : "bg-white/5 hover:bg-white/10 text-white border border-gray-700"
                    }`}
                  >
                    {plan.cta}
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-gray-500 text-sm mt-12">
            All plans include 14-day free trial. No credit card required.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-16 md:p-20 text-center relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20" />
              
              <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                  Ready to transform your design workflow?
                </h2>
                <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                  Join 500+ teams shipping products faster with Draftly
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button
                    size="lg"
                    className="bg-white hover:bg-gray-100 text-gray-900 font-semibold px-10 py-7 text-base shadow-xl hover:scale-105 transition-all"
                  >
                    Start Free Trial
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-semibold px-10 py-7 text-base backdrop-blur-sm transition-all"
                  >
                    Schedule Demo
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-20 px-6 border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-5 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-2xl font-bold text-white tracking-tight">Draftly</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                The AI-powered design platform for modern teams. Ship UI 10x faster with enterprise-grade tools.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="text-gray-500 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                </a>
                <a href="#" className="text-gray-500 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                </a>
                <a href="#" className="text-gray-500 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Features</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Pricing</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Demo</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Changelog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">About</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Blog</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Careers</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Documentation</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Help Center</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">API</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Status</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800/50 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">© 2025 Draftly, Inc. All rights reserved.</p>
            <div className="flex items-center gap-8">
              <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Privacy Policy</a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Terms of Service</a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Security</a>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @import url('https://fonts.cdnfonts.com/css/dejavu-sans');
        
        .font-dejavu {
          font-family: 'DejaVu Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        
        @keyframes blob {
          0%, 100% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 10s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}