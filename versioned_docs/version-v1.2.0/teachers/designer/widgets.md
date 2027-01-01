---
sidebar_position: 3
tags:
  - teachers
  - designer
  - widgets
  - programming
keywords:
  - LEIA
  - widget
  - code editor
  - tests
  - Python
  - JavaScript
  - tools
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# Code editor widget

:::info Who can do this
Every role that can edit a problem can add widgets. Widgets only run on OpenAI models, because LEIA uses tool calls to read, edit and test the code.
:::

A widget is an extra panel mounted next to the chat. The platform currently offers one widget, the **Editor**, a code editor shared between the student and the LEIA. The student writes code in it and can run the tests you defined. LEIA can read the code, insert comments or corrections, and run the same tests. It turns a LEIA into a programming tutor.

Widgets belong to the **problem**. They are configured in the **Activity setup** panel of the design screen, and the same panel appears at the bottom of the problem editor.

This video adds the editor to a new LEIA, chooses the language, configures the problem, the tests and the tools, and tries it in the test chat of the Designer (under 3 minutes, no sound, the waits for the AI are sped up). In the Workbench the student also gets a [**Run tests** button](#what-the-student-sees), which the test chat does not have. The LEIA in it, a palindrome tutor, was made for this documentation and is discarded at the end, so it is not in the library.

<video
  controls
  muted
  playsInline
  preload="metadata"
  width="100%"
  poster={require('../../img/teachers/widgets/editor-widget-poster.webp').default}
  aria-label="Video: adding the code editor widget to a LEIA, configuring its tests and tools, and testing it">
  <source src={require('../../img/teachers/widgets/editor-widget.mp4').default} type="video/mp4" />
  Your browser cannot play this video. Follow the steps below.
</video>

## Add the editor

1. Open the design screen of a LEIA that already has a problem. **Add widget** (1) appears in the **Activity setup** panel.
2. Press **Add widget** (1).
3. Leave **Widget** (2) on **Editor**.
4. Choose the **Slot** (3) where the panel goes.
5. Choose the **Language** (4). Type the first letters to search the list.
6. Type the **Function name** (5), unless the language is plain text.
7. Write the **Problem description** (6).
8. Write the **Starter code** (7).

The **Problem** card of the preview counts the new widget.

![Editor widget configuration](../../img/teachers/widgets/01-editor-widget.webp)

| # | Field | What it does |
|---|---|---|
| 1 | **Add widget** | Adds a widget. |
| 2 | **Widget** | The kind of widget. Only **Editor** is offered for now. |
| 3 | **Slot** | Where the panel goes on the student's screen. **Left**, **Right** or **Main (center)**. The chat takes the other half. |
| 4 | **Language** | A search box with fifty languages, among them JavaScript, TypeScript, Python, Java, Rust, C, C++, C#, PHP, Go, Kotlin, Swift, Ruby, R and SQL, plus **Plain text**. The student cannot change it. Only **JavaScript** and **Python** have tests that run. The other languages give syntax colours and a starter template, and LEIA can still read and edit the code. |
| 5 | **Function name** | The function the tests call, for example `fizzbuzz`. Hidden for plain text. |
| 6 | **Problem description** | The statement shown above the editor. For plain text it is called **Statement / instructions**. |
| 7 | **Starter code** | The content preloaded in the editor. For plain text it is called **Starter text**. |
| 8 | **Remove widget** | Deletes the widget. |

**Configure problem & tests** folds and unfolds the fields from **Language** downwards.

### Remove a widget

1. Find the widget in the **Activity setup** panel.
2. Press **Remove widget** (8 in the screenshot above).

## Tests and tools

The **Tests** block is shown only when the language is JavaScript or Python.

1. Press **Add test** (2) once per test.
2. Fill in each test (1) with its name, its **args** and its **expected** result.
3. Turn on the tools you want LEIA to use, **Read code** (4), **Apply edits** (5) and **Run tests** (6).
4. If you want to guide LEIA, write when it should use each tool in **When should LEIA use this tool in this activity?** (7).
5. Press **Test LEIA** in the preview panel and ask the LEIA to check some code.

The test strip under the editor shows the results. **Reset to default** (3) restores the example problem if you want to start again.

![Tests and tools of the editor widget](../../img/teachers/widgets/02-tests-tools.webp)

| # | Field | What it does |
|---|---|---|
| 1 | A test | **Test name**, the **args** as a JSON array with the arguments of the call, and the **expected** result as JSON. The example `[[2,7,11,15], 9]` calls the function with a list and a number. |
| 2 | **Add test** | Adds an empty test row. The bin icon next to a test removes it. |
| 3 | **Reset to default** | Restores the example problem, a `twoSum` function with three tests. |
| 4 | **Read code** | Lets LEIA read the current content of the editor. |
| 5 | **Apply edits** | Lets LEIA change the student's code with search and replace operations. LEIA uses it to add comments or fix a line. |
| 6 | **Run tests** | Lets LEIA run the test suite against the student's code and read the results. It has nothing to run in a language without tests. It does not affect the student's own **Run tests** button. |
| 7 | **When should LEIA use this tool in this activity?** | Optional guidance per tool. For example "Only run the tests when the student asks you to check the code". |

Each tool has a switch. A tool that is off cannot be used by LEIA at all.

## What the student sees

![Code editor widget as seen by the student](../../img/teachers/students/06-widgets.webp)

The student gets the editor (1) in the slot you chose, with the statement and the starter code. When the language is JavaScript or Python and the problem has tests, a **Tests** strip (2) under the editor reads "not run yet" until the first run and then shows how many tests passed and the failures, with the expected and the obtained values.

The tests can be started in two ways:

- **The student presses Run tests** (3). It works at any moment, as many times as they want, without a message to LEIA.
- **The student asks LEIA to check the code.** LEIA runs the tests with its own tool, if you left the **Run tests** switch on, and comments on the results.

LEIA is not told when the student presses the button, and those runs are not kept in the results of the session. If the student then asks about a failure, LEIA reads the code or runs the tests again. Students can run the tests without asking, so do not write a behaviour that relies on LEIA seeing every run.

**Continue to solution** (4) opens the solution editor with the code already in it.

The test chat of the Designer has no button. There the strip reads "not run yet — ask LEIA to check your code", and only LEIA runs the tests.

JavaScript runs in the browser with a five second limit per run, which catches infinite loops. Python runs in the browser too, through Pyodide, so the first run takes a few seconds while it loads.

Because LEIA writes its hints as comments inside the editor, the submitted code may contain lines that LEIA wrote. Keep that in mind when grading.

## Where it works

| Context | Behaviour |
|---|---|
| Designer test chat | The widget panel appears on the right half of the chat screen, without the **Run tests** button. |
| Workbench, text mode | Same layout for the student. **Continue to solution** opens the solution editor with the code of the widget in it, and **Send solution** submits it. |
| Workbench, Luke voice mode | The widget stays available while the student talks. |
| Workbench, legacy OpenAI Realtime voice | Not supported. |
| MultiLEIA stages | Ignored. The chat has no widget panel, even when the shared problem has widgets. |

A replication whose LEIA has widgets only lists OpenAI models in the **Runner** block, and the design screen only lets you test it with an OpenAI key.
