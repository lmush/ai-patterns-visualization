import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  domainContamination,
  domainDrivers,
  findings,
  markerColors,
  patternTaxonomy,
  siteMeta,
  temporalData,
} from "./aiPatternsData";
import "./aiPatternsViz.css";

const views = [
  { id: "temporal", label: "Temporal Evolution" },
  { id: "taxonomy", label: "Pattern Taxonomy" },
  { id: "domains", label: "Domain Contamination" },
];

const axisStyle = {
  fontFamily: '"Space Mono", monospace',
  fontSize: "0.875rem",
};

const tooltipStyle = {
  background: "#171717",
  border: "1px solid rgba(232, 232, 232, 0.18)",
  borderRadius: "6px",
  color: "#e8e8e8",
  fontFamily: '"Space Mono", monospace',
  fontSize: "0.875rem",
};

export default function AiPatternsViz() {
  const [activeView, setActiveView] = useState("temporal");
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [hoveredDomain, setHoveredDomain] = useState(null);

  return (
    <main className="viz-shell">
      <div className="viz-backdrop viz-backdrop-red" />
      <div className="viz-backdrop viz-backdrop-teal" />

      <div className="viz-wrap">
        <header className="viz-header">
          <div className="viz-kicker">
            {siteMeta.author} / {siteMeta.dateLabel} / {siteMeta.projectLabel}
          </div>
          <h1>{siteMeta.title}</h1>
          <p>{siteMeta.subtitle}</p>
        </header>

        <nav className="viz-tabs" aria-label="Visualization views">
          {views.map((view) => (
            <button
              className={activeView === view.id ? "active" : ""}
              key={view.id}
              onClick={() => setActiveView(view.id)}
              type="button"
            >
              {view.label}
            </button>
          ))}
        </nav>

        {activeView === "temporal" && (
          <section className="viz-panel">
            <SectionIntro
              title="Marker Word Frequency: 2018-2025"
              body="The ChatGPT threshold (November 2022) marks a structural break in linguistic patterns. Note the exponential surge in previously stable markers beginning in 2024."
            />

            <div className="marker-selector" aria-label="Marker filters">
              {Object.keys(markerColors).map((marker) => (
                <button
                  className={selectedMarker === marker ? "selected" : ""}
                  key={marker}
                  onClick={() => setSelectedMarker(selectedMarker === marker ? null : marker)}
                  style={{ "--marker-color": markerColors[marker] }}
                  type="button"
                >
                  {marker}
                </button>
              ))}
            </div>

            <div className="chart-frame">
              <ResponsiveContainer width="100%" height={500}>
                <ScatterChart margin={{ top: 20, right: 30, bottom: 60, left: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(232, 232, 232, 0.1)" />
                  <XAxis
                    dataKey="year"
                    domain={[2017.5, 2025.5]}
                    label={{ value: "Year", position: "insideBottom", offset: -10, fill: "#999" }}
                    stroke="#666"
                    style={axisStyle}
                    ticks={[2018, 2019, 2020, 2021, 2022, 2024, 2025]}
                    type="number"
                  />
                  <YAxis
                    dataKey="frequency"
                    label={{
                      value: "Frequency (per 1000 words)",
                      angle: -90,
                      position: "insideLeft",
                      fill: "#999",
                    }}
                    stroke="#666"
                    style={axisStyle}
                    type="number"
                  />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    cursor={{ strokeDasharray: "3 3" }}
                    formatter={(value, name) => (name === "frequency" ? [value.toFixed(3), "Frequency"] : value)}
                    itemStyle={{ color: "#e8e8e8" }}
                    labelStyle={{ color: "#e8e8e8" }}
                  />

                  {Object.keys(markerColors).map((marker) => {
                    if (selectedMarker && selectedMarker !== marker) return null;

                    return (
                      <Scatter
                        data={temporalData.filter((point) => point.marker === marker)}
                        fill={markerColors[marker]}
                        key={marker}
                        line={{ stroke: markerColors[marker], strokeWidth: 2 }}
                        name={marker}
                        shape={(props) => {
                          const { cx, cy, payload } = props;
                          if (!cx || !cy) return null;
                          const size = payload.period === "post" ? 10 : 6;

                          return (
                            <circle
                              cx={cx}
                              cy={cy}
                              fill={markerColors[marker]}
                              opacity={payload.period === "post" ? 0.9 : 0.6}
                              r={size}
                              stroke={payload.period === "post" ? markerColors[marker] : "none"}
                              strokeWidth={payload.period === "post" ? 2 : 0}
                            />
                          );
                        }}
                      />
                    );
                  })}
                </ScatterChart>
              </ResponsiveContainer>
            </div>

            <div className="threshold-note">
              <span className="pre">Pre-ChatGPT Baseline (2018-2022)</span>
              <span>ChatGPT Release: November 2022</span>
              <span className="post">Post-ChatGPT Surge (2024-2025)</span>
            </div>

            <Callout title="Empirical Findings" tone="red">
              <ul>
                {findings.map((finding) => (
                  <li key={finding}>{finding}</li>
                ))}
              </ul>
            </Callout>
          </section>
        )}

        {activeView === "taxonomy" && (
          <section className="viz-panel">
            <SectionIntro
              title="Structural Taxonomy of AI Linguistic Patterns"
              body="Four major categories, 75+ documented markers. Relative increase percentages calculated from pre-ChatGPT baselines (2018-2022) to post-ChatGPT corpora (2024-2025)."
            />

            <div className="taxonomy-grid">
              {patternTaxonomy.map((category, categoryIndex) => (
                <article className="taxonomy-card" key={category.name} style={{ "--delay": `${categoryIndex * 0.1}s` }}>
                  <h3>{category.name}</h3>

                  <div className="pattern-list">
                    {category.children.map((pattern) => (
                      <div className="pattern-row" key={pattern.name}>
                        <div className="pattern-heading">
                          <span>{pattern.name}</span>
                          <strong>+{pattern.increase}%</strong>
                        </div>
                        <div className="pattern-meter">
                          <span style={{ width: `${Math.min(pattern.increase / 15, 100)}%` }} />
                        </div>
                        <small>
                          Baseline: {pattern.baseline}% {"->"} Post: {pattern.post}%
                        </small>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <Callout title="The Common Crawl Baseline Gap" tone="red">
              <p>
                No published study has compiled pre-2022 Common Crawl word frequencies for AI marker vocabulary as
                reference tables. This is the single most significant data gap for contamination research.
              </p>
              <p>
                <strong>Impact:</strong> Introduces ~2-5% uncertainty into all web contamination prevalence estimates.
                A reported "20% contamination" could plausibly be 15-25% depending on unmeasured baseline assumptions.
              </p>
            </Callout>
          </section>
        )}

        {activeView === "domains" && (
          <section className="viz-panel">
            <SectionIntro
              title="Domain-Specific Contamination Rates"
              body="Percentage of content likely AI-generated (2024-2025), based on peer-reviewed corpus studies and detection tool analyses across ~100+ distinct sources."
            />

            <div className="chart-frame">
              <ResponsiveContainer width="100%" height={500}>
                <BarChart data={domainContamination} layout="vertical" margin={{ top: 20, right: 30, bottom: 30, left: 120 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(232, 232, 232, 0.1)" />
                  <XAxis
                    label={{ value: "Contamination Rate (%)", position: "insideBottom", offset: -10, fill: "#999" }}
                    stroke="#666"
                    style={axisStyle}
                    type="number"
                  />
                  <YAxis dataKey="domain" stroke="#666" style={axisStyle} type="category" width={110} />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value, name) => {
                      if (name === "contamination") return [`${value}%`, "Contamination"];
                      if (name === "aiScore") return [value, "Avg AI Score"];
                      if (name === "sources") return [value, "Sources Analyzed"];
                      return value;
                    }}
                    labelStyle={{ color: "#e8e8e8" }}
                  />
                  <Bar
                    dataKey="contamination"
                    onMouseEnter={(data) => setHoveredDomain(data.domain)}
                    onMouseLeave={() => setHoveredDomain(null)}
                  >
                    {domainContamination.map((entry) => (
                      <Cell
                        fill={entry.contamination >= 25 ? "#ff6b6b" : entry.contamination >= 15 ? "#ffe66d" : "#4ecdc4"}
                        key={entry.domain}
                        opacity={hoveredDomain === entry.domain || !hoveredDomain ? 1 : 0.3}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="domain-grid">
              {domainContamination.map((domain) => (
                <article
                  className={hoveredDomain === domain.domain ? "domain-card active" : "domain-card"}
                  key={domain.domain}
                  onMouseEnter={() => setHoveredDomain(domain.domain)}
                  onMouseLeave={() => setHoveredDomain(null)}
                >
                  <h3>{domain.domain}</h3>
                  <Metric label="Contamination" tone={domain.contamination >= 25 ? "red" : domain.contamination >= 15 ? "yellow" : "teal"}>
                    {domain.contamination}%
                  </Metric>
                  <Metric label="AI Score">{domain.aiScore}/10</Metric>
                  <Metric label="Sources">n={domain.sources}</Metric>
                </article>
              ))}
            </div>

            <Callout title="Contamination Drivers by Domain" tone="teal">
              <ul>
                {domainDrivers.map((driver) => (
                  <li key={driver.label}>
                    <strong>{driver.label}:</strong> {driver.text}
                  </li>
                ))}
              </ul>
            </Callout>
          </section>
        )}

        <footer className="viz-footer">
          <p>
            <strong>Sources:</strong> Synthesized from ~100+ peer-reviewed studies including Kobak et al. (2025), Liang
            et al. (2024), Kousha & Thelwall (2026), Russell et al. (2024), Matsui (2025), Desaire et al. (2023), and
            proprietary detection tool analyses.
          </p>
          <p>
            <strong>Methodology:</strong> Frequency indices represent per-1000-word prevalence across corpora. Domain
            contamination rates derived from automated detection (Pangram Labs, GPTZero, Binoculars) validated against
            human-coded samples where available.
          </p>
        </footer>
      </div>
    </main>
  );
}

function SectionIntro({ title, body }) {
  return (
    <div className="section-intro">
      <h2>{title}</h2>
      <p>{body}</p>
    </div>
  );
}

function Callout({ children, title, tone }) {
  return (
    <aside className={`callout ${tone}`}>
      <h3>{title}</h3>
      {children}
    </aside>
  );
}

function Metric({ children, label, tone = "" }) {
  return (
    <div className="metric">
      <span>{label}</span>
      <strong className={tone}>{children}</strong>
    </div>
  );
}
