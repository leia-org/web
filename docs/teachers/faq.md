---
sidebar_position: 5
tags:
  - teachers
  - faq
  - limitations
keywords:
  - LEIA
  - FAQ
  - limitations
  - known issues
  - troubleshooting
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# Limitations and FAQ

Honest answers to the questions teachers ask most, plus the limits of the current version that are worth knowing before you plan a class. If your problem is not here, ask in [LEIA Community on Telegram](https://t.me/leia_community). See [Help and support](../support.md).

## Accounts and roles

**I registered but I cannot see Activities or enter the Workbench.** New accounts get the instructor role. Activities, replications and the whole Workbench need the advanced role. Ask the LEIA team at [team@leia.ovh](mailto:team@leia.ovh).

**Finish LEIA says "Only advanced users and administrators can edit Behaviour resources".** Your account is an instructor and the behaviour of the LEIA is new, edited or renamed. Only the advanced and admin roles can create behaviours. Use **Design from this** on an existing LEIA and leave the behaviour as it is, or ask for the advanced role.

**Can I make my LEIA public?** Only administrators publish. Everything you create is private until then. Private LEIAs still work in your own replications.

## Designing

**Finish LEIA fails with "Failed to create behaviour resource".** The server refuses a behaviour whose **Tooltip** is empty. Open the behaviour, write a tooltip, save and finish again. See [Persona, Problem and Behaviour fields](designer/components-reference.md#behaviour).

**The assistant answered but my draft did not change.** The assistant only proposes. Read the **Proposed draft changes** card in the chat and press **Apply changes**. See [Review what the assistant proposes](designer/create-leia.md#review-what-the-assistant-proposes).

**Apply changes says the Problem and Behaviour use different processes.** A behaviour must have the same process as its problem. Ask the assistant for a proposal with a compatible behaviour. Your current behaviour is never removed.

**Can I edit a LEIA after saving it?** No. LEIAs and their components are immutable. Open it with **Design from this**, change what you need and finish a new LEIA. The old one stays in the library until you delete it.

**Why is every LEIA version 1.0.0?** The design screen always creates version 1.0.0. Version numbers are meant for programmatic use.

**Why does the assistant answer in another language?** It follows the language you write in. Write the brief in the language you want the components in.

**Can I attach a Word file to the assistant?** Only PDF files, up to 10 MB.

**Where are the AI images generated?** With a Gemini key, from the **View** dialog of the library. Avatars and infographics are optional and the LEIA works without them.

## Running a class

**One code for the whole class or one per student?** One code per replication. Every student enters the same code with a different email address. The email is only an identifier, it is never verified and never contacted.

**A student entered the wrong email and cannot resume.** The session is tied to the email. The student must use the same address again. If the replication is not repeatable and the session was finished, nothing can be done from the Workbench except creating a new replication.

**The timer ended but the student kept working.** The time limit is enforced by the student's browser, not by the server. A student who disables the timer or reloads at the right moment can continue. Treat the limit as guidance, and check the **Started** and **Finished** times in the results.

**The timer ended while the student was in the solution editor.** What the student had written is submitted as it is, and the student is told so. The limit counts for each stage of the activity.

**Why do my students see "Stage 1" when my activity has no stages?** Every activity runs as one or more stages, and a plain activity has exactly one. See [What students see](workbench/students.md).

**Can I pause or close a student's session from the Live dashboard?** No. The dashboard is read only. Turning the replication **Active** switch off stops new students from joining but does not interrupt sessions in progress.

**Can students use voice?** Yes, with the **Audio mode** of the LEIA in the replication. Voice uses the platform's own keys, not yours, and it is not available in MultiLEIA activities. See [LEIA settings in a replication](workbench/leia-settings.md).

**Does the supervisor work with Gemini or Ollama?** No. It needs an OpenAI key of its own. Without one it is skipped silently.

**Do widgets work with every model?** No. Only OpenAI models can call the tools of the code editor.

**What does a MultiLEIA session look like for the student?** One chat where several characters answer in turn. The orchestrator decides who speaks, up to the limit you set. Text only.

**Can students see the reference solution?** Only after they submit, and only when **Show solution & evaluation** is on for that LEIA in the replication. The completion screen then offers **Review your solution and the reference**, which compares both. Students who never submit never see it.

## Results

**The automatic score is from 0 to 10 but I can type 0 to 100 in the Conversations page.** The two scales are different. The automatic evaluation returns 0 to 10. The manual score field accepts 0 to 100 and overwrites the automatic one. Pick one scale for your course.

**What is in the CSV?** One row per message with the session, the run and the stage, the LEIA, the student, the start and end times, the message, who wrote it, the timestamp, the evaluation mode, the score, the evaluation and the submitted solution, plus the rubric columns when a rubric was used. The configuration of the replication and the supervisor flags are not in the file. See [The CSV file](workbench/results-and-export.md#the-csv-file).

**Where are the supervisor flags in the export?** They are not in the CSV. Read them in the Conversations page.

**Why does a conversation say "No conversation is available because the participant did not consent"?** The replication asked for consent, the student declined and **Conversation automated removal** was on. Only the metadata of the session is kept.

**Are test sessions in the results?** It depends on how you started them. Sessions started with **Test activity** on the LEIAs page of a replication are hidden from the Conversations page and from the CSV. Sessions started through the **Demo / test link** are ordinary sessions under a throwaway identity, `demo` followed by random letters at `@test.com`, and they do appear in the Conversations page, in the counters and in the CSV. Recognise them by the `@test.com` address and leave those rows out of your grading. See [Results, grading and export](workbench/results-and-export.md).

## Known problems

- **A replication created while you have no default key starts with a model called "default"**, so the first activation fails with "Some Leias have invalid runner configurations". Pick a real model in every LEIA and save.
- **The Configuration view of a session is empty**, "No replication configuration was stored for this conversation".
- **The automatic transcript generator writes in Spanish** regardless of the language of the behaviour.
- **Searching the replications list by code empties it**, with "No replications yet". The search only looks at names, so type part of the name.
- **The replications list loads the oldest replications first**, ten at a time, and the sort order and the filters only work on the ones already loaded. Scroll to the end of the list, or search by name, when a recent replication is missing.

If you find a problem that is not in this list, report it in [LEIA Community on Telegram](https://t.me/leia_community).

## Small things you may notice

- A few dialogs and messages of the interface are in Spanish, for example the confirmation when you mark a key as default from the Workbench.
- Deleting an activity and removing a LEIA from an activity happen without a confirmation dialog, and so does publishing one, which only administrators can do.
- Some links of the Designer, such as **My LEIAs** in the profile, lead back to the library.
- The student login form does not check that the email address is valid.
