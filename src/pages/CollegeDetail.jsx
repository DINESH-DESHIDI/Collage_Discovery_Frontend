import { Link, useParams } from "react-router-dom";
import { MapPin, Star, Heart, GitCompare, Share2, Award, TrendingUp, Users, Building2, Calendar, IndianRupee, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";
import { getCollegeById } from "@/data/colleges";
import { formatINR } from "@/utils/format";
import { useSavedColleges } from "@/hooks/useSavedColleges";
import { useCompare } from "@/hooks/useCompare";

const tabs = ["Overview", "Courses & Fees", "Placements", "Reviews"];

export default function CollegeDetail() {
  const { id } = useParams();
  const college = getCollegeById(id);
  const [tab, setTab] = useState("Overview");
  const [imgError, setImgError] = useState(false);
  const { isSaved, toggle: toggleSave } = useSavedColleges();
  const { inCompare, toggle: toggleCompare } = useCompare();

  useEffect(() => {
    if (college) {
      document.title = `${college.name || "College Detail"} — CollVerse`;
    } else {
      document.title = "College Not Found — CollVerse";
    }
  }, [college]);

  if (!college) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold">College not found</h1>
        <p className="mt-2 text-muted-foreground">The college you're looking for doesn't exist.</p>
        <Link to="/colleges" className="mt-6 inline-flex rounded-lg bg-gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
          Browse all colleges
        </Link>
      </div>
    );
  }

  const saved = isSaved(college.id);
  const compared = inCompare(college.id);

  return (
    <div>
      {/* Hero */}
      <div className="relative h-72 w-full overflow-hidden sm:h-96">
        {!imgError && college.image ? (
          <img src={college.image} alt={college.name} onError={() => setImgError(true)} className="h-full w-full object-cover" />
        ) : (
          <div className="h-full w-full bg-gradient-primary" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header card */}
        <div className="-mt-32 rounded-3xl border border-border bg-card p-6 shadow-elegant sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-primary text-2xl font-bold text-primary-foreground shadow-elegant sm:h-24 sm:w-24">
              {college.shortName}
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap gap-2">
                {college.ranking && <Badge>#{college.ranking} in India</Badge>}
                {college.type && <Badge>{college.type}</Badge>}
                {college.accreditation && college.accreditation.slice(0, 2).map((a) => (
                  <Badge key={a}>{a}</Badge>
                ))}
              </div>
              <h1 className="mt-3 font-display text-2xl font-bold sm:text-3xl">{college.name}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" />{college.location}</span>
                <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" />Est. {college.established}</span>
                <span className="flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-warning text-warning" />
                  <span className="font-semibold text-foreground">{(college.rating || 0).toFixed(1)}</span> ({college.reviewsCount || 0} reviews)
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => toggleSave(college.id)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                  saved ? "bg-primary text-primary-foreground shadow-elegant" : "border border-border hover:border-primary hover:text-primary"
                }`}
              >
                <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
                {saved ? "Saved" : "Save"}
              </button>
              <button
                onClick={() => toggleCompare(college.id)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                  compared ? "bg-foreground text-background" : "border border-border hover:border-primary hover:text-primary"
                }`}
              >
                <GitCompare className="h-4 w-4" />
                {compared ? "In Compare" : "Compare"}
              </button>
              <button className="flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold hover:border-primary hover:text-primary">
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Quick stats */}
          <div className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
            <Stat icon={IndianRupee} label="Fees / year" value={formatINR(college.feesMin)} />
            <Stat icon={TrendingUp} label="Avg Package" value={formatINR(college.placement?.averagePackage)} />
            <Stat icon={Award} label="Highest CTC" value={formatINR(college.placement?.highestPackage)} />
            <Stat icon={Users} label="Placement Rate" value={`${college.placement?.placementRate || 0}%`} />
          </div>
        </div>

        {/* Tabs */}
        <div className="sticky top-16 z-30 -mx-4 mt-8 border-b border-border bg-background/90 px-4 backdrop-blur sm:-mx-6 sm:px-6">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`relative shrink-0 px-4 py-3 text-sm font-medium transition-colors ${
                  tab === t ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t}
                {tab === t && <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-gradient-primary" />}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <div className="py-10">
          {tab === "Overview" && (
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="space-y-6 lg:col-span-2">
                <Card title="About">
                  <p className="text-sm leading-relaxed text-muted-foreground">{college.description}</p>
                </Card>
                {college.facilities && (
                  <Card title="Campus Facilities">
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {college.facilities.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" /> {f}
                        </li>
                      ))}
                    </ul>
                  </Card>
                )}
              </div>
              <div className="space-y-6">
                <Card title="Quick Info">
                  <dl className="space-y-3 text-sm">
                    <Row label="Type" value={college.type} />
                    <Row label="Established" value={String(college.established)} />
                    <Row label="Ranking" value={`#${college.ranking}`} />
                    <Row label="Location" value={college.location} />
                  </dl>
                </Card>
                {college.accreditation && (
                  <Card title="Accreditation">
                    <div className="flex flex-wrap gap-2">
                      {college.accreditation.map((a) => (
                        <Badge key={a}>{a}</Badge>
                      ))}
                    </div>
                  </Card>
                )}
              </div>
            </div>
          )}

          {tab === "Courses & Fees" && (
            <Card title="Courses Offered">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                    <tr>
                      <th className="py-3 pr-4">Course</th>
                      <th className="py-3 pr-4">Category</th>
                      <th className="py-3 pr-4">Duration</th>
                      <th className="py-3 pr-4">Seats</th>
                      <th className="py-3 text-right">Fees / year</th>
                    </tr>
                  </thead>
                  <tbody>
                    {college.courses && college.courses.map((c) => (
                      <tr key={c.name} className="border-b border-border/60 last:border-0">
                        <td className="py-4 pr-4 font-medium">{c.name}</td>
                        <td className="py-4 pr-4 text-muted-foreground">{c.category}</td>
                        <td className="py-4 pr-4 text-muted-foreground">{c.duration}</td>
                        <td className="py-4 pr-4 text-muted-foreground">{c.seats}</td>
                        <td className="py-4 text-right font-semibold">{formatINR(c.fees)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {tab === "Placements" && (
            <div className="grid gap-6 lg:grid-cols-2">
              <Card title="Placement Statistics">
                <dl className="space-y-4">
                  <BigStat label="Average Package" value={formatINR(college.placement?.averagePackage)} />
                  <BigStat label="Highest Package" value={formatINR(college.placement?.highestPackage)} />
                  <BigStat label="Placement Rate" value={`${college.placement?.placementRate || 0}%`} />
                </dl>
              </Card>
              {college.placement?.topRecruiters && (
                <Card title="Top Recruiters">
                  <div className="flex flex-wrap gap-2">
                    {college.placement.topRecruiters.map((r) => (
                      <span key={r} className="rounded-lg border border-border bg-secondary px-3 py-2 text-sm font-medium">
                        {r}
                      </span>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          )}

          {tab === "Reviews" && (
            <div className="space-y-4">
              {college.reviews && college.reviews.map((r) => (
                <Card key={r.id} title="">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-primary font-semibold text-primary-foreground">
                      {r.author ? r.author.charAt(0) : "U"}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="font-semibold">{r.author}</div>
                          <div className="text-xs text-muted-foreground">
                            {r.date ? new Date(r.date).toLocaleDateString("en-IN", { month: "long", year: "numeric" }) : ""}
                          </div>
                        </div>
                        <span className="flex items-center gap-1 rounded-md bg-success/10 px-2 py-1 text-xs font-semibold text-success">
                          <Star className="h-3 w-3 fill-current" />{(r.rating || 0).toFixed(1)}
                        </span>
                      </div>
                      <h4 className="mt-3 font-display font-semibold">{r.title}</h4>
                      <p className="mt-1 text-sm text-muted-foreground">{r.body}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Badge({ children }) {
  return <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">{children}</span>;
}

function Card({ title, children }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      {title && <h3 className="mb-4 font-display text-lg font-semibold">{title}</h3>}
      {children}
    </div>
  );
}

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="flex flex-col gap-2 bg-card p-5">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Icon className="h-4 w-4" />{label}
      </div>
      <div className="font-display text-xl font-bold">{value}</div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}

function BigStat({ label, value }) {
  return (
    <div className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="font-display text-2xl font-bold text-gradient">{value}</span>
    </div>
  );
}
