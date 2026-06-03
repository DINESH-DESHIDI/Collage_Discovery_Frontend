import { useState } from "react";
import { Search, Sparkles, AlertCircle, Loader2 } from "lucide-react";
import { courseCategories } from "@/data/colleges";
import { formatINR } from "@/utils/format";
import api from "@/utils/api";

const examOptions = ["EAMCET", "JEE Main", "JEE Advanced"];

export default function Predictor() {
  const [examType, setExamType] = useState("EAMCET");
  const [rank, setRank] = useState(5000);
  const [category, setCategory] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasPredicted, setHasPredicted] = useState(false);

  const handlePredict = async () => {
    setLoading(true);
    setError("");
    setHasPredicted(true);
    try {
      const response = await api.get(
        `/api/colleges/predict?rank=${rank}&category=${category}&examType=${examType}`
      );
      setResults(response.data.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch college predictions. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-elegant">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <Sparkles className="h-3 w-3" /> College Predictor
            </div>
            <h1 className="mt-4 font-display text-3xl font-bold sm:text-4xl">Estimate your chances and college fit</h1>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
              Enter your exam details, rank, and category to see recommended colleges with predicted admission chances from our database.
            </p>
          </div>
          <div className="rounded-3xl bg-background p-5 shadow-soft border border-border flex items-center gap-3 text-sm text-muted-foreground sm:max-w-xs">
            <Search className="h-5 w-5 shrink-0 text-primary animate-pulse" />
            <span>Real-time analysis to turn rank data into accurate recommendations.</span>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-3xl border border-border bg-background p-5 hover:border-primary/50 transition-colors duration-300">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Exam Type</label>
            <select
              value={examType}
              onChange={(e) => setExamType(e.target.value)}
              className="mt-3 w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
            >
              {examOptions.map((exam) => (
                <option key={exam} value={exam}>{exam}</option>
              ))}
            </select>
          </div>
          <div className="rounded-3xl border border-border bg-background p-5 hover:border-primary/50 transition-colors duration-300">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Rank</label>
            <input
              type="number"
              min="1"
              value={rank}
              onChange={(e) => setRank(Math.max(1, Number(e.target.value) || 1))}
              className="mt-3 w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
            />
          </div>
          <div className="rounded-3xl border border-border bg-background p-5 hover:border-primary/50 transition-colors duration-300">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Category (Stream)</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-3 w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
            >
              <option value="">Any Stream</option>
              {courseCategories.map((categoryOption) => (
                <option key={categoryOption.slug} value={categoryOption.name}>{categoryOption.name}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={handlePredict}
          disabled={loading}
          className="mt-8 inline-flex items-center gap-2 rounded-3xl bg-gradient-primary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-elegant hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-75 disabled:hover:scale-100"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Analysing rank factors...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" /> Predict Colleges
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="mt-6 flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {hasPredicted && !loading && !error && (
        <section className="mt-10 animate-fade-in">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-4">
            <h2 className="font-display text-2xl font-bold text-foreground flex items-center gap-2">
              Recommended Matches <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs text-primary">{results.length} found</span>
            </h2>
            <span className="text-sm text-muted-foreground">Based on rank cutoff, popularity rating, and placement performance.</span>
          </div>

          {results.length === 0 ? (
            <div className="mt-8 text-center rounded-3xl border border-dashed border-border bg-card p-12">
              <Search className="mx-auto h-12 w-12 text-muted-foreground/60" />
              <h3 className="mt-4 text-lg font-semibold text-foreground">No matches found</h3>
              <p className="mt-2 text-sm text-muted-foreground max-w-sm mx-auto">
                We couldn't find colleges matching your criteria. Try adjusting your rank or category.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((college) => (
                <article
                  key={college.id}
                  className="group relative flex flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-soft hover:shadow-elegant hover:border-primary/30 transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs uppercase tracking-wider text-muted-foreground">{college.city}, {college.state}</span>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          college.chance === "High"
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400"
                            : college.chance === "Medium"
                            ? "bg-amber-100 text-amber-800 dark:bg-amber-950/30 dark:text-amber-400"
                            : "bg-rose-100 text-rose-800 dark:bg-rose-950/30 dark:text-rose-400"
                        }`}
                      >
                        {college.chance} Chance
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                      {college.logo && (
                        <img
                          src={college.logo}
                          alt={college.shortName}
                          className="h-10 w-10 rounded-xl bg-muted object-cover"
                        />
                      )}
                      <div>
                        <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                          {college.name}
                        </h3>
                        <p className="text-xs text-muted-foreground font-semibold">{college.shortName} • {college.type}</p>
                      </div>
                    </div>

                    <div className="mt-6 space-y-3.5 border-t border-border/60 pt-4 text-sm text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Expected stream branch</span>
                        <span className="font-semibold text-foreground">{college.expectedBranch}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Database Rating</span>
                        <span className="font-semibold text-foreground">★ {college.rating.toFixed(1)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Placement success rate</span>
                        <span className="font-semibold text-foreground">{college.placement?.placementRate || 0}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Avg package</span>
                        <span className="font-semibold text-foreground">{formatINR(college.placement?.averagePackage)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Est. Tuition Fees</span>
                        <span className="font-semibold text-foreground">
                          {formatINR(college.feesMin)} - {formatINR(college.feesMax)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                    <span>Rank Score Match: {Math.round(college.score)}%</span>
                    <a
                      href={`/colleges/${college.slug || college.id}`}
                      className="font-bold text-primary hover:underline"
                    >
                      View Details &rarr;
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
