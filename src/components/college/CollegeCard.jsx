import { Link } from "react-router-dom";
import { Star, MapPin, Heart, GitCompare, IndianRupee, TrendingUp } from "lucide-react";
import { formatINR } from "@/utils/format";
import { useSavedColleges } from "@/hooks/useSavedColleges";
import { useCompare } from "@/hooks/useCompare";
import { useState } from "react";

export function CollegeCard({ college }) {
  const { isSaved, toggle: toggleSave } = useSavedColleges();
  const { inCompare, toggle: toggleCompare, ids, max } = useCompare();
  const [imgError, setImgError] = useState(false);

  if (!college) return null;

  const saved = isSaved(college.id);
  const compared = inCompare(college.id);
  const canCompare = compared || (ids && ids.length < max);

  const averagePackage = college.placement?.averagePackage;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-elegant">
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        {!imgError && college.image ? (
          <img
            src={college.image}
            alt={college.name || "College Image"}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-primary text-2xl font-bold text-primary-foreground">
            {college.shortName || "CV"}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        <div className="absolute left-3 top-3 flex gap-1.5">
          {college.ranking && (
            <span className="rounded-full bg-background/95 px-2.5 py-1 text-[11px] font-semibold text-foreground backdrop-blur">
              #{college.ranking} Ranked
            </span>
          )}
          {college.type && (
            <span className="rounded-full bg-background/95 px-2.5 py-1 text-[11px] font-semibold text-foreground backdrop-blur">
              {college.type}
            </span>
          )}
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleSave(college.id);
          }}
          aria-label={saved ? "Unsave" : "Save"}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition-all ${
            saved
              ? "bg-primary text-primary-foreground"
              : "bg-background/95 text-foreground hover:bg-primary hover:text-primary-foreground"
          }`}
        >
          <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <Link to={`/colleges/${college.id}`} className="line-clamp-1 font-display text-base font-semibold hover:text-primary">
          {college.name || "Unnamed College"}
        </Link>
        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" /> {college.location || "Location N/A"}
        </div>

        <div className="mt-3 flex items-center gap-3 text-sm">
          <span className="flex items-center gap-1 rounded-md bg-success/10 px-2 py-1 text-xs font-semibold text-success">
            <Star className="h-3 w-3 fill-current" />
            {(college.rating || 0).toFixed(1)}
          </span>
          <span className="text-xs text-muted-foreground">{college.reviewsCount || 0} reviews</span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4 text-xs">
          <div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <IndianRupee className="h-3 w-3" /> Fees / year
            </div>
            <div className="mt-0.5 font-semibold text-foreground">{formatINR(college.feesMin)}</div>
          </div>
          <div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <TrendingUp className="h-3 w-3" /> Avg Package
            </div>
            <div className="mt-0.5 font-semibold text-foreground">{formatINR(averagePackage)}</div>
          </div>
        </div>

        <div className="mt-5 flex gap-2">
          <Link
            to={`/colleges/${college.id}`}
            className="flex-1 rounded-lg bg-foreground px-3 py-2 text-center text-xs font-semibold text-background transition-colors hover:bg-foreground/90"
          >
            View Details
          </Link>
          <button
            onClick={() => canCompare && toggleCompare(college.id)}
            disabled={!canCompare}
            className={`flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
              compared
                ? "border-primary bg-primary/10 text-primary"
                : canCompare
                ? "border-border text-foreground hover:border-primary hover:text-primary"
                : "border-border text-muted-foreground opacity-50"
            }`}
            title={!canCompare ? "Compare list is full" : ""}
          >
            <GitCompare className="h-3.5 w-3.5" />
            {compared ? "Added" : "Compare"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function CollegeCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
      <div className="aspect-[16/10] animate-pulse bg-muted" />
      <div className="space-y-3 p-5">
        <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-muted" />
        <div className="h-px bg-border" />
        <div className="grid grid-cols-2 gap-3">
          <div className="h-8 animate-pulse rounded bg-muted" />
          <div className="h-8 animate-pulse rounded bg-muted" />
        </div>
        <div className="h-9 animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}
