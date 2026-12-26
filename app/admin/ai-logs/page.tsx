import { notFound, redirect } from "next/navigation";
import { getAiLogs, requireAdmin } from "@/features/admin/api-server";
import { AdminPageHeader, queueGrid } from "@/features/admin/components/admin-page-header";
import { AiLogFilters } from "@/features/admin/components/ai-logs/ai-log-filters";
import { AiLogList } from "@/features/admin/components/ai-logs/ai-log-list";
import { aiLogsHref } from "@/features/admin/queue-href";
import { aiLogQuerySchema } from "@/features/admin/types";
import { notFoundOnBadRequest } from "@/lib/api-server";

export default async function AiLogsPage({ searchParams }: PageProps<"/admin/ai-logs">) {
  await requireAdmin();

  const query = aiLogQuerySchema.safeParse(await searchParams);
  if (!query.success) notFound();
  const params = query.data;

  const logPage = await getAiLogs(params).catch(notFoundOnBadRequest);
  const lastPage = Math.max(1, Math.ceil(logPage.total / logPage.pageSize));
  if (params.page > lastPage) redirect(aiLogsHref({ ...params, page: lastPage }));

  return (
    <div className="space-y-8">
      <AdminPageHeader eyebrow="Automated checks" title="AI Logs" />
      <section id="ai-calls" className="space-y-3">
        <div>
          <h2 className="font-display text-xl leading-7">Every AI call</h2>
          <p className="text-sm text-muted">One row per call. A retried lift appears more than once.</p>
        </div>
        <div className={queueGrid}>
          <AiLogFilters outcome={params.outcome} counts={logPage.counts} />
          <AiLogList key={aiLogsHref(params)} logPage={logPage} params={params} />
        </div>
      </section>
    </div>
  );
}
