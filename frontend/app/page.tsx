"use client";

import { FormEvent, useEffect, useState } from "react";

const API_BASE = (
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000"
).replace(/\/$/, "");

type Prediction = {
  result: "PASS" | "FAIL";
  status: string;
  summary: string;
  performance_score: number;
  study_status: string;
  attendance_status: string;
  recommendations: string[];
  model_type: string;
  is_trained_model: boolean;
};

type ApiState = "checking" | "online" | "offline";

function BrandMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className="brand-mark">
      <rect x="1" y="1" width="38" height="38" rx="13" fill="currentColor" />
      <path
        d="M8 21h7l4-10 6 19 4-9h4"
        fill="none"
        stroke="#7ee0c0"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.4"
      />
      <circle cx="32" cy="21" r="1.6" fill="#f5c77e" />
    </svg>
  );
}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (name === "home")
    return <svg {...common}><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-7h6v7" /></svg>;
  if (name === "chart")
    return <svg {...common}><path d="M4 19V5M4 19h17" /><path d="m7 15 4-4 3 2 5-6" /><path d="M17 7h2v2" /></svg>;
  if (name === "book")
    return <svg {...common}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z" /><path d="M4 5.5v13A2.5 2.5 0 0 1 6.5 16H20M8 7h8M8 10h6" /></svg>;
  if (name === "arrow")
    return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
  if (name === "clock")
    return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
  if (name === "calendar")
    return <svg {...common}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></svg>;
  if (name === "spark")
    return <svg {...common}><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z" /></svg>;
  if (name === "check")
    return <svg {...common}><path d="m5 12 4 4L19 6" /></svg>;
  return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 8v4M12 16h.01" /></svg>;
}

function Logo() {
  return (
    <div className="brand-lockup">
      <BrandMark />
      <span className="brand-name">student<span>pulse</span></span>
    </div>
  );
}

export default function HomePage() {
  const [studyHours, setStudyHours] = useState("6");
  const [attendance, setAttendance] = useState("82");
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [apiState, setApiState] = useState<ApiState>("checking");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/api/health`)
      .then((response) => {
        if (!response.ok) throw new Error("API is unavailable");
        return response.json();
      })
      .then(() => active && setApiState("online"))
      .catch(() => active && setApiState("offline"));
    return () => {
      active = false;
    };
  }, []);

  async function handlePredict(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    setPrediction(null);

    try {
      const response = await fetch(`${API_BASE}/api/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          study_hours: Number(studyHours),
          attendance: Number(attendance),
        }),
      });
      const payload = await response.json();
      if (!response.ok) {
        const detail = Array.isArray(payload.detail)
          ? payload.detail.map((item: { msg?: string }) => item.msg).join(" ")
          : payload.detail;
        throw new Error(detail || "The prediction could not be completed.");
      }
      setPrediction(payload as Prediction);
      setApiState("online");
    } catch (requestError) {
      setApiState("offline");
      setError(
        requestError instanceof Error
          ? `${requestError.message}. Make sure the FastAPI backend is running on port 8000.`
          : "Unable to reach the prediction service. Check that the backend is running.",
      );
    } finally {
      setLoading(false);
    }
  }

  function loadExample() {
    setStudyHours("7");
    setAttendance("91");
    setPrediction(null);
    setError("");
  }

  function resetForm() {
    setStudyHours("");
    setAttendance("");
    setPrediction(null);
    setError("");
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Logo />
        <div className="workspace-label">STUDENT SUCCESS</div>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="nav-link active" href="#overview"><Icon name="home" /><span>Overview</span></a>
          <a className="nav-link" href="#predict"><Icon name="chart" /><span>Predictor</span><span className="nav-dot" /></a>
          <a className="nav-link" href="#guidance"><Icon name="book" /><span>How it works</span></a>
        </nav>
        <div className="sidebar-spacer" />
        <div className="sidebar-note">
          <div className="sidebar-note-icon"><Icon name="spark" size={17} /></div>
          <p className="sidebar-note-title">Small steps add up.</p>
          <p className="sidebar-note-copy">Use this snapshot to start a supportive conversation.</p>
        </div>
        <div className="sidebar-footer"><span className="status-led" /> Local demo · no data stored</div>
      </aside>

      <main className="main-content" id="overview">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><span className="crumb-slash">/</span><strong>Overview</strong></div>
          <div className={`api-badge ${apiState}`} role="status">
            <span className="api-dot" />
            {apiState === "checking" ? "Checking API" : apiState === "online" ? "Prediction API online" : "API offline"}
          </div>
        </header>

        <div className="page-wrap">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> A CLEARER VIEW OF PROGRESS</div>
              <h1>Make progress<br className="desktop-break" /> <span>visible.</span></h1>
              <p className="welcome-copy">A quick student snapshot can point toward the next helpful step. Start with two everyday signals.</p>
            </div>
            <div className="welcome-stamp"><div className="stamp-number">02</div><div className="stamp-label">simple inputs<br />one useful snapshot</div></div>
          </section>

          <section className="signal-strip" aria-label="What the predictor looks at">
            <div className="signal-intro"><span className="signal-kicker">TODAY'S SIGNALS</span><span className="signal-heading">A starting point, not a label.</span></div>
            <div className="signal-item"><span className="signal-icon mint"><Icon name="clock" size={19} /></span><span><strong>Focused study</strong><small>Hours per day</small></span></div>
            <div className="signal-divider" />
            <div className="signal-item"><span className="signal-icon peach"><Icon name="calendar" size={19} /></span><span><strong>Attendance</strong><small>Class participation</small></span></div>
            <div className="signal-tail">Used together <span>→</span></div>
          </section>

          <section className="dashboard-grid" id="predict">
            <article className="panel input-panel">
              <div className="panel-heading">
                <div><span className="section-label">STUDENT SNAPSHOT</span><h2>Set the starting point</h2></div>
                <span className="step-badge">01 <span>/ 02</span></span>
              </div>
              <p className="panel-copy">Enter the current routine to see a simple, supportive check-in.</p>

              <form onSubmit={handlePredict} className="prediction-form">
                <div className="field-block">
                  <div className="field-title-row"><label htmlFor="study-hours">Study hours per day</label><span className="field-unit">HOURS / DAY</span></div>
                  <div className="input-wrap"><span className="input-icon"><Icon name="clock" size={18} /></span><input id="study-hours" type="number" min="0" max="10" step="0.5" required value={studyHours} onChange={(event) => setStudyHours(event.target.value)} placeholder="e.g. 6" /><span className="input-suffix">hrs</span></div>
                  <div className="field-hint"><span>0 hrs</span><span>Focused time outside class</span><span>10 hrs</span></div>
                </div>

                <div className="field-block attendance-field">
                  <div className="field-title-row"><label htmlFor="attendance">Attendance</label><span className="field-unit">PERCENTAGE</span></div>
                  <div className="input-wrap"><span className="input-icon"><Icon name="calendar" size={18} /></span><input id="attendance" type="number" min="0" max="100" step="1" required value={attendance} onChange={(event) => setAttendance(event.target.value)} placeholder="e.g. 82" /><span className="input-suffix">%</span></div>
                  <div className="field-hint"><span>0%</span><span>Classes attended this term</span><span>100%</span></div>
                </div>

                <div className="form-actions">
                  <button className="primary-button" type="submit" disabled={loading}>{loading ? <><span className="button-spinner" />Checking…</> : <>Generate snapshot <Icon name="arrow" size={18} /></>}</button>
                  <button className="text-button" type="button" onClick={resetForm}>Clear</button>
                </div>
                <button className="example-link" type="button" onClick={loadExample}>Try a sample profile <span>↗</span></button>
                {error && <div className="error-message" role="alert"><Icon name="info" size={17} />{error}</div>}
              </form>
              <div className="privacy-note"><span className="privacy-check"><Icon name="check" size={13} /></span>Nothing is saved. Your inputs stay in this local session.</div>
            </article>

            <article className={`panel result-panel ${prediction ? "has-result" : ""}`} aria-live="polite">
              <div className="result-topline"><span className="section-label">YOUR SNAPSHOT</span><span className="step-badge">02 <span>/ 02</span></span></div>
              {!prediction ? (
                <div className="empty-result">
                  <div className="empty-orbit orbit-one" /><div className="empty-orbit orbit-two" />
                  <div className="empty-icon"><Icon name="spark" size={26} /></div>
                  <span className="empty-kicker">READY WHEN YOU ARE</span>
                  <h2>Your insight<br /><span>starts here.</span></h2>
                  <p>Complete the two fields and your snapshot will appear right here.</p>
                  <div className="empty-rule"><span /><span /><span /></div>
                </div>
              ) : (
                <div className="result-content">
                  <div className={`outcome-banner ${prediction.result === "PASS" ? "pass" : "fail"}`}>
                    <span className="outcome-icon"><Icon name={prediction.result === "PASS" ? "check" : "spark"} size={21} /></span>
                    <div><span className="outcome-caption">DEMO INDICATOR</span><strong>{prediction.result === "PASS" ? "On track" : "Needs support"}</strong></div>
                    <span className="outcome-result">{prediction.result}</span>
                  </div>
                  <p className="result-summary">{prediction.summary}</p>
                  <div className="score-card">
                    <div className="score-top"><span>Performance indicator</span><span className="score-help">not a probability</span></div>
                    <div className="score-value-row"><strong>{prediction.performance_score}<span>/100</span></strong><span className="score-caption">composite<br />snapshot</span></div>
                    <div className="score-track"><span style={{ width: `${Math.max(0, Math.min(100, prediction.performance_score))}%` }} /></div>
                  </div>
                  <div className="status-pair">
                    <div className="mini-status"><span className="mini-status-icon study"><Icon name="clock" size={16} /></span><span><small>Study routine</small><strong>{prediction.study_status}</strong></span><span className="status-mark">{prediction.study_status === "Low" ? "!" : "✓"}</span></div>
                    <div className="mini-status"><span className="mini-status-icon attendance"><Icon name="calendar" size={16} /></span><span><small>Attendance</small><strong>{prediction.attendance_status}</strong></span><span className="status-mark">{prediction.attendance_status === "Low" ? "!" : "✓"}</span></div>
                  </div>
                  <div className="recommendation-box"><div className="rec-heading"><span className="rec-icon"><Icon name="spark" size={17} /></span><strong>A helpful next step</strong></div><ul>{prediction.recommendations.map((recommendation) => <li key={recommendation}>{recommendation}</li>)}</ul></div>
                  <p className="result-footnote">A simple notebook demo rule—not a diagnosis or a guarantee of exam results.</p>
                </div>
              )}
            </article>
          </section>

          <section className="guidance-section" id="guidance">
            <div className="guidance-heading"><div><span className="section-label">BEHIND THE SNAPSHOT</span><h2>Simple by design.</h2></div><p>This demo follows the notebook’s final two-field example. It’s a conversation starter, not the full machine-learning workflow.</p></div>
            <div className="guidance-cards">
              <article className="guidance-card"><span className="guide-number">01</span><div className="guide-icon green"><Icon name="clock" size={20} /></div><h3>Study time</h3><p>5 hours a day or more meets the study-time threshold used in the demo rule.</p><span className="guide-threshold">TARGET <strong>≥ 5 hrs / day</strong></span></article>
              <article className="guidance-card"><span className="guide-number">02</span><div className="guide-icon gold"><Icon name="calendar" size={20} /></div><h3>Attendance</h3><p>75% attendance or more meets the attendance threshold used in the demo rule.</p><span className="guide-threshold">TARGET <strong>≥ 75%</strong></span></article>
              <article className="guidance-card outcome-guide"><span className="guide-number">03</span><div className="guide-icon blue"><Icon name="spark" size={20} /></div><h3>Both signals matter</h3><p>The demo marks “PASS” only when both thresholds are met. Falling short is a prompt to offer support.</p><a href="#predict" className="guide-link">Try a snapshot <Icon name="arrow" size={16} /></a></article>
            </div>
            <div className="model-note"><span className="note-icon"><Icon name="info" size={18} /></span><p><strong>About the machine-learning section in the notebook.</strong> Its scikit-learn experiments train on a separate student CSV file. That CSV was not part of the uploaded reference, so this runnable version does not invent training data or display unverified model accuracy. The active predictor above implements the notebook’s final transparent two-input rule.</p></div>
          </section>
          <footer className="page-footer"><Logo /><span>Designed for thoughtful check-ins, not labels.</span><a href="#overview">Back to top ↑</a></footer>
        </div>
      </main>
    </div>
  );
}
