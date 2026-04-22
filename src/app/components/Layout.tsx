import {
  Activity,
  BellRing,
  MessageSquareText,
  PanelLeft,
  Pill,
  ScanSearch,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { navigationItems, patientProfile } from "../demoData";

const iconMap = {
  "/": Sparkles,
  "/agent": MessageSquareText,
  "/aftercare": ShieldCheck,
  "/medications": Pill,
  "/images": ScanSearch,
};

export function Layout() {
  const location = useLocation();
  const currentItem =
    navigationItems.find((item) => item.path === location.pathname) ?? navigationItems[0];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(67,97,238,0.16),_transparent_26%),radial-gradient(circle_at_top_right,_rgba(16,185,129,0.12),_transparent_22%),linear-gradient(180deg,#07111f_0%,#0a1423_48%,#eef3f7_48%,#eef3f7_100%)] text-slate-950">
      <div className="mx-auto flex min-h-screen w-full max-w-[1600px] flex-col px-4 pb-4 pt-4 lg:flex-row lg:gap-4 lg:px-6 lg:pb-6">
        <aside className="mb-4 rounded-[28px] border border-white/10 bg-slate-950/80 p-4 text-white shadow-[0_30px_80px_rgba(2,8,23,0.45)] backdrop-blur lg:mb-0 lg:flex lg:w-[290px] lg:flex-col">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">
                Aftercare OS
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight">Recovery Copilot</h1>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full border border-white/10 text-slate-200 hover:bg-white/10"
            >
              <PanelLeft className="size-4" />
            </Button>
          </div>

          <div className="mt-6 rounded-[24px] border border-white/10 bg-white/5 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm text-slate-300">{patientProfile.name}</p>
                <p className="mt-1 text-lg font-semibold">{patientProfile.procedure}</p>
              </div>
              <Badge className="rounded-full border-0 bg-emerald-400/20 px-3 py-1 text-emerald-200">
                {patientProfile.day}
              </Badge>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-300">
              {patientProfile.summary}
            </p>
            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-3">
              <div className="flex size-11 items-center justify-center rounded-2xl bg-cyan-400/15">
                <Activity className="size-5 text-cyan-300" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Demo confidence
                </p>
                <p className="text-lg font-semibold">{patientProfile.confidence}% aligned</p>
              </div>
            </div>
          </div>

          <nav className="mt-6 hidden flex-1 flex-col gap-2 lg:flex">
            {navigationItems.map((item) => {
              const Icon = iconMap[item.path as keyof typeof iconMap];
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    [
                      "group rounded-2xl border px-4 py-3 transition-all",
                      isActive
                        ? "border-cyan-300/30 bg-cyan-300/10 text-white shadow-[0_0_0_1px_rgba(103,232,249,0.1)]"
                        : "border-white/5 bg-white/[0.03] text-slate-300 hover:border-white/10 hover:bg-white/[0.06]",
                    ].join(" ")
                  }
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-black/20">
                      <Icon className="size-4" />
                    </div>
                    <div>
                      <p className="font-medium">{item.label}</p>
                      <p className="text-xs text-slate-400">{item.description}</p>
                    </div>
                  </div>
                </NavLink>
              );
            })}
          </nav>

          <div className="mt-6 rounded-[24px] border border-white/10 bg-gradient-to-br from-cyan-400/10 via-white/5 to-transparent p-4">
            <div className="flex items-center gap-2 text-cyan-200">
              <BellRing className="size-4" />
              <p className="text-sm font-medium">Live demo mode</p>
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Conversational UI, explainable recommendations, and timeline evidence are all
              visible without leaving the workspace.
            </p>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="rounded-[28px] border border-white/50 bg-white/80 p-4 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Badge className="rounded-full border-0 bg-slate-900 px-3 py-1 text-white">
                    {currentItem.label}
                  </Badge>
                  <span className="text-sm text-slate-500">{currentItem.description}</span>
                </div>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
                  Demo-ready aftercare guidance with a modern AI surface
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                  Active view: <span className="font-medium text-slate-900">{currentItem.label}</span>
                </div>
                <Button className="rounded-2xl bg-slate-950 px-5 text-white hover:bg-slate-800">
                  Export Brief
                </Button>
              </div>
            </div>
          </header>

          <main className="mt-4 min-h-0 flex-1 overflow-hidden rounded-[32px] border border-slate-200/70 bg-white shadow-[0_32px_100px_rgba(15,23,42,0.09)]">
            <Outlet />
          </main>

          <nav className="mt-4 grid grid-cols-5 gap-2 rounded-[24px] border border-white/40 bg-slate-950 p-2 text-white shadow-[0_24px_60px_rgba(2,8,23,0.22)] lg:hidden">
            {navigationItems.map((item) => {
              const Icon = iconMap[item.path as keyof typeof iconMap];
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    [
                      "flex flex-col items-center gap-1 rounded-2xl px-2 py-3 text-center text-[11px] transition-colors",
                      isActive ? "bg-white/12 text-white" : "text-slate-400",
                    ].join(" ")
                  }
                >
                  <Icon className="size-4" />
                  <span>{item.shortLabel}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
