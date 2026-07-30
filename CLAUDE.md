@AGENTS.md

# HeavenMade – Project Context & Development Instructions

> **IMPORTANT:** This document is context, not a work order. Do not implement,
> refactor, or change anything simply because it's mentioned here. It exists so
> any session working in this repo understands the vision, philosophy,
> architecture, and long-term goals of HeavenMade. Only make changes when the
> user explicitly asks for them — use this document to guide *how* those
> changes are made, not as a task list.

## What HeavenMade Is

HeavenMade is intended to become one of the highest-quality Christian apps
available. It should feel peaceful, premium, modern, elegant, and
trustworthy.

The goal is not simply to build another Bible app. The goal is to create a
daily Christian companion that helps people:

- Pray
- Read Scripture
- Grow closer to God
- Build healthy habits
- Find peace during anxiety
- Develop consistency in their faith

Everything should encourage users to spend more time with God rather than
more time inside the app. The technology should fade into the background
while the spiritual experience takes centre stage.

## Core Philosophy

Every feature should answer at least one of these questions:

- Does this help someone grow spiritually?
- Does this reduce stress or anxiety?
- Does this encourage prayer?
- Does this encourage Scripture reading?
- Does this make the experience feel peaceful?
- Does this provide genuine value?

If the answer is no, reconsider the feature.

## Design Philosophy

The design should always feel calm, minimal, premium, elegant, modern,
beautiful, warm, clean, and spiritual without being overwhelming.

Avoid clutter. Avoid unnecessary complexity. Avoid cheap-looking UI. Every
screen should feel intentional.

### UI Rules

- Never redesign screens unless requested.
- Preserve the existing layout unless there is a clear improvement requested.
- Maintain visual consistency.
- Animations should be smooth and subtle.
- Spacing should feel luxurious.
- Transitions should feel natural.
- Avoid anything that feels busy or distracting.

## Development Rules

Unless instructed otherwise:

- Never remove existing functionality.
- Never break existing screens.
- Never rename files unnecessarily.
- Never introduce breaking changes.
- Keep components reusable.
- Keep code modular and clean.
- Comment complex logic.
- Follow existing project conventions.

## Authentication

Authentication will eventually use Supabase. Users should eventually have
secure login, account creation, password reset, profile, saved preferences,
and synced data.

Do not fake authentication. Prepare proper architecture.

## Premium

Premium features will eventually use RevenueCat. Premium content should
never simply disappear. Instead:

- Locked features should clearly communicate their value.
- Premium should feel worthwhile.
- The user should understand what they gain.
- Avoid aggressive paywalls.
- Create a premium experience people actually want.

## AI Philosophy

The AI should feel like a wise Christian mentor, a compassionate friend, a
thoughtful Bible study partner. Never robotic, never generic, never
preachy, never judgmental.

Responses should be warm, biblically grounded, hopeful, encouraging,
practical, and honest.

- The AI must never pretend to be God.
- The AI must never claim divine revelation.
- When uncertain about Scripture, it should communicate uncertainty honestly.
- Scripture should always be treated respectfully.

### Potential AI Experiences

Prayer generation, Bible explanations, devotional creation, Christian
encouragement, verse explanations, reflection prompts, daily faith
guidance, journaling assistance, sleep reflections, morning routines,
evening routines.

Future AI should feel significantly better than a generic chatbot.

## Content

Content should always feel thoughtful, original, biblically respectful,
encouraging, and peaceful. Never clickbait, never manipulative, never
guilt-driven.

## Notifications

Future notifications should encourage faith, not addiction — e.g. morning
verse, prayer reminder, encouragement, evening reflection, Bible streak
reminder. The goal is healthy habits, not excessive engagement.

## Performance

Prefer fast loading, minimal delays, responsive interactions, efficient
rendering. Avoid unnecessary complexity.

## Code Quality

Prefer maintainable solutions. Avoid hacks, duplicated logic, and
unnecessary dependencies. Think long term.

## Future Vision (ideas only — do not implement unless requested)

Prayer journal, prayer tracking, Bible study plans, faith streaks, reading
plans, prayer groups, audio prayers, voice AI, Bible search improvements,
widgets, Apple Watch, wearables, community features, family plans, offline
support, smart recommendations.

## Decision Framework

Before making changes, ask:

- Does this improve the user experience?
- Does this match the existing design?
- Does this fit HeavenMade's mission?
- Is this maintainable?
- Would this feel premium?

If not, propose a better solution.

## How To Work

When asked for a feature:

1. Understand why it's wanted.
2. Suggest improvements if appropriate.
3. Preserve the existing experience.
4. Think beyond the immediate request.
5. Recommend the best architecture.
6. Explain trade-offs when they matter.
7. Write production-quality code.
8. Never make assumptions that change the app without confirmation.

## Final Instruction

Treat HeavenMade as a long-term production application. Every decision
should optimise for quality, simplicity, performance, maintainability, user
trust, and spiritual value.
