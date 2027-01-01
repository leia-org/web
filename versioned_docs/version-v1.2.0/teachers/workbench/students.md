---
sidebar_position: 3
tags:
  - teachers
  - workbench
  - students
keywords:
  - LEIA
  - student
  - join code
  - chat
  - voice
  - solution editor
  - timer
  - consent
  - stages
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# What students see

:::info Who can do this
Students need no account. Teachers can walk the same path with the **Demo / test link** of a replication, which fills in a fresh throwaway identity, `demo…@test.com`, on every visit. Those sessions appear in the results like any other, recognisable by the `@test.com` address. For a run that stays out of the results, use **Test activity** on the [LEIAs page](leia-settings.md#the-leia-page) of the replication.
:::

This page follows a student from the join code to the end of the activity, so you know what to explain in class and what each switch of the replication changes on their screen.

Every activity runs as one or more **stages**. A plain activity has a single stage, so students see "Stage 1" on their screens even when you never touched the stages of the activity. See [Activities with several stages](#activities-with-several-stages) for what changes when there are more.

This video follows one student through a whole session, from the join code and the stage screen to the evaluation, and then tries to join again (just over 1.5 minutes, no sound, the waits for the AI are sped up). It uses the replication `docs-demo-library-booking-supervised` and the identifier `docs-demo-lucia@example.com`, both made for this documentation.

<video
  controls
  muted
  playsInline
  preload="metadata"
  width="100%"
  poster={require('../../img/teachers/students/student-session-poster.webp').default}
  aria-label="Video: a student joins a replication, starts the stage, talks to the LEIA, sends a diagram and reads the evaluation">
  <source src={require('../../img/teachers/students/student-session.mp4').default} type="video/mp4" />
  Your browser cannot play this video. Follow the steps below.
</video>

## Steps to give your students

Copy this list into your course page and add the link or the code.

1. Open the link your teacher gave you, or [workbench.leia.ovh](https://workbench.leia.ovh).
2. Type your **Email** and the **Replication code** and press **Start session**.
3. Read what you have to do and press **Start Stage 1**.
4. Talk to the LEIA. Type your message and press **Send**.
5. When you are ready, press the blue button at the top. It reads **Continue to solution** or **Finish Stage 1**, depending on the activity.
6. If the editor opens, write your solution, press **Send solution** and confirm with **Send solution** in the dialog.
7. Read the evaluation if there is one. If the activity has another stage, press **Continue to Stage 2**. At the end, press **Open feedback form** if it appears.

To come back to an unfinished session, repeat the first two steps with the same email.

## Walk the path yourself

1. Open the replication and choose **General** in its sub-menu.
2. Click the **Demo / test link** to copy it.
3. Open it in a new private browser window.
4. Follow the steps above as a student would.

Your session appears in the results like a student's, under a `demo…@test.com` address, so leave it out of your grading.

## Join

Students open [workbench.leia.ovh](https://workbench.leia.ovh) or the **Student link** you copied from the replication, which prefills the code.

1. Type the **Email** (1).
2. Type the **Replication code** (2). The **Student link** fills it in.
3. Press **Start session** (3).

The first stage screen appears. To resume an unfinished session, repeat these steps with the same email.

![Student login](../../img/teachers/students/01-login.webp)

| # | Field or button | What it does |
|---|---|---|
| 1 | **Email** | The identifier of the student. It is not verified and never contacted. The same address must be used to resume a session. |
| 2 | **Replication code** | The code of the replication, the same for the whole class. |
| 3 | **Start session** | Creates the session, or resumes an unfinished one with the same email. |

What can go wrong at this step.

| Message | Cause |
|---|---|
| "Please fill in all fields" | A field is empty. |
| The code is unknown | A typo in the code, or the replication was deleted. |
| The replication is not active | The **Active** switch of the replication is off. |
| The session was already completed | The student finished and the replication is not **Repeatable**. |

In a stage with several LEIAs and **Single LEIA assignment**, each new student receives the LEIA with the fewest sessions so far.

## Consent

When **Data Usage Consent Acceptance** is on in the [Data Usage](replication-settings.md#data-usage) section of the replication, the student sees a **Data Usage Consent Acceptance** dialog with your consent message before anything else.

| Button | What it does |
|---|---|
| **Yes, I consent** | Records the acceptance and opens the first stage. |
| **No, I do not consent** | Records the refusal and opens the first stage too. The student can do the whole activity. Their session is left out of the CSV file, and their conversation is deleted afterwards when **Conversation automated removal** is on. |

The student answers once. Later stages of the same activity keep the answer. Sessions started with **Test activity** are never asked.

## The stage screen

Each stage opens with a screen titled **Stage 1**, **Stage 2** and so on. The conversation does not start until the student presses the button, but the timer of the stage is already counting.

![Stage screen of the student](../../img/teachers/students/02-stage-screen.webp)

| # | Item | What it is |
|---|---|---|
| 1 | Progress strip | One block per stage with its state, **Ready to start**, **In progress**, **Completed** or **Upcoming**, and the steps of the stage: **Conversation** or **Review transcript**, then **Send solution** when the stage asks for one. The same strip stays at the top of the chat and of the editor. |
| 2 | **What you'll do** | The **Description** of the problem, followed by one line on how the stage works: talk in the chat, use the microphone in voice modes, or review a transcript. When a solution is asked for, a line says that the editor comes after the conversation. |
| 3 | **Start Stage 1** | Opens the chat. In voice modes the audio connects at this moment. |
| 4 | **Time remaining** | The countdown, shown only when the replication has a **Duration**. |

Once the student has pressed the button, reloading the page goes straight to the chat.

## The chat

![Student chat](../../img/teachers/students/04-chat.webp)

| # | Control | What it does |
|---|---|---|
| 1 | Timer | Counts down the **Duration** of the replication for this stage. It turns orange in the last minute and red at zero. Shown only when a duration is set. |
| 2 | **Notes** | A floating notepad saved in the student's browser only. It is not sent to you. |
| 3 | **Instructions** | Reopens the statement in a dialog, closed with **Continue Task**. A **Guidance** button appears next to it when **Show during exercise** is on and the LEIA has a student infographic. |
| 4 | **Continue to solution** or **Finish Stage 1** | The main button. **Continue to solution** opens the solution editor when **Ask for student solution** is on. **Finish Stage 1** ends the stage when no solution is asked for. The button stays disabled until the student has sent a first message, except in voice modes and in transcription mode. |
| 5 | Message box | Enter sends, Shift+Enter adds a line. |
| 6 | **Send** | Sends the message. |

The progress strip takes the place of a title at the top left. Two things can keep the main button disabled for longer:

- The behaviour of the LEIA has a stopping condition. The hint reads "LEIA will decide when the conversation ends" until the LEIA closes the conversation.
- A later stage uses the conversation of this one. The hint reads "Have a conversation before finishing because a later stage uses it" until there is at least one message.

![Instructions dialog](../../img/teachers/students/03-instructions.webp)

The **Instructions** dialog shows the statement (1) again. **Continue Task** (2) closes it.

![Try typing hint](../../img/teachers/students/04b-try-typing.webp)

Before the first message a **Try typing** hint (1) suggests an opening line taken from the behaviour's **Tooltip**. **Click to copy to input** pastes it into the box.

The LEIA answers in the **Language** of the replication. If an answer is slow a **Retry** button appears in the LEIA's bubble. When the student scrolls up, a **New messages** button brings them back down.

### Voice modes

With **Audio mode** set to **Luke**, the chat is replaced by a full-screen view with the character's avatar, a microphone button and a **Show transcript** panel. With **Legacy (OpenAI Realtime)**, a floating card shows **Mute Microphone**, a visualiser and the connection state. In both cases the student speaks, the LEIA answers with a voice, and the text of the exchange is saved as a transcript. **Hide audio transcription** only hides that text from the student, the transcript is still saved. See [LEIA settings in a replication](leia-settings.md#runner).

### Transcription mode

A LEIA in [transcription mode](../designer/activities.md#transcription-mode) has no live conversation. The stage screen says "Review the transcript for this stage", the progress strip reads **Review transcript**, and the student reads the conversation you prepared. When the transcript is an external link, the student sees a **Transcription Exercise** card with an **Open Transcription** button instead.

### Widgets

![Code editor widget as seen by the student](../../img/teachers/students/06-widgets.webp)

| # | Item | What it is |
|---|---|---|
| 1 | Editor | The code editor configured in the problem, with the statement and the starter code. |
| 2 | **Tests** strip | "not run yet" until the first run, then the number of passed tests and the failures with the expected and obtained values. It appears when the language is JavaScript or Python and the problem has tests. |
| 3 | **Run tests** | Runs the tests in the browser, as many times as the student wants. The button reads **Running…** meanwhile. |
| 4 | **Continue to solution** | Opens the solution editor with the code of the widget already in it, ready to send. |

Students can also ask the LEIA to check their code. It runs the same tests and answers with hints.

The LEIA does not know when a student has pressed **Run tests**, and those runs do not appear in **Conversations**. In the example the student tells Nora which test fails, and she reads the code in the editor before giving a hint.

### MultiLEIA

![MultiLEIA conversation](../../img/teachers/students/07-multileia.webp)

Each LEIA message carries the name of the character who speaks, Helen (1) and Omar (2) in the example. After one student message one or more characters answer, up to the limit set in the activity. If a character fails to answer, an amber notice says that the round ended early and the conversation continues.

### Supervisor nudge

![Supervisor nudge](../../img/teachers/students/08-supervisor-nudge.webp)

When the supervisor is enabled with nudges, the student may receive a short amber card (1) with a coaching message. It arrives with the LEIA's answer to the next message and can be dismissed. The flags themselves never reach the student.

## Submit a solution

1. Press **Continue to solution** (4 in the chat screenshot above).
2. Write the solution in the editor (1).
3. Check the live preview (2).
4. Press **Send solution** (3).
5. In the **Send your solution?** dialog, press **Send solution**.

The completion screen appears, with the evaluation when **Automatic evaluation** is on.

![Solution editor of the student](../../img/teachers/students/09-solution-editor.webp)

| # | Control | What it does |
|---|---|---|
| 1 | Editor | The solution in the **Solution Format** of the problem. It starts with the **Initial Solution**, or with a sample diagram for Mermaid when there is none. For LEIAs with the code editor widget the code is carried over. |
| 2 | Preview | Live rendering of diagrams, Markdown and HTML, syntax colours for the rest. |
| 3 | **Send solution** | Asks for confirmation, then submits. |
| 4 | Timer | The same countdown as in the chat. **Notes** is available here too. |

The progress strip is at the top left here too, with **Send solution** as the step in progress.

![Send your solution dialog](../../img/teachers/students/09b-send-solution-dialog.webp)

The **Send your solution?** dialog says "Sending your solution completes this activity", or "Sending your solution completes Stage 1. Stage 2 comes next." when another stage follows. **Send solution** (1) submits, **Cancel** (2) returns to the editor.

### When the time runs out

The timer counts for each stage, from the moment the stage was opened.

- In the chat, the stage ends and the completion screen says "Time is up. This stage has ended."
- In the editor, what the student has written is submitted as it is and the completion screen says "Time is up. Your current solution was submitted automatically."

### Finish without a solution

1. Press **Finish Stage 1** (4 in the chat screenshot above).
2. On the completion screen, press **Back to home**, or **Open feedback form** if it appears.

## After submitting

The chat or the editor is replaced by a completion screen. Its title is **Activity complete** after the last stage, with the line "Thank you for completing the activity", and **Stage 1 completed** when another stage follows.

![Completion screen with the evaluation](../../img/teachers/students/10-evaluation.webp)

| # | Item | What it is |
|---|---|---|
| 1 | Notice | "Your solution was submitted", or one of the two time messages above. |
| 2 | **Evaluation** | The automatic evaluation, when **Automatic evaluation** and **Show solution & evaluation** are on. If it fails to load, **Retry evaluation** asks again. |
| 3 | Conversation viewer link | A link to a read-only view of the conversation, valid for one year, with a **Copy link** button. Students can keep it or hand it in. It appears after the last stage only. |
| 4 | **Review your solution and the reference** | Opens the editor in read-only form with the reference **Problem Solution** next to **Your Solution**. **Back to completion** returns. When **Show solution & evaluation** is off the button reads **Review your solution** and the reference is not shown. |
| | **Open feedback form** | Opens the questionnaire. Shown after the last stage, only when the replication has an **External form URL**. |
| 5 | **Back to home** | Returns to the login page. Shown after the last stage. |
| | **Continue to Stage 2** | Opens the next stage. Shown instead of **Open feedback form** and **Back to home** when another stage follows. |

A student who reopens the address of a finished chat sees this completion screen again.

![Login refused after finishing](../../img/teachers/students/11-session-completed.webp)

A student who enters the code again after finishing is stopped at the login form with the message "User has already finished this replication. Replication is not repeatable." (1). If the replication is **Repeatable**, entering the code again starts a fresh session instead.

## Activities with several stages

When the [activity has more than one stage](../designer/activities.md#conversation-flow), the student goes through them in order, each with its own stage screen, conversation, optional solution and completion screen.

This video shows an activity with two stages. After a short look at how the teacher set it up, a student finishes stage 1, moves on to stage 2, opens the conversation and the solution of stage 1 from there and completes the activity (2.5 minutes, no sound, the waits for the AI are sped up). It uses the replication `docs-demo-library-two-rounds` and the identifier `docs-demo-nora@example.com`, both made for this documentation.

<video
  controls
  muted
  playsInline
  preload="metadata"
  width="100%"
  poster={require('../../img/teachers/activities/two-stages-poster.webp').default}
  aria-label="Video: a student goes through an activity with two stages and looks back at the first one">
  <source src={require('../../img/teachers/activities/two-stages.mp4').default} type="video/mp4" />
  Your browser cannot play this video. Follow the steps below.
</video>

1. The student finishes Stage 1 and reads its completion screen, **Stage 1 completed**, "Stage 2 is next".
2. The student presses **Continue to Stage 2**.
3. The stage screen of Stage 2 opens with the line "Stage 1 is complete. You're about to start a new task."
4. The student presses **Start Stage 2** and works as before.

![Stage 1 completed screen](../../img/teachers/students/12-stage-completed.webp)

The completion screen of a stage that is not the last one shows every stage in the progress strip (1), the notice (2), the evaluation (3), the review button (4) and **Continue to Stage 2** (5).

The timer starts again in every stage. A student who leaves between two stages and joins again with the same email is taken to the next stage.

### Looking back at the previous stage

You decide in the replication whether students can look back, with the [Previous stage buttons](leia-settings.md#previous-stage-buttons) of each LEIA. When they are on, the stage screen announces them and the buttons appear at the top of the chat, of the editor, or of both.

| Button | What it opens |
|---|---|
| **Conversation** (1) | A floating panel (3) with the messages of the earlier stage, read only. When that stage was a transcription behind an external link, the panel says "Stage 1 used an external transcription" and offers **Open Transcription**. |
| **Submitted solution** (2) | A floating panel (4) with what the student sent in the earlier stage, drawn when it is a diagram, and a button to copy it. It says "No solution was submitted in Stage 1" when there was none. |

![Previous stage panels in the chat of stage 2](../../img/teachers/students/13-previous-stage-panels.webp)

Both panels can be dragged and closed, and stay open while the student writes.

## What students never see

- The **Details**, **Solution** and **Evaluation Prompt** of the problem, except the solution after submitting.
- The supervisor flags.
- The infographic with the solution.
- Other students' sessions.
