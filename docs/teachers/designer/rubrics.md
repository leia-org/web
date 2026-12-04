---
sidebar_position: 3.5
tags:
  - teachers
  - designer
  - rubric
  - evaluation
keywords:
  - LEIA
  - rubric
  - evaluation
  - criteria
  - levels
  - score
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# Evaluation rubrics

:::info Who can do this
Anyone who designs a LEIA can add a rubric to it. The rubric is used when the replication sets **Automatic evaluation** to **Rubric**, which the owner of the replication does in the Workbench.
:::

A rubric is a second way to grade, next to the reference solution of the problem. The classic evaluation compares the student's solution with the **Solution** of the problem and returns a text and a score. A rubric evaluation gives a level to every criterion you defined, explains each choice and computes the score from the levels. A rubric can also grade the conversation itself, so it works for activities without a solution to hand in.

A rubric belongs to the LEIA. It is optional, and a LEIA has at most one.

This video adds a rubric to a LEIA with the assistant, opens it in the editor and finishes the LEIA, then sets a replication to grade with it and shows the result a student and the teacher read (just under 3 minutes, no sound, the waits for the AI are sped up). It uses `docs-demo-library-booking-rubric`, a LEIA made for this documentation.

<video
  controls
  muted
  playsInline
  preload="metadata"
  width="100%"
  poster={require('../../img/teachers/rubrics/rubric-poster.webp').default}
  aria-label="Video: adding a rubric to a LEIA, grading a replication with it and reading the rubric evaluation">
  <source src={require('../../img/teachers/rubrics/rubric.mp4').default} type="video/mp4" />
  Your browser cannot play this video. Follow the steps below.
</video>

## What a rubric contains

| Part | What it is |
|---|---|
| Name | The name of the rubric. |
| Sections | Groups of criteria. Each section has a **weight**, and the weights of all the sections add up to 100%. |
| Levels | The ordered levels of a section, from the worst to the best, for example Initial, Developing, Proficient, Exemplary. Each section has its own. |
| Criteria | What is judged. Each criterion has one description for every level of its section. |
| Evaluation prompt | Optional instructions for the grader, with placeholders that bring in the conversation and the solution. |

## Add a rubric to a LEIA

1. Open the design screen with **New LEIA**, or with **Design from this** on a LEIA of the library.
2. Press **Add evaluation rubric (optional)**, under the cards of the preview. A **Rubric** card appears and says "Rubric enabled for the assistant. Ask the AI to generate one or click here to edit manually".
3. Either ask the assistant, for example "Write a rubric with two sections, interview technique 40% and quality of the diagram 60%", and press **Apply changes** on the card it proposes, or click the **Rubric** card and write it yourself.

The **Rubric** card then shows the number of sections and criteria, and a **Custom prompt** chip when the rubric has an evaluation prompt. The **Remove rubric** button of the card takes the rubric off the LEIA.

The assistant only proposes a rubric after you have pressed **Add evaluation rubric (optional)**. See [Review what the assistant proposes](create-leia.md#review-what-the-assistant-proposes).

## Edit a rubric

Click the **Rubric** card. The **Edit rubric** dialog has the editor on the left and a **Preview** on the right.

1. Type the **Rubric name** (1).
2. Write the **Evaluation prompt** (2) if you need one. Type `{{` to pick a placeholder from a list.
3. Write the sections in the **Markdown** tab (3), or switch to **JSON**.
4. Check the **Preview** (4).
5. Press **Save rubric** (5).

![Edit rubric dialog](../../img/teachers/rubrics/01-rubric-editor.webp)

The dialog opens with a starter rubric of one section and one criterion, shown in the screenshot. Replace it with your own.

In the **Markdown** tab each section is a heading followed by a table.

```md
## Interview technique [40%]

| Criterion | Initial | Developing | Proficient | Exemplary |
| --- | --- | --- | --- | --- |
| Open questions | Only yes or no questions. | Some open questions. | Mostly open questions. | Open questions that follow up on the answers. |
| Coverage | One topic. | A few topics. | Most topics of the brief. | Every topic, including exceptions. |

## Class diagram [60%]

| Criterion | Initial | Developing | Proficient | Exemplary |
| --- | --- | --- | --- | --- |
| Entities | Most are missing. | Half are present. | All the main ones. | All of them, well named. |
```

| Rule | Detail |
|---|---|
| Heading | The title of the section. `[40%]` at the end is its weight. |
| Weights | They must add up to 100%. Sections without a weight share what is left in equal parts, and when no section has one they all weigh the same. |
| First column | The name of the criterion. |
| Other columns | The levels, from the worst on the left to the best on the right. Their headers are the names of the levels. |
| Cells | The description of that level for that criterion. No cell may be empty. Write `<br>` for a line break. |

The dialog shows the problem in red while the text is not valid, for example "Section weights must total 100%" or "Rubric headers and cells cannot be empty", and the preview keeps the last valid version.

### Placeholders of the evaluation prompt

| Placeholder | What it brings |
|---|---|
| `{{currentStage.outputs.conversation}}` | The conversation of the student with this LEIA. |
| `{{currentStage.outputs.submitedSolution}}` | The solution the student submitted. |
| `{{previousStage.outputs.conversation}}`, `{{previousStage.outputs.submitedSolution}}` | The same two outputs of an earlier stage of the activity. |
| `{{previousStage.leia.problem.description}}` and the other fields of that problem | The problem of an earlier stage. |
| `{{persona.…}}`, `{{problem.…}}`, `{{behaviour.…}}` | The fields of the components of this LEIA, as in a behaviour. |

Without an evaluation prompt, or when it names neither output, the grader still receives the conversation and the submitted solution.

A rubric that names `{{currentStage.outputs.submitedSolution}}` needs a solution, so the Workbench keeps **Ask for student solution** locked on for that LEIA. A rubric that uses a `previousStage` placeholder makes the LEIA **Workbench only**: it cannot be tested in the Designer and its stage needs a source. See [Use the output of an earlier stage](activities.md#use-the-output-of-an-earlier-stage).

A behaviour can quote the rubric too, with `{{rubric.name}}`, `{{rubric.criteria}}`, `{{rubric.markdown}}`, `{{rubric.evaluationPrompt}}` and `{{rubric.sections}}`, for example to let a tutor tell the student what will be assessed.

## Finish the LEIA

In step 2, **Review**, a **Rubric** block appears next to the other components with its **Rubric name**. **Finish LEIA** saves the rubric with the LEIA. Administrators also choose its **Visibility**, which is locked to public when the LEIA is public.

In the library, the **View** dialog of a LEIA with a rubric has a **Rubric** tab that shows it as a table.

## Grade with the rubric

The rubric does nothing until a replication asks for it.

1. Open the replication in the Workbench and choose the LEIA in **LEIAs**.
2. Set **Automatic evaluation** to **Rubric**.
3. Leave **Show solution & evaluation** on if students should read the result.

**Rubric** is disabled for a LEIA without a rubric, with the hint "Rubric evaluation requires an evaluation rubric in Designer". With **Ask for student solution** off, the rubric grades the conversation when the student finishes. See [LEIA settings in a replication](../workbench/leia-settings.md#the-leia-page).

### How the score is computed

The language model chooses one level for every criterion and writes a justification. The score follows from the levels, with no further judgement.

1. Each criterion gets a score from 0 to 10 according to the position of its level. With four levels, the first gives 0, the second 3.33, the third 6.67 and the last 10.
2. The score of a section is the average of its criteria.
3. The score of the session is the sum of the section scores, each multiplied by its weight.

### What students and teachers see

Students see the name of the rubric, the total score out of 10, a summary, and for each section its weight, its score and a table with the **Criterion**, the **Level** reached and the **Justification**.

You see the same in the **Evaluation** of the session in **Conversations**, marked **Rubric**. The CSV file adds, for every section, a column `Rubric: <section> [<weight>%] (Score)` and, for every criterion, `Rubric: <section> - <criterion> (Level)` and `Rubric: <section> - <criterion> (Score)`. See [Results, grading and export](../workbench/results-and-export.md#the-csv-file).
