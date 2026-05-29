import { Link } from "react-router-dom";
import { GitCompare, X, Plus, Trophy } from "lucide-react";
import { colleges, getCollegeById } from "@/data/colleges";
import { useCompare } from "@/hooks/useCompare";
import { formatINR } from "@/utils/format";
import { EmptyState } from "@/components/ui/EmptyState";
import { useState, useEffect } from "react";

export default function Compare() {
  const { ids, toggle, clear } = useCompare();
  const [picker, setPicker] = useState(false);

  useEffect(() => {
    document.title = "Compare Colleges — CollVerse";
  }, []);

  const items = (ids || []).map(getCollegeById).filter(Boolean);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <EmptyState
          icon={<GitCompare className="h-7 w-7" />}
          title="Your compare list is empty"
          description="Add up to 4 colleges from the listings or detail pages to compare them side-by-side."
          action={
            <Link to="/colleges" className="rounded-xl bg-gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-elegant">
              Browse colleges
            </Link>
          }
        />
      </div>
    );
  }

  const rows = [
    { label: "Ranking", render: (c) => `#${c.ranking}`, winner: (c) => -c.ranking },
    { label: "Rating", render: (c) => `${(c.rating || 0).toFixed(1)} ★`, winner: (c) => c.rating },
    { label: "Reviews", render: (c) => (c.reviewsCount || 0).toLocaleString() },
    { label: "Type", render: (c) => c.type },
    { label: "Location", render: (c) => c.location },
    { label: "Established", render: (c) => String(c.established) },
    { label: "Fees / year (min)", render: (c) => formatINR(c.feesMin), winner: (c) => -c.feesMin },
    { label: "Fees / year (max)", render: (c) => formatINR(c.feesMax) },
    { label: "Avg Package", render: (c) => formatINR(c.placement?.averagePackage), winner: (c) => c.placement?.averagePackage },
    { label: "Highest Package", render: (c) => formatINR(c.placement?.highestPackage), winner: (c) => c.placement?.highestPackage },
    { label: "Placement Rate", render: (c) => `${c.placement?.placementRate || 0}%`, winner: (c) => c.placement?.placementRate },
    { label: "Top Recruiters", render: (c) => (c.placement?.topRecruiters || []).slice(0, 4).join(", ") },
    { label: "Courses", render: (c) => `${(c.courses || []).length} programs` },
    { label: "Accreditation", render: (c) => (c.accreditation || []).join(", ") },
  ];

  const winners = rows.map((r) => {
    if (!r.winner) return -1;
    const scores = items.map(r.winner);
    const max = Math.max(...scores);
    return scores.indexOf(max);
  });

  const remaining = colleges.filter((c) => !ids.includes(c.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold sm:text-3xl">Compare Colleges</h1>
          <p className="mt-1 text-sm text-muted-foreground">Comparing {items.length} of 4 colleges side-by-side.</p>
        </div>
        <button onClick={clear} className="rounded-lg border border-border px-4 py-2 text-sm font-medium hover:border-destructive hover:text-destructive">
          Clear all
        </button>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="w-48 p-5 text-xs uppercase tracking-wider text-muted-foreground">Attribute</th>
              {items.map((c) => (
                <th key={c.id} className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <Link to={`/colleges/${c.id}`} className="block">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary font-bold text-primary-foreground">
                        {c.shortName}
                      </div>
                      <div className="mt-3 font-display text-base font-semibold hover:text-primary">{c.name}</div>
                      <div className="mt-1 text-xs font-normal text-muted-foreground">{c.location}</div>
                    </Link>
                    <button onClick={() => toggle(c.id)} className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground" aria-label="Remove">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </th>
              ))}
              {items.length < 4 && (
                <th className="w-48 p-5">
                  <button
                    onClick={() => setPicker(true)}
                    className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-8 text-sm font-medium text-muted-foreground hover:border-primary hover:text-primary"
                  >
                    <Plus className="h-5 w-5" /> Add college
                  </button>
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.label} className="border-b border-border/60 last:border-0">
                <td className="p-5 align-top text-xs font-semibold uppercase tracking-wider text-muted-foreground">{row.label}</td>
                {items.map((c, idx) => (
                  <td key={c.id} className={`p-5 align-top text-sm ${winners[i] === idx ? "font-semibold text-foreground" : "text-foreground/80"}`}>
                    <div className="flex items-center gap-1.5">
                      {winners[i] === idx && <Trophy className="h-3.5 w-3.5 text-warning" />}
                      <span>{row.render(c)}</span>
                    </div>
                  </td>
                ))}
                {items.length < 4 && <td />}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {picker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setPicker(false)} />
          <div className="relative max-h-[80vh] w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
            <div className="flex items-center justify-between border-b border-border p-5">
              <h3 className="font-display text-lg font-semibold">Add to compare</h3>
              <button onClick={() => setPicker(false)} className="rounded-lg p-2 hover:bg-secondary"><X className="h-4 w-4" /></button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto p-3">
              {remaining.map((c) => (
                <button
                  key={c.id}
                  onClick={() => { toggle(c.id); setPicker(false); }}
                  className="flex w-full items-center gap-3 rounded-xl p-3 text-left hover:bg-secondary"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-primary text-sm font-bold text-primary-foreground">
                    {c.shortName}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-medium">{c.name}</div>
                    <div className="text-xs text-muted-foreground">{c.location} · #{c.ranking}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
