import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import results from "../../../../../public/experiments/voice-gripper/shape-results.json";

export const metadata: Metadata = {
  title: "All 30 gripper trials — Chandan Kumar",
  description: "Read the full placement-trial summary, experiment settings, and hold/release measurements without downloading files.",
  alternates: { canonical: "/blog/voice-gripper/results" },
};
const names: Record<string, string> = { cube: "Cube", sphere: "Sphere", cylinder: "Cylinder", capsule: "Capsule", wedge: "Wedge", hex_prism: "Hexagonal prism" };
const number = (value: number, digits = 3) => value.toFixed(digits);
const yesNo = (value: boolean) => value ? "Yes" : "No";

export default function ResultsPage() {
  return (
    <main className="site-width resource-page">
      <header className="article-header">
        <Link href="/blog/voice-gripper#files" className="back-link"><ArrowLeft size={16} aria-hidden />Back to the experiment</Link>
        <p className="eyebrow">Robotics · Trial data</p>
        <h1>Every placement. Every outcome.</h1>
        <p className="article-lead">All 30 deterministic trials, with the settings and measurements used to classify each grasp. Values come from the original simulation results.</p>
      </header>
      <div className="article-body results-body">
        <nav className="resource-tabs" aria-label="Results sections"><a href="#settings">Experiment settings</a><a href="#summary">Trial summary</a><a href="#measurements">Full measurements</a></nav>
        <section id="settings">
          <h2>Experiment settings</h2>
          <dl className="measurement-grid">
            {[["Engine", results.engine], ["Object mass", `${results.settings.mass_g} g`], ["Nominal width", `${results.settings.nominal_width_mm} mm`], ["Pad friction", results.settings.pad_friction], ["Jaw torque cap", `${results.settings.jaw_torque_cap_Nm} N·m`], ["Lift target", `${results.settings.lift_target_mm} mm`], ["Timestep", `${results.settings.timestep_s * 1000} ms`]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
          <p><strong>Sequence:</strong> {Object.entries(results.phases_s).map(([name, duration]) => `${name} ${duration} s`).join(" → ")}.</p>
          <p><strong>Full-hold criterion:</strong> {results.hold_criterion}</p>
          <p>{results.note}</p>
        </section>
        <section id="summary">
          <h2>Trial summary</h2>
          <p>One row per placement. Heights are object center-of-mass rise, in millimetres. Displayed values are rounded to three decimal places; expand a trial below to read its unrounded measurements.</p>
          <div className="table-scroll" tabIndex={0} role="region" aria-label="30-trial summary table">
            <table><caption className="sr-only">All 30 placement trials and their outcomes</caption>
              <thead><tr><th>Trial</th><th>Shape</th><th className="numeric">X / Y (mm)</th><th>Held 2 s</th><th className="numeric">Max rise</th><th className="numeric">Min hold rise</th><th className="numeric">End hold rise</th><th>Released to table</th></tr></thead>
              <tbody>{results.trials.map((trial, index) => <tr key={index}>
                <td><a href={`#trial-${index + 1}`}>{String(index + 1).padStart(2, "0")}</a></td><td>{names[trial.shape]}</td><td className="numeric">{trial.offset_mm.join(" / ")}</td><td>{yesNo(trial.held_entire_2s)}</td><td className="numeric">{number(trial.max_rise_mm)}</td><td className="numeric">{number(trial.minimum_hold_rise_mm)}</td><td className="numeric">{number(trial.end_hold.block_height_m * 1000)}</td><td>{yesNo(trial.released_to_table)}</td>
              </tr>)}</tbody>
            </table>
          </div>
        </section>
        <section id="measurements">
          <h2>Full measurements</h2>
          <p>Open any trial to compare the end of the hold with the end of the release. Values below retain the recorded precision and the original units. The endpoint “held” flag is separate from the requirement to hold continuously for two seconds.</p>
          <div className="trial-details">
            {results.trials.map((trial, index) => {
              const hold = trial.end_hold;
              const release = trial.end_release;
              const metrics = [
                ["Simulation time (s)", hold.time, release.time],
                ["Object COM rise (m)", hold.block_height_m, release.block_height_m],
                ["Fixture rise (m)", hold.fixture_height_m, release.fixture_height_m],
                ["Pad contact force (N)", hold.pad_contact_force_N, release.pad_contact_force_N],
                ["Pads touching", hold.pads_touching, release.pads_touching],
                ["Jaw angle (degrees)", hold.jaw_angle_deg, release.jaw_angle_deg],
                ["Held at endpoint", yesNo(hold.held), yesNo(release.held)],
              ];
              return <details key={index} id={`trial-${index + 1}`}>
                <summary><span>{String(index + 1).padStart(2, "0")} · {names[trial.shape]} · X {trial.offset_mm[0]} / Y {trial.offset_mm[1]} mm</span><span>{trial.held_entire_2s ? "Held for 2 s" : "Did not hold for 2 s"}</span></summary>
                <div className="trial-content">
                  <dl className="measurement-grid">
                    <div><dt>Maximum rise (mm)</dt><dd>{trial.max_rise_mm}</dd></div>
                    <div><dt>Minimum hold rise (mm)</dt><dd>{trial.minimum_hold_rise_mm}</dd></div>
                    <div><dt>Released to table</dt><dd>{yesNo(trial.released_to_table)}</dd></div>
                  </dl>
                  <div className="table-scroll" tabIndex={0} role="region" aria-label={`Measurements for trial ${index + 1}`}><table>
                    <caption className="sr-only">Hold and release endpoints for trial {index + 1}</caption>
                    <thead><tr><th>Measurement</th><th>End of hold</th><th>End of release</th></tr></thead>
                    <tbody>{metrics.map(([label, a, b]) => <tr key={label}><th scope="row">{label}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
                  </table></div>
                </div>
              </details>;
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
