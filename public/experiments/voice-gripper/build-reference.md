# Physical starter gripper — candidate parts and wiring

18 December 2026. **Design reference only: no physical build, firmware adapter or force calibration has been completed.** The simulation is an educational angular-jaw model, not an exact digital twin of the candidate kit. No parts were purchased and Indian prices/availability were not verified.

The small physical task is the same: manually place a light block, close the gripper, manually raise its body slightly, and open it. The tall powered lift in MuJoCo is a virtual test fixture; it is not included in this hardware bill. Do not buy an entire arm for this exercise.

## Exact candidate parts

| Part | Quantity | Purpose |
|---|---:|---|
| DFRobot LG-NS Robot Gripper, **FIT0014**, without servos | 1 | Manufacturer lists 33 mm maximum opening, 57 x 65 x 30 mm size, included clamp cushions and compatibility with Hitec 422 servos. |
| **Hitec HS-422** analog hobby servo | 1 | Open/close actuation, selected from the gripper maker's compatibility statement. Do not substitute an SG90; it is a different mounting size. |
| **Arduino Uno Rev3, A000066** | 1 | Receives laptop USB commands and emits a servo-control signal. |
| USB data cable with **USB-B** at the Uno end | 1 | Laptop connection; use USB-C at the laptop end or an owned adapter. |
| **MEAN WELL GST18A05-P1J**, regulated 5 V / 3 A, center-positive 5.5/2.1 mm output | 1 | Separate servo supply; use the 05 voltage variant. |
| Factory-made Indian earthed mains-to-IEC-C13 lead | 1 | Input cable for the sealed supply. |
| **Adafruit 1125** inline 5.5/2.1 mm switch | 1 | Accessible servo-power disconnect. Hobby power switch, not a certified emergency stop. |
| 5.5/2.1 mm female barrel-to-terminal adapter, center-positive, >=3 A | 1 | Low-voltage connection to supply. Reference Adafruit 368; purchased SKU still needs to be selected based on stock. |
| **WAGO 221-415** lever connector | 2 | Separate positive and common-ground distribution. |
| Straight-through 150 mm JR-compatible servo extension; 22 AWG distribution wire; insulated joints | 1 set | Servo signal and separate power harness. |
| 20 x 20 x 20 mm light foam block, measured on a scale | 1 | Initial physical test object. Record its real mass; it is not assumed to be the 10 g simulated cube. |

Use the kit's supplied jaw cushions. Exact coupon friction, linkage geometry, servo pulse endpoints and current draw must be measured on the delivered kit. The kit supports an optional wrist servo; the starter scope does not actuate that axis. Assemble a fixed wrist/body support following the manufacturer's construction guide. A custom mount or a powered vertical axis needs a separate dimensioned design before fabrication.

## Proposed wiring

- Laptop USB -> Uno USB-B. USB powers the Uno logic only.
- Uno **D9** -> servo signal wire through a 1 kohm series resistor.
- External supply +5 V -> inline power switch -> positive distribution -> servo positive wire.
- External supply negative -> ground distribution -> servo ground wire and Uno **GND**.
- Do **not** join the external positive output to the Uno's 5 V pin and do not power the servo from the Uno USB rail.
- Confirm servo lead polarity from the delivered Hitec documentation; do not rely on color alone.

Future firmware will accept only OPEN, CLOSE and STOP, apply calibrated pulse bounds and a motion ramp, and require explicit arming after reset. It is not implemented here. Servo power stays off while uploading or initializing. Closing force cannot be set in newtons through a standard hobby servo's PWM input. Use a light, compliant test object and short trials; do not intentionally hold a hard stall.

In the physical starter test, the user lifts the supported gripper body by hand. Keep hands away from the jaw opening. The simulator's contact-force and height readouts have no corresponding physical sensors in this bill.

## Sources and unresolved details

- Gripper specification and servo compatibility: https://www.dfrobot.com/product-628.html (checked).
- Uno specifications and USB communication: https://store.arduino.cc/products/arduino-uno-rev3 (checked).
- Supply: https://www.meanwell.com/Upload/PDF/GST18A/GST18A-SPEC.PDF (checked during the preceding hardware design).
- Switch: https://www.adafruit.com/product/1125 (checked during the preceding hardware design).

Before a build-ready release: confirm exact delivered servo datasheet and supply compatibility, obtain local landed prices, finish the fixed wrist mount, measure the linkage and safe pulse endpoints, implement/test the serial-to-PWM adapter, and validate the physical grip. The cosmetic metal casing in the simulation is not a representation of the FIT0014 kit's injection-molded construction.

## Shape test objects

The new experiment changes objects only; it adds no motors or electronics. Nominal simulated dimensions and initial orientations:

| Shape | Dimensions / initial orientation |
|---|---|
| Cube | 20 × 20 × 20 mm; faces aligned with X/Y/Z |
| Sphere | 20 mm diameter |
| Cylinder | 20 mm diameter × 20 mm height; cylinder axis vertical (Z) |
| Capsule | 20 mm diameter × 32 mm overall length; 12 mm straight section plus hemispherical ends; long axis Y |
| Wedge | Right triangular XZ cross-section with vertices (-10,-10), (10,-10), (-10,10) mm; extruded 20 mm along Y |
| Hexagonal prism | 20 mm across opposite vertices, 17.32 mm across flats, 20 mm height; prism axis Z, one vertex points along +X |

All simulated bodies have 10 g mass with MuJoCo's uniform-density inertia for their individual geometry. A matching set made of one solid material would have different masses. The wood-like texture is cosmetic, not a specification for wood density or measured friction. Repeating the physical experiment requires measuring each real object's mass, dimensions, orientation and pad friction and entering those values into the model. The simulator's five placements are centered and ±1 mm along X/Y; they do not test arbitrary rotations or prove real-world grasp reliability.

## Bring-up procedure (proposed; not executed)

1. Verify delivered kit revision, servo mounting, current ratings, supply voltage and all connector polarities against manufacturer documents.
2. Assemble the linkage and pads with servo power disconnected. Finish a fixed wrist/body support; its hole pattern and fasteners must come from the delivered kit, not the simulated casing.
3. Check continuity and shorts. External +5 V must not reach the Uno power pin. Check the common-ground path.
4. Check supply voltage and polarity before attaching the servo. Leave motor power off during firmware upload and initialization.
5. With an unloaded mechanism, use the servo documentation to establish a safe starting pulse. Move in small increments and measure jaw opening. Stop before mechanical limits; do not assume generic 0–180 degree or pulse endpoints are safe.
6. Record the open and close endpoints, pulse-to-opening curve, motion time, unloaded and loaded current, and any binding or heating. Use short trials; avoid intentional hard stalls.
7. Try the weighed foam cube first. Lift the supported body slightly by hand over the bench and release. Repeat with measured placements and record slips.

The D9 signal connection requires **one 1 kohm series resistor**, in addition to the parts in the table above. Calibration tools include a multimeter, calipers and a small scale. A current-limited bench supply can aid characterization.

## Physical software adapter still needed

The source bundle operates MuJoCo, not an Arduino. The USB-serial adapter and Uno firmware are not implemented. Proposed behavior: start disarmed, explicitly arm after reset, accept only OPEN/CLOSE/STOP, acknowledge commands, reject malformed input, ramp only within measured pulse limits, and stop advancing the target when the host disconnects. STOP holds the last requested position; it does not disconnect servo power or prevent stall current. The power switch remains a separate control.

## Repeatability record

For each physical trial, log the date, kit and servo revisions, firmware revision, pulse endpoints, supply voltage, object dimensions and mass, pad material, initial placement/orientation, commanded motion, final object height and whether it released. Film against a measured height reference. Compare these observations with the simulation before tuning it. The proposed kit has no force or height sensors.

## Remaining deliverables

- Dimensioned wrist/body support and verified fastening plan.
- Tested serial adapter and firmware, including arming and host-loss behavior.
- Measured linkage geometry, safe pulse limits, current and friction.
- Physical grip trials, including unsuccessful trials.

Until these are complete, this is a candidate build reference rather than a fabrication-ready blueprint. The powered virtual lift is not included in the hardware design.
