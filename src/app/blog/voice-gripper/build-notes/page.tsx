import type { Metadata } from "next";
import { postFor } from "@/lib/journal";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArticleHeader, ArticleNav } from "@/components/journal/Article";

const asset = "/experiments/voice-gripper";
const parts = [
  [
    "Gripper",
    "DFRobot LG-NS, FIT0014",
    "1",
    "Two mechanically coupled jaws; maker lists 33 mm maximum opening and supplied clamp cushions.",
  ],
  [
    "Servo",
    "Hitec HS-422",
    "1",
    "Candidate actuator named in the gripper maker’s compatibility statement. Confirm the delivered mounting and electrical specification.",
  ],
  [
    "Controller",
    "Arduino Uno Rev3, A000066",
    "1",
    "Receives USB commands and emits a servo-control signal on D9.",
  ],
  [
    "Motor supply",
    "MEAN WELL GST18A05-P1J",
    "1",
    "Separate regulated 5 V / 3 A supply, center-positive 5.5/2.1 mm output. Use the 05 voltage variant.",
  ],
  [
    "Power switch",
    "Adafruit 1125",
    "1",
    "Inline 5.5/2.1 mm switch for disconnecting servo power.",
  ],
  [
    "Power connection",
    "5.5/2.1 mm female barrel-to-terminal adapter, ≥3 A",
    "1",
    "Verify center-positive polarity. Exact purchased SKU remains to be selected.",
  ],
  [
    "Distribution",
    "WAGO 221-415",
    "2",
    "One connector for +5 V; another for the common ground.",
  ],
  [
    "Signal resistor",
    "1 kΩ resistor",
    "1",
    "Series resistor between Uno D9 and the servo signal lead.",
  ],
  [
    "Cables",
    "USB-B data cable; 150 mm JR-compatible servo extension; 22 AWG power wire",
    "1 set",
    "Choose the laptop end of the USB cable to suit its port. Insulate exposed connections.",
  ],
  [
    "Supply input",
    "Factory-made earthed mains-to-IEC-C13 lead",
    "1",
    "Matches the sealed supply’s inlet and the local wall socket.",
  ],
  [
    "First object",
    "20 × 20 × 20 mm light foam block",
    "1",
    "Weigh it. Its real mass is not assumed to be the 10 g used in simulation.",
  ],
];

export const metadata: Metadata = {
  title: "From simulation to a workbench — Chandan Kumar",
  description:
    "Candidate gripper components, low-voltage wiring, calibration procedure, test-object dimensions, and the remaining work before a physical build.",
  alternates: { canonical: "/blog/voice-gripper/build-notes" },
  openGraph: {
    type: "article",
    title: "From simulation to a workbench",
    description:
      "The hardware reference behind a small voice-gripper experiment.",
    images: [`${asset}/detailed-preview.png`],
    publishedTime: "2026-12-18T00:00:00+05:30",
    authors: ["Chandan Kumar"],
  },
};

export default function BuildNotes() {
  return (
    <main className="site-width article-page">
      <ArticleHeader post={postFor("voice-gripper-build-notes")} />
      <div className="article-layout">
        <ArticleNav
          items={[
            { id: "design", label: "Design boundary" },
            { id: "parts", label: "Parts & mechanism" },
            { id: "wiring", label: "Wiring" },
            { id: "software", label: "Software bridge" },
            { id: "calibration", label: "Assembly & calibration" },
            { id: "objects", label: "Test objects" },
            { id: "validation", label: "Build checklist" },
            { id: "downloads", label: "Downloads" },
          ]}
        />
        <article className="article-body">
          <section id="design">
            <h2>One gripper, lifted by hand</h2>
            <p>
              The physical starter task is intentionally small: place a light
              object between the jaws, close them with a voice command, raise
              the supported gripper body by hand, and open it to release. A
              robot arm, mobile base, and powered lift are outside this build.
            </p>
            <div className="evidence-note">
              <p className="note-title">
                Design status: reference, not fabrication-ready
              </p>
              <p>
                The simulation is implemented and tested. Hardware has not been
                purchased, assembled, or validated. The kit is a candidate, not
                an exact match to the simulated geometry. Mount drawings,
                calibrated servo limits, and a tested serial-to-servo adapter
                are still missing.
              </p>
            </div>
            <p>
              The tall lift visible in MuJoCo is a virtual test fixture. It is
              not part of this bill of materials. The rendered metal casing is
              also cosmetic; the proposed FIT0014 kit uses different
              construction.
            </p>
          </section>
          <section id="parts">
            <h2>The parts and what they do</h2>
            <p>
              The manufacturer lists the FIT0014 gripper as compatible with
              Hitec 422 servos. Its stated overall size is 57 × 65 × 30 mm, with
              a maximum jaw opening of 33 mm. Confirm the exact kit revision and
              servo fit before ordering. Prices and Indian availability have not
              been verified.
            </p>
            <div className="table-scroll">
              <table>
                <caption className="sr-only">
                  Candidate bill of materials
                </caption>
                <thead>
                  <tr>
                    <th>Part / specification</th>
                    <th>Qty.</th>
                    <th>Function</th>
                  </tr>
                </thead>
                <tbody>
                  {parts.map(([part, spec, quantity, purpose]) => (
                    <tr key={part}>
                      <td>
                        <strong>{part}</strong>
                        <br />
                        {spec}
                      </td>
                      <td className="numeric">{quantity}</td>
                      <td>{purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3>The servo is a small closed-loop actuator</h3>
            <p>
              Inside a hobby servo, a motor drives gears, a position sensor
              measures shaft angle, and an internal controller compares that
              angle with the requested position. The Uno sends a pulse-width
              command; the servo’s own electronics move the shaft toward it. The
              command signal does not supply motor power.
            </p>
            <h3>The linkage turns rotation into jaw movement</h3>
            <p>
              The servo horn drives the gripper’s mechanism. The jaws move
              together, and the supplied pads contact the object. Jaw opening is
              a function of linkage geometry and servo angle, so the useful
              pulse limits must be measured after assembly.
            </p>
            <h3>The laptop and Uno have different jobs</h3>
            <p>
              The laptop runs speech recognition and chooses a command. The Uno
              generates a stable servo-control signal. A separate supply
              provides the motor current, while USB powers the Uno’s logic.
              Their grounds must share a reference so the signal has a
              meaningful voltage at the servo.
            </p>
          </section>
          <section id="wiring">
            <h2>Proposed low-voltage connections</h2>
            <figure className="technical-figure">
              <Image
                src={`${asset}/wiring.svg`}
                alt="Wiring: laptop USB to Uno, Uno D9 through 1 kiloohm to servo signal, external 5 V through switch to servo positive, shared supply/Uno/servo ground. No external positive connection to Uno."
                width={960}
                height={600}
                unoptimized
              />
              <figcaption>
                Figure 1. Connection diagram, not a physical harness layout. The
                diagram does not specify connector wire order.
              </figcaption>
            </figure>
            <ol>
              <li>
                <strong>Laptop → Uno:</strong> connect the USB data cable to the
                Uno’s USB-B socket.
              </li>
              <li>
                <strong>Signal:</strong> connect Uno D9 through the 1 kΩ
                resistor to the servo’s signal lead.
              </li>
              <li>
                <strong>Motor positive:</strong> supply +5 V → inline switch →
                positive distribution → servo positive.
              </li>
              <li>
                <strong>Common ground:</strong> supply negative → ground
                distribution → servo ground and Uno GND.
              </li>
            </ol>
            <p>
              <strong>
                Do not connect the external positive output to the Uno’s 5 V
                pin, and do not power the servo from the Uno’s USB rail.
              </strong>{" "}
              Verify the delivered Hitec pinout and adapter polarity with the
              documentation and a meter; do not identify connections by wire
              color alone.
            </p>
            <p>
              The inline switch disconnects servo power. It is a hobby power
              disconnect, not a certified emergency stop. Use the sealed supply
              and a factory-made mains lead; this reference covers only the
              low-voltage side.
            </p>
          </section>
          <section id="software">
            <h2>The missing hardware adapter</h2>
            <p>
              The downloadable Python controller currently commands MuJoCo
              actuators. It does not drive an Arduino. A physical implementation
              needs a small, tested USB-serial adapter and matching Uno
              firmware.
            </p>
            <div
              className="flow-figure"
              role="group"
              aria-label="Proposed physical software pipeline"
            >
              <div className="flow-step">
                <span>Implemented on the laptop</span>
                <strong>Speech → command</strong>
                <p>
                  Local Whisper and the existing parser produce open, close, or
                  stop.
                </p>
              </div>
              <div className="flow-step">
                <span>Still to implement</span>
                <strong>Command → calibrated pulses</strong>
                <p>
                  A serial adapter and Uno firmware must map commands to the
                  measured servo endpoints.
                </p>
              </div>
            </div>
            <p>
              The interface should accept only <code>OPEN</code>,{" "}
              <code>CLOSE</code>, and <code>STOP</code>, with a separate
              explicit arming step. On reset it should remain disarmed. The
              firmware should acknowledge commands, reject malformed input,
              limit motion rate, and stop advancing the target if the host
              connection is lost.
            </p>
            <p>
              STOP should hold the last requested position rather than opening
              unexpectedly. That does not remove power or prevent a stalled
              motor from drawing current; the hardware switch serves a different
              purpose. A standard HS-422 does not expose a “set torque to 0.008
              N·m” command. The simulation’s force cap cannot simply be copied
              into firmware.
            </p>
          </section>
          <section id="calibration">
            <h2>Assembly and calibration procedure</h2>
            <p>
              This is the proposed bring-up sequence. It has not yet been
              executed on the candidate hardware.
            </p>
            <ol>
              <li>
                <strong>Inspect the delivered parts.</strong> Verify servo fit,
                supply voltage, connector polarity, current ratings, and the
                manufacturer’s assembly instructions. Record the exact part
                revisions.
              </li>
              <li>
                <strong>
                  Build the mechanical assembly with servo power off.
                </strong>{" "}
                Follow the kit guide for the linkage and cushions. Establish a
                fixed wrist/body support. Do not fabricate a custom bracket from
                the simulation image; its mounting geometry is not the kit’s
                drawing.
              </li>
              <li>
                <strong>Check the harness unpowered.</strong> Confirm the
                common-ground path and absence of shorts between +5 V and
                ground. Confirm that external +5 V does not reach the Uno power
                pin.
              </li>
              <li>
                <strong>Measure the supply output.</strong> Check voltage and
                polarity before connecting the servo. Keep the motor switch off
                during firmware upload and initialization.
              </li>
              <li>
                <strong>Calibrate before gripping.</strong> With the mechanism
                unloaded, use the delivered servo documentation to establish a
                safe initial pulse. Move in small increments, measure jaw
                opening, and stop before either mechanical end stop. Store the
                observed open and close limits; do not assume 0°–180° or generic
                pulse endpoints are safe.
              </li>
              <li>
                <strong>Measure unloaded and loaded behavior.</strong> Log jaw
                opening, pulse width, current draw, and motion time. Check for
                linkage binding and unexpected heating. Use short trials; do not
                intentionally hold a hard stall.
              </li>
              <li>
                <strong>Start with the weighed foam cube.</strong> Close slowly,
                lift the supported body slightly over the bench, and release.
                Keep hands away from the jaw opening. Compare the observed
                motion with the model before trying harder objects.
              </li>
            </ol>
            <p>
              Useful measurement tools are a multimeter, calipers, and a small
              scale. A current-limited bench supply and an inline current
              measurement can make early characterization easier. These are
              tools for calibration, not evidence that the present build has
              been validated.
            </p>
          </section>
          <section id="objects">
            <h2>Dimensions of the simulated objects</h2>
            <p>
              These dimensions make the shape experiment reproducible. Axes
              refer to the simulation: X runs between the jaws, Y is
              front-to-back, and Z is vertical.
            </p>
            <div className="table-scroll">
              <table>
                <caption className="sr-only">
                  Shape dimensions and initial orientations
                </caption>
                <thead>
                  <tr>
                    <th>Object</th>
                    <th>Geometry</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Cube</td>
                    <td>20 × 20 × 20 mm; faces aligned with X, Y, Z</td>
                  </tr>
                  <tr>
                    <td>Sphere</td>
                    <td>20 mm diameter</td>
                  </tr>
                  <tr>
                    <td>Cylinder</td>
                    <td>20 mm diameter × 20 mm height; axis Z</td>
                  </tr>
                  <tr>
                    <td>Capsule</td>
                    <td>
                      20 mm diameter, 12 mm straight section, 32 mm overall
                      length; axis Y
                    </td>
                  </tr>
                  <tr>
                    <td>Wedge</td>
                    <td>
                      Right-triangle XZ vertices (−10, −10), (10, −10), (−10,
                      10) mm; extruded 20 mm along Y
                    </td>
                  </tr>
                  <tr>
                    <td>Hexagonal prism</td>
                    <td>
                      20 mm across opposite vertices, 17.32 mm across flats, 20
                      mm height; axis Z, one vertex toward +X
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              All six simulated bodies are assigned 10 g mass. A set machined or
              printed from one solid material would have different masses.
              Measure the physical samples individually and use those values in
              the model. The wood-like texture is visual styling; it specifies
              neither density nor friction.
            </p>
          </section>
          <section id="validation">
            <h2>Before calling this build-ready</h2>
            <p>The remaining work is concrete and measurable:</p>
            <ul className="build-checklist">
              <li>
                Verify the delivered gripper, servo, and supply combination.
              </li>
              <li>
                Finish a dimensioned wrist/body support and confirm all
                fasteners against the actual kit.
              </li>
              <li>
                Implement and test the serial adapter, firmware, arming
                behavior, command acknowledgements, and disconnect handling.
              </li>
              <li>Record safe pulse endpoints and the jaw-opening curve.</li>
              <li>
                Measure current, pad friction, object masses, and grip
                repeatability.
              </li>
              <li>
                Repeat the physical placement trials, including failures, and
                compare them with the simulation.
              </li>
            </ul>
            <p>
              The simulation’s contact-force and height readouts have no
              corresponding sensors in this bill of materials. For an initial
              comparison, film each physical trial against a measured height
              reference and record the object’s final position. A closed-loop
              physical grasp controller would need additional sensing and a
              separate design.
            </p>
          </section>
          <section id="downloads">
            <h2>Keep the reference with the build</h2>
            <div className="download-list">
              <a href={`${asset}/build-reference.md`} download>
                <span>
                  Parts, wiring, and build notes
                  <small>
                    Downloadable reference with the same validation boundaries
                  </small>
                </span>
                <span className="file-type">MD ↓</span>
              </a>
              <a href={`${asset}/wiring.svg`} download>
                <span>
                  Low-voltage connection diagram
                  <small>
                    Vector drawing; connection reference, not a harness
                    blueprint
                  </small>
                </span>
                <span className="file-type">SVG ↓</span>
              </a>
              <a href={`${asset}/source.zip`} download>
                <span>
                  Simulation source bundle
                  <small>
                    Includes all six object scenes and the experiment runner
                  </small>
                </span>
                <span className="file-type">ZIP ↓</span>
              </a>
            </div>
            <h3>Manufacturer references</h3>
            <ul className="references">
              <li>
                <a href="https://www.dfrobot.com/product-628.html">
                  DFRobot FIT0014 gripper and servo compatibility
                </a>
              </li>
              <li>
                <a href="https://store.arduino.cc/products/arduino-uno-rev3">
                  Arduino Uno Rev3 specifications
                </a>
              </li>
              <li>
                <a href="https://www.meanwell.com/Upload/PDF/GST18A/GST18A-SPEC.PDF">
                  MEAN WELL GST18A supply datasheet
                </a>
              </li>
              <li>
                <a href="https://www.adafruit.com/product/1125">
                  Adafruit inline power switch
                </a>
              </li>
            </ul>
          </section>
        </article>
      </div>
      <div className="article-next">
        <span>The experiment behind these notes</span>
        <Link href="/blog/voice-gripper">
          One gripper. Six shapes. <ArrowRight size={24} aria-hidden />
        </Link>
      </div>
    </main>
  );
}
