import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Award,
  BriefcaseBusiness,
  Check,
  Clock3,
  LockKeyhole,
  MapPin,
  MessageSquare,
  Star,
} from "lucide-react";
import { getTalent, talents } from "@/lib/talent";
// import { getTalent, talents } from "@/lib/talents";

export function generateStaticParams() {
  return talents.map((talent) => ({ slug: talent.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const talent = getTalent(slug);
  return talent
    ? {
        title: `${talent.name} — ${talent.role}`,
        description: talent.bio,
      }
    : {};
}

export default async function TalentProfile({ params }) {
  const { slug } = await params;
  const talent = getTalent(slug);
  if (!talent) notFound();

  const portfolio = [
    talent.cover,
    "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85",
  ];

  return (
    <div className="min-h-screen bg-[#f7f7f4] text-[#101828]">
      <div className="relative h-64 overflow-hidden bg-[#111b35] sm:h-80">
        <img
          src={talent.cover}
          alt=""
          className="h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#111b35] via-[#111b35]/30 to-transparent" />
        <Link
          href="/talent"
          className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-slate-900 backdrop-blur hover:bg-white sm:left-8"
        >
          <ArrowLeft className="size-4" />
          All talent
        </Link>
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <div className="relative -mt-20 flex flex-col gap-5 sm:-mt-16 sm:flex-row sm:items-end">
          <img
            src={talent.image}
            alt={talent.name}
            className="size-36 rounded-3xl border-4 border-white object-cover shadow-xl sm:size-44"
          />
          <div className="pb-2 text-gray-500">
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {talent.name}
              </h1>
              {talent.featured && (
                <span
                  title="Verified professional"
                  className="grid size-6 place-items-center rounded-full bg-[#ff6846]"
                >
                  <Check className="size-4" />
                </span>
              )}
            </div>
            <p className="mt-1 text-gray-500">{talent.role}</p>
          </div>
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_340px]">
          <main className="space-y-7">
            <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex flex-wrap gap-x-6 gap-y-3 border-b border-slate-100 pb-6 text-sm text-slate-600">
                <span className="flex items-center gap-2">
                  <Star className="size-4 fill-amber-400 text-amber-400" />
                  <strong className="text-slate-900">{talent.rating}</strong>
                  {talent.reviews} reviews
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="size-4" />
                  {talent.location}
                </span>
                <span className="flex items-center gap-2">
                  <BriefcaseBusiness className="size-4" />
                  {talent.experience} years experience
                </span>
                <span className="flex items-center gap-2 text-emerald-700">
                  <span className="size-2 rounded-full bg-emerald-500" />
                  {talent.availability}
                </span>
              </div>
              <h2 className="mt-7 text-xl font-semibold">About</h2>
              <p className="mt-3 max-w-3xl leading-7 text-slate-600">
                {talent.bio} Experienced across integrated campaigns, digital
                products, and culture-led brand work, with an emphasis on
                thoughtful collaboration and dependable delivery.
              </p>
              <h3 className="mt-7 text-sm font-semibold uppercase tracking-wider text-slate-400">
                Specialized skills
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {talent.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[#f1f2f5] px-3 py-1.5 text-sm font-medium text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <div className="mb-4 flex items-end justify-between">
                <div>
                  <p className="text-sm text-slate-500">Selected projects</p>
                  <h2 className="mt-1 text-2xl font-semibold">Portfolio</h2>
                </div>
                <span className="flex items-center gap-1.5 text-xs font-semibold text-[#e95738]">
                  <LockKeyhole className="size-3.5" />
                  Premium gallery
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {portfolio.map((image, index) => (
                  <div
                    key={image}
                    className={`group relative overflow-hidden rounded-2xl bg-slate-200 ${
                      index === 0 ? "h-80 sm:col-span-2" : "h-60"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${talent.name} project ${index + 1}`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-slate-950/70 via-transparent to-transparent" />
                    <div className="absolute bottom-0 p-5 text-white">
                      <p className="text-xs uppercase tracking-wider text-white/60">
                        {index === 0
                          ? talent.clients[0]
                          : talent.clients[index]}
                      </p>
                      <h3 className="mt-1 font-semibold">
                        {
                          [
                            "A story built to move",
                            "A new visual language",
                            "Culture in motion",
                          ][index]
                        }
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Client testimonial</h2>
                <span className="flex gap-0.5 text-amber-400">
                  {[1, 2, 3, 4, 5].map((item) => (
                    <Star key={item} className="size-4 fill-current" />
                  ))}
                </span>
              </div>
              <blockquote className="mt-5 text-lg leading-8 text-slate-600">
                “A rare combination of strong craft, strategic thinking, and
                calm collaboration. The work exceeded our expectations and made
                the whole team better.”
              </blockquote>
              <p className="mt-5 text-sm font-semibold text-slate-900">
                Marketing Director
                <span className="ml-2 font-normal text-slate-400">
                  at {talent.clients[0]}
                </span>
              </p>
            </section>
          </main>

          <aside className="sticky top-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
            <div className="border-b border-slate-100 p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Typical day rate
              </p>
              <div className="relative mt-2 overflow-hidden rounded-xl bg-slate-50 p-4">
                <p className="select-none text-2xl font-semibold blur-md">
                  {talent.dayRate} / day
                </p>
                <span className="absolute inset-0 flex items-center justify-center gap-2 text-sm font-semibold">
                  <LockKeyhole className="size-4 text-[#ff6846]" />
                  Premium members only
                </span>
              </div>
              <Link
                href="/login"
                className="mt-4 flex h-12 items-center justify-center rounded-xl bg-[#ff6846] text-sm font-semibold text-white transition hover:bg-[#ed5636]"
              >
                Unlock full profile
              </Link>
              <button className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 text-sm font-semibold hover:bg-slate-50">
                <MessageSquare className="size-4" />
                Send project inquiry
              </button>
            </div>
            <div className="space-y-4 p-6 text-sm">
              <InfoRow
                icon={Clock3}
                label="Usually responds"
                value="Within 4 hours"
              />
              <InfoRow
                icon={Award}
                label="Projects completed"
                value={`${talent.reviews + 7}`}
              />
              <InfoRow
                icon={BriefcaseBusiness}
                label="Previous clients"
                value={talent.clients.join(", ")}
              />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex gap-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-500">
        <Icon className="size-4" />
      </span>
      <span>
        <span className="block text-xs text-slate-400">{label}</span>
        <span className="mt-0.5 block font-medium text-slate-700">{value}</span>
      </span>
    </div>
  );
}
