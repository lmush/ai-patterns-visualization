import { ScanSearch, UploadCloud, WandSparkles } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { photoTimeline } from "../demoData";

export function ImageUpload() {
  const [uploadedCount, setUploadedCount] = useState(3);

  return (
    <div className="grid h-full min-h-[780px] gap-0 xl:grid-cols-[minmax(0,1.3fr)_380px]">
      <section className="border-b border-slate-200/80 p-5 lg:p-8 xl:border-b-0 xl:border-r">
        <div className="rounded-[30px] border border-slate-200 bg-[linear-gradient(135deg,#ecfeff_0%,#ffffff_72%)] p-6 shadow-sm">
          <Badge className="rounded-full border-0 bg-cyan-100 px-3 py-1 text-cyan-700">
            Vision review
          </Badge>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 lg:text-4xl">
            Recovery photos become explainable evidence, not just uploads.
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            This screen frames image review like an AI product: comparison-first, summary
            driven, and easy to narrate in a demo.
          </p>
        </div>

        <Card className="mt-6 rounded-[30px] border-dashed border-slate-300 bg-slate-50">
          <CardContent className="flex flex-col items-center justify-center px-6 py-12 text-center">
            <div className="flex size-16 items-center justify-center rounded-[22px] bg-white shadow-sm">
              <UploadCloud className="size-7 text-cyan-600" />
            </div>
            <h2 className="mt-5 text-2xl font-semibold tracking-tight text-slate-950">
              Drop a new wound photo
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600">
              In the demo, this is where the assistant ingests a fresh image, compares it to
              prior uploads, and updates the plan in the surrounding workspace.
            </p>
            <Button
              className="mt-5 rounded-2xl bg-slate-950 px-5 text-white hover:bg-slate-800"
              onClick={() => setUploadedCount((count) => count + 1)}
            >
              Simulate upload
            </Button>
          </CardContent>
        </Card>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {photoTimeline.map((photo) => (
            <Card key={photo.date} className="rounded-[28px] border-slate-200 bg-white">
              <CardContent className="p-4">
                <div className="aspect-[4/3] rounded-[22px] bg-[linear-gradient(135deg,#cbd5e1_0%,#f8fafc_100%)]" />
                <div className="mt-4 flex items-center justify-between gap-3">
                  <p className="font-medium text-slate-900">{photo.date}</p>
                  <Badge className="rounded-full border-0 bg-slate-100 px-3 py-1 text-slate-700">
                    {photo.tag}
                  </Badge>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{photo.summary}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <aside className="bg-slate-50/70 p-5 lg:p-8">
        <Card className="rounded-[30px] border-slate-200 bg-slate-950 text-white">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg text-white">
              <ScanSearch className="size-5 text-cyan-300" />
              Vision summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
                Upload count
              </p>
              <p className="mt-2 text-3xl font-semibold text-white">{uploadedCount}</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2">
                <WandSparkles className="size-4 text-emerald-300" />
                <p className="font-medium text-white">AI interpretation</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Current trend suggests normal healing progression with lower swelling and no
                newly visible warning signs.
              </p>
            </div>
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
