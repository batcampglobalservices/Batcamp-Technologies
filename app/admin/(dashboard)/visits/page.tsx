import { unstable_rethrow } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { visitTotals, visitsDaily, visitsTop } from "@/lib/admin/data";
import { ErrorNote, PageTitle, Panel, StatTile, TopTable, fmt } from "@/components/admin/ui";
import { VisitsChart } from "@/components/admin/VisitsChart";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Visits" };

const RANGES = [7, 30, 90] as const;

export default async function VisitsPage({ searchParams }: { searchParams: Promise<{ range?: string }> }) {
  const { range } = await searchParams;
  const days = RANGES.find((r) => String(r) === range) ?? 30;

  let data;
  try {
    const [totals, daily, pages, referrers, devices, browsers, countries] = await Promise.all([
      visitTotals(),
      visitsDaily(days),
      visitsTop("path", days, 15),
      visitsTop("referrer", days, 10),
      visitsTop("device", days, 5),
      visitsTop("browser", days, 8),
      visitsTop("country", days, 10),
    ]);
    data = { totals, daily, pages, referrers, devices, browsers, countries };
  } catch (e) {
    unstable_rethrow(e);
    return (
      <>
        <PageTitle eyebrow="Analytics" title="Visits" />
        <div className="mt-8">
          <ErrorNote message={(e as Error).message} />
        </div>
      </>
    );
  }
  const { totals, daily, pages, referrers, devices, browsers, countries } = data;
  const rangeViews = daily.reduce((s, d) => s + d.views, 0);

  return (
    <>
      <PageTitle
        eyebrow="Analytics"
        title="Visits"
        actions={
          <div className="flex rounded-full border border-line p-1" role="group" aria-label="Date range">
            {RANGES.map((r) => (
              <Link
                key={r}
                href={`/admin/visits?range=${r}`}
                aria-current={r === days ? "true" : undefined}
                className={cn(
                  "rounded-full px-4 py-1.5 text-[13px] transition-colors",
                  r === days ? "bg-white text-black" : "text-muted hover:text-white",
                )}
              >
                {r} days
              </Link>
            ))}
          </div>
        }
      />

      <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile label="Visitors today" value={totals.today.visitors} sub={`${fmt.format(totals.today.views)} views`} />
        <StatTile label="Visitors · 7 days" value={totals.week.visitors} sub={`${fmt.format(totals.week.views)} views`} />
        <StatTile label="Visitors · 30 days" value={totals.month.visitors} sub={`${fmt.format(totals.month.views)} views`} />
        <StatTile label={`Views · ${days} days`} value={rangeViews} />
      </div>

      <Panel className="mt-6" title={`Page views per day · ${days} days`}>
        <VisitsChart data={daily} />
      </Panel>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Top pages">
          <TopTable rows={pages} label="Page" />
        </Panel>
        <Panel title="Referrers">
          <TopTable rows={referrers} label="Source" />
        </Panel>
        <Panel title="Devices">
          <TopTable rows={devices} label="Device" />
        </Panel>
        <Panel title="Browsers">
          <TopTable rows={browsers} label="Browser" />
        </Panel>
        <Panel title="Countries" className="lg:col-span-2">
          <TopTable rows={countries} label="Country" empty="Country data appears when the host provides a geo header (e.g. Vercel)." />
        </Panel>
      </div>

      <p className="mt-8 max-w-2xl text-[12px] leading-relaxed text-muted">
        Visitors are counted with a daily-rotating anonymous hash. No cookies are set, no IP addresses are stored, and
        visitors who send Do Not Track or Global Privacy Control are not recorded. Unique visitors are per day, so
        multi-day totals can count a returning person more than once.
      </p>
    </>
  );
}
