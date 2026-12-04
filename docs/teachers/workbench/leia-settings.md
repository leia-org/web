---
sidebar_position: 2
tags:
  - teachers
  - workbench
  - replication
  - model
  - voice
keywords:
  - LEIA
  - runner
  - model
  - API key
  - audio mode
  - Luke
  - realtime
  - voice
  - automatic evaluation
  - infographic
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# LEIA settings in a replication

:::info Who can do this
The owner of the replication, administrators and anyone with its share link.
:::

The **LEIAs** section of a replication lists every LEIA of the activity under the stage it belongs to, **Stage 1 · name**, **Stage 2 · name** and so on. Each one has its own page with the switches that decide what the student does at the end, which model plays the character and whether the student talks or types. Changes in the **Conversation** block, in the **Previous stage buttons** and in the infographic options are saved at once. Changes in the **Runner** block need the **Save** button.

This video creates a replication, opens each of its LEIAs in **LEIAs**, chooses the model in the **Runner** block and saves it (just under 1.5 minutes, no sound). It uses `docs-demo-requirements-interviews`, an activity made for this documentation.

<video
  controls
  muted
  playsInline
  preload="metadata"
  width="100%"
  poster={require('../../img/teachers/workbench/create-replication-poster.webp').default}
  aria-label="Video: creating a replication in the Workbench and configuring its LEIAs and switches">
  <source src={require('../../img/teachers/workbench/create-replication.mp4').default} type="video/mp4" />
  Your browser cannot play this video. Follow the steps below.
</video>

## The LEIA page

### Ask for a solution and grade it

1. Choose **LEIAs** in the sub-menu of the replication and open the LEIA.
2. Turn on **Ask for student solution** (4).
3. Set **Automatic evaluation** (5) to **Classic** or **Rubric** if the language model should grade it.
4. Leave **Show solution & evaluation** (6) on if students should read the result.

The three settings are saved at once.

### Offer the infographic

1. Turn on **Show during exercise** (7). It is disabled when the LEIA has no infographic. To generate one, see [Regenerate the images](../designer/index.md#regenerate-the-images).
2. Press **View solution** (8) to read the version with the solution, which is for you only.

Students get a **Guidance** button in the chat.

### Try the activity as a student

1. Press **Test activity**, at the top of the page next to **Stage 1 of 1**. If the runner block has unsaved changes you are asked to save first.
2. Work in the new tab as a student would, from the first stage to the last.

The run never appears in the results.

![LEIA card in a replication](../../img/teachers/leia-settings/01-leia-card.webp)

| # | Control | What it does |
|---|---|---|
| 1 | **View content** | Opens a drawer with the persona, the behaviour and the problem of the LEIA, and a **Raw JSON** tab. |
| 2 | **Test activity** | Starts the whole activity for you in a new tab, from its first stage. Test runs never appear in the results, unlike sessions started with the **Demo / test link** of the replication. If the runner block has unsaved changes you are asked to save first. |
| 3 | **Mode** and **Sessions** | The mode of the LEIA in the activity (**standard** or **transcription**) and how many sessions it has run. |
| 4 | **Ask for student solution** | When on, the student's main button becomes **Continue to solution** and the stage ends with a submission. When off, the student simply presses **Finish Stage 1**. The switch is locked on when a later stage uses the solution of this one, or when the rubric of the LEIA needs the solution. |
| 5 | **Automatic evaluation** | **Off**, **Classic** or **Rubric**. **Classic** grades the submission against the problem's solution. **Rubric** grades with the [rubric](../designer/rubrics.md) of the LEIA, and grades the conversation alone when no solution is asked for. An option is disabled when the LEIA has no reference solution or no rubric. |
| 6 | **Show solution & evaluation** | Whether the student sees the evaluation and the reference solution after submitting. It reads **Show evaluation** with a rubric and no solution. |
| 7 | **Show during exercise** | Lets the student open the student infographic from a **Guidance** button in the chat. Disabled when the LEIA has no infographic. |
| 8 | **Instructor solution** | **View solution** opens the infographic with the solution, for you only. |

The infographics are generated in the Designer, from the **View** dialog of the library. When they are missing the page says "No infographic is available for this LEIA. Open it in Designer and generate the infographic assets before configuring them here."

In a MultiLEIA stage a banner **MultiLEIA activity** summarises the flow: the preferred first speaker, the shared problem and the number of messages per round. The solution, the evaluation and the previous stage buttons are managed on the LEIA with the shared problem, and the pages of the other LEIAs say so. **Test activity** starts the conversation with every LEIA of the stage at once.

### Previous stage buttons

From the second stage on, the page of a LEIA has a block **Stage 2 · Previous stage buttons**. It decides whether the students of that stage can look back at an earlier one. See [Looking back at the previous stage](students.md#looking-back-at-the-previous-stage) for what they get.

1. Choose the **Source stage** (1).
2. Set the **Conversation button** (2) to **Off**, **Chat**, **Editor** or **Chat & Editor**.
3. Set the **Submitted solution button** (3) in the same way.

Each change is saved at once.

![Previous stage buttons of a LEIA in stage 2](../../img/teachers/leia-settings/03-previous-stage-buttons.webp)

| Control | What it does |
|---|---|
| **Source stage** | The earlier stage both buttons read from. A stage that asks for no solution is marked "(no student solution)". |
| **Conversation button** | Where students get a **Conversation** button that shows their conversation of the source stage: nowhere, in the chat, in the solution editor or in both. |
| **Submitted solution button** | The same choice for the **Submitted solution** button, which shows what they sent in the source stage. It needs **Ask for student solution** on in the source stage. |

**Editor** only has an effect when **Ask for student solution** is on for this LEIA, because the editor is not shown otherwise.

When a stage has several LEIAs under **Single LEIA assignment**, the buttons are set for each LEIA, so you can give them to some students and not to others. A table **Stage 2 variability** compares the LEIAs of the stage, and **Apply current to all in Stage 2** copies the settings of the open LEIA to the rest.

## Runner

1. Choose **LEIAs** in the sub-menu of the replication and open the LEIA.
2. Choose the **Model** (1). If the list is empty, press **Manage Keys** and add a key for that provider.
3. If the **API key** selector appears, choose the key that pays for it.
4. Leave **Audio mode** (2) on **None** for a written chat, or see [Voice](#voice).
5. Press **Save** (6).

The LEIA is ready for activation. To discard the changes before saving, press **Reset** (7).

![Runner block](../../img/teachers/leia-settings/02-runner.webp)

| # | Control | What it does |
|---|---|---|
| 1 | **Model** | The language model that plays this LEIA. The list only contains models of providers for which you have an active key. The icon shows the provider. A model that is no longer available is marked and must be replaced. |
| 2 | **Audio mode** | **None** for a written chat, **Legacy (OpenAI Realtime)** or **Luke** for a spoken conversation. See [Voice](#voice). |
| 3 | **Hide audio transcription** | In voice modes, hides the text of the conversation from the student. The transcript is still saved for you. |
| 4 | **Luke provider** | The engine of the Luke mode, **OpenAI** or **Gemini**. |
| 5 | **Luke voice** | The voice, with a play button to hear a sample. The voices are filtered by the pronouns of the persona. |
| 6 | **Save** | Writes the runner block. "Please select a valid model and API key" means a field is missing. |
| 7 | **Reset** | Discards the unsaved changes. |

An **API key** selector appears under **Model** when more than one of your keys fits the chosen model. Otherwise the only compatible key is used, which is the case in the screenshot. The default key is marked **(Default)**. Next to **Model** two links appear, **Dashboard** when the key has a management URL and **Manage Keys**, which opens the API keys page.

When the activity has widgets the block warns "This activity uses widgets, so its tool functions require a tool-capable provider. Currently, only OpenAI models are available." and the model list shrinks accordingly.

If you leave the page with unsaved runner changes, or press **Test activity** or the **Active** switch, a dialog **Unsaved Changes** asks whether to save first. If a saved model disappears from the catalogue, a dialog **Model not available** lists the LEIAs to fix.

### Replace a model that is no longer available

1. Read the list of LEIAs in the **Model not available** dialog.
2. Open each LEIA and choose another **Model** (1 in the runner block above).
3. Press **Save** (6 in the runner block above).

## Voice

The numbers refer to the screenshot of the [Runner](#runner) block.

1. Choose **LEIAs** in the sub-menu of the replication and open the LEIA.
2. Set **Audio mode** (2) to **Luke** or **Legacy (OpenAI Realtime)**.
3. With **Luke**, choose the **Luke provider** (4) and the **Luke voice** (5). The play button lets you hear a sample.
4. With **Legacy (OpenAI Realtime)**, choose the **Realtime voice**. **Show all voices** lifts the filter.
5. To hide the text of the conversation from the student, turn on **Hide audio transcription** (3).
6. Press **Save** (6).
7. Press **Test activity** and allow the microphone to hear the result.

| Mode | Engine | Voices | Notes |
|---|---|---|---|
| **Legacy (OpenAI Realtime)** | OpenAI Realtime over WebRTC | Alloy, Coral, Marin, Sage, Shimmer, Ash, Ballad, Cedar, Echo, Verse. The list follows the persona's pronouns, **Show all voices** lifts the filter. | The student gets a floating card with a mute button and a visualiser. Widgets are not available. |
| **Luke** | OpenAI or Gemini, chosen with **Luke provider** | OpenAI voices alloy, ash, ballad, coral, echo, sage, shimmer, verse. Gemini voices Puck, Charon, Kore, Fenrir, Aoede. | A full-screen view with the avatar, a mute button and a transcript panel. Widgets stay available. |

Voice conversations use the platform's own provider keys, not yours. The persona answers in the language of the replication. Voice is not available in MultiLEIA activities.

## Which model to choose

- The model used while you tested the LEIA in the Designer is the safest choice. Behaviours tuned for one model can behave differently on another.
- Only OpenAI models can use the code editor widget and the supervisor.
- Small, fast models keep the conversation lively. Reserve larger models for LEIAs that must reason about a complex solution.
- A replication cannot be activated while any LEIA lacks a model or a key.
