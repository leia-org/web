---
sidebar_position: 4
tags:
  - teachers
  - workbench
  - live
  - monitoring
keywords:
  - LEIA
  - live dashboard
  - spectator
  - watch live
  - share link
  - supervisor flags
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# Live dashboard and spectating

:::info Who can do this
The owner of the replication and administrators. The spectate links themselves work for anyone who has them, without an account, for one hour.
:::

The **Live** section of a replication shows the sessions as they happen. You see who has joined, how far each conversation has gone, the flags raised by the supervisor, and you can open any conversation in a read-only window that updates in real time. Nothing you do here changes a session. There is no button to pause, nudge or close a student.

This video opens the live dashboard of a replication while a student is in the middle of a session, follows the session, its message counter and its supervisor flag, watches it in the spectator view and opens **Share link** (1 minute, no sound, the waits for the AI are sped up). It uses `docs-demo-library-booking-supervised`, a LEIA made for this documentation; the spectate link is blurred.

<video
  controls
  muted
  playsInline
  preload="metadata"
  width="100%"
  poster={require('../../img/teachers/live/live-dashboard-poster.webp').default}
  aria-label="Video: the live dashboard of a replication, a session followed live, its supervisor flag and the spectator view">
  <source src={require('../../img/teachers/live/live-dashboard.mp4').default} type="video/mp4" />
  Your browser cannot play this video. Follow the steps below.
</video>

## The dashboard

### Open the dashboard

1. Open a replication and choose **Live** in its sub-menu.
2. Press **Open live dashboard**.

**Live** on the replications list and on the Conversations page opens it too.

A colleague without access to the replication can open the dashboard through the share link. Turn on **Shared access** in the **General** section and press **Copy share link**. The link works for the Live and Conversations pages of that replication.

### Follow a session

1. Choose a tab (1). **Active** lists the sessions in progress.
2. Type an email in the search box if you are looking for one student.
3. Click a session (2). The detail panel shows its last message, its times and its flags.
4. Press **Refresh** if the list stops updating.

### Watch a session as it happens

1. Click a session (2).
2. Press **Watch live** (3). The spectator view opens in a new tab.

### Share a spectate link

1. Click a session (2).
2. Press **Share link** (4). The **Spectate link** dialog opens.
3. Press **Copy to clipboard**.
4. Send the link or open it on the projector. It works for one hour.

![Live dashboard](../../img/teachers/live/01-dashboard.webp)

| # | Control | What it shows or does |
|---|---|---|
| 1 | Tabs | **Active** lists the sessions in progress, with a pulsing dot and a counter. **Finished** and **All** list the others. |
| 2 | A session | The email of the student, or **Anonymous**, the number of messages and the last message, the start time, and a red flag counter when the supervisor raised flags. |
| 3 | **Watch live** | Opens the spectator view of the selected session in a new tab. |
| 4 | **Share link** | Shows a spectate link valid for one hour, with **Copy to clipboard**. Give it to a colleague or show it on the projector. |

The detail panel shows the last message, the start and end times, the duration, the message count and the LEIA, which opens the LEIA preview drawer when clicked. When the supervisor has raised flags, a **Supervisor flags** block appears under it with the category, the severity, the note of the supervisor and the quoted message, and new flags are added while you watch. See [The supervisor](../designer/supervisor.md). **Refresh** reloads the list, and the search box filters by email.

In an activity with several stages each student still has one row. It carries a badge such as **Stage 2/3** for the stage in progress, and the detail panel has one chip per stage the student has started, **Stage 1**, **Stage 2**, to switch between them. A student counts as active while one of their stages is open.

The dashboard receives new messages, session ends and supervisor flags live, through a websocket. If the connection drops, a red message says "WebSocket connection error" and **Refresh** brings the list up to date.

## The spectator view

The spectator page opens in a new tab. Its header (1) reads **Spectator Mode** and shows whether the session is **Active** or **Finished**, the mode of the LEIA, the stage, such as **Stage 1/2**, the elapsed time, the number of messages and a **Copy Link** button (3) that copies the address of the view. Below it, the transcript updates as messages arrive, and the footer reminds the viewer that the page is read only.

![Spectator view of a session in its second stage](../../img/teachers/live/02-spectator-stages.webp)

Under the transcript the view adds what the student produced:

- **Submitted Solution**, once the student has sent one.
- **Evaluation**, once the stage is finished, and only when **Show solution & evaluation** is on for that LEIA. The link students keep shows them nothing they could not already see.

### Activities with several stages

When the activity has more than one stage, a bar (2) under the header lists them.

| Item | Meaning |
|---|---|
| **Stage 1**, with a tick | A stage the student has finished. Click it to read that conversation. |
| **Stage 2**, with **Live** | The stage the student is in now. |
| A greyed stage | Not started yet. |
| **Go to live** | Appears with "Viewing previous stage · Student is live in Stage 2" while you read an earlier stage. It returns to the stage in progress. |

While you are on the stage in progress, the view follows the student to the next stage by itself. While you read an earlier stage it stays there.

The view works with the token in its address, so the link can be opened on any device. After one hour the link expires with "Spectate token is required" or "Failed to load session", and a new one must be created from the dashboard.

Students who finish the last stage of an activity also receive a link to this view of their own conversation, valid for one year, whether they submitted a solution or not. See [What students see](students.md#after-submitting).

## Ideas for the classroom

- Keep the dashboard open on a second screen during a practical session. The message counter shows at a glance who is stuck.
- Open the conversation of a student who asked for help with **Watch live** before walking to their desk, so you know what the LEIA already told them.
- Share a spectate link on the projector to discuss one conversation with the whole class, with the student's permission.
- Supervisor flags are the fastest way to spot students who try to make the LEIA do the work.
