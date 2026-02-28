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
  GraduationCap,
  FlaskConical,
  Brain,
} from "lucide-react";
import Contact from "@/components/Contact";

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
            <a href="#for-students" className="hover:text-green-600 transition">
              For Students
            </a>
            <a
              href="#for-researchers"
              className="hover:text-green-600 transition"
            >
              For Researchers
            </a>
          </div>
          <button
            onClick={() => setView("findName")}
            className="hidden md:block bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Try PhytoAI Free
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto text-center pt-32 pb-20 px-6">
        <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-8 border border-green-200">
          <Sparkles className="w-4 h-4" />
          <span>90%+ Accuracy in Plant Identification • AI-Powered</span>
        </div>

        <h1 className="text-6xl md:text-7xl font-extrabold text-slate-900 mb-6 leading-tight">
          Master Plant Identification
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">
            Learn While You Identify
          </span>
        </h1>

        <p className="text-xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
          The ultimate AI tool for botany students, professors, and researchers.
          Get accurate plant characters for field studies and herbarium work.
          Enter morphological details, discover scientific names, and remember
          plant characteristics forever.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button
            onClick={() => setView("findName")}
            className="group flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-700 transition shadow-lg shadow-green-600/30 hover:shadow-xl hover:shadow-green-600/40"
          >
            <Search size={20} />
            Identify Plant by Features
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition" />
          </button>
          <button
            onClick={() => setView("findData")}
            className="group flex items-center justify-center gap-2 bg-white border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-xl font-semibold hover:bg-slate-50 transition hover:border-green-300"
          >
            <Database size={20} />
            Get Plant Characters
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition" />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">90%+</div>
            <div className="text-slate-600 text-sm">
              Identification Accuracy
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">50K+</div>
            <div className="text-slate-600 text-sm">Plant Species Data</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">Field</div>
            <div className="text-slate-600 text-sm">& Herbarium Ready</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">24/7</div>
            <div className="text-slate-600 text-sm">AI Assistant</div>
          </div>
        </div>
      </section>

      {/* Target Audience Highlight */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-emerald-50 border-y border-green-100">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-center text-3xl font-bold text-slate-900 mb-12">
            Designed for the Botanical Community
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">
                BSc Botany Students
              </h4>
              <p className="text-slate-600">
                Learn plant identification through characteristics. Remember
                names AND features for exams and field work.
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">
                Botany Professors
              </h4>
              <p className="text-slate-600">
                Accurate teaching tool for practical sessions, herbarium
                demonstrations, and student assessments.
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FlaskConical className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">
                Field Researchers
              </h4>
              <p className="text-slate-600">
                Rapid identification in remote locations. Comprehensive
                morphological data for research documentation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Why Botany Students Choose PhytoAI
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              More than just plant names – learn the morphological characters
              that define each species
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group p-8 rounded-2xl border-2 border-slate-100 hover:border-green-200 hover:shadow-xl transition bg-gradient-to-br from-white to-slate-50">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Brain className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Learn by Identifying
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Enter leaf shape, flower type, stem characteristics – discover
                the scientific name while learning key diagnostic features.
                Perfect for botany practicals and field trips.
              </p>
            </div>

            <div className="group p-8 rounded-2xl border-2 border-slate-100 hover:border-green-200 hover:shadow-xl transition bg-gradient-to-br from-white to-slate-50">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Database className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Complete Morphological Data
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Get detailed plant characters: root system, leaf venation,
                inflorescence type, fruit morphology, and more. Essential for
                herbarium specimens and taxonomic studies.
              </p>
            </div>

            <div className="group p-8 rounded-2xl border-2 border-slate-100 hover:border-green-200 hover:shadow-xl transition bg-gradient-to-br from-white to-slate-50">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Search className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Field & Herbarium Compatible
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Works perfectly for field surveys and herbarium documentation.
                Identify fresh specimens in nature or dried samples in
                collections with consistent accuracy.
              </p>
            </div>

            <div className="group p-8 rounded-2xl border-2 border-slate-100 hover:border-green-200 hover:shadow-xl transition bg-gradient-to-br from-white to-slate-50">
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Microscope className="w-7 h-7 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Research-Grade Accuracy
              </h3>
              <p className="text-slate-600 leading-relaxed">
                90%+ accuracy powered by advanced AI trained on authentic
                herbarium specimens and botanical literature. Trusted by
                researchers for critical taxonomy work.
              </p>
            </div>

            <div className="group p-8 rounded-2xl border-2 border-slate-100 hover:border-green-200 hover:shadow-xl transition bg-gradient-to-br from-white to-slate-50">
              <div className="w-14 h-14 bg-rose-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <BookOpen className="w-7 h-7 text-rose-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Educational Focus
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Designed for learning. Each identification includes diagnostic
                characters, helping students understand WHY a plant belongs to a
                particular family or genus.
              </p>
            </div>

            <div className="group p-8 rounded-2xl border-2 border-slate-100 hover:border-green-200 hover:shadow-xl transition bg-gradient-to-br from-white to-slate-50">
              <div className="w-14 h-14 bg-cyan-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Zap className="w-7 h-7 text-cyan-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Instant Character Retrieval
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Know the plant name? Get comprehensive morphological details
                instantly. Perfect for exam preparation, research papers, and
                documentation work.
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
              How PhytoAI Helps You Learn
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Two powerful modes designed for botanical education and research
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Mode 1 */}
            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl border-2 border-green-100 shadow-lg">
              <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <Search className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Mode 1: Find Plant Name
              </h3>
              <p className="text-slate-600 mb-6">
                Perfect for field work and learning. Describe what you see, get
                the scientific name.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-sm font-bold text-green-600">1</span>
                  </div>
                  <p className="text-slate-700">
                    <strong>Enter morphological details:</strong> leaf type
                    (simple/compound), flower color, petal count, stem texture,
                    etc.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-sm font-bold text-green-600">2</span>
                  </div>
                  <p className="text-slate-700">
                    <strong>AI analyzes characters:</strong> matches your
                    description against 50,000+ species database
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-sm font-bold text-green-600">3</span>
                  </div>
                  <p className="text-slate-700">
                    <strong>Learn while identifying:</strong> get scientific
                    name WITH key diagnostic features highlighted
                  </p>
                </div>
              </div>
            </div>

            {/* Mode 2 */}
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border-2 border-blue-100 shadow-lg">
              <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <Database className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Mode 2: Get Plant Characters
              </h3>
              <p className="text-slate-600 mb-6">
                Already know the name? Get complete morphological data for your
                studies.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-sm font-bold text-blue-600">1</span>
                  </div>
                  <p className="text-slate-700">
                    <strong>Enter scientific name:</strong> genus, species, or
                    common name
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-sm font-bold text-blue-600">2</span>
                  </div>
                  <p className="text-slate-700">
                    <strong>Comprehensive data retrieval:</strong> complete
                    morphological profile from verified sources
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-sm font-bold text-blue-600">3</span>
                  </div>
                  <p className="text-slate-700">
                    <strong>Research-ready output:</strong> detailed characters
                    for herbarium labels, research papers, and documentation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For Students Section */}
      <section id="for-students" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                For BSc Botany Students
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Learn Taxonomy the Smart Way
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                PhytoAI helps you understand plants deeply, not just memorize
                names. Connect morphological characters with taxonomy for
                lasting knowledge.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">
                      Master Plant Identification
                    </h4>
                    <p className="text-slate-600">
                      Practice with unlimited specimens. Build confidence for
                      practical exams and field studies.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">
                      Understand Diagnostic Characters
                    </h4>
                    <p className="text-slate-600">
                      Learn which features matter most for each family. Know the
                      'why' behind identification.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">
                      Perfect for Herbarium Work
                    </h4>
                    <p className="text-slate-600">
                      Generate accurate specimen labels with complete
                      morphological descriptions.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">
                      Build Your Plant Knowledge
                    </h4>
                    <p className="text-slate-600">
                      Every identification is a learning moment. Remember
                      characters, not just names.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border-2 border-blue-100">
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-xl shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <GraduationCap className="w-6 h-6 text-blue-600" />
                      <h4 className="font-bold text-slate-900">
                        Field Study Example
                      </h4>
                    </div>
                    <p className="text-slate-600 text-sm mb-2">
                      <strong>Student observes:</strong> "Opposite leaves, 4
                      petals, inferior ovary"
                    </p>
                    <p className="text-green-600 text-sm font-semibold">
                      ✓ PhytoAI identifies family Rubiaceae and explains key
                      characters
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-xl shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <BookOpen className="w-6 h-6 text-purple-600" />
                      <h4 className="font-bold text-slate-900">
                        Exam Preparation
                      </h4>
                    </div>
                    <p className="text-slate-600 text-sm mb-2">
                      <strong>Student enters:</strong> "Hibiscus rosa-sinensis"
                    </p>
                    <p className="text-green-600 text-sm font-semibold">
                      ✓ Gets complete morphological data for revision
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-xl shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <Microscope className="w-6 h-6 text-green-600" />
                      <h4 className="font-bold text-slate-900">
                        Practical Sessions
                      </h4>
                    </div>
                    <p className="text-slate-600 text-sm mb-2">
                      <strong>Quick verification</strong> during dissection work
                    </p>
                    <p className="text-green-600 text-sm font-semibold">
                      ✓ Instant feedback on your observations
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For Researchers Section */}
      <section id="for-researchers" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border-2 border-green-100">
                <h4 className="text-xl font-bold text-slate-900 mb-6">
                  Perfect for Research Scenarios:
                </h4>
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h5 className="font-semibold text-slate-900 mb-2">
                      🌿 Field Expeditions
                    </h5>
                    <p className="text-sm text-slate-600">
                      Rapid identification in remote locations without internet.
                      Verify specimens on-site with 90%+ confidence.
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h5 className="font-semibold text-slate-900 mb-2">
                      📚 Herbarium Documentation
                    </h5>
                    <p className="text-sm text-slate-600">
                      Generate complete morphological descriptions for specimen
                      labels and database entries.
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h5 className="font-semibold text-slate-900 mb-2">
                      🔬 Taxonomic Research
                    </h5>
                    <p className="text-sm text-slate-600">
                      Access detailed character matrices for phylogenetic
                      studies and comparative morphology.
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h5 className="font-semibold text-slate-900 mb-2">
                      📝 Publication Support
                    </h5>
                    <p className="text-sm text-slate-600">
                      Research-grade data for species descriptions, floral
                      inventories, and botanical papers.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 md:order-2">
              <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                For Researchers & Professors
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Accelerate Your Botanical Research
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                From field surveys to research publications, PhytoAI provides
                the accurate, detailed morphological data you need for
                professional botanical work.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">
                      90%+ Identification Accuracy
                    </h4>
                    <p className="text-slate-600">
                      AI trained on verified herbarium specimens and
                      authoritative botanical literature.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">
                      Comprehensive Morphological Database
                    </h4>
                    <p className="text-slate-600">
                      50,000+ species with detailed vegetative, floral, and
                      reproductive characters.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">
                      Time-Saving Workflow
                    </h4>
                    <p className="text-slate-600">
                      Reduce identification time from hours to minutes. Focus on
                      analysis, not searching through keys.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">
                      Teaching & Supervision Tool
                    </h4>
                    <p className="text-slate-600">
                      Help students learn effectively. Verify their
                      identifications and guide their botanical training.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Future Features Teaser */}
      <section className="py-20 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center px-6">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-white/30">
            <Sparkles className="w-4 h-4" />
            <span>Coming Soon</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            The Future of PhytoAI is Revolutionary
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            We're developing groundbreaking features that will transform how you
            study, teach, and research plants. From advanced AI capabilities to
            innovative learning tools – the next generation of PhytoAI will
            redefine botanical education and research.
          </p>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
            <p className="text-white font-semibold text-lg mb-4">
              🚀 Revolutionary features in development
            </p>
            <p className="text-white/80 text-sm">
              Stay tuned for announcements. What's coming will blow your mind.
            </p>
          </div>
        </div>
      </section>

      <Contact />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-emerald-600">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Start Identifying Plants with AI Today
          </h2>
          <p className="text-xl text-green-50 mb-10">
            Join thousands of botany students, professors, and researchers using
            PhytoAI for accurate plant identification and comprehensive
            morphological data
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button
              onClick={() => setView("findName")}
              className="group flex items-center justify-center gap-2 bg-white text-green-600 px-8 py-4 rounded-xl font-semibold hover:bg-green-50 transition shadow-xl"
            >
              <Search size={20} />
              Identify Unknown Plant
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </button>
            <button
              onClick={() => setView("findData")}
              className="group flex items-center justify-center gap-2 bg-green-700 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-800 transition border-2 border-green-500"
            >
              <Database size={20} />
              Get Plant Characters
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </button>
          </div>

          <p className="text-green-100 text-sm">
            ✓ No credit card required ✓ 90%+ accuracy ✓ Field & herbarium ready
          </p>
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
                AI-powered plant identification for botany education and
                research. Learn while you identify.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">For Students</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-green-400 transition">
                    Learning Resources
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400 transition">
                    Field Guide
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400 transition">
                    Study Tips
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">For Researchers</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-green-400 transition">
                    Research Tools
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400 transition">
                    Database Access
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400 transition">
                    API Documentation
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-green-400 transition">
                    About PhytoAI
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400 transition">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-400 transition">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
            <p>
              © 2026 PhytoAI. All rights reserved. Empowering botanical
              education and research worldwide.
            </p>
            <p className="mt-2 text-xs">
              AI-powered plant identification • 90%+ accuracy • Field &
              herbarium compatible
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
