import { Pill, ShieldAlert } from "lucide-react";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { medications } from "../demoData";

export function Medications() {
  return (
    <div className="grid h-full min-h-[780px] gap-0 xl:grid-cols-[minmax(0,1.3fr)_380px]">
      <section className="border-b border-slate-200/80 p-5 lg:p-8 xl:border-b-0 xl:border-r">
        <div className="rounded-[30px] border border-slate-200 bg-[linear-gradient(135deg,#fff7ed_0%,#ffffff_72%)] p-6 shadow-sm">
          <Badge className="rounded-full border-0 bg-amber-100 px-3 py-1 text-amber-700">
            Medication intelligence
          </Badge>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 lg:text-4xl">
            Dose tracking that feels proactive instead of clerical.
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            This view highlights what is next, what is slipping, and why the assistant cares,
            so a demo audience can immediately understand the value.
          </p>
        </div>

        <div className="mt-6 grid gap-4">
          {medications.map((medication) => (
            <Card key={medication.name} className="rounded-[30px] border-slate-200 bg-white">
              <CardHeader className="pb-2">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-50">
                      <Pill className="size-5 text-amber-600" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-semibold text-slate-950">
                        {medication.name}
                      </CardTitle>
                      <p className="mt-1 text-sm text-slate-500">
                        {medication.dosage} • {medication.purpose}
                      </p>
                    </div>
                  </div>
                  <Badge className="rounded-full border-0 bg-slate-100 px-3 py-1 text-slate-700">
                    Next dose: {medication.nextDose}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-slate-500">Adherence confidence</span>
                    <span className="font-medium text-slate-900">{medication.adherence}%</span>
                  </div>
                  <Progress value={medication.adherence} className="h-2.5 bg-slate-100" />
                </div>
                <p className="text-sm leading-7 text-slate-600">{medication.note}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <aside className="bg-slate-50/70 p-5 lg:p-8">
        <Card className="rounded-[30px] border-slate-200 bg-slate-950 text-white">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg text-white">
              <ShieldAlert className="size-5 text-amber-300" />
              Why this matters tonight
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-7 text-slate-300">
            <p>
              The antibiotic is the only medication with meaningful timing drift, so the
              copilot keeps it visually elevated.
            </p>
            <p>
              A strong demo shows not just the dose list, but the reasoning behind which
              medication deserves attention right now.
            </p>
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
