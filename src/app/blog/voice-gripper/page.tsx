import type { Metadata } from "next";
import { postFor } from "@/lib/journal";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  ArticleHeader,
  ArticleNav,
  FigureVideo,
} from "@/components/journal/Article";
import results from "../../../../public/experiments/voice-gripper/shape-results.json";

const asset = "/experiments/voice-gripper";
const shapes = [
  { id: "cube", label: "Cube" },
  { id: "sphere", label: "Sphere" },
  { id: "cylinder", label: "Cylinder" },
  { id: "capsule", label: "Capsule" },
  { id: "wedge", label: "Wedge" },
  { id: "hex_prism", label: "Hexagonal prism" },
];
const rows = shapes.map((shape) => {
  const trials = results.trials.filter((trial) => trial.shape === shape.id);
  const centered = trials.find((trial) =>
    trial.offset_mm.every((offset) => offset === 0),
  )!;
  return {
    ...shape,
    held: trials.filter((trial) => trial.held_entire_2s).length,
    total: trials.length,
    rise: Math.max(0, centered.end_hold.block_height_m * 1000).toFixed(1),
  };
});

export const metadata: Metadata = {
  title: "One gripper. Six shapes. — Chandan Kumar",
  description:
    "A reproducible MuJoCo experiment: voice commands, a contact-based gripper, six object geometries, and 30 placement trials. Methods, failures, videos, and source.",
  alternates: { canonical: "/blog/voice-gripper" },
  openGraph: {
    type: "article",
    title: "One gripper. Six shapes.",
    description:
      "A contact-physics experiment in MuJoCo, with methods, results, and source files.",
    images: [`${asset}/shape-comparison.png`],
    publishedTime: "2026-12-17T00:00:00+05:30",
    authors: ["Chandan Kumar"],
  },
};

export default function GripperArticle() {
  return (
    <main className="site-width article-page">
      <ArticleHeader post={postFor("voice-gripper")} />
      <figure className="article-cover">
        <Image
          src={`${asset}/shape-comparison.png`}
          alt="Six MuJoCo trials at the end of the hold phase: cube, sphere and capsule remain lifted; cylinder, wedge and hexagonal prism are on the table"
          width={1440}
          height={860}
          priority
        />
        <figcaption>
          Figure 1. The end of the two-second hold, with identical gripper
          settings. These are rendered simulation frames.
        </figcaption>
      </figure>
      <div className="article-layout">
        <ArticleNav
          items={[
            { id: "question", label: "The question" },
            { id: "system", label: "How it works" },
            { id: "method", label: "Test method" },
            { id: "results", label: "Results" },
            { id: "limits", label: "What this tells us" },
            { id: "reproduce", label: "Reproduce it" },
            { id: "files", label: "Files & references" },
          ]}
        />
        <article className="article-body">
          <section id="question">
            <h2>A command is only the beginning</h2>
            <p>
              My day-to-day work is voice AI. For a first robotics exercise, I
              wanted a small mechanism where I could follow the whole path from
              a spoken instruction to a physical outcome. A two-finger gripper
              gives me three commands to start with:{" "}
              <strong>open, close, and stop.</strong>
            </p>
            <p>
              The interesting part comes after “close.” The controller can move
              the fingers, but contact geometry, friction, and available force
              determine whether the object stays between them. I tested six
              shapes without changing the controller for each one.
            </p>
            <div className="evidence-note">
              <p className="note-title">Scope of this experiment</p>
              <p>
                The contact trials run in MuJoCo 4.2.0. No physical gripper has
                been built or tested. Objects are manually placed; there is no
                camera, object recognition, or autonomous grasp planning.
              </p>
            </div>
          </section>
          <section id="system">
            <h2>From speech to motion</h2>
            <p>
              Pressing M records a three-second clip. Local Whisper speech
              recognition produces text, and a constrained parser accepts open,
              close, or stop. Unknown input stops further target motion.
              Keyboard commands enter the same controller, which makes the
              mechanical experiment repeatable without speech-recognition
              variability.
            </p>
            <div
              className="flow-figure"
              role="group"
              aria-label="Four stages of the command pipeline"
            >
              <div className="flow-step">
                <span>01 / Input</span>
                <strong>Microphone or keyboard</strong>
                <p>
                  Recording starts only when requested. A keyboard command can
                  interrupt the demonstration.
                </p>
              </div>
              <div className="flow-step">
                <span>02 / Interpretation</span>
                <strong>Whisper → constrained parser</strong>
                <p>
                  Speech becomes text. The parser chooses one supported action;
                  it does not generate motor code.
                </p>
              </div>
              <div className="flow-step">
                <span>03 / Control</span>
                <strong>Rate-limited motor targets</strong>
                <p>
                  The jaw target changes at 30°/s. A separate lift fixture moves
                  at a requested 25 mm/s.
                </p>
              </div>
              <div className="flow-step">
                <span>04 / Physics</span>
                <strong>Contact, friction, gravity</strong>
                <p>
                  MuJoCo integrates the motion. The object can slip, rotate, and
                  fall.
                </p>
              </div>
            </div>
            <p>
              The fingers are hinged and mechanically coupled by a joint
              equality constraint. One actuator drives the jaw; another drives
              the vertical test fixture. The object has a free joint with six
              degrees of freedom.{" "}
              <strong>
                Nothing welds it to the fingers or scripts its trajectory.
              </strong>
            </p>
            <FigureVideo
              src={`${asset}/voice-gripper-mujoco.mp4`}
              poster={`${asset}/poster.png`}
              captions={`${asset}/voice-demo.en.vtt`}
              caption="Figure 2. Open, close, and stop through local ASR, followed by a low-friction trial. Test speech is synthesized audio passed through the real recognizer; this is not a live microphone recording."
            />
            <p>
              Stop holds the current motor targets. It is not a physical
              emergency stop and does not instantly freeze all movement. Opening
              the fingers releases the object.
            </p>
          </section>
          <section id="method">
            <h2>Change the geometry, keep the test fixed</h2>
            <p>
              Every object has a mass of 10 g and a nominal width of 20 mm.
              Shape changes the collision surface and its uniformly distributed
              inertia. Equal mass and nominal width do not imply equal volume or
              density.
            </p>
            <dl className="fact-grid">
              <div>
                <dt>Object mass</dt>
                <dd>
                  10 <span>g</span>
                </dd>
              </div>
              <div>
                <dt>Lift target</dt>
                <dd>
                  60 <span>mm</span>
                </dd>
              </div>
              <div>
                <dt>Placement trials</dt>
                <dd>30</dd>
              </div>
            </dl>
            <div className="table-scroll">
              <table>
                <caption className="sr-only">
                  Fixed simulation parameters
                </caption>
                <thead>
                  <tr>
                    <th>Parameter</th>
                    <th>Setting</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Pad–object friction coefficient</td>
                    <td>0.8</td>
                  </tr>
                  <tr>
                    <td>Jaw actuator torque cap</td>
                    <td>0.008 N·m</td>
                  </tr>
                  <tr>
                    <td>Maximum jaw target</td>
                    <td>0.42 rad (about 24°)</td>
                  </tr>
                  <tr>
                    <td>Jaw / lift target rates</td>
                    <td>30°/s / 25 mm/s</td>
                  </tr>
                  <tr>
                    <td>Physics timestep</td>
                    <td>2 ms</td>
                  </tr>
                  <tr>
                    <td>Initial placement</td>
                    <td>Center, ±1 mm along X, ±1 mm along Y</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The object settles for 0.25 s before measurement. Each trial then
              closes for 1.7 s, lifts for 3.2 s, holds for 2 s, and opens for
              1.4 s. Initial orientation stays fixed. The cylinder and hexagonal
              prism start upright; the capsule lies along Y.
            </p>
            <h3>What counts as a held object?</h3>
            <p>
              At every 2 ms step of the hold window, all three conditions must
              be true:
            </p>
            <ol>
              <li>
                The object’s center of mass has risen more than 35 mm from its
                resting height.
              </li>
              <li>Its rise is within 10 mm of the fixture’s measured rise.</li>
              <li>Both pads are in contact with the object.</li>
            </ol>
            <p>
              Height and contact force are simulator measurements used to judge
              the result. They are not sensors in the proposed hardware, and
              they do not steer the controller.
            </p>
          </section>
          <section id="results">
            <h2>Three shapes held. Three did not.</h2>
            <p>
              The cube, sphere, and capsule stayed held at all five placements.
              The cylinder, wedge, and hexagonal prism failed the sustained-hold
              criterion at every placement. All outcomes are retained.
            </p>
            <figure className="result-chart">
              <div className="result-chart-head">
                <span>Shape</span>
                <span>Placements held / tested</span>
              </div>
              {rows.map((row) => (
                <div key={row.id} className="result-row">
                  <span>{row.label}</span>
                  <div className="result-track" aria-hidden>
                    <div
                      className="result-bar"
                      style={{ width: `${(row.held / row.total) * 100}%` }}
                    />
                  </div>
                  <span>
                    {row.held}/{row.total}
                  </span>
                </div>
              ))}
              <figcaption className="chart-caption">
                Figure 3. Five deterministic placements per shape. These counts
                are not a statistical estimate of real-world reliability.
              </figcaption>
            </figure>
            <div className="video-figure wide">
              <FigureVideo
                src={`${asset}/shape-comparison.mp4`}
                poster={`${asset}/shape-comparison.png`}
                caption="Figure 4. All six centered trials, synchronized at real simulation speed. This silent recording shows closing, lifting, holding, and release; it does not rerun speech recognition."
              />
            </div>
            <div className="table-scroll">
              <table>
                <caption className="sr-only">
                  Centered-trial object rise at the end of the hold phase
                </caption>
                <thead>
                  <tr>
                    <th>Shape</th>
                    <th className="numeric">Center-of-mass rise</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.id}>
                      <td>{row.label}</td>
                      <td className="numeric">{row.rise} mm</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              The fixture reaches about 59.2 mm under load despite a 60 mm
              target. The successful objects rise slightly less because the grip
              settles. For the failed centered trials, the objects are back on
              the table at the end of the hold.
            </p>
          </section>
          <section id="limits">
            <h2>What I can conclude</h2>
            <p>
              <strong>
                A single close command is not a general grasp strategy.
              </strong>{" "}
              In this model, changing only the object geometry changes the
              outcome. The result is specific to these hinged fingers, contact
              settings, orientations, and force limits; it does not establish
              that cylinders are inherently harder to grip than spheres.
            </p>
            <p>
              A rough friction balance helps interpret the scale of the problem.
              For two ideal vertical contacts with normal force N per pad,
              holding a mass m requires:
            </p>
            <p className="equation">
              2 μ N ≥ mg
              <br />N ≥ 0.061 N per pad
            </p>
            <p>
              Here m = 0.010 kg, μ = 0.8, and g = 9.81 m/s². This is a static
              estimate, not the full model: the real contact normals in the
              simulation change with finger angle and object orientation. It
              does not account for rotation, tipping, acceleration, or contact
              loss.
            </p>
            <h3>What still needs testing</h3>
            <ul>
              <li>
                More orientations and larger placement errors. The current
                offsets cover only a small neighborhood around the center.
              </li>
              <li>
                Measured pad friction, compliance, servo behavior, and linkage
                geometry. The present values are learning parameters.
              </li>
              <li>
                Contact-solver and timestep sensitivity before treating small
                differences between shapes as robust findings.
              </li>
              <li>
                A physical build. A standard hobby servo cannot directly enforce
                the simulation’s programmable torque cap.
              </li>
            </ul>
            <p>
              The next useful step is to measure a physical jaw mechanism and
              calibrate the model against it.{" "}
              <Link href="/blog/voice-gripper/build-notes">
                The build reference
              </Link>{" "}
              describes the parts and measurements for that step.
            </p>
          </section>
          <section id="reproduce">
            <h2>Run the same experiment</h2>
            <p>
              Download and extract the source archive. On macOS, with Python
              3.12, <code>uv</code>, and <code>ffmpeg</code> installed:
            </p>
            <pre>
              <code>{`cd voice-gripper
uv venv --python 3.12 .venv
uv pip sync --python .venv/bin/python requirements.lock

# Repeat all 30 physics trials and render the comparison
.venv/bin/python shapes.py --record

# Run the regression checks
.venv/bin/python check.py

# Open the native MuJoCo viewer
.venv/bin/mjpython native.py --shape sphere --demo`}</code>
            </pre>
            <p>
              Keys 1–6 select cube, sphere, cylinder, capsule, wedge, or
              hexagonal prism and restart the trial. C closes, O opens, X stops
              target changes, L lifts, D lowers, R resets, and F changes pad
              friction. M records a voice command; the first speech-model load
              may download weights.
            </p>
            <p>
              Eight regression checks passed, covering contact-based lifting and
              release, low-friction failure, insufficient-force failure, stop
              behavior, command parsing, free objects, and shape switching. The
              native viewer also passed a startup check. Live microphone
              performance has not been validated.
            </p>
          </section>
          <section id="files">
            <h2>Source, data, and references</h2>
            <div className="download-list">
              <a href={`${asset}/source.zip`} download>
                <span>
                  Reproducible simulation
                  <small>
                    Python source, scene XML, locked dependencies, and
                    recordings
                  </small>
                </span>
                <span className="file-type">ZIP ↓</span>
              </a>
              <a href={`${asset}/shape-results.json`} download>
                <span>
                  All 30 trial results
                  <small>
                    Settings, hold criterion, placement offsets, and release
                    outcomes
                  </small>
                </span>
                <span className="file-type">JSON ↓</span>
              </a>
              <a href={`${asset}/shape-results.csv`} download>
                <span>
                  Trial summary for analysis
                  <small>
                    One row per placement, with heights and hold outcomes
                  </small>
                </span>
                <span className="file-type">CSV ↓</span>
              </a>
              <a href={`${asset}/build-reference.md`} download>
                <span>
                  Hardware build reference
                  <small>
                    Candidate design; physical calibration and validation are
                    pending
                  </small>
                </span>
                <span className="file-type">MD ↓</span>
              </a>
            </div>
            <ol className="references">
              <li>
                <a href="https://mujoco.readthedocs.io/en/stable/computation/">
                  MuJoCo computation: constraints, contacts, and friction
                </a>
              </li>
              <li>
                <a href="https://github.com/SYSTRAN/faster-whisper">
                  faster-whisper: local speech recognition
                </a>
              </li>
              <li>
                <a href="https://www.dfrobot.com/product-628.html">
                  DFRobot FIT0014 gripper: candidate hardware specification
                </a>
              </li>
            </ol>
          </section>
        </article>
      </div>
      <div className="article-next">
        <span>Companion build notes</span>
        <Link href="/blog/voice-gripper/build-notes">
          From simulation to a workbench <ArrowRight size={24} aria-hidden />
        </Link>
      </div>
    </main>
  );
}
