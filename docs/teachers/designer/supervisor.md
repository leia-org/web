---
sidebar_position: 4
tags:
  - teachers
  - designer
  - supervisor
keywords:
  - LEIA
  - supervisor
  - monitor
  - flags
  - nudge
  - sensitivity
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# The supervisor

:::info Who can do this
Every role that can finish a LEIA can enable its supervisor. It needs an **OpenAI** key.
:::

The supervisor is a second language model that reads the conversation in the background and reports what you asked it to watch for. Students never see its reports. You see them live in the Workbench and afterwards in the transcript. Optionally the supervisor may also send the student a short coaching message, called a nudge.

Typical uses are watching for students who ask the character for the answer instead of eliciting it, for leading questions in an interview, for off-topic chat or for rude language.

This video adds a supervisor to a LEIA, replicates it, shows the nudge a student receives after asking for the solution, and ends with the flags the teacher reads in the Workbench (3 minutes, no sound, the waits for the AI are sped up). It uses `docs-demo-library-booking-supervised`, a LEIA made for this documentation.

<video
  controls
  muted
  playsInline
  preload="metadata"
  width="100%"
  poster={require('../../img/teachers/supervisor/supervisor-poster.webp').default}
  aria-label="Video: adding a supervisor to a LEIA, replicating it, the nudge a student receives and the flags in the Workbench">
  <source src={require('../../img/teachers/supervisor/supervisor.mp4').default} type="video/mp4" />
  Your browser cannot play this video. Follow the steps below.
</video>

## Enable and configure it

The supervisor is configured in the **Review** step of the design screen, so it belongs to the LEIA. Every replication of that LEIA runs with the same supervisor settings.

1. Press **Review LEIA** on the design screen.
2. Turn on **Enabled** (1).
3. Choose the **OpenAI API key** (2) and the **Model** (3).
4. Fill in **What should the supervisor watch for?** (4).
5. Choose the **Sensitivity** (5).
6. Choose **When it runs** (6). With **Every N messages** also set the period (7).
7. If the supervisor may coach the student, turn on **Let the supervisor nudge the student** (8) and write the coaching instructions (9).
8. Press **Finish LEIA**.

The settings are saved with the LEIA.

![Supervisor card](../../img/teachers/supervisor/01-supervisor-card.webp)

| # | Field | What it does |
|---|---|---|
| 1 | **Enabled** | Turns the supervisor on. The other fields appear only when it is on. |
| 2 | **OpenAI API key** | The key that pays for the supervisor's calls. Only OpenAI keys are listed. |
| 3 | **Model** | The OpenAI model used by the supervisor. A small model is usually enough. |
| 4 | **What should the supervisor watch for?** | Your instructions in plain language. Describe the behaviours to flag. Be concrete, the supervisor quotes the message that triggered each flag. |
| 5 | **Sensitivity** | **Low**, **Medium** or **High**. Higher sensitivity flags weaker signals and produces more flags. |
| 6 | **When it runs** | **Every N messages** checks the conversation periodically. **Only at the end** produces a single report when the session finishes. |
| 7 | **Every N messages** | The period, from 1 to 50. The default is 4. Each pass reads the last twelve messages. |
| 8 | **Let the supervisor nudge the student** | When on, the supervisor may send the student a short message in the chat. |
| 9 | Coaching instructions | What the nudge should say or how it should sound. The nudge is written in the language of the student. |

Flags already reported are not repeated, so a student who keeps doing the same thing produces one flag, not one per message.

### Change the supervisor of a LEIA

Supervisor settings are part of the LEIA, so a change means a new LEIA.

1. In the library, move the mouse over the row and press **Design from this**.
2. Press **Review LEIA**.
3. Change the settings of the supervisor.
4. Type a different **New LEIA name**.
5. Press **Finish LEIA**.

The new LEIA runs with the new settings.

## Where the reports appear

| Place | What you see |
|---|---|
| **Live dashboard** of the Workbench | A red flag counter on the session and, in the detail panel, every flag with its category, severity, note and the quoted message. New flags arrive while you watch. See [Live dashboard and spectating](../workbench/live-and-spectate.md). |
| **Conversations** page of the Workbench | The same flags under the transcript, so you can review them while grading. See [Results, grading and export](../workbench/results-and-export.md). |
| The student's chat | Only the nudge, as an amber card the student can dismiss. Flags never reach the student. |

Each flag has a **category** chosen by the supervisor, a **severity** (low, medium or high), a short **note** and the **quote** of the student's message.

### Read the flags of a session

1. Open the replication in the Workbench and choose **Conversations** in its sub-menu.
2. Press **Open conversations**.
3. Click the session.
4. Scroll down to **Supervisor flags**, under the transcript.

## Limits worth knowing

- The supervisor only works with OpenAI. If the LEIA itself runs on another provider, give the supervisor its own OpenAI key. Without one the supervisor is silently skipped.
- The nudge is delivered with the next LEIA answer, not immediately.
- With **Every N messages**, the first pass runs after the first exchange and the following ones every N messages. With a long period, what happens in between waits for the next pass or for the pass at the end of the session.
- It works in text sessions and in Luke voice sessions. It does not run in the legacy OpenAI Realtime voice mode.
- Supervisor settings are part of the LEIA. To change them, design a new LEIA from the existing one.
