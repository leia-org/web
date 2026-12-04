---
sidebar_position: 8
tags:
  - featured
  - game
keywords:
  - LEIA
  - featured
  - game
  - secret word
  - yes or no
  - guessing game
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# The secret word game

![Timmy](../img/featured-leias/game-secret-word-avatar.webp)

**Timmy** is a 23-year-old who loves games, parties and everything Italian. He is thinking of a secret word and the student has to guess it with questions he can only answer with yes or no. It is the simplest featured LEIA and the quickest way to see what a conversational LEIA feels like.

:::tip Try it

- **Text demo**: [play with Timmy in writing](https://workbench.leia.ovh/?code=RMW20H00NP1G9OO5G&email=_test_demo).
- **Voice demo**: [play with Timmy aloud](https://workbench.leia.ovh/?code=RMW20I71S0Q8DGIR8&email=_test_demo). Needs a microphone.

Press **Start session**, then **Start Stage 1**. Suggested first message: "Hi Timmy, let's play! Is the secret word a living thing?"
:::

This video plays the game from the Designer with **Test LEIA** instead of the demo link, so it ends in the **Solution Editor** of the test chat rather than with **Send solution** (just over a minute, no sound, the waits for the AI are sped up).

<video
  controls
  muted
  playsInline
  preload="metadata"
  width="100%"
  poster={require('../img/featured-leias/secret-word-test-poster.webp').default}
  aria-label="Video: playing the secret word game with Test LEIA and grading the guessed word">
  <source src={require('../img/featured-leias/secret-word-test.mp4').default} type="video/mp4" />
  Your browser cannot play this video.
</video>

## What the student does

The student asks closed questions and narrows the word down from Timmy's answers. When they think they know it, they say it in the chat. To close the activity they press **Continue to solution**, type the word and press **Send solution**.

The secret word is fixed in the problem, and the name of the LEIA in the library gives it away, so this LEIA is a demo rather than a classroom activity. For a class, make your own variant with a word of your choice.

## How the LEIA behaves

- **Yes or no.** Timmy answers the questions and never says the secret word until the student guesses it.
- **Passive.** He does not ask questions or steer the game; the student drives.
- **In character.** Funny, ironic, not tech-savvy and enthusiastic about Italian culture, which colours his answers.
- **Checked at the end.** Automatic evaluation is on, so the word you send is compared with the secret word. The problem defines no further evaluation criteria; the fun is in the guessing.

## Instructions shown to the student

> You are going to play a "Secret Word" game with your friend Timmy. Timmy is thinking of a secret word and you have to guess it by asking questions that can only be answered with yes or no. When you think you know the word, say it. Good luck!

![Infographic of the secret word game](../img/featured-leias/game-secret-word-infographic.webp)

## At a glance

| | |
|---|---|
| Name in the library | `game-secretWord-pizza`, version 1.0.0 |
| Persona | `timmy` |
| Behaviour | `game-conversational`, in the role of friend |
| Problem | `secretWord-pizza` |
| Solution | The guessed word, asked for at the end and checked against the secret word |
| Language | English |
| Text demo | Activity code `RMW20H00NP1G9OO5G` |
| Voice demo | Activity code `RMW20I71S0Q8DGIR8`, Luke mode, Gemini voice Charon |

## Use it in your course

1. Open the [LEIA library](../teachers/designer/index.md), set **Label** to **featured** and find `game-secretWord-pizza`.
2. Press **Design from this**, keep the behaviour `game-conversational`, and write a new problem with your own secret word and rules. The tutorial [Your own LEIA from a featured one](../tutorials/create-from-featured.md) shows the steps; to build a game from scratch with the AI assistant, follow the [conversational game tutorial](../tutorials/conversational-game.md).
3. In the Workbench, turn off **Ask for student solution** in the [LEIA settings](../teachers/workbench/leia-settings.md) if you prefer the game to end with **Finish Stage 1**.

Games like this one are also a gentle way to introduce students to the Workbench before a graded activity.
