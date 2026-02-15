"use client";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Search,
  Database,
  Sparkles,
  Loader2,
  AlertCircle,
  TrendingUp,
  Clock,
  Zap,
} from "lucide-react";
import Landing from "@/components/Landing";
import ResultCard from "@/components/ResultCard";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [view, setView] = useState("landing");
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchHistory, setSearchHistory] = useState([]);

  useEffect(() => {
    setMounted(true);
    // Load search history from localStorage
    const history = localStorage.getItem("phytoai_history");
    if (history) {
      setSearchHistory(JSON.parse(history));
    }
  }, []);

  const handleSearch = async () => {
    if (!input.trim()) {
      setError("Please enter a query to analyze");
      return;
    }

    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: view, query: input }),
      });

      if (!res.ok) {
        throw new Error("Failed to analyze specimen");
      }

      const data = await res.json();
      setResult(data);

      // Add to search history
      const newHistory = [
        { query: input, mode: view, timestamp: new Date().toISOString() },
        ...searchHistory.slice(0, 4),
      ];
      setSearchHistory(newHistory);
      localStorage.setItem("phytoai_history", JSON.stringify(newHistory));
    } catch (err) {
      setError(
        err.message || "Error reaching the Botanical AI. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      handleSearch();
    }
  };

  const handleReset = () => {
    setView("landing");
    setResult(null);
    setInput("");
    setError(null);
  };

  const loadFromHistory = (historyItem) => {
    setInput(historyItem.query);
    setView(historyItem.mode);
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-green-600 animate-spin" />
      </div>
    );
  }

  if (view === "landing") return <Landing setView={setView} />;

  const modeConfig = {
    findName: {
      title: "Taxonomic Identification",
      subtitle: "Identify plant species from morphological characteristics",
      icon: Search,
      color: "green",
      placeholder:
        "Example: Opposite phyllotaxy, serrated margins, yellow zygomorphic flowers with bilateral symmetry, compound leaves...",
      examples: [
        "Opposite leaves, pinnate venation, white flowers",
        "Alternate phyllotaxy, palmate leaves, red fruits",
        "Simple leaves, parallel venation, monocot features",
      ],
    },
    findData: {
      title: "Botanical Data Retrieval",
      subtitle: "Get comprehensive information about known plant species",
      icon: Database,
      color: "blue",
      placeholder: "Example: Azadirachta indica, Neem tree, Rosa damascena...",
      examples: ["Azadirachta indica", "Rosa damascena", "Mangifera indica"],
    },
  };

  const config = modeConfig[view] || modeConfig.findName;
  const Icon = config.icon;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40 backdrop-blur-lg bg-white/90">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 text-slate-600 hover:text-green-600 font-semibold transition-colors group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Dashboard</span>
            </button>

            <div className="flex items-center gap-4">
              {/* Mode Badge */}
              <div
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold ${
                  config.color === "green"
                    ? "bg-green-100 text-green-700 border border-green-200"
                    : "bg-blue-100 text-blue-700 border border-blue-200"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>
                  {view === "findName" ? "Identification Mode" : "Data Mode"}
                </span>
              </div>

              {/* Switch Mode Button */}
              <button
                onClick={() => {
                  setView(view === "findName" ? "findData" : "findName");
                  setResult(null);
                  setInput("");
                  setError(null);
                }}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium transition-colors text-sm"
              >
                Switch Mode
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Search Area - Takes 2 columns */}
          <div className="lg:col-span-2 space-y-6">
            {/* Search Card */}
            <div className="bg-white rounded-3xl shadow-lg border-2 border-slate-200 overflow-hidden">
              {/* Card Header */}
              <div
                className={`p-8 bg-gradient-to-r ${
                  config.color === "green"
                    ? "from-green-600 to-emerald-600"
                    : "from-blue-600 to-cyan-600"
                } text-white`}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                    <Icon className="w-8 h-8" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-3xl font-bold mb-2">{config.title}</h2>
                    <p className="text-white/90 text-sm">{config.subtitle}</p>
                  </div>
                </div>
              </div>

              {/* Input Section */}
              <div className="p-8">
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Enter your query
                </label>

                <textarea
                  className="w-full p-5 bg-slate-50 border-2 border-slate-200 rounded-2xl mb-4 h-48 focus:ring-2 focus:ring-green-500 focus:border-green-500 focus:bg-white transition-all outline-none text-slate-700 resize-none font-medium"
                  placeholder={config.placeholder}
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    setError(null);
                  }}
                  onKeyDown={handleKeyPress}
                />

                {/* Character Count & Keyboard Shortcut */}
                <div className="flex justify-between items-center text-xs text-slate-500 mb-4">
                  <span>{input.length} characters</span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-2 py-1 bg-slate-100 rounded border border-slate-300 font-mono">
                      Ctrl
                    </kbd>
                    <span>+</span>
                    <kbd className="px-2 py-1 bg-slate-100 rounded border border-slate-300 font-mono">
                      Enter
                    </kbd>
                    <span>to search</span>
                  </span>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="mb-4 p-4 bg-red-50 border-2 border-red-200 rounded-xl flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-red-900 mb-1">Error</h4>
                      <p className="text-sm text-red-700">{error}</p>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={handleSearch}
                    disabled={loading || !input.trim()}
                    className={`flex-1 py-4 rounded-xl font-bold text-white transition-all shadow-lg flex items-center justify-center gap-2 ${
                      loading || !input.trim()
                        ? "bg-slate-400 cursor-not-allowed"
                        : config.color === "green"
                          ? "bg-gradient-to-r from-green-600 to-emerald-600 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                          : "bg-gradient-to-r from-blue-600 to-cyan-600 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                    }`}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Analyzing Specimen...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        <span>Analyze with PhytoAI</span>
                      </>
                    )}
                  </button>

                  {input && (
                    <button
                      onClick={() => {
                        setInput("");
                        setResult(null);
                        setError(null);
                      }}
                      className="px-6 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold transition-colors"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Example Queries */}
                <div className="mt-6 pt-6 border-t border-slate-200">
                  <p className="text-sm font-semibold text-slate-700 mb-3">
                    Example queries:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {config.examples.map((example, idx) => (
                      <button
                        key={idx}
                        onClick={() => setInput(example)}
                        className="text-xs px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-green-300 rounded-lg text-slate-600 hover:text-green-700 transition-all"
                      >
                        {example}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Result Card */}
            {result && <ResultCard data={result} mode={view} />}
          </div>

          {/* Sidebar - Takes 1 column */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 p-6">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                Quick Stats
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Searches Today</span>
                  <span className="font-bold text-slate-900">24</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Accuracy Rate</span>
                  <span className="font-bold text-green-600">98.5%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">
                    Avg Response Time
                  </span>
                  <span className="font-bold text-slate-900">2.3s</span>
                </div>
              </div>
            </div>

            {/* Recent Searches */}
            {searchHistory.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  Recent Searches
                </h3>
                <div className="space-y-2">
                  {searchHistory.slice(0, 3).map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => loadFromHistory(item)}
                      className="w-full text-left p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm text-slate-700 line-clamp-2 group-hover:text-green-700 transition-colors">
                          {item.query}
                        </p>
                        {item.mode === "findName" ? (
                          <Search className="w-4 h-4 text-green-600 flex-shrink-0" />
                        ) : (
                          <Database className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        )}
                      </div>
                      <span className="text-xs text-slate-500 mt-1 block">
                        {new Date(item.timestamp).toLocaleDateString()}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Tips Card */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-lg border-2 border-amber-100 p-6">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-600" />
                Pro Tips
              </h3>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    Be specific with leaf arrangement and flower structure
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Include habitat information for better accuracy</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Use scientific terminology when possible</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
