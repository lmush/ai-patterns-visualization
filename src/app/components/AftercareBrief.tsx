import { AlertTriangle, ArrowRight, ShieldCheck } from "lucide-react";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { alerts, recoveryPlan } from "../demoData";

export function AftercareBrief() {
  return (
    <div className="grid h-full min-h-[780px] gap-0 xl:grid-cols-[minmax(0,1.25fr)_420px]">
      <section className="border-b border-slate-200/80 p-5 lg:p-8 xl:border-b-0 xl:border-r">
        <div className="rounded-[30px] border border-slate-200 bg-[linear-gradient(135deg,#f8fbff_0%,#ffffff_70%)] p-6 shadow-sm">
          <Badge className="rounded-full border-0 bg-emerald-100 px-3 py-1 text-emerald-700">
            Explainable care plan
          </Badge>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 lg:text-4xl">
            A plan page that reads like a premium AI brief, not a patient handout.
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            The design keeps recommendations compact, confident, and easy to scan while
            still making room for reasoning and escalation criteria.
          </p>
        </div>

        <div className="mt-6 grid gap-4">
          {recoveryPlan.map((item) => (
            <Card key={item.phase} className="rounded-[30px] border-slate-200 bg-white">
              <CardContent className="flex flex-col gap-5 p-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-xl">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                    {item.phase}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.body}</p>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                  <ArrowRight className="size-4" />
                  Recommended move
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <aside className="bg-slate-50/70 p-5 lg:p-8">
        <Card className="rounded-[30px] border-slate-200 bg-slate-950 text-white">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg text-white">
              <ShieldCheck className="size-5 text-cyan-300" />
              Risk monitor
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {alerts.map((alert) => (
              <div
                key={alert.title}
                className="rounded-[24px] border border-white/10 bg-white/5 p-4"
              >
                <div className="flex items-center gap-2">
                  <AlertTriangle className="size-4 text-amber-300" />
                  <p className="text-sm font-medium text-white">{alert.title}</p>
                </div>
                <p className="mt-2 text-xs uppercase tracking-[0.22em] text-slate-400">
                  {alert.severity}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-300">{alert.body}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
