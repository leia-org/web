---
sidebar_position: 0
tags:
  - teachers
  - workbench
  - replication
keywords:
  - LEIA
  - workbench
  - replication
  - experiment
  - admin login
  - create replication
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# Workbench overview and your first replication

:::info Who can do this
The **advanced** and **admin** roles. Instructors are refused at the Workbench sign-in with "Instructors cannot access workbench administration."
:::

The Workbench is where activities meet students. You create a **replication** of an activity, configure how it runs, share its code, follow the sessions and read the results. Students use the same site through a different door, the student login at the root of [workbench.leia.ovh](https://workbench.leia.ovh).

## Sign in

Use the same email and password as in the Designer.

1. Open [workbench.leia.ovh/login](https://workbench.leia.ovh/login).
2. Type your **Email** (1) and your **Password** (2).
3. Wait for the verification check (3) to pass.
4. Press **Sign in** (4).

The replications list opens.

![Workbench sign-in](../../img/teachers/workbench/01-login.webp)

| # | Field or button | What it does |
|---|---|---|
| 1 | **Email** | Your Designer account. |
| 2 | **Password** | Your password. The eye icon reveals it. |
| 3 | Verification | The automatic Cloudflare check. **Sign in** waits for it. |
| 4 | **Sign in** | Opens the replications list. |

If you came from a link such as **Replicate** in the Designer, you are sent to that page after signing in.

## Find your way around

### Find a replication

1. Choose **Replications** in the sidebar (1).
2. Type part of the name in **Search replications** (2). The search looks through the names of all your replications. Do not type the code: the list ends up empty.
3. Press **Open filters** (3) to narrow the list or change its order.
4. Click a replication (4). The detail panel (5) shows its state and its code.
5. Press **Open** (6), **Live** (7) or **Conversations** (8).

![Replications list](../../img/teachers/workbench/02-replications-list.webp)

| # | Control | What it does |
|---|---|---|
| 1 | Sidebar | **Replications**, **Experiments** and **API Keys** under Workspace, **Logout** under Admin. |
| 2 | **Search replications** | Looks for the text in the names of all your replications, not only in the ones already loaded. A code does not work here: the list ends up empty, with "No replications yet". |
| 3 | **Open filters** | Status (**Active** or **Inactive**), **Repeatable** or **Single-run**, **Has time limit** or **Untimed**, and the sort order, **Name**, **Last updated** (the default), **Created**, **Code** or **Status**. |
| 4 | A replication | A green dot means students can join. The line shows the experiment, the time limit and whether it is repeatable, then the code and the time of the last change. |
| 5 | Detail panel | The state, the code, the experiment, the duration, the repeatable flag and the dates. |
| 6 | **Open** | The replication workspace. |
| 7 | **Live** | The live dashboard of the selected replication. |
| 8 | **Conversations** | The results of the selected replication. |

Administrators see every replication with the email of its owner. Advanced users see only their own, under the title **My replications**. The list panel can be widened by dragging its edge.

:::caution The list loads the oldest replications first
The list fetches ten replications at a time, oldest first, and fetches ten more when you scroll near its bottom. It keeps fetching on its own until the panel can scroll. The sort order and the filters only work on the replications already loaded, so **Last updated** may not put your latest replication on top until you have scrolled far enough. If a replication seems to be missing, scroll to the end of the list or search for its name.
:::

**New Replication** at the top right goes to the experiments list.

## Experiments

Experiments are the activities of the Designer: your own, published or not, and every activity other users have published. On [workbench.leia.ovh](https://workbench.leia.ovh) the published ones are the demo activities of the [featured LEIAs](../../featured-leias/index.md). The sidebar entry reads **Experiments** and the page it opens is titled **Activities**. The Workbench does not edit them, it copies them into replications.

![Experiments list](../../img/teachers/workbench/03-experiments.webp)

| # | Control | What it does |
|---|---|---|
| 1 | An experiment | The name, the number of LEIAs and the modes they use. A green dot means published. |
| 2 | Detail panel | Whether it is published, number of LEIAs, modes and dates. Administrators also see its owner. |
| 3 | **Create Replication from this Experiment** | Opens the preview to confirm. It is disabled, with the reason in red under it, when the activity is not ready to be replicated. |

The filters offer **My activities only**, **Published** or **Unpublished** and the modes found in the list. The unpublished ones are your own, and you can replicate them too.

## Create a replication

This video creates a replication of an activity with two LEIAs, gives each LEIA a model and turns on **Active** and **Repeatable** with a 45-minute limit (just under 1.5 minutes, no sound). It uses `docs-demo-requirements-interviews`, an activity made for this documentation.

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

1. Press **New Replication** at the top right of the replications list, or choose **Experiments** in the sidebar.
2. Click the experiment (1 in the experiments list above).
3. Press **Create Replication from this Experiment** (3 in the experiments list above).
4. Check the preview (1) and press **Create Replication** (2).
5. Type the **Replication Name** (1 in the naming dialog below).
6. Press **Create** (2 in the naming dialog below).

The workspace of the new replication opens. **Replicate** in the Designer takes you straight to step 4.

When the stages of the activity are not complete, the preview shows "Cannot replicate this activity" followed by the reason, for example "Stage 2 requires at least one LEIA", and **Create Replication** stays disabled. Correct the activity in the Designer and come back. The reasons are listed in [Replicate an activity](../designer/activities.md#replicate-an-activity).

![Experiment preview and Create Replication dialog](../../img/teachers/workbench/04-create-replication.webp)

| # | Control | What it does |
|---|---|---|
| 1 | Preview | The activity as the Designer stored it, in JSON. Scroll it to check the LEIAs and the stages before you replicate. |
| 2 | **Create Replication** | Opens the naming dialog. |
| 3 | **Go back** | Returns to the experiments list. |

![Create Replication dialog](../../img/teachers/workbench/05-replication-name-dialog.webp)

| # | Control | What it does |
|---|---|---|
| 1 | **Replication Name** | A unique name. It is prefilled with the name of the experiment. Add the group or the date, for example `Library interview, group B, 14 October`. |
| 2 | **Create** | Creates the replication and opens its workspace. |
| 3 | **Cancel** | Closes the dialog. |

A replication starts **inactive**, **not repeatable**, **untimed** and in English. Its LEIAs are preconfigured with your default API key and the model of that key, so the replication can be activated as it is. Without a default key, choose and save a model in every LEIA first. See [LEIA settings in a replication](leia-settings.md#runner). Everything else is adjustable in the workspace.

:::tip The short way
**Quick replication** in the Designer library does all of this for a single LEIA in one click, including an activity named after the LEIA. Use the Workbench route when an activity has several LEIAs or when you want several replications of the same activity.
:::

## The replication workspace

Each replication has a sub-menu on the left.

| Section | What you find there | Page |
|---|---|---|
| **General** | The student link, the code, the name, the language, the **Active** and **Repeatable** switches and the time limit | [Replication settings](replication-settings.md) |
| **LEIAs** | One entry per LEIA, grouped by stage, with the solution and evaluation settings, the previous stage buttons, the infographic options and the model, key and voice | [LEIA settings in a replication](leia-settings.md) |
| **Settings** | The external form shown after the activity | [Replication settings](replication-settings.md#settings) |
| **Data Usage** | Consent and automatic removal of conversations | [Replication settings](replication-settings.md#data-usage) |
| **Conversations** | Transcripts, submissions, evaluations, scores and the CSV export | [Results, grading and export](results-and-export.md) |
| **Live** | Sessions in progress, supervisor flags and spectate links | [Live dashboard and spectating](live-and-spectate.md) |

## Checklist before students arrive

1. Every LEIA has a **Model** and an **API key** saved in its **Runner** block. Without them the replication refuses to activate.
2. **Ask for student solution** and **Automatic evaluation** are set the way you want for each LEIA.
3. The **Language** is the language of your class.
4. The **Duration** is set, or deliberately left without limit.
5. You tried the activity with **Test activity**, or with the **Demo / test link** if a `demo…@test.com` row in the results does not bother you.
6. **Active** is on.
7. You copied the **Student link** or the code into your course page.
