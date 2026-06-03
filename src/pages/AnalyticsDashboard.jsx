import { useEffect, useMemo, useState } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { colleges } from "@/data/colleges";

const COLORS = ["#2563EB", "#22C55E", "#F59E0B", "#EF4444", "#8B5CF6"];

const buildAnalyticsData = (state, course) => {
  const filtered = colleges.filter((college) => {
    if (state && college.state !== state) return false;
    if (course && !college.courses.some((item) => item.category === course)) return false;
    return true;
  });

  const years = ["2021", "2022", "2023", "2024", "2025"];
  const data = years.map((year, index) => {
    const multiplier = 0.9 + index * 0.03;
    const avgPackages = filtered.map((college) => (college.placement?.averagePackage || 0) * multiplier);
    const highPackages = filtered.map((college) => (college.placement?.highestPackage || 0) * multiplier);
    const placementRates = filtered.map((college) => college.placement?.placementRate || 0);
    const companyVisits = filtered.flatMap((college) => college.placement?.topRecruiters || []);

    return {
      year,
      average: Math.round(avgPackages.reduce((sum, value) => sum + value, 0) / Math.max(filtered.length, 1) / 100000) * 1,
      highest: Math.round(highPackages.reduce((sum, value) => sum + value, 0) / Math.max(filtered.length, 1) / 100000) * 1,
      placement: Number((placementRates.reduce((sum, value) => sum + value, 0) / Math.max(filtered.length, 1)).toFixed(1)),
      companyVisits: Math.max(10, companyVisits.length),
    };
  });

  return data;
};

export default function AnalyticsDashboard() {
  const [stateFilter, setStateFilter] = useState("");
  const [courseFilter, setCourseFilter] = useState("");

  useEffect(() => {
    document.title = "Placement Analytics — CollVerse";
  }, []);

  const stateOptions = ["", ...Array.from(new Set(colleges.map((college) => college.state))).sort()];
  const courseOptions = ["", ...Array.from(new Set(colleges.flatMap((college) => college.courses.map((course) => course.category)))).sort()];

  const analyticsData = useMemo(() => buildAnalyticsData(stateFilter, courseFilter), [stateFilter, courseFilter]);
  const trendingColleges = useMemo(() => {
    return [...colleges]
      .sort((a, b) => ((b.views || 0) * 0.4 + (b.saves || 0) * 0.3 + (b.reviewsCount || 0) * 0.1) - ((a.views || 0) * 0.4 + (a.saves || 0) * 0.3 + (a.reviewsCount || 0) * 0.1))
      .slice(0, 4);
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-border bg-card p-8 shadow-elegant">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Placement analytics</p>
              <h1 className="mt-3 font-display text-3xl font-bold">Measure placement, packages, and recruiter trends</h1>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <select
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                className="rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
              >
                <option value="">All states</option>
                {stateOptions.map((state) => state && <option key={state} value={state}>{state}</option>)}
              </select>
              <select
                value={courseFilter}
                onChange={(e) => setCourseFilter(e.target.value)}
                className="rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
              >
                <option value="">All courses</option>
                {courseOptions.map((course) => course && <option key={course} value={course}>{course}</option>)}
              </select>
            </div>
          </div>

          <div className="mt-10 grid gap-6">
            <div className="rounded-3xl border border-border bg-background p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">Average package trends</h2>
                <p className="text-sm text-muted-foreground">₹ lakhs</p>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analyticsData}>
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="average" stroke="#2563EB" strokeWidth={3} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
              <div className="rounded-3xl border border-border bg-background p-5">
                <h2 className="mb-4 text-lg font-semibold">Highest package trends</h2>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={analyticsData}>
                      <XAxis dataKey="year" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="highest" fill="#22C55E" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="rounded-3xl border border-border bg-background p-5">
                <h2 className="mb-4 text-lg font-semibold">Placement percentage trends</h2>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={analyticsData}>
                      <XAxis dataKey="year" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="placement" stroke="#F59E0B" strokeWidth={3} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-elegant">
            <h2 className="text-lg font-semibold">Trending colleges</h2>
            <p className="mt-2 text-sm text-muted-foreground">Top colleges with strong visibility, saves, and review activity.</p>
            <div className="mt-5 space-y-4">
              {trendingColleges.map((college, index) => (
                <div key={college.id} className="rounded-3xl border border-border bg-background p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-foreground">{college.name}</p>
                      <p className="text-xs text-muted-foreground">{college.state}</p>
                    </div>
                    <div className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">#{index + 1}</div>
                  </div>
                  <div className="mt-3 text-sm text-muted-foreground">Popularity: {(college.views || 0) * 0.4 + (college.saves || 0) * 0.3 + (college.reviewsCount || 0) * 0.1}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 shadow-elegant">
            <h2 className="text-lg font-semibold">Key metrics</h2>
            <div className="mt-5 space-y-4 text-sm text-muted-foreground">
              <div className="flex items-center justify-between gap-3">
                <span>Average filtered colleges</span>
                <span>{colleges.filter((college) => (!stateFilter || college.state === stateFilter) && (!courseFilter || college.courses.some((item) => item.category === courseFilter))).length}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span>Most recent year data</span>
                <span>{analyticsData[analyticsData.length - 1]?.year}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span>Top recruiter reach</span>
                <span>{analyticsData.reduce((sum, item) => sum + item.companyVisits, 0)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
