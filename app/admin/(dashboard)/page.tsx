import { unstable_rethrow } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { enquiryCounts, recentEnquiries, visitTotals, visitsDaily, visitsTop } from "@/lib/admin/data";
import { EnquiryList, ErrorNote, PageTitle, Panel, StatTile, TopTable, fmt } from "@/components/admin/ui";
import { VisitsChart } from "@/components/admin/VisitsChart";

export const metadata: Metadata = { title: "Overview" };

export default async function AdminOverview() {
  let data;
  try {
    const [totals, daily, pages, counts, recent] = await Promise.all([
      visitTotals(),
      visitsDaily(30),
      visitsTop("path", 30, 6),
      enquiryCounts(),
      recentEnquiries(6),
    ]);
    data = { totals, daily, pages, counts, recent };
  } catch (e) {
    unstable_rethrow(e);
    return (
      <>
        <PageTitle eyebrow="Overview" title="Dashboard" />
        <div className="mt-8">
          <ErrorNote message={(e as Error).message} />
        </div>
      </>
    );
  }
  const { totals, daily, pages, counts, recent } = data;
  const newCount = counts.byStatus.new ?? 0;

  return (
    <>
      <PageTitle eyebrow="Overview" title="Dashboard" />

      <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile label="Visitors today" value={totals.today.visitors} sub={`${fmt.format(totals.today.views)} page views`} href="/admin/visits" />
        <StatTile label="Visitors · 7 days" value={totals.week.visitors} sub={`${fmt.format(totals.week.views)} page views`} href="/admin/visits" />
        <StatTile label="New enquiries" value={newCount} sub="Awaiting a response" href="/admin/enquiries?status=new" />
        <StatTile label="All enquiries" value={counts.total} sub="Since launch" href="/admin/enquiries" />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile label="Projects" value={counts.byType.project ?? 0} href="/admin/enquiries?type=project" />
        <StatTile label="Partnerships" value={counts.byType.partnership ?? 0} href="/admin/enquiries?type=partnership" />
        <StatTile label="Business" value={counts.byType.business ?? 0} href="/admin/enquiries?type=business" />
        <StatTile label="Contacts" value={counts.byType.general ?? 0} href="/admin/enquiries?type=general" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Panel
          title="Page views · last 30 days"
          action={
            <Link href="/admin/visits" className="text-[13px] text-muted hover:text-white">
              Details →
            </Link>
          }
        >
          <VisitsChart data={daily} />
        </Panel>
        <Panel title="Top pages · 30 days">
          <TopTable rows={pages} label="Page" />
        </Panel>
      </div>

      <Panel
        className="mt-6"
        title="Latest enquiries"
        action={
          <Link href="/admin/enquiries" className="text-[13px] text-muted hover:text-white">
            View all →
          </Link>
        }
      >
        <EnquiryList rows={recent} />
      </Panel>
    </>
  );
}
