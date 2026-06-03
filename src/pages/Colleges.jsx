import { useSearchParams } from "react-router-dom";
import { useMemo, useState, useEffect } from "react";
import { Search, SlidersHorizontal, X, Grid3x3 } from "lucide-react";
import { colleges } from "@/data/colleges";
import { CollegeCard, CollegeCardSkeleton } from "@/components/college/CollegeCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Filters, defaultFilters } from "@/components/college/Filters";

const PAGE_SIZE = 9;

export default function Colleges() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get("q") || "";
  const initialState = searchParams.get("state") || "All";
  const initialCity = searchParams.get("city") || "All";
  const initialCat = searchParams.get("category") || "All";
  const initialSort = searchParams.get("sort") || "ranking";
  const initialMinRating = parseFloat(searchParams.get("minRating") || "0");
  const initialMinPackage = parseInt(searchParams.get("minPackage") || "0", 10);
  const initialMaxFees = parseInt(searchParams.get("maxFees") || "3000000", 10);

  const [filters, setFilters] = useState({
    ...defaultFilters,
    q: initialQ,
    state: initialState,
    city: initialCity,
    category: initialCat,
    sort: initialSort,
    minRating: initialMinRating,
    minPackage: initialMinPackage,
    maxFees: initialMaxFees,
  });
  const [searchTerm, setSearchTerm] = useState(initialQ);
  const [recentSearches, setRecentSearches] = useState(() => {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(window.localStorage.getItem("cd:recent-searches") || "[]");
    } catch {
      return [];
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = "Browse Colleges — CollVerse";
  }, []);

  // Update filters if URL parameters change
  useEffect(() => {
    const q = searchParams.get("q") || "";
    const stateParam = searchParams.get("state") || "All";
    const city = searchParams.get("city") || "All";
    const category = searchParams.get("category") || "All";
    const sort = searchParams.get("sort") || "ranking";
    const minRating = parseFloat(searchParams.get("minRating") || "0");
    const minPackage = parseInt(searchParams.get("minPackage") || "0", 10);
    const maxFees = parseInt(searchParams.get("maxFees") || "3000000", 10);

    setFilters((prev) => ({
      ...prev,
      q,
      state: stateParam,
      city,
      category,
      sort,
      minRating,
      minPackage,
      maxFees,
    }));
    setSearchTerm(q);
  }, [searchParams]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setFilters((prev) => ({ ...prev, q: searchTerm }));
    }, 280);
    return () => clearTimeout(timeout);
  }, [searchTerm]);

  useEffect(() => {
    if (!filters.q) return;
    setRecentSearches((prev) => {
      const next = [filters.q, ...prev.filter((term) => term !== filters.q)].slice(0, 5);
      if (typeof window !== "undefined") {
        window.localStorage.setItem("cd:recent-searches", JSON.stringify(next));
      }
      return next;
    });
  }, [filters.q]);

  // Simulate loading state for better UX when filters change
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(t);
  }, [filters]);

  const locations = useMemo(() => ["All", ...Array.from(new Set(colleges.map((c) => c.state))).sort()], []);
  const cities = useMemo(() => ["All", ...Array.from(new Set(colleges.map((c) => c.city))).sort()], []);
  const categories = useMemo(() => {
    const all = colleges.flatMap((c) => c.courses.map((co) => co.category));
    return ["All", ...Array.from(new Set(all)).sort()];
  }, []);
  const suggestions = useMemo(() => {
    const terms = new Set();
    colleges.forEach((college) => {
      terms.add(college.name);
      terms.add(college.shortName);
      terms.add(college.city);
      terms.add(college.state);
    });
    return Array.from(terms).slice(0, 10);
  }, []);

  const filtered = useMemo(() => {
    const q = (filters.q || "").trim().toLowerCase();
    let list = colleges.filter((c) => {
      if (q && !(`${c.name} ${c.shortName} ${c.location}`.toLowerCase().includes(q))) return false;
      if (filters.state !== "All" && c.state !== filters.state) return false;
      if (filters.city !== "All" && c.city !== filters.city) return false;
      if (filters.type !== "All" && c.type !== filters.type) return false;
      if (filters.minRating > 0 && c.rating < filters.minRating) return false;
      if (filters.minPackage > 0 && (c.placement?.averagePackage || 0) < filters.minPackage) return false;
      if (c.feesMin > filters.maxFees) return false;
      if (filters.category !== "All" && !c.courses.some((co) => co.category === filters.category)) return false;
      return true;
    });

    switch (filters.sort) {
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      case "fees-low":
        list = [...list].sort((a, b) => a.feesMin - b.feesMin);
        break;
      case "fees-high":
        list = [...list].sort((a, b) => b.feesMin - a.feesMin);
        break;
      default:
        list = [...list].sort((a, b) => a.ranking - b.ranking);
    }
    return list;
  }, [filters]);

  const visible = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = visible.length < filtered.length;

  const handleFilterChange = (nextFilters) => {
    setFilters(nextFilters);
    setSearchTerm(nextFilters.q || "");
    setPage(1);

    // Sync URL search params
    const params = {};
    if (nextFilters.q) params.q = nextFilters.q;
    if (nextFilters.state && nextFilters.state !== "All") params.state = nextFilters.state;
    if (nextFilters.city && nextFilters.city !== "All") params.city = nextFilters.city;
    if (nextFilters.category && nextFilters.category !== "All") params.category = nextFilters.category;
    if (nextFilters.sort && nextFilters.sort !== "ranking") params.sort = nextFilters.sort;
    if (nextFilters.minRating > 0) params.minRating = String(nextFilters.minRating);
    if (nextFilters.minPackage > 0) params.minPackage = String(nextFilters.minPackage);
    if (nextFilters.maxFees < 3000000) params.maxFees = String(nextFilters.maxFees);
    setSearchParams(params);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="rounded-3xl border border-border bg-gradient-hero p-6 sm:p-8">
        <h1 className="font-display text-2xl font-bold sm:text-3xl">Explore Colleges</h1>
        <p className="mt-1 text-sm text-muted-foreground">Find your perfect fit from {colleges.length}+ verified institutions.</p>
        <div className="mt-6 flex gap-2 rounded-2xl border border-border bg-background p-2 shadow-soft">
          <div className="flex flex-1 flex-col gap-2 px-3">
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name, city or shortname…"
                className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground"
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm("")} aria-label="Clear">
                  <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
              {suggestions.slice(0, 6).map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setSearchTerm(term)}
                  className="rounded-full border border-border bg-background px-3 py-1 hover:border-primary hover:text-primary"
                >
                  {term}
                </button>
              ))}
            </div>
            {recentSearches.length > 0 && (
              <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                <span className="font-medium text-foreground">Recent:</span>
                {recentSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setSearchTerm(term)}
                    className="rounded-full border border-border bg-background px-3 py-1 hover:border-primary hover:text-primary"
                  >
                    {term}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={() => setDrawerOpen(true)}
            className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-sm font-medium md:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </button>
        </div>
      </div>

      <div className="mt-8 flex gap-8">
        {/* Sidebar */}
        <aside className="hidden w-72 shrink-0 md:block">
          <div className="sticky top-24 rounded-2xl border border-border bg-card p-5">
            <div className="mb-5 flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-primary" />
              <h3 className="font-display font-semibold">Filters</h3>
            </div>
            <Filters state={filters} onChange={handleFilterChange} locations={locations} cities={cities} categories={categories} />
          </div>
        </aside>

        {/* Results */}
        <div className="min-w-0 flex-1">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Grid3x3 className="h-4 w-4" />
              <span><strong className="text-foreground">{filtered.length}</strong> colleges found</span>
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs text-muted-foreground">Sort by</label>
              <select
                value={filters.sort}
                onChange={(e) => handleFilterChange({ ...filters, sort: e.target.value })}
                className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
              >
                <option value="ranking">Top Ranked</option>
                <option value="rating">Highest Rated</option>
                <option value="fees-low">Fees: Low to High</option>
                <option value="fees-high">Fees: High to Low</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <CollegeCardSkeleton key={i} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState
              title="No colleges match your filters"
              description="Try adjusting your search or resetting filters to see more results."
              action={
                <button
                  onClick={() => handleFilterChange(defaultFilters)}
                  className="rounded-lg bg-gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-elegant"
                >
                  Reset filters
                </button>
              }
            />
          ) : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {visible.map((c) => <CollegeCard key={c.id} college={c} />)}
              </div>
              {hasMore && (
                <div className="mt-10 flex justify-center">
                  <button
                    onClick={() => setPage((p) => p + 1)}
                    className="rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold shadow-soft hover:border-primary hover:text-primary"
                  >
                    Load more colleges
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
          <div className="absolute inset-y-0 right-0 w-[85%] max-w-sm overflow-y-auto bg-card p-5 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold">Filters</h3>
              <button onClick={() => setDrawerOpen(false)} className="rounded-lg p-2 hover:bg-secondary">
                <X className="h-5 w-5" />
              </button>
            </div>
            <Filters state={filters} onChange={handleFilterChange} locations={locations} categories={categories} />
            <button
              onClick={() => setDrawerOpen(false)}
              className="mt-6 w-full rounded-xl bg-gradient-primary py-3 text-sm font-semibold text-primary-foreground shadow-elegant"
            >
              Show {filtered.length} results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
