---
excerpt: "Incremental but impactful improvements to a vision-based RC car platform — and why an ultrasonic sensor turned out not to be enough for reliable close-range behavior."
---

## Introduction

This project is a continuation of the second-generation IoT RC car — a vision-based, autonomous platform capable of real-time person detection and following using onboard AI inference.

In [the previous iteration, the RC car successfully combined a Raspberry Pi Zero 2 W, Google Coral USB Accelerator, and ESP32Cam](https://wjan.github.io/posts/IoT-RC-Car-with-Raspberry-Pi-and-Google-Coral-for-On-Device-AI/) to achieve near real-time object detection at ~25 FPS, all powered by a single small Li-ion cell. The system demonstrated reliable person-following behavior using a simple but effective state machine, proving that meaningful autonomy is possible even on highly constrained hardware.

However, once the novelty of “it works” wore off, several practical limitations became apparent — especially around reliability, responsiveness, physical organization, and edge-case behavior when operating close to a person.

This article documents a series of **incremental but impactful improvements** made to the system. None of them fundamentally changed the architecture, yet together they significantly improved robustness, cleanliness, and overall usability of the RC car as a semi-autonomous robot.

---

## System Overview (Recap)

At a high level, the system still consists of:

- **Raspberry Pi Zero 2 W**  
  Acts as the main brain, handling camera input, AI inference, decision-making, and high-level logic.

- **Google Coral USB Accelerator**  
  Provides Edge TPU acceleration for TensorFlow Lite models, enabling real-time person detection.

- **ESP32Cam-based RC car board**  
  Responsible for motor control and low-level actuation.

- **Single-cell Li-ion power source**  
  Powers the entire stack: motors, compute, Wi-Fi, and peripherals.

The core behavior remains the same: detect a person using onboard vision, track their position in the frame, and move the car to follow them while maintaining distance.

What changed is **how reliably, cleanly, and predictably** the system performs this task.

---

## Motivation: Making a Working System Better

The previous version was already functional, but extended testing exposed several areas where improvements could be made:

- Latency and reliability of communication between the Raspberry Pi and ESP32
- Cable clutter and mechanical instability affecting camera jitter
- Loss of target at close range due to limited field of view
- Complete lack of obstacle awareness during autonomous operation

Rather than jumping straight to a major redesign, the goal of this iteration was to focus on **small, pragmatic upgrades** — the kind that are easy to underestimate individually but compound into a noticeably better system.

---

## Ultrasonic Sensor Experiment (and Why It Was Dropped)

One of the first ideas explored was adding **ultrasonic distance sensors** for obstacle avoidance.

![Ultrasonic prototype](https://raw.githubusercontent.com/wjan/wjan.github.io/main/img/rc2/ultrasonic-car.jpg)

### Implementation Attempt

- A custom, hand-soldered board was created to connect ultrasonic sensors directly to the Raspberry Pi Zero 2 W.
- Initial testing confirmed basic distance readings were possible and could, in theory, be integrated into the control logic.

![Ultrasonic board prototype](https://raw.githubusercontent.com/wjan/wjan.github.io/main/img/rc2/ultrasonic-board.jpg)

### Limitations Encountered

- **Limited angle of operation**  
  A single ultrasonic sensor covers a very narrow cone. Achieving reasonable frontal coverage would require at least three sensors, significantly increasing bulk.

- **Unreliable real-world behavior**  
  When approaching a person, the sensor often entered a blind spot — especially when aligned with the space between the person’s legs. This caused false negatives exactly when distance awareness mattered most.

- **Mechanical and aesthetic drawbacks**  
  Multiple sensors and mounting hardware made the front of the car bulky and fragile.

### Conclusion

Due to these issues, the ultrasonic approach was abandoned. While LiDAR appears to be a better long-term solution, concerns remain around **size, power consumption, and integration complexity** on such a small platform.

For now, the system remains **vision-only**, intentionally trading perfect obstacle awareness for simplicity.

---

## Camera Upgrade: Wider Field of View

One of the most effective improvements was replacing the standard camera module.

### What Changed

- Replaced the ~70° field-of-view camera with a claimed ~130° wide-angle camera.
- Introduced noticeable fisheye distortion — but with unexpected benefits.

### Results

- Much wider coverage made it harder for the tracked person to leave the frame.
- Even with geometric distortion, person detection accuracy improved.
- Close-range tracking became more stable, reducing sudden loss of detection.

Overall, this upgrade proved to be **highly worthwhile**, offering a large improvement in behavior with minimal downside.

---

## ESP32Cam Firmware Improvements

The ESP32Cam firmware also received meaningful updates.

### Wi-Fi → Serial Communication

- Wi-Fi-based command exchange was replaced with direct serial (UART) communication.
- This resulted in:
  - Lower latency
  - Higher reliability
  - Fewer dropped or delayed commands

### Motor Control Tweaks

- Motor control parameters were refined for smoother, more predictable movement.
- Reduced jitter helped both camera stability and inference quality.

---

## Serial Communication Between Raspberry Pi and ESP32Cam

A key enabler for these improvements was discovering unused capabilities on the RC car board.

- The ESP32Cam carrier board exposed extra pins that could be repurposed for UART communication.
- With minimal soldering and a small amount of code, reliable serial communication was established between the Pi and ESP32.

This change alone significantly improved system responsiveness and robustness.

---

## Fewer Cables, Cleaner Layout

Further investigation revealed that the same board also exposed a **5V power rail** suitable for powering the Raspberry Pi Zero 2 W.

### Benefits

- Eliminated the need for an additional micro-USB power cable.
- Reduced cable clutter and mechanical strain.
- Freed up the rear USB port, allowing the Raspberry Pi + Coral stack to be mounted more centrally for better balance.

This seemingly small change made the entire platform **tidier, more robust, and easier to work with**.

---

## Mechanical Improvements: Screws, Bolts, and Stability

To improve physical stability:

- Additional screws and bolts were used to build a stacked “compute tower” for the Pi and Coral.
- Double-sided adhesive tape was used sparingly to secure lighter components.

The result was a noticeably sturdier platform with reduced vibration and camera jitter.

---

## Summary

This iteration didn’t introduce any radical new features — and that’s exactly the point.

By combining several **simple, low-effort improvements**:

- Direct serial communication  
- Wider-angle camera  
- Cleaner power routing  
- Improved firmware  
- Better mechanical mounting  

…the RC car became **more reliable, more responsive, and more refined**.

![Ultrasonic prototype](https://raw.githubusercontent.com/wjan/wjan.github.io/main/img/rc2/final-car.png)

At this stage, the system feels close to “complete” for its current goals. It performs consistently, looks cleaner, and behaves more predictably than any previous version.

Whether further improvements emerge in the coming weeks remains to be seen — but for now, this version represents a satisfying balance between capability, simplicity, and practicality.
