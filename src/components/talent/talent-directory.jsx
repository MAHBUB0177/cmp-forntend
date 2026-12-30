"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Bookmark,
  Check,
  ChevronDown,
  Grid2X2,
  List,
  MapPin,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { categories, locations, skills, talents } from "@/lib/talent";

const availabilityStyles = {
  Available: "bg-emerald-50 text-emerald-700 before:bg-emerald-500",
  Busy: "bg-amber-50 text-amber-700 before:bg-amber-500",
  Unavailable: "bg-slate-100 text-slate-500 before:bg-slate-400",
};

export default function TalentDirectory() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [view, setView] = useState("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const [shortlist, setShortlist] = useState([]);

  const category = searchParams.get("category") || "";
  const location = searchParams.get("location") || "";
  const availability = searchParams.get("availability") || "";
  const skill = searchParams.get("skill") || "";
  const experience = searchParams.get("experience") || "";
  const rating = searchParams.get("rating") || "";
  const sort = searchParams.get("sort") || "recommended";

  useEffect(() => {
    try {
      setShortlist(
        JSON.parse(localStorage.getItem("talent-shortlist") || "[]"),
      );
    } catch {
      setShortlist([]);
    }
  }, []);

  const setParam = (key, value) => {
    const params = new URLSearchParams(searchParams.toString());
    value ? params.set(key, value) : params.delete(key);
    router.replace(`${pathname}${params.size ? `?${params}` : ""}`, {
      scroll: false,
    });
  };

  const submitSearch = (event) => {
    event?.preventDefault();
    setParam("q", query.trim());
    setFocused(false);
  };

  const filteredTalents = useMemo(() => {
    const normalizedQuery = (searchParams.get("q") || "").toLowerCase();
    const result = talents.filter((talent) => {
      const searchable = [
        talent.name,
        talent.role,
        talent.category,
        talent.location,
        ...talent.skills,
      ]
        .join(" ")
        .toLowerCase();
      return (
        (!normalizedQuery || searchable.includes(normalizedQuery)) &&
        (!category || talent.category === category) &&
        (!location || talent.location === location) &&
        (!availability || talent.availability === availability) &&
        (!skill || talent.skills.includes(skill)) &&
        (!rating || talent.rating >= Number(rating)) &&
        (!experience ||
          (experience === "10+"
            ? talent.experience >= 10
            : talent.experience >= Number(experience) &&
              talent.experience < Number(experience) + 3))
      );
    });
    return result.sort((a, b) => {
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "experience") return b.experience - a.experience;
      if (sort === "newest") return a.experience - b.experience;
      return Number(b.featured) - Number(a.featured) || b.rating - a.rating;
    });
  }, [
    searchParams,
    category,
    location,
    availability,
    skill,
    experience,
    rating,
    sort,
  ]);

  const suggestions = useMemo(() => {
    if (!query.trim()) return [];
    const term = query.toLowerCase();
    return [
      ...talents.map((talent) => ({
        label: talent.name,
        detail: talent.role,
        image: talent.image,
      })),
      ...skills.map((item) => ({ label: item, detail: "Skill" })),
      ...categories.map((item) => ({ label: item, detail: "Category" })),
    ]
      .filter((item) => item.label.toLowerCase().includes(term))
      .slice(0, 5);
  }, [query]);

  const activeFilters = [
    ["category", category],
    ["location", location],
    ["availability", availability],
    ["skill", skill],
    ["experience", experience && `${experience} years`],
    ["rating", rating && `${rating}+ rating`],
  ].filter(([, value]) => value);

  const clearFilters = () => {
    setQuery("");
    router.replace(pathname, { scroll: false });
  };

  const toggleShortlist = (slug) => {
    const next = shortlist.includes(slug)
      ? shortlist.filter((item) => item !== slug)
      : [...shortlist, slug];
    setShortlist(next);
    localStorage.setItem("talent-shortlist", JSON.stringify(next));
  };

  return (
    <div className="min-h-screen  bg-[#f7f7f4] text-[#101828]">
      <div className="">
        <section className="relative overflow-hidden bg-[#111b35] px-5 pb-16 pt-14 text-white sm:px-8 lg:pb-20 lg:pt-20">
          <div className="absolute -right-24 -top-36 size-96 rounded-full bg-[#ff6846]/20 blur-3xl" />
          <div className="absolute -bottom-40 left-1/4 size-80 rounded-full bg-blue-400/10 blur-3xl" />
          <div className="relative mx-auto container">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-white/75">
              <Sparkles className="size-3.5 text-[#ff795b]" />
              Bangladesh&apos;s creative network
            </div>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              Find the right creative
              <span className="text-[#ff795b]"> for your next idea.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/65 sm:text-lg">
              Discover verified directors, designers, strategists, and makers
              trusted by leading brands.
            </p>

            <form
              onSubmit={submitSearch}
              className="relative mt-9 max-w-3xl"
              role="search"
            >
              <div className="flex rounded-2xl bg-white p-2 shadow-2xl shadow-black/25">
                <div className="flex min-w-0 flex-1 items-center">
                  <Search className="ml-3 size-5 shrink-0 text-slate-400" />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    onFocus={() => setFocused(true)}
                    placeholder="Search by name, role, or skill..."
                    aria-label="Search talent"
                    className="h-12 min-w-0 flex-1 bg-transparent px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 sm:text-base"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className="rounded-full p-2 text-slate-400 hover:bg-slate-100"
                    >
                      <X className="size-4" />
                    </button>
                  )}
                </div>
                <button className="rounded-xl bg-[#ff6846] px-5 text-sm font-semibold text-white transition hover:bg-[#ed5636] sm:px-7">
                  Search
                </button>
              </div>
              {focused && suggestions.length > 0 && (
                <div className="absolute inset-x-0 top-[calc(100%+8px)] z-30 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 text-slate-900 shadow-xl">
                  {suggestions.map((item) => (
                    <button
                      type="button"
                      key={`${item.label}-${item.detail}`}
                      onMouseDown={() => {
                        setQuery(item.label);
                        const params = new URLSearchParams(
                          searchParams.toString(),
                        );
                        params.set("q", item.label);
                        router.replace(`${pathname}?${params}`, {
                          scroll: false,
                        });
                        setFocused(false);
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left hover:bg-slate-50"
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt=""
                          className="size-9 rounded-lg object-cover"
                        />
                      ) : (
                        <span className="grid size-9 place-items-center rounded-lg bg-orange-50 text-[#ff6846]">
                          <Search className="size-4" />
                        </span>
                      )}
                      <span>
                        <span className="block text-sm font-semibold">
                          {item.label}
                        </span>
                        <span className="block text-xs text-slate-500">
                          {item.detail}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </form>
            {/* <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/55">
            <span>Popular:</span>
            {["Brand Identity", "Cinematography", "Copywriting"].map((item) => (
              <button
                key={item}
                onClick={() => {
                  setQuery(item);
                  setParam("q", item);
                }}
                className="border-b border-white/30 pb-0.5 text-white/80 hover:border-[#ff795b] hover:text-white"
              >
                {item}
              </button>
            ))}
          </div> */}
          </div>
        </section>

        <div className="mx-auto container px-12 py-8 sm:px-8 lg:py-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-slate-500">Curated talent directory</p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                {filteredTalents.length} creative
                {filteredTalents.length === 1 ? "" : "s"} found
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFiltersOpen(!filtersOpen)}
                className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium lg:hidden"
              >
                <SlidersHorizontal className="size-4" />
                Filters
                {activeFilters.length > 0 && (
                  <span className="rounded-full bg-[#ff6846] px-1.5 text-xs text-white">
                    {activeFilters.length}
                  </span>
                )}
              </button>
              <label className="sr-only" htmlFor="sort">
                Sort talent
              </label>
              <select
                id="sort"
                value={sort}
                onChange={(event) => setParam("sort", event.target.value)}
                className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-slate-400"
              >
                <option value="recommended">Recommended</option>
                <option value="rating">Highest rated</option>
                <option value="experience">Most experienced</option>
                <option value="newest">Rising talent</option>
              </select>
              <div className="hidden rounded-xl border border-slate-200 bg-white p-1 sm:flex">
                <button
                  onClick={() => setView("grid")}
                  aria-label="Grid view"
                  className={`rounded-lg p-2 ${view === "grid" ? "bg-slate-900 text-white" : "text-slate-400"}`}
                >
                  <Grid2X2 className="size-4" />
                </button>
                <button
                  onClick={() => setView("list")}
                  aria-label="List view"
                  className={`rounded-lg p-2 ${view === "list" ? "bg-slate-900 text-white" : "text-slate-400"}`}
                >
                  <List className="size-4" />
                </button>
              </div>
            </div>
          </div>

          {activeFilters.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              {activeFilters.map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => setParam(key, "")}
                  className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-slate-400"
                >
                  {value}
                  <X className="size-3" />
                </button>
              ))}
              <button
                onClick={clearFilters}
                className="px-2 text-xs font-semibold text-[#e95738] hover:underline"
              >
                Clear all
              </button>
            </div>
          )}

          <div className="grid items-start gap-8 lg:grid-cols-[250px_1fr]">
            <aside
              className={`${filtersOpen ? "block" : "hidden"} rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-6 lg:block`}
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-semibold">Refine results</h3>
                {activeFilters.length > 0 && (
                  <button
                    onClick={clearFilters}
                    className="text-xs font-semibold text-[#e95738]"
                  >
                    Reset
                  </button>
                )}
              </div>
              <FilterSelect
                label="Category"
                value={category}
                onChange={(value) => setParam("category", value)}
                options={categories}
              />
              <FilterSelect
                label="Location"
                value={location}
                onChange={(value) => setParam("location", value)}
                options={locations}
              />
              <FilterSelect
                label="Specialized skill"
                value={skill}
                onChange={(value) => setParam("skill", value)}
                options={skills}
              />
              <FilterSelect
                label="Experience"
                value={experience}
                onChange={(value) => setParam("experience", value)}
                options={[
                  ["1", "1–3 years"],
                  ["4", "4–6 years"],
                  ["7", "7–9 years"],
                  ["10+", "10+ years"],
                ]}
              />
              <div className="border-t border-slate-100 py-5">
                <p className="mb-3 text-sm font-semibold">Minimum rating</p>
                <div className="flex gap-2">
                  {[4, 4.5, 4.8].map((item) => (
                    <button
                      key={item}
                      onClick={() =>
                        setParam("rating", rating === String(item) ? "" : item)
                      }
                      className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                        rating === String(item)
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-200 text-slate-600 hover:border-slate-400"
                      }`}
                    >
                      <Star className="size-3 fill-current text-amber-400" />
                      {item}+
                    </button>
                  ))}
                </div>
              </div>
              <div className="border-t border-slate-100 pt-5">
                <p className="mb-3 text-sm font-semibold">Availability</p>
                <div className="space-y-2">
                  {["Available", "Busy", "Unavailable"].map((item) => (
                    <label
                      key={item}
                      className="flex cursor-pointer items-center justify-between rounded-lg p-1 text-sm text-slate-600 hover:text-slate-900"
                    >
                      <span className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="availability"
                          checked={availability === item}
                          onChange={() =>
                            setParam(
                              "availability",
                              availability === item ? "" : item,
                            )
                          }
                          className="accent-[#ff6846]"
                        />
                        {item}
                      </span>
                      <span className="text-xs text-slate-400">
                        {
                          talents.filter(
                            (talent) => talent.availability === item,
                          ).length
                        }
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </aside>

            <main>
              {filteredTalents.length > 0 ? (
                <div
                  className={
                    view === "grid"
                      ? "grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
                      : "grid gap-4"
                  }
                >
                  {filteredTalents.map((talent) => (
                    <TalentCard
                      key={talent.slug}
                      talent={talent}
                      list={view === "list"}
                      saved={shortlist.includes(talent.slug)}
                      onSave={() => toggleShortlist(talent.slug)}
                    />
                  ))}
                </div>
              ) : (
                <div className="grid min-h-96 place-items-center rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
                  <div>
                    <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-orange-50 text-[#ff6846]">
                      <Search className="size-6" />
                    </span>
                    <h3 className="mt-4 text-lg font-semibold">
                      No creatives match yet
                    </h3>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                      Try removing a filter or searching for a broader skill.
                    </p>
                    <button
                      onClick={clearFilters}
                      className="mt-5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
                    >
                      Clear all filters
                    </button>
                  </div>
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <div className="border-t border-slate-100 py-5 first:border-0 first:pt-0">
      <label className="mb-2 block text-sm font-semibold">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-10 w-full appearance-none rounded-xl border border-slate-200 bg-white px-3 pr-9 text-sm text-slate-600 outline-none focus:border-slate-400"
        >
          <option value="">All {label.toLowerCase()}</option>
          {options.map((option) => {
            const [optionValue, optionLabel] = Array.isArray(option)
              ? option
              : [option, option];
            return (
              <option key={optionValue} value={optionValue}>
                {optionLabel}
              </option>
            );
          })}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-3 size-4 text-slate-400" />
      </div>
    </div>
  );
}

function TalentCard({ talent, list, saved, onSave }) {
  return (
    <article
      className={`group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-900/5 ${
        list ? "sm:grid sm:grid-cols-[230px_1fr]" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden ${list ? "h-60 sm:h-full" : "h-64"}`}
      >
        <img
          src={talent.image}
          alt={talent.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950/50 via-transparent to-transparent" />
        {talent.featured && (
          <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-800 backdrop-blur">
            <Check className="size-3 text-[#ff6846]" />
            Verified
          </span>
        )}
        <button
          onClick={onSave}
          aria-label={saved ? "Remove from shortlist" : "Add to shortlist"}
          className={`absolute right-3 top-3 grid size-9 place-items-center rounded-full backdrop-blur transition ${
            saved
              ? "bg-[#ff6846] text-white"
              : "bg-white/90 text-slate-700 hover:bg-white"
          }`}
        >
          <Bookmark className={`size-4 ${saved ? "fill-current" : ""}`} />
        </button>
        <span
          className={`absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold before:size-1.5 before:rounded-full ${availabilityStyles[talent.availability]}`}
        >
          {talent.availability}
        </span>
      </div>
      <div className="flex flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link
              href={`/talent/${talent.slug}`}
              className="text-lg font-semibold tracking-tight hover:text-[#e95738]"
            >
              {talent.name}
            </Link>
            <p className="mt-0.5 text-sm font-medium text-slate-500">
              {talent.role}
            </p>
          </div>
          <span className="flex shrink-0 items-center gap-1 text-sm font-semibold">
            <Star className="size-4 fill-amber-400 text-amber-400" />
            {talent.rating}
            <span className="font-normal text-slate-400">
              ({talent.reviews})
            </span>
          </span>
        </div>
        <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5" />
            {talent.location}
          </span>
          <span>{talent.experience} years experience</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {talent.skills.map((item) => (
            <span
              key={item}
              className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600"
            >
              {item}
            </span>
          ))}
        </div>
        {list && (
          <p className="mt-4 text-sm leading-6 text-slate-500">{talent.bio}</p>
        )}
        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <p className="text-xs text-slate-400">
            Worked with{" "}
            <span className="font-semibold text-slate-600">
              {talent.clients[0]} +{talent.clients.length - 1}
            </span>
          </p>
          <Link
            href={`/talent/${talent.slug}`}
            className="text-sm font-semibold text-slate-900 hover:text-[#e95738]"
          >
            View profile →
          </Link>
        </div>
      </div>
    </article>
  );
}
