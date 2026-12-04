---
sidebar_position: 1
tags:
  - teachers
  - designer
  - tutorial
  - ai-assistant
keywords:
  - LEIA
  - create LEIA
  - AI assistant
  - design
  - draft
  - review
  - labels
  - finish
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# Create a LEIA with the AI assistant

:::info Who can do this
The **advanced** and **admin** roles. For an instructor the assistant can write the persona and the problem and reuse a behaviour of the library, but it cannot write a new behaviour, because instructors cannot create behaviours. Instructors should use the [quick start](../../tutorials/create-leia/index.md) instead.
:::

:::info Start from a featured LEIA
If you want a new exercise similar to one that already exists, start from a [featured LEIA](../../featured-leias/index.md) with **Design from this**. The tutorial [Your own LEIA from a featured one](../../tutorials/create-from-featured.md) shows every step.
:::

This page follows the creation of a complete LEIA from a one-paragraph description, and explains every control of the design screen on the way. The example is a requirements interview with Helen Park, the manager of a small university library. Expect fifteen minutes the first time.

This video shows the same example from start to finish. It goes through the brief, the two proposals of the assistant and **Apply changes**, a short [test chat](#test-before-saving), the names in **Review** and **Finish LEIA** (under 2.5 minutes, no sound, the waits for the AI are sped up). Its names start with `docs-demo-` because it was made for this documentation. The account already had a persona called Helen Park, so the assistant reuses it.

<video
  controls
  muted
  playsInline
  preload="metadata"
  width="100%"
  poster={require('../../img/teachers/create-leia/create-leia-poster.webp').default}
  aria-label="Video: creating a LEIA with the AI assistant, testing it and finishing it">
  <source src={require('../../img/teachers/create-leia/create-leia.mp4').default} type="video/mp4" />
  Your browser cannot play this video. Follow the steps below.
</video>

## Before you start

- You need an **OpenAI** key, yours or a system key. The assistant and the supervisor only work with OpenAI. See [API keys and models](../api-keys.md).
- Decide the scenario in one paragraph. Who the character is, what the student must obtain, what the student must deliver and in which format.
- Optionally prepare a PDF with a past exercise. The assistant reads it and builds the LEIA from it.

## Step 1, the workspace

Press **Design** in the sidebar or **New LEIA** in the library.

![Empty design screen](../../img/teachers/create-leia/01-step1-empty.webp)

| # | Area | What it is for |
|---|---|---|
| 1 | Step indicator | **1 New LEIA** is where you build. **2 Review** is where you name and finish. |
| 2 | **Activity setup** | The widgets of the problem. It stays empty until a problem exists. See [Code editor widget](widgets.md). |
| 3 | **AI Assistant** | The chat where you describe what you want. The assistant proposes the persona, the behaviour and the problem, and you approve them. |
| 4 | **Workbench preview** | A summary of the LEIA being built. Click a card to edit that component. The **Test LEIA** button lives here. |
| 5 | **Design menu** | The three dots. **Assistant settings** chooses the model and key the assistant uses. Administrators also find **Components** here, a manual picker of existing personas, problems and behaviours. |
| 6 | **Drafts** | Your saved drafts. The number counts them. |
| 7 | **Review LEIA** | Goes to step 2. Enabled once the three components exist and combine without errors. |
| 8 | **Go back** | Leaves the screen. If you have unsaved work it asks whether to keep a draft. |

### Assistant settings

1. Press the three dots of the **Design menu** (5 in the workspace above).
2. Choose the **Model** (1).
3. Choose the **API Key** (2).
4. Click outside the menu to close it.

If the list of keys is empty, add an OpenAI key first. See [API keys and models](../api-keys.md).

![Assistant settings](../../img/teachers/create-leia/02-assistant-settings.webp)

| # | Field | What it does |
|---|---|---|
| 1 | **Model** | The OpenAI model that writes the components. |
| 2 | **API Key** | The OpenAI key that pays for it. System keys appear here too. |

Changing either value starts a new assistant conversation on the server. The settings are remembered with the draft.

## Describe the activity

1. If you have a past exercise, press **Attach a PDF** (1) and choose the file.
2. Type your brief in the message box (2). Name the character, the goal of the student, the deliverable and its format.
3. Press **Send message** (3).

The assistant searches the library and prepares a proposal.

![Assistant prompt](../../img/teachers/create-leia/03-assistant-prompt.webp)

| # | Control | What it does |
|---|---|---|
| 1 | **Attach a PDF** | Attaches one or more PDF files, up to 10 MB each. Other formats are refused. The attached files show as chips above the box. |
| 2 | Message box | Your brief. Enter sends, Shift+Enter adds a line. |
| 3 | **Send message** | Sends the brief. |

The brief used in this example was

> Create a requirements-elicitation activity about a library booking system. The persona is Helen Park, the manager of a small university library. She wants a web application so students can book study rooms and borrow books. Students must interview Helen to discover the requirements and deliver a UML class diagram in Mermaid syntax as their solution.

A good brief names the character, the goal of the student, the deliverable and its format. The assistant does the rest. It searches the library first and reuses a persona, a behaviour or a problem that already fits, writes what is missing and suggests a title.

## Review what the assistant proposes

The assistant never changes your draft by itself. When it has finished, a **Proposed draft changes** card appears in the chat and waits for your decision.

1. Read the rows of the card, one for each component, for example **Create Problem**, **Create Behaviour** and **Reuse Persona**, plus a **LEIA title** row.
2. Click the name of a field under a row to read its text.
3. Press **Apply changes** (6 in the card below). The line "Applied the proposed changes to the draft" appears and the preview fills in.
4. If a card of the preview still reads "Waiting for the assistant to create this component", ask for that component in a new message, for example "Add the persona Helen Park", and apply the card that follows. The first proposal often brings the problem and the behaviour and leaves the persona for a second message.
5. Check that the chip of the preview reads **Ready to test** (2).
6. Change the title (3) if you do not like the suggestion.

**Test LEIA** (5) and **Review LEIA** (6) are now enabled.

![Proposed draft changes card](../../img/teachers/create-leia/11-proposal-card.webp)

| # | Part of the card | Meaning |
|---|---|---|
| 1 | Row title | The action and the component. **Create** writes a new component, **Replace** writes a new one in place of the current one, **Edit** changes some fields of the current one and **Reuse** takes one from the library as it is. The component is **Problem**, **Behaviour**, **Persona** or **Rubric**. |
| 2 | Names | The name of the component. A crossed-out name followed by an arrow is the component being replaced. A version such as `(v1.0.0)` marks a component reused from the library. |
| 3 | Fields | Each new or changed field opens when you click it. A new component shows **Proposed**, an edited one shows **Before** and **After**. Instructions added at the end of a behaviour are listed with a plus sign. |
| 4 | **Discard** | Drops the proposal. The draft stays as it was. |
| 5 | **Ask for changes** | Moves the cursor to the message box, which now reads "What should change in the proposal?". Type what to change and send it to get a new card. |
| 6 | **Apply changes** | Writes the proposal into the draft. |

If you edit the draft by hand while a card is waiting, the card is replaced by "The draft changed. Send a new message to request an updated proposal".

![Assistant finished](../../img/teachers/create-leia/04-step1-ready.webp)

| # | Item | Meaning |
|---|---|---|
| 1 | Assistant chat | The conversation, where the **Proposed draft changes** card appears and, once you apply it, the line "Applied the proposed changes to the draft". |
| 2 | **Ready to test** | The chip in the preview turns from **Draft** to **Ready to test** when the three components combine without errors. |
| 3 | Title | The title suggested by the assistant. Edit it freely. Once you type your own title the assistant only changes it when you ask. |
| 4 | **Add widget** | Appears in **Activity setup** as soon as a problem exists. |
| 5 | **Test LEIA** | Starts a test conversation. The draft is saved first. |
| 6 | **Review LEIA** | Goes to step 2. |

:::info The problem and the behaviour share a process
A behaviour must have the same **Process** as its problem. When the assistant proposes a problem with another process, the card also proposes a behaviour and says "The proposed Problem uses a different process. It needs a compatible Behaviour". If **Apply changes** answers "The Problem and Behaviour use different processes. Ask for a proposal with a compatible Behaviour", send exactly that request. Your current behaviour is never removed.
:::

### The preview panel

![Preview panel](../../img/teachers/create-leia/05-preview-panel.webp)

| # | Item | What it does |
|---|---|---|
| 1 | Status chip | **Draft** or **Ready to test**. It reads **Workbench only** when the LEIA uses the output of a previous stage, which the Designer cannot test. See [Use the output of an earlier stage](activities.md#use-the-output-of-an-earlier-stage). |
| 2 | Title | The name proposed for the LEIA. You confirm or change it in step 2. |
| 3 | **Persona** card | Full name, personality and description. Click to open the persona editor. |
| 4 | **Behaviour** card | Role, process and description. Click to open the behaviour editor. |
| 5 | **Problem** card | Solution format, number of widgets, description and details. Click to open the problem editor. |
| 6 | **Test LEIA** | Opens the test chat with the current components. Disabled when the chip reads **Workbench only**. |

Under the cards, **Add evaluation rubric (optional)** adds a rubric to the LEIA. See [Evaluation rubrics](rubrics.md).

Every field of the three editors is explained in [Persona, Problem and Behaviour fields](components-reference.md). If a component cannot be combined with the others, a red message under the title explains why, for example a constraint of the problem that the behaviour does not satisfy.

## Refine with the assistant or by hand

You can keep talking to the assistant. "Make Helen more reluctant to give details", "add a non-functional requirement about accessibility", "change the solution format to plain text". Each request produces a new **Proposed draft changes** card for the component concerned, and the preview updates when you press **Apply changes**.

You can also click a card and edit the fields yourself. Edited components are marked as new, so a new persona, problem or behaviour is created when you finish, even if the assistant reused an existing one. When the assistant edits a component that came from the library, it works on a copy named after the original with `-copy` at the end, and the original stays as it was.

This video loads a LEIA with **Design from this**, asks the assistant to make the character more reluctant to give details, applies the edit it proposes for the behaviour, edits the persona by hand and then leaves with **Discard and leave**, so nothing is saved (under a minute, no sound, the wait for the AI is sped up). The LEIA is `docs-demo-library-booking-system`, made for this documentation.

<video
  controls
  muted
  playsInline
  preload="metadata"
  width="100%"
  poster={require('../../img/teachers/create-leia/refine-poster.webp').default}
  aria-label="Video: asking the AI assistant for a change and editing the persona by hand">
  <source src={require('../../img/teachers/create-leia/refine.mp4').default} type="video/mp4" />
  Your browser cannot play this video. Follow the steps below.
</video>

### Ask the assistant for a change

1. Type the request in the message box, for example "Make Helen more reluctant to give details".
2. Press **Send message**.
3. Read the **Proposed draft changes** card. An **Edit** row lists the changed fields with **Before** and **After**.
4. Press **Apply changes** and check the card of that component in the preview.

### Edit a component by hand

1. Click the **Persona**, **Behaviour** or **Problem** card of the preview. The editor opens.
2. Change the fields. Each one is explained in [Persona, Problem and Behaviour fields](components-reference.md).
3. Press **Save**.

The card shows the change.

## Test before saving

1. Press **Test LEIA** (6 in the preview panel above). The draft is saved and the chat opens with your components.
2. Talk to the LEIA.
3. Press **Continue Configuration** to come back.

See [Test a LEIA](test-leia.md).

## Drafts and autosave

Everything you do on this screen is saved as a draft on the server about one second after each change. The draft holds the components, the names, the labels, the assistant conversation, its settings and the supervisor settings.

This video saves a draft, reopens it from **Continue drafts** and deletes it, then deletes a draft left over after **Finish LEIA** (just over a minute, no sound). The drafts belong to the demo account and start with `docs-demo-`.

<video
  controls
  muted
  playsInline
  preload="metadata"
  width="100%"
  poster={require('../../img/teachers/create-leia/drafts-poster.webp').default}
  aria-label="Video: saving a LEIA draft, resuming it and deleting drafts">
  <source src={require('../../img/teachers/create-leia/drafts.mp4').default} type="video/mp4" />
  Your browser cannot play this video. Follow the steps below.
</video>

### Leave and keep your work

1. Press **Go back** (8 in the workspace above).
2. Press **Save draft and leave** (3).

The library opens. Your draft waits in **Continue drafts**.

![Keep this LEIA draft dialog](../../img/teachers/create-leia/06-keep-draft-dialog.webp)

When you press **Go back** the dialog **Keep this LEIA draft?** offers three choices.

| # | Button | What it does |
|---|---|---|
| 1 | **Discard and leave** | Deletes the draft and returns to the library. Use it when you only looked around. |
| 2 | **Continue editing** | Stays on the screen. |
| 3 | **Save draft and leave** | Saves and returns to the library. |

Closing the browser tab shows the browser's own "leave page" warning. The draft is already saved, so leaving is safe.

### Resume a draft

1. Open **Continue drafts** in the sidebar.
2. Find the draft card (1).
3. Press **Continue** (2).

The design screen opens exactly where you left it.

### Delete a draft

1. Open **Continue drafts** in the sidebar.
2. Press the delete icon (3) of the draft.
3. Press **Delete** in the **Delete draft?** dialog.

The card disappears from the list.

![Drafts page](../../img/teachers/create-leia/07-drafts-page.webp)

The **Continue drafts** page lists every draft.

| # | Item | What it does |
|---|---|---|
| 1 | Draft card | Title, last update, the step you were in (**New LEIA** or **Review**), the components already created and the number of assistant messages saved. |
| 2 | **Continue** | Reopens the design screen exactly where you left it. |
| 3 | Delete | Removes the draft after a confirmation. |
| 4 | **New LEIA** | Starts a fresh LEIA. |
| 5 | Refresh | Reloads the list. |

The **Drafts** button of the design screen opens the same list in a dialog, with **Continue** and **Delete** on each entry. Deleting the draft you are editing clears the workspace.

## Step 2, review and finish

1. Press **Review LEIA** (7 in the workspace above).
2. Type the **New LEIA name** (1). It must be unique.
3. Pick **Labels** (2), or type a new name and press Enter.
4. If you want a supervisor, turn on **Enabled** (4) and fill in its settings. See [The supervisor](supervisor.md).
5. Check the **Behaviour name** (5), the **Problem name** (6) and the **Persona name** (7).
6. Open the **Component code** (8) for a last look if you wish.
7. Press **Finish LEIA** (10).

The success dialog opens. If an error appears instead, read it, press **Previous** (9), correct that field and press **Finish LEIA** again. "Name already exists" means you must change that name. The server also refuses an empty **Evaluation Prompt** and an empty **Tooltip**.

![Review step](../../img/teachers/create-leia/08-step2-review.webp)

| # | Field | What it does |
|---|---|---|
| 1 | **New LEIA name** | The name of the LEIA in the library. It must be unique. The screenshot shows another LEIA of this guide, `docs-demo-secret-word`. |
| 2 | **Labels** | Pick existing labels or type a new name and press Enter. A new label opens a small dialog with its colours and is created when you finish. |
| 3 | **Supervisor (AI background monitor)** | The second AI that watches the conversation. Off by default. See [The supervisor](supervisor.md). |
| 4 | **Enabled** | Turns the supervisor on and reveals its settings. |
| 5 | **Behaviour name** | The name of the behaviour component. Prefilled by the assistant. |
| 6 | **Problem name** | The name of the problem component. |
| 7 | **Persona name** | The name of the persona component. |
| 8 | **Component code** | A read-only JSON preview of each component, for a last check. |
| 9 | **Previous** | Back to step 1. |
| 10 | **Finish LEIA** | Creates everything. |

Administrators see two more controls, a **LEIA visibility** selector that makes the LEIA public and a **Visibility** selector on each component.

![Code preview expanded](../../img/teachers/create-leia/09-code-preview.webp)

The **Code preview** accordion of each component shows the exact JSON that will be saved.

### What Finish does

1. Checks that the LEIA name and the names of new components do not exist yet. "Name already exists" means you must change that name.
2. Creates the pending labels.
3. Creates every component that is new or edited. Unchanged components taken from the library are reused.
4. Creates the LEIA with version 1.0.0 and the supervisor settings if enabled.

:::caution If Finish fails with "Failed to create problem resource"
The server refuses a problem whose **Evaluation Prompt** is empty text, and the assistant can leave it empty. Go back to step 1, open the problem, write at least one line in **Evaluation Prompt**, save and finish again. An empty **Tooltip** has the same effect on the behaviour, with "Failed to create behaviour resource". An empty **Initial Solution** is accepted. Your work is kept in the draft.
:::

### Open the new LEIA to students

1. Press **Quick Replication** (3) in the success dialog.
2. Go to the new tab, where the replication opens.
3. Configure it. See [Replication settings](../workbench/replication-settings.md).

![Success dialog](../../img/teachers/create-leia/10-success-dialog.webp)

| # | Button | What it does |
|---|---|---|
| 1 | **Go to LEIAs** | Returns to the library. |
| 2 | **Add to Activity** | Adds the new LEIA to an unpublished activity, or to a new one. See [Activities](activities.md). |
| 3 | **Quick Replication** | Creates an activity and a Workbench replication with the new LEIA and opens the replication in a new tab. |

Instructors only see **Go to LEIAs**.

## What to do next

- Test the LEIA from the library with the model your students will use. See [Test a LEIA](test-leia.md).
- Put it in an activity and press **Replicate**, or use **Quick replication** in the library. See [Activities](activities.md#replicate-an-activity).
- Open the Workbench and create a replication. See [Workbench overview](../workbench/index.md).
- To type the persona, the behaviour and the problem yourself instead of asking the assistant, administrators can follow [A LEIA by hand, without the assistant](../../tutorials/create-from-scratch.md).
