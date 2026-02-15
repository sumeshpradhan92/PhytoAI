import {
  Leaf,
  Search,
  Database,
  Microscope,
  BookOpen,
  Zap,
  ChevronRight,
  CheckCircle2,
  Users,
  Globe,
  Sparkles,
} from "lucide-react";

export default function Landing({ setView }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4 px-6">
          <div className="flex items-center gap-2 text-green-700 font-bold text-xl">
            <div className="p-2 bg-green-100 rounded-lg">
              <Leaf className="w-6 h-6" />
            </div>
            <span>PhytoAI</span>
          </div>
          <div className="hidden md:flex space-x-8 text-slate-600 font-medium">
            <a href="#features" className="hover:text-green-600 transition">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-green-600 transition">
              How It Works
            </a>
            <a href="#research" className="hover:text-green-600 transition">
              Research
            </a>
            <a href="#about" className="hover:text-green-600 transition">
              About
            </a>
          </div>
          <button className="hidden md:block bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto text-center pt-32 pb-20 px-6">
        <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-8 border border-green-200">
          <Sparkles className="w-4 h-4" />
          <span>Powered by Advanced AI Technology</span>
        </div>

        <h1 className="text-6xl md:text-7xl font-extrabold text-slate-900 mb-6 leading-tight">
          The Intelligent Repository
          <br />
          for{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">
            Modern Botany
          </span>
        </h1>

        <p className="text-xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
          Bridging the gap between field observations and taxonomic accuracy
          using Generative AI. Identify plants instantly, access comprehensive
          botanical data, and accelerate your research with precision.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button
            onClick={() => setView("findName")}
            className="group flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-700 transition shadow-lg shadow-green-600/30 hover:shadow-xl hover:shadow-green-600/40"
          >
            <Search size={20} />
            Find Plant Name
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition" />
          </button>
          <button
            onClick={() => setView("findData")}
            className="group flex items-center justify-center gap-2 bg-white border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-xl font-semibold hover:bg-slate-50 transition hover:border-green-300"
          >
            <Database size={20} />
            Find Plant Data
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition" />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">50K+</div>
            <div className="text-slate-600 text-sm">Plant Species</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">98%</div>
            <div className="text-slate-600 text-sm">Accuracy Rate</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">10K+</div>
            <div className="text-slate-600 text-sm">Researchers</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">24/7</div>
            <div className="text-slate-600 text-sm">AI Support</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Powerful Features for Botanists
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Everything you need to identify, catalog, and research plant
              species with unprecedented accuracy
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group p-8 rounded-2xl border-2 border-slate-100 hover:border-green-200 hover:shadow-xl transition bg-gradient-to-br from-white to-slate-50">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Search className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                AI-Powered Identification
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Upload images or describe characteristics to instantly identify
                plant species using advanced computer vision and natural
                language processing.
              </p>
            </div>

            <div className="group p-8 rounded-2xl border-2 border-slate-100 hover:border-green-200 hover:shadow-xl transition bg-gradient-to-br from-white to-slate-50">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Database className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Comprehensive Database
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Access detailed taxonomic information, morphological data,
                distribution maps, and ecological insights for over 50,000 plant
                species.
              </p>
            </div>

            <div className="group p-8 rounded-2xl border-2 border-slate-100 hover:border-green-200 hover:shadow-xl transition bg-gradient-to-br from-white to-slate-50">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Microscope className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Research Tools
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Generate comparative analyses, phylogenetic insights, and
                detailed reports to accelerate your botanical research and
                publications.
              </p>
            </div>

            <div className="group p-8 rounded-2xl border-2 border-slate-100 hover:border-green-200 hover:shadow-xl transition bg-gradient-to-br from-white to-slate-50">
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <BookOpen className="w-7 h-7 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Digital Herbarium
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Create and manage your personal digital collection with
                automated organization, annotation tools, and easy sharing with
                collaborators.
              </p>
            </div>

            <div className="group p-8 rounded-2xl border-2 border-slate-100 hover:border-green-200 hover:shadow-xl transition bg-gradient-to-br from-white to-slate-50">
              <div className="w-14 h-14 bg-rose-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Globe className="w-7 h-7 text-rose-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Global Collaboration
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Connect with botanists worldwide, share findings, and contribute
                to a growing knowledge base that advances botanical science.
              </p>
            </div>

            <div className="group p-8 rounded-2xl border-2 border-slate-100 hover:border-green-200 hover:shadow-xl transition bg-gradient-to-br from-white to-slate-50">
              <div className="w-14 h-14 bg-cyan-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Zap className="w-7 h-7 text-cyan-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Instant Insights
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Get real-time analysis of plant characteristics, conservation
                status, medicinal properties, and ecological relationships
                powered by AI.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works"
        className="py-20 bg-gradient-to-b from-slate-50 to-white"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              How PhytoAI Works
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Three simple steps to unlock comprehensive botanical intelligence
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting Line */}
            <div
              className="hidden md:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-green-200 via-green-400 to-green-200"
              style={{ top: "6rem" }}
            ></div>

            <div className="relative text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-600/30 relative z-10">
                <span className="text-3xl font-bold text-white">1</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Input Data
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Upload plant images, describe characteristics, or enter
                scientific names to begin your search.
              </p>
            </div>

            <div className="relative text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-600/30 relative z-10">
                <span className="text-3xl font-bold text-white">2</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                AI Analysis
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Our advanced AI processes your input, comparing against millions
                of data points for accurate identification.
              </p>
            </div>

            <div className="relative text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-purple-600/30 relative z-10">
                <span className="text-3xl font-bold text-white">3</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Get Results
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Receive comprehensive botanical data, research insights, and
                actionable information instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Why Choose PhytoAI?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Built by botanists, for botanists. PhytoAI combines cutting-edge
                AI technology with deep botanical expertise to deliver unmatched
                accuracy and insights.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">
                      Scientific Accuracy
                    </h4>
                    <p className="text-slate-600">
                      Peer-reviewed database with continuous updates from global
                      research
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">
                      Time-Saving Automation
                    </h4>
                    <p className="text-slate-600">
                      Reduce identification time from hours to seconds with AI
                      assistance
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">
                      Comprehensive Coverage
                    </h4>
                    <p className="text-slate-600">
                      From common species to rare endemics across all major
                      plant families
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">
                      Research-Grade Tools
                    </h4>
                    <p className="text-slate-600">
                      Export data, generate citations, and integrate with your
                      workflow
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border-2 border-green-100">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
                    <Users className="w-10 h-10 text-green-600" />
                    <div>
                      <div className="font-bold text-slate-900">10,000+</div>
                      <div className="text-sm text-slate-600">
                        Active Researchers
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
                    <Database className="w-10 h-10 text-blue-600" />
                    <div>
                      <div className="font-bold text-slate-900">50,000+</div>
                      <div className="text-sm text-slate-600">
                        Plant Species Catalogued
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
                    <Globe className="w-10 h-10 text-purple-600" />
                    <div>
                      <div className="font-bold text-slate-900">150+</div>
                      <div className="text-sm text-slate-600">
                        Countries Represented
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-emerald-600">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Botanical Research?
          </h2>
          <p className="text-xl text-green-50 mb-10">
            Join thousands of researchers advancing plant science with
            AI-powered precision
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setView("findName")}
              className="group flex items-center justify-center gap-2 bg-white text-green-600 px-8 py-4 rounded-xl font-semibold hover:bg-green-50 transition shadow-xl"
            >
              <Search size={20} />
              Start Identifying Plants
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </button>
            <button
              onClick={() => setView("findData")}
              className="group flex items-center justify-center gap-2 bg-green-700 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-800 transition border-2 border-green-500"
            >
              <Database size={20} />
              Explore Database
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 text-white font-bold text-xl mb-4">
                <div className="p-2 bg-green-600 rounded-lg">
                  <Leaf className="w-5 h-5" />
                </div>
                <span>PhytoAI</span>
              </div>
              <p className="text-sm text-slate-400">
                Advancing botanical science through artificial intelligence
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-green-400 transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400 transition">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400 transition">
                    API
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-green-400 transition">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400 transition">
                    Research Papers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400 transition">
                    Blog
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-green-400 transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400 transition">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400 transition">
                    Privacy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
            <p>
              © 2026 PhytoAI. All rights reserved. Empowering botanical research
              worldwide.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
