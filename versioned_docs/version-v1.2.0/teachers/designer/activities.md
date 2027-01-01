---
sidebar_position: 6
tags:
  - teachers
  - designer
  - activities
  - multi-leia
keywords:
  - LEIA
  - activity
  - experiment
  - stage
  - publish
  - replicate
  - transcription
  - MultiLEIA
  - orchestration
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# Activities

:::info Who can do this
The **advanced** and **admin** roles. The **Activities** entry of the sidebar is hidden for instructors. Only administrators can **Publish** an activity. Advanced users replicate their own activities without publishing them.
:::

An activity is the unit the Workbench runs. It groups one or more LEIAs in one or more stages, and decides in each stage whether students get one LEIA each or talk to all of them at once. The Workbench creates replications from it, and there it is called an experiment.

The simplest activity has one LEIA. You get one for free with **Quick replication** in the library or with **Quick Replication** in the success dialog of the design screen. This page is for the cases where you want to prepare the activity yourself.

This video creates an activity, adds two LEIAs from the library and shows its stage and the mode of each LEIA (1.5 minutes, no sound). It was recorded with `demo-assistant@leia.com`, an advanced account made for this documentation, so the activity is not published.

<video
  controls
  muted
  playsInline
  preload="metadata"
  width="100%"
  poster={require('../../img/teachers/activities/create-activity-poster.webp').default}
  aria-label="Video: creating an activity and adding two LEIAs to it from the library">
  <source src={require('../../img/teachers/activities/create-activity.mp4').default} type="video/mp4" />
  Your browser cannot play this video. Follow the steps below.
</video>

## The activities page

Open **Activities** in the sidebar. The page lists your own activities and every published activity of other users. Nobody sees the unpublished activities of other users. On [designer.leia.ovh](https://designer.leia.ovh) the published ones are the demo activities of the [featured LEIAs](../../featured-leias/index.md), in text and in voice. The names of the voice ones end in `-voice`.

### Create an activity

1. Press **New Activity** (1).
2. Type the **Activity Name** in the **Create New Activity** dialog.
3. Press **Create Activity**.

The empty activity appears at the end of the list, with one stage. Names are unique across all users: `An item with the name "..." already exists` means you must choose another one.

### Remove a LEIA from an activity

1. Press the arrow (7) of the activity to expand it.
2. Press **Delete LEIA** (11) on the LEIA. It happens at once, without confirmation.

The LEIA disappears from the activity and stays in the library. If it leaves a MultiLEIA stage with a single LEIA, that stage goes back to **Single LEIA assignment**.

### Delete an activity

1. Find the activity in the list. The search box (2) and **Ownership** (3) help if you have many.
2. Press **Delete** (5). It happens at once, without confirmation.

The activity disappears from the list.

![Activities page](../../img/teachers/activities/01-activities-list.webp)

| # | Control | What it does |
|---|---|---|
| 1 | **New Activity** | Asks for a name and creates an empty activity with one stage. Names are unique across all users. |
| 2 | Search | Filters the activities by name. The page loads more activities as you scroll down. |
| 3 | **Ownership** | **All available activities** shows yours and every published activity of other users. **My activities** shows only yours. |
| 4 | LEIA count | How many LEIAs the activity holds. A **Published** chip appears next to it once the activity is published, and a **MultiLEIA** chip when one of its stages is a MultiLEIA conversation. |
| 5 | **Delete** | Deletes the activity immediately, without confirmation. Only on your own unpublished activities. |
| 6 | **Replicate** | Opens the activity in the Workbench to create a replication, published or not. It is disabled, with the reason in its tooltip, while the activity is not ready. See [Replicate an activity](#replicate-an-activity). |
| 7 | Arrow | Expands or collapses the activity to show its stages and its LEIAs. |
| 8 | **Stage** | The stage the LEIA belongs to. |
| 9 | Eye | Opens the read-only view of the LEIA. |
| 10 | **Mode** | **standard** or **transcription**. See [Mode](#mode). |
| 11 | **Delete LEIA** | Removes the LEIA from the activity, without confirmation. Only before publishing. |

Administrators also see a **Publish** button on their own unpublished activities. See [Publish an activity](#publish-an-activity).

## Add LEIAs

There is no add button inside the activity. LEIAs come from the library and from the design screen.

1. In the LEIA library, move the mouse over a row and press **Add to activity**. After finishing a LEIA you can press **Add to Activity** in the success dialog instead.
2. Choose an activity in **Select an Activity** (1), or type a new name to create one on the spot.
3. Choose the **Stage** (2). With a single stage it is already selected.
4. Press **Add to Activity** (3).
5. Repeat for each LEIA of the activity.

Open **Activities** and expand the activity to see its LEIAs. From the success dialog of the design screen, the Designer opens **Activities** for you.

![Add to activity dialog](../../img/teachers/activities/02-add-to-activity.webp)

| # | Control | What it does |
|---|---|---|
| 1 | **Select an Activity** | Lists your unpublished activities. Type a new name to create an activity on the spot, the dialog says "New activity “...” will be created on confirm". |
| 2 | **Stage** | The stage that receives the LEIA. It lists the saved stages of the activity. |
| 3 | **Add to Activity** | Adds the LEIA. |

A LEIA cannot change stage. To move it, remove it from the activity and add it again with the other stage.

## Each LEIA inside the activity

Expand the activity to see its LEIAs. Each one has its **Stage** chip, the eye icon, the **Mode** selector and, before publishing, the **Delete LEIA** button described above.

### Mode

| Mode | Meaning |
|---|---|
| **standard** | The student talks to the LEIA. |
| **transcription** | The student reads a prepared conversation and cannot write. Good for analysis tasks such as "find the requirements in this interview". |

**transcription** is disabled, with a tooltip that says why, in a MultiLEIA stage and for a LEIA that uses the output of an earlier stage.

A LEIA in transcription mode can sit in a stage whose conversation a later stage uses, as long as its transcript is stored as chat messages. Until it is, the LEIA shows "Add transcription chat messages because Stage 2 uses this stage's conversation". An external link is not enough there, because the later stage needs the text.

### Transcription mode

Expand the activity and set the **Mode** (1) of the LEIA to **transcription**. Then choose one of these four ways to supply the conversation.

**To link an external transcript.**

1. Press **Add Link** (2).
2. Type the **Transcription URL**.
3. Press **Add**.

The chip reads **External Link**.

**To let the platform write it.**

1. Press **Auto Generate** (4). The **Transcription Preview** dialog opens.
2. Read the result.
3. Press **Save Transcription**.

The chip reads **Chat Messages**.

**To write or paste it as JSON.**

1. Press **JSON Edit** (5).
2. Write or paste the messages.
3. Press **Save Changes**.

The chip reads **Chat Messages**.

**To write it by talking to the LEIA.**

1. Press **Generate** (3). The test chat opens.
2. Have the conversation you want students to read.
3. Press **Save Transcription** in the header.

The chip reads **Chat Messages**.

![LEIA in transcription mode](../../img/teachers/activities/03-leia-mode-transcription.webp)

| # | Control | What it does |
|---|---|---|
| 1 | **Mode** | Set to **transcription**. A chip shows whether the transcript is an **External Link** or **Chat Messages**, or warns "No transcription available". |
| 2 | **Add Link** | Stores a URL. Students get an **Open Transcription** button that opens it in a new tab. |
| 3 | **Generate** | Opens the test chat so you write the conversation yourself with the LEIA, then press **Save Transcription**. |
| 4 | **Auto Generate** | Asks the platform to write a whole conversation from the behaviour. A preview opens and **Save Transcription** stores it. |
| 5 | **JSON Edit** | Paste or edit the messages as JSON. Each message has `text`, an ISO `timestamp` and `isLeia` set to true or false. |

Every update replaces the previous transcript, the page warns "Any transcription update overwrites previous data".

**Auto Generate** opens a **Transcription Preview** dialog while the platform writes the conversation. It shows the messages with the character on the left and the student on the right, and two buttons, **Save Transcription** and **Cancel**. The generator writes in Spanish even for an English behaviour, so read the result before saving.

**Generate** opens the test chat with your default API key and its model. When you arrive in the chat, the header gains a **Save Transcription** button. Have the conversation you want students to read, then press it. Without an active key the page says "Configure an API key before generating a transcription", and "No compatible API key and model available to start this transcription chat" when none of your keys fits the LEIA. See [API keys and models](../api-keys.md).

![Saved transcript viewer](../../img/teachers/activities/04-transcription-view.webp)

Once a transcript is stored, the chip turns into **Chat Messages** and the eye icon next to it opens the viewer (1), which lists the messages students will read.

## Conversation flow

An activity is a list of stages, shown under **Activity stages** when you expand it. Students go through the stages in order and move on with **Continue to Stage 2** in the Workbench. See [Activities with several stages](../workbench/students.md#activities-with-several-stages) for what they see. A new activity has one stage, which is all most classes need. Each stage has its own **Conversation mode**.

This video follows an activity with two stages from the Designer to the student. It shows the stages of the activity, the **Previous stage buttons** of its replication, and a student who finishes stage 1, opens the conversation and the solution of stage 1 from stage 2 and completes the activity (2.5 minutes, no sound, the waits for the AI are sped up). It uses `docs-demo-library-two-rounds`, an activity made for this documentation.

<video
  controls
  muted
  playsInline
  preload="metadata"
  width="100%"
  poster={require('../../img/teachers/activities/two-stages-poster.webp').default}
  aria-label="Video: an activity with two stages, from its stages in the Designer to a student who completes both">
  <source src={require('../../img/teachers/activities/two-stages.mp4').default} type="video/mp4" />
  Your browser cannot play this video. Follow the steps below.
</video>

### Add, move or remove stages

1. Expand the activity.
2. Press **Add stage** (9). The new stage goes at the end.
3. Change the order with **Move up** and **Move down** (2). **Remove stage** (3) deletes a stage; it is disabled while the stage has LEIAs and when it is the only one.
4. Press **Save stages** (10).

Nothing is kept until you press **Save stages**. There is no discard button: reload the page to throw your changes away. Save a new stage before adding LEIAs to it, because **Add to activity** only offers saved stages.

### Give each student one LEIA

1. Expand the activity.
2. Set the **Conversation mode** (4) of the stage to **Single LEIA assignment**. It is the default.
3. Press **Save stages** (10) if you changed it.

Each new student receives the LEIA of the stage with the fewest sessions so far.

### Put every LEIA in one conversation

1. Check that the stage has at least two LEIAs, none in transcription mode, and that every behaviour has the same process as the shared problem.
2. Expand the activity.
3. Set the **Conversation mode** (4) of the stage to **MultiLEIA conversation**. The option stays disabled while the stage has fewer than two LEIAs or one in transcription mode.
4. Choose the **Preferred first LEIA** (5).
5. Choose the **Shared problem** (6).
6. Set the **Maximum LEIA messages per round** (7).
7. Write the **Shared task** (8).
8. Press **Save stages** (10).

![Activity stages editor with a MultiLEIA stage](../../img/teachers/activities/05-activity-stages.webp)

| # | Field | What it does |
|---|---|---|
| 1 | Stage number | The position of the stage, followed by the names of its LEIAs, or "No LEIAs assigned". |
| 2 | **Move up** / **Move down** | Change the order of the stages. |
| 3 | **Remove stage** | Deletes the stage. Disabled while it has LEIAs or when it is the only stage. |
| 4 | **Conversation mode** | **Single LEIA assignment** gives each student one LEIA of the stage, chosen to balance the load. **MultiLEIA conversation** puts every LEIA of the stage in the same chat. |
| 5 | **Preferred first LEIA** | In MultiLEIA, the character that opens the conversation by default. |
| 6 | **Shared problem** | In MultiLEIA, the LEIA whose problem every character plays. It supplies the scenario, the solution and the evaluation. Its widgets are ignored. The problems of the other LEIAs are ignored. The list shows LEIA names. |
| 7 | **Maximum LEIA messages per round** | How many LEIA messages may follow one student message, from 1 to 8. The default is 2. An orchestrator decides who speaks and may stop earlier. |
| 8 | **Shared task** | A paragraph every character knows, describing the common scenario and the objective. |
| 9 | **Add stage** | Adds a stage at the end. |
| 10 | **Save stages** | Saves the stages. Enabled only after a change. |

In a MultiLEIA stage, conversation dynamics such as **LEIA Speaks First** and the stopping condition, and the widgets of the problem, are ignored; the editor warns about it when one of the LEIAs uses them. Voice is not available in MultiLEIA replications.

:::tip Several LEIAs without MultiLEIA
With **Single LEIA assignment** and several LEIAs in a stage, each student is given the LEIA with the fewest sessions so far. Use it to spread a class across variants of the same exercise, for example two clients with different requirements.
:::

### Use the output of an earlier stage

A behaviour, or the evaluation prompt of a [rubric](rubrics.md), can quote what happened in an earlier stage.

| Placeholder | What it brings | Selector shown in the stage |
|---|---|---|
| `{{previousStage.outputs.conversation}}` | The conversation of the earlier stage. | **Source of conversation output** |
| `{{previousStage.outputs.submitedSolution}}` | The solution the student submitted there. | **Source of submitted solution output** |
| `{{previousStage.leia.problem.description}}` and the other fields of that problem | The problem the student worked on there: `description`, `details`, `personaBackground`, `solution`, `initialSolution`, `solutionFormat`, `evaluationPrompt` and `process`. | **Source of previous stage problem** |

When a LEIA of stage 2 or later uses one of them, its stage shows the matching selector.

1. Choose the earlier stage the output comes from.
2. Press **Save stages** (10).

A LEIA in the first stage cannot use them: the editor says "Move this stage after its source stage." Saving without a source is allowed, but the activity can then be neither published nor replicated, which is what "Choose an earlier stage before publishing or replicating the activity." means. When the source stage is a transcription without chat messages, the selector says "Add transcription chat messages to Stage 1 before publishing or replicating."

A LEIA that uses these placeholders cannot be tested in the Designer, because there is no earlier stage there. **Test LEIA** is disabled with "Cannot test in Designer because this LEIA references previousStage. Add it to a staged activity and test it in Workbench." Try it with **Test activity** in a replication instead. See [LEIA settings in a replication](../workbench/leia-settings.md#try-the-activity-as-a-student).

## Publish and replicate

### Publish an activity

Only administrators publish, and only their own activities.

1. Expand the activity and check its stages, its LEIAs and their modes. They cannot change afterwards.
2. Press **Publish**. There is no confirmation dialog.

A **Published** chip (1) appears. Every advanced user now finds the activity under **All available activities** and can replicate it.

Publishing needs at least one LEIA in every stage, every LEIA published, a source for every output an earlier stage must supply, and valid MultiLEIA stages. Otherwise the page shows what is missing.

![Published activity](../../img/teachers/activities/06-published-card.webp)

| # | Control | What it does |
|---|---|---|
| 1 | **Published** | The activity is frozen. Its stages, LEIAs, modes and transcripts cannot change any more. |
| 2 | **Replicate** | Opens the activity in the Workbench, where you create a replication. See [Workbench overview](../workbench/index.md). |

:::caution Publishing cannot be undone
There is no confirmation dialog. Check the stages and the LEIAs before pressing **Publish**. To change a published activity, create a new one. A published activity cannot be deleted from the Designer either.
:::

### Replicate an activity

Advanced users do not publish. They replicate their own activities directly, and so can administrators before publishing.

1. Press **Replicate** (6 in the activities page above). The Workbench opens the activity in a new tab, on the **Experiment preview** page.
2. Press **Create Replication**.
3. Type the **Replication Name** and press **Create**. The new replication opens.

See [Create a replication](../workbench/index.md#create-a-replication) for the rest.

The replication is a copy of the activity at that moment: later changes to the activity do not reach it. Replication names are unique across all users and the field starts with the name of the activity. If a replication with that name already exists, as it does after a **Quick replication**, **Create** does nothing visible, so type another name.

**Replicate** is disabled while the activity is not ready, and its tooltip gives the reason. The Workbench runs the same check before it creates the replication.

| Reason shown | What to do |
|---|---|
| "Add at least one LEIA before replicating", "Stage 2 requires at least one LEIA" | Add a LEIA to the activity or to that stage, or remove the empty stage. |
| "Stage 2 requires at least two LEIAs for MultiLEIA" | Add a second LEIA to the stage or set it back to **Single LEIA assignment**. |
| "MultiLEIA currently supports standard text mode only" | Set every LEIA of the MultiLEIA stage to **standard**. |
| "The first stage cannot use previous stage references" | Move the LEIA that uses `{{previousStage…}}` to a later stage. |
| "Select an earlier stage for conversation in stage 2", and the same for submitted solution and problem | Choose the source in the stage and press **Save stages**. See [Use the output of an earlier stage](#use-the-output-of-an-earlier-stage). |
| "Stage 1 requires non-empty transcription chat messages because stage 2 uses its conversation" | Store the transcript of that LEIA as chat messages. |
| "Stage 2 cannot use transcription mode because it uses outputs from an earlier stage" | Set that LEIA to **standard**. |

A LEIA cannot be deleted from the library while it belongs to any activity, published or not. The library says "Cannot delete LEIA: it is being used in N activity/activities." Remove it from those activities first.
