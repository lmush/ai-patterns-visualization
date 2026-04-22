import { PhoneCall, Send, Sparkles, Video } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { conversation, suggestedPrompts } from "../demoData";

export function AgentContact() {
  return (
    <div className="grid h-full min-h-[780px] gap-0 xl:grid-cols-[minmax(0,1.3fr)_360px]">
      <section className="border-b border-slate-200/80 p-5 lg:p-8 xl:border-b-0 xl:border-r">
        <div className="rounded-[30px] border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)] p-6 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <Badge className="rounded-full border-0 bg-slate-950 px-3 py-1 text-white">
                Care inbox
              </Badge>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">
                Persistent conversation with the recovery team
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
                This page feels closer to a polished AI command bar product than a clinic
                portal. Everything important stays in one thread with fast actions on the
                right.
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="rounded-2xl px-4">
                <PhoneCall className="size-4" />
                Voice
              </Button>
              <Button className="rounded-2xl bg-slate-950 px-4 text-white hover:bg-slate-800">
                <Video className="size-4" />
                Video consult
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {conversation.map((item) => (
            <div
              key={`${item.time}-${item.title}`}
              className={[
                "max-w-3xl rounded-[28px] border p-5 shadow-sm",
                item.speaker === "assistant"
                  ? "border-slate-200 bg-white"
                  : "ml-auto border-cyan-200 bg-cyan-50",
              ].join(" ")}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div
                    className={[
                      "flex size-9 items-center justify-center rounded-2xl",
                      item.speaker === "assistant" ? "bg-slate-950 text-white" : "bg-cyan-600 text-white",
                    ].join(" ")}
                  >
                    <Sparkles className="size-4" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{item.title}</p>
                    <p className="text-xs text-slate-500">{item.time}</p>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-700">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-[30px] border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="min-h-20 flex-1 rounded-[22px] border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-500">
              Ask for a caregiver update, prep for follow-up, or explain any alert in plain
              language.
            </div>
            <Button className="rounded-2xl bg-slate-950 px-5 text-white hover:bg-slate-800">
              <Send className="size-4" />
              Send
            </Button>
          </div>
        </div>
      </section>

      <aside className="bg-slate-50/70 p-5 lg:p-8">
        <Card className="rounded-[30px] border-slate-200 bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold text-slate-950">
              Suggested next messages
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                className="w-full rounded-[22px] border border-slate-200 bg-slate-50 px-4 py-4 text-left text-sm leading-6 text-slate-700 transition hover:bg-slate-100"
              >
                {prompt}
              </button>
            ))}
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
