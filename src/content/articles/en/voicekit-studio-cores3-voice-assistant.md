---
title: "VoiceKit Studio — How I set up a voice assistant on the M5Stack CoreS3 without writing code"
description: "Set up a Gemini or OpenAI voice assistant in your browser, then use the M5Stack CoreS3 on its own. Here’s what I learned from testing Oscar on my desk."
date: 2026-12-22
lang: "en"
translationId: "voicekit-studio-cores3"
category: "VoiceKit"
tags: ["voicekit", "cores3", "esp32-s3", "m5stack", "gemini", "openai"]
image: "/images/articles/voicekit-studio.webp"
imageAlt: "VoiceKit Studio and the Oscar voice assistant on a M5Stack CoreS3 in front of a laptop."
draft: false
---

To find out whether Oscar needed my computer, I waited for the assistant to go into standby and closed the browser tab. I left the CoreS3 plugged into USB for power, waited about thirty seconds and tapped **Talk** on its screen.

“What’s the capital of Japan?”

“Tokyo,” Oscar replied. The screen went back to **Ready**. By then, the computer’s only job was to supply power.

That’s what I wanted from **VoiceKit Studio**. You set up your assistant in a browser, close the tab and carry on using the device on its own.

[Open VoiceKit Studio in your browser](https://calmtechnology-ch.github.io/VoiceKit-Studio-Web/)

> **Current version of the Web Edition as of 22 December 2026** — VoiceKit Studio v0.7.3.2, CoreS3 firmware v0.5.6 and the VoiceKit v0.6.7.2 library. I used this combination for the measurements below.

## From a library to a first conversation

I created [VoiceKit](https://github.com/calmtechnology-ch/VoiceKit) to make it easier to write software that connects an ESP32 to a voice AI service. But anyone who simply wanted to hear their CoreS3 answer a question still had to install development tools, set up a project and compile it.

With Studio, you can have that first conversation without writing any code. The CoreS3 already has microphones, a speaker and a touchscreen. On your computer, open Studio in Chrome or Edge and connect the CoreS3 with a USB‑C cable that supports data transfer.

You can install the firmware from the browser if needed, connect the device to a 2.4 GHz Wi-Fi network and enter a Google Gemini or OpenAI API key. In **My assistant**, you can give your assistant a name, pick a voice and language, and describe how you’d like it to respond. To switch services, click the current provider’s name in the sentence describing your assistant.

Tap **Talk** once to open the microphone. Wait for **Listening**, ask your question and tap again to send it. You can interrupt the reply at any time with **STOP**.

[![Connect the CoreS3 over USB, set up Wi-Fi and an AI service, then talk to Oscar](/images/articles/voicekit-studio-setup-en.svg)](/images/articles/voicekit-studio-setup-en.svg)

[Enlarge the setup guide](/images/articles/voicekit-studio-setup-en.svg)

## What does Oscar do when I stop talking?

Testing the assistant meant paying attention to the gaps between conversations, too. After two minutes of silence, Gemini Live would close the session. Studio would sometimes report that Gemini was unavailable, and the CoreS3 would try to reconnect. Both screens on my desk would start flashing while I was busy doing something else.

In the Web Edition I tested, the CoreS3 recognises an inactivity timeout when there’s no conversation in progress. It stays connected to Wi-Fi and lets the Gemini session go into standby. You can check the session status under **My CoreS3 → Diagnostics**. On the device itself, **Talk** remains available.

In my test, Oscar stayed in standby for **10 minutes and 50 seconds** without a single recorded reconnection. Waking the assistant took **two to five seconds** from the moment I tapped the button to the moment the microphone started listening. Just wait for **Listening** before you speak.

For something that sits on my desk all day, that’s a trade-off I’m happy to make. I can wait a few seconds when I need it if it stays quiet the rest of the time.

## Five experiments on one device

If you’re curious about how a voice interface works, I’d start with two experiments in **Applications**. Type a sentence and listen to the CoreS3 read it aloud. Then try the reverse. Speak into the microphone and watch your words appear on the screen.

The other three examples let you talk to a personal assistant, control settings such as volume by voice, or play a touchscreen quiz. With speech turned off, the quiz even works offline.

[![How audio travels from the microphone to the speaker, with five CoreS3 applications](/images/articles/voicekit-studio-guide-en.svg)](/images/articles/voicekit-studio-guide-en.svg)

[Enlarge the five applications diagram](/images/articles/voicekit-studio-guide-en.svg)

When you’re ready to experiment with the software, **View code** lets you inspect the generated C++ and download the corresponding PlatformIO project. You can start building your own application from an example you’ve just tried on the hardware.

## What stays on the CoreS3?

Your Wi-Fi password and API key travel from the browser to the CoreS3 over USB. The device stores them locally and Studio leaves them out of exported projects.

To talk to Gemini or OpenAI, the CoreS3 needs power and an internet connection. The service you choose processes the audio, and usage may incur charges depending on your account. Once the CoreS3 has its own power supply, you can close Studio and take the device away from your computer.

I tried both Gemini and OpenAI on my M5Stack CoreS3, first on a local server and then on the public site.

## What’s changing in the development version, v0.7.5.1?

Suppose I want to keep Oscar for conversations in French and create a second profile to practise English. In **My assistant**, I click **Oscar** to open **Choose my assistant**. If Oscar is a custom profile saved on this computer, I can duplicate it, give the copy a different name and switch it to English. Studio can still tell the two profiles apart if I rename them later.

The next version of VoiceKit Studio (v0.7.5.1) pairs CoreS3 firmware v0.5.8 with the VoiceKit library v0.6.7.2. It also improves the layout on small screens.

The link below opens the public Web Edition.

[Try VoiceKit Studio](https://calmtechnology-ch.github.io/VoiceKit-Studio-Web/) · [Browse the public Web Edition repository](https://github.com/calmtechnology-ch/VoiceKit-Studio-Web)
