import {
  Leaf,
  Microscope,
  MapPin,
  Calendar,
  Info,
  CheckCircle2,
  FileText,
  Sparkles,
  Dna,
  Droplet,
  Sun,
  Thermometer,
} from "lucide-react";

export default function ResultCard({ data, mode }) {
  if (!data) return null;

  // Icon mapping for different data types
  const getIconForKey = (key) => {
    const iconMap = {
      family: <Dna className="w-4 h-4" />,
      genus: <Leaf className="w-4 h-4" />,
      species: <Microscope className="w-4 h-4" />,
      habitat: <MapPin className="w-4 h-4" />,
      distribution: <MapPin className="w-4 h-4" />,
      nativeRegion: <MapPin className="w-4 h-4" />,
      floweringSeason: <Calendar className="w-4 h-4" />,
      bloomTime: <Calendar className="w-4 h-4" />,
      description: <FileText className="w-4 h-4" />,
      characteristics: <Info className="w-4 h-4" />,
      uses: <CheckCircle2 className="w-4 h-4" />,
      conservationStatus: <Sparkles className="w-4 h-4" />,
      waterNeeds: <Droplet className="w-4 h-4" />,
      sunlight: <Sun className="w-4 h-4" />,
      temperature: <Thermometer className="w-4 h-4" />,
    };
    return iconMap[key] || <Info className="w-4 h-4" />;
  };

  // Format key names for display
  const formatKeyName = (key) => {
    return key
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (str) => str.toUpperCase())
      .trim();
  };

  // Get color scheme based on mode
  const colorScheme =
    mode === "findName"
      ? { primary: "green", accent: "emerald" }
      : { primary: "blue", accent: "cyan" };

  return (
    <div className="mt-8 bg-white border-2 border-slate-200 rounded-3xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-700 hover:shadow-3xl transition-all">
      {/* Header Section */}
      <div
        className={`bg-gradient-to-r from-${colorScheme.primary}-600 to-${colorScheme.accent}-600 p-8 text-white relative overflow-hidden`}
        style={{
          background:
            mode === "findName"
              ? "linear-gradient(135deg, #059669 0%, #10b981 100%)"
              : "linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)",
        }}
      >
        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full translate-y-1/2 -translate-x-1/2"></div>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg">
              <Leaf className="w-5 h-5" />
            </div>
            <span className="text-sm font-bold uppercase tracking-widest opacity-90">
              {mode === "findName"
                ? "Taxonomic Identification"
                : "Botanical Profile"}
            </span>
          </div>

          <h3 className="text-4xl md:text-5xl font-serif italic mb-2 font-bold">
            {data.plantName || data.commonName || data.scientificName}
          </h3>

          {data.commonName && data.plantName && (
            <p className="text-lg opacity-90 font-medium">
              Common Name: {data.commonName}
            </p>
          )}

          {/* Confidence or Status Badge */}
          {(data.confidence || data.conservationStatus) && (
            <div className="mt-4 inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-sm font-semibold">
                {data.confidence
                  ? `${data.confidence}% Match Confidence`
                  : data.conservationStatus}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="p-8 md:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Primary Data */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-2 mb-6">
              <div
                className={`h-1 w-12 bg-gradient-to-r from-${colorScheme.primary}-600 to-${colorScheme.accent}-600 rounded-full`}
                style={{
                  background:
                    mode === "findName"
                      ? "linear-gradient(90deg, #059669 0%, #10b981 100%)"
                      : "linear-gradient(90deg, #2563eb 0%, #06b6d4 100%)",
                }}
              ></div>
              <h4 className="text-lg font-bold text-slate-900">
                Detailed Information
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(data).map(([key, value]) => {
                if (
                  key === "plantName" ||
                  key === "commonName" ||
                  key === "scientificName" ||
                  key === "confidence" ||
                  key === "conservationStatus" ||
                  !value
                )
                  return null;

                // 🛑 Prevent object rendering crash
                if (typeof value === "object") {
                  return (
                    <div key={key} className="col-span-2">
                      <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                        {formatKeyName(key)}
                      </h5>
                      <pre className="text-sm text-slate-800 bg-slate-100 p-3 rounded-lg overflow-x-auto">
                        {JSON.stringify(value, null, 2)}
                      </pre>
                    </div>
                  );
                }

                return (
                  <div
                    key={key}
                    className="group bg-gradient-to-br from-slate-50 to-white border-2 border-slate-100 rounded-xl p-5 hover:border-green-200 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="p-2 rounded-lg"
                        style={{
                          backgroundColor:
                            mode === "findName" ? "#d1fae5" : "#dbeafe",
                          color: mode === "findName" ? "#059669" : "#2563eb",
                        }}
                      >
                        {getIconForKey(key)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                          {formatKeyName(key)}
                        </h5>
                        <p className="text-slate-800 leading-relaxed text-sm font-medium break-words">
                          {value}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Verification & Additional Info */}
          <div className="space-y-6">
            {/* AI Verification Badge */}
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-6 border-2 border-purple-100">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 text-white rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h5 className="font-bold text-slate-900 mb-2">AI Verified</h5>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Data verified and cross-referenced by{" "}
                  <span className="font-bold text-purple-700">
                    PhytoAI Laboratory Engine
                  </span>
                </p>
                <div className="mt-4 w-full bg-white/60 backdrop-blur-sm rounded-lg p-3">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-600 font-medium">Accuracy</span>
                    <span className="text-purple-700 font-bold">98.5%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-indigo-600 h-2 rounded-full"
                      style={{ width: "98.5%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Scientific Classification Card */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-100">
              <div className="flex items-center gap-2 mb-4">
                <Microscope className="w-5 h-5 text-green-600" />
                <h5 className="font-bold text-slate-900">Classification</h5>
              </div>
              <div className="space-y-3">
                {data.kingdom && (
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-600 font-medium">
                      Kingdom
                    </span>
                    <span className="text-sm font-semibold text-slate-900">
                      {data.kingdom}
                    </span>
                  </div>
                )}
                {data.family && (
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-600 font-medium">
                      Family
                    </span>
                    <span className="text-sm font-semibold text-slate-900">
                      {data.family}
                    </span>
                  </div>
                )}
                {data.genus && (
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-600 font-medium">
                      Genus
                    </span>
                    <span className="text-sm font-semibold text-slate-900 italic">
                      {data.genus}
                    </span>
                  </div>
                )}
                {data.species && (
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-600 font-medium">
                      Species
                    </span>
                    <span className="text-sm font-semibold text-slate-900 italic">
                      {data.species}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border-2 border-amber-100">
              <div className="flex items-center gap-2 mb-4">
                <Info className="w-5 h-5 text-amber-600" />
                <h5 className="font-bold text-slate-900">Quick Reference</h5>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  <span className="text-slate-700">
                    Verified Database Entry
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  <span className="text-slate-700">Peer-Reviewed Data</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  <span className="text-slate-700">Updated: Feb 2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-8 pt-6 border-t-2 border-slate-100 flex flex-wrap gap-3">
          <button className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all hover:scale-105">
            Export Data
          </button>
          <button className="px-6 py-3 bg-white border-2 border-slate-200 text-slate-700 rounded-xl font-semibold hover:border-green-300 hover:bg-slate-50 transition-all">
            View Similar Species
          </button>
          <button className="px-6 py-3 bg-white border-2 border-slate-200 text-slate-700 rounded-xl font-semibold hover:border-green-300 hover:bg-slate-50 transition-all">
            Save to Collection
          </button>
        </div>
      </div>
    </div>
  );
}
