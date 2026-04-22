import {
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  ClipboardList,
  Mic,
  Sparkles,
} from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import {
  actionQueue,
  conversation,
  evidenceFeed,
  patientProfile,
  suggestedPrompts,
  topSignals,
} from "../demoData";

export function Dashboard() {
  return (
    <div className="grid h-full min-h-[780px] gap-0 xl:grid-cols-[minmax(0,1.5fr)_380px]">
      <section className="border-b border-slate-200/80 p-5 lg:p-8 xl:border-b-0 xl:border-r">
        <div className="rounded-[30px] border border-slate-200 bg-[linear-gradient(135deg,#0f172a_0%,#111827_55%,#15335f_100%)] p-6 text-white shadow-[0_24px_80px_rgba(15,23,42,0.28)] lg:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="rounded-full border-0 bg-cyan-300/15 px-3 py-1 text-cyan-200">
              Conversational operating layer
            </Badge>
            <Badge className="rounded-full border-0 bg-white/10 px-3 py-1 text-white/80">
              {patientProfile.day}
            </Badge>
          </div>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight lg:text-5xl">
            One copilot for every aftercare question, follow-up, and signal.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 lg:text-lg">
            The assistant synthesizes medication adherence, visual recovery evidence, and
            care-team instructions into one premium workspace that is easy to demo and easy
            to trust.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button className="rounded-2xl bg-white px-5 text-slate-950 hover:bg-slate-100">
              Start narrated demo
            </Button>
            <Button
              variant="outline"
              className="rounded-2xl border-white/20 bg-white/5 px-5 text-white hover:bg-white/10"
            >
              Open patient timeline
            </Button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {topSignals.map((signal) => (
            <Card key={signal.label} className="rounded-[26px] border-slate-200 bg-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm uppercase tracking-[0.22em] text-slate-500">
                  {signal.label}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-4xl font-semibold tracking-tight text-slate-950">
                  {signal.value}
                </p>
                <p className="text-sm leading-6 text-slate-600">{signal.note}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <Card className="rounded-[30px] border-slate-200">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-xl font-semibold text-slate-950">
                    Copilot transcript
                  </CardTitle>
                  <p className="mt-1 text-sm text-slate-500">
                    Structured like an AI command surface instead of a static dashboard.
                  </p>
                </div>
                <Badge className="rounded-full border-0 bg-emerald-100 px-3 py-1 text-emerald-700">
                  Live summary
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {conversation.map((item) => (
                <div
                  key={`${item.time}-${item.title}`}
                  className={[
                    "rounded-[24px] border p-4",
                    item.speaker === "assistant"
                      ? "border-slate-200 bg-slate-50"
                      : "ml-auto max-w-[85%] border-cyan-200 bg-cyan-50",
                  ].join(" ")}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {item.speaker === "assistant" ? (
                        <Sparkles className="size-4 text-cyan-600" />
                      ) : (
                        <ClipboardList className="size-4 text-slate-600" />
                      )}
                      <p className="text-sm font-medium text-slate-900">{item.title}</p>
                    </div>
                    <span className="text-xs text-slate-500">{item.time}</span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-700">{item.text}</p>
                </div>
              ))}

              <div className="rounded-[26px] border border-slate-200 bg-white p-3 shadow-sm">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                  <div className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500">
                    Ask the copilot to summarize risks, draft outreach, or explain why a
                    recommendation changed.
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" className="rounded-2xl">
                      <Mic className="size-4" />
                    </Button>
                    <Button className="rounded-2xl bg-slate-950 px-5 text-white hover:bg-slate-800">
                      Send prompt
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4">
            <Card className="rounded-[30px] border-slate-200 bg-slate-950 text-white">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg text-white">
                  <BrainCircuit className="size-5 text-cyan-300" />
                  Suggested prompts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {suggestedPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-slate-200 transition hover:bg-white/10"
                  >
                    <span className="max-w-[220px] leading-6">{prompt}</span>
                    <ArrowUpRight className="size-4 text-slate-400" />
                  </button>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-[30px] border-slate-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-semibold text-slate-950">
                  Evidence feed
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {evidenceFeed.map((item) => (
                  <div key={item.label} className="flex gap-3">
                    <div className="mt-1 flex size-8 items-center justify-center rounded-xl bg-emerald-50">
                      <CheckCircle2 className="size-4 text-emerald-600" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{item.label}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <aside className="bg-slate-50/70 p-5 lg:p-8">
        <Card className="rounded-[30px] border-slate-200 bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-xl font-semibold text-slate-950">Action queue</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {actionQueue.map((item) => (
              <div
                key={item.title}
                className="rounded-[24px] border border-slate-200 bg-slate-50 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-slate-900">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-500">{item.owner}</p>
                  </div>
                  <Badge
                    className={[
                      "rounded-full border-0 px-3 py-1",
                      item.status === "Running"
                        ? "bg-cyan-100 text-cyan-700"
                        : item.status === "Blocked"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-slate-200 text-slate-700",
                    ].join(" ")}
                  >
                    {item.status}
                  </Badge>
                </div>
                <p className="mt-4 text-sm text-slate-600">{item.eta}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
