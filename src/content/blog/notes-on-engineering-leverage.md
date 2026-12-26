---
title: 'Notes on Engineering Leverage'
description: 'Small internal tooling investments, clearer write-ups, and fast feedback loops that quietly compound team velocity over a year.'
pubDate: 2026-10-08
tags: ['Management', 'Engineering', 'Teams']
interactive: false
---

Most engineering leverage doesn't come from heroics or sweeping rewrites. It comes from removing five minutes of daily friction from ten engineers' workflows and letting that compound for fifty weeks.

## Where Leverage Actually Hides

- **Fast local iteration:** Shaving a build-test cycle from 90 seconds to 8 seconds changes how often people test small hypotheses—and changes the quality of architecture they explore.
- **Crisp one-page RFCs:** Half an hour spent writing down the *non-goals* and *open trade-offs* saves three days of circular Slack threads.
- **Observable defaults:** Good error messages and structured traces pay back their implementation cost the very first week someone new joins the on-call rotation.

## The Manager's Test

When reviewing a quarter's roadmap, I like asking one simple question:

> "Which single investment this quarter will make *next* quarter noticeably easier to execute?"

If the answer is empty, you're probably spending 100% of your budget on output and 0% on capability.
