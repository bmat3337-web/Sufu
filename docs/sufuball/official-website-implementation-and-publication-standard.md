# SUFUball Official Website — Implementation and Publication Standard

**Document ID:** SUFU-WEB-001  
**Version:** 0.1 — Website Implementation Review Draft  
**Status:** Proposed public website specification; not an institutional adoption instrument.  
**Repository:** bmat3337-web/Sufu  
**Implementation branch:** website/sufuball-official-2026-12-05-r1

## 1. Purpose

This document records the public website's scope, architecture, editorial rules, publication boundaries and implementation controls. The website introduces SUFUball as an independent sport and provides public access to a selected subset of its sport-development record.

The website is not the authoritative repository for the sport's complete rules, technical specifications or governance instruments. The controlled GitHub documentation remains the development record and source for detailed reference material.

## 2. Public positioning

Core description: **SUFUball is an independent field sport with its own playing language, scoring system, field design and way to play.**

The initial public narrative presents Zimbabwe as the initial national development environment while retaining international ambitions. It must not claim international recognition, national registration, institutional establishment, membership, competition operation or formal adoption without evidence.

## 3. Site architecture

The first public release is a responsive, informational website with the following sections:
- Home / sport introduction
- Sport identity and objective
- How to play (high-level overview)
- Playing area and Capsule geometry
- Development pathways: people, schools, clubs, facilities, equipment, safety
- Proposed governance architecture
- Official resources and controlled-document links
- Public enquiries

Future expansion may add news, media, events, competition information and participation enquiries when there is verified content and operational capacity.

## 4. Content source and editorial controls

- Sport rules and terminology must be derived from the consolidated sport concept and working rules.
- Detailed technical information must link to the controlled technical documents.
- Draft governance frameworks must be labelled proposed / review draft / not adopted.
- Proposed institutional tiers must not be described as existing or recognised bodies.
- Competition pages must not imply that competitions are active unless supported by actual records.
- No invented email addresses, phone numbers, social accounts, sponsors, partners, staff, players, results or locations.
- The website must distinguish established specifications, provisional engineering work and unresolved decisions.
- Any contradiction in the source record is a publication blocker for the affected claim and must be reconciled in the canonical source first.

## 5. Canonical geometry publication gate

The confirmed outer Capsule geometry is:
- Straight longitudinal sides: 92 m each.
- Rounded ends: semicircles of radius 28 m each.
- Maximum width: 56 m.
- Overall end-to-end length: 148 m.
- Centre line: midpoint, 74 m from either extreme end.

Calculation: 92 + 28 + 28 = 148 m. The website must not repeat the superseded 92 m overall / 36 m straight-side interpretation.

The central Playing Area has separate dimensions and safety-area construction. It must not be conflated with the outer Capsule.

## 6. Design system

The initial visual direction is editorial, premium and sporting:
- Deep forest green: #14372B
- Dark institutional green: #102C23
- Warm off-white: #F5F4EE
- Muted field green: #E9EDE5
- Brass / warm gold accent: #D6B675
- Primary text: #182B24
- Muted text: #65736B
- Borders: #D9DED5

Typography:
- Manrope for display headings and brand typography.
- DM Sans for body text, navigation and supporting information.

Visual language:
- Capsule geometry and field markings as original graphic motifs.
- Clear editorial hierarchy and generous whitespace.
- Avoid generic football/cricket stock imagery and avoid visual cues that imply SUFUball is a variant of another sport.
- Responsive mobile-first navigation and layouts.
- Visible focus indicators and reduced-motion support.

## 7. Technical architecture

- Existing Vite + React + TypeScript application foundation is retained without replacing its existing marketplace entrypoint or deleting its application modules.
- The SUFUball public site is a separate Vite HTML entrypoint at `/sport`, with isolated React source under `src/sufuball/` and scoped visual styles.
- Both entrypoints are included in the Vite build. The existing root application remains mapped to `/`; `/sport` maps to the dedicated sport page.
- Public pages are informational and client-rendered from static application assets.
- No database, authentication, player registration, match engine, payment, or administrative application is introduced.
- Existing marketplace-specific source files are retained in Git history and are not deleted by the website implementation.
- Deployment configuration and production release are separate approval gates.

## 8. Privacy, accessibility and security

- No personal data collection is introduced in the first release.
- Contact mechanisms must use verified institutional contact details only.
- External document links must clearly identify their destination.
- Navigation must be keyboard accessible; mobile menu must expose expanded state.
- Respect reduced-motion preferences.
- Use semantic landmarks, heading order, meaningful link text and descriptive image alternatives.
- No secrets, API keys, private contact details or unapproved tracking scripts.

## 9. Release gates

Before public launch:
1. Reconcile canonical source geometry and drawings.
2. Review all public sport descriptions against the controlled rules.
3. Validate all external links and institutional status statements.
4. Confirm the deployed Vercel project is connected to this repository and uses the repository root as its build root, with the Vite build command and `dist` output. Confirm the `/sport` rewrite is retained.
5. Confirm the exact preview URL and build result for the website branch without promoting it to production.
6. Replace any placeholder contact route with a verified official contact channel or remove it.
7. Perform mobile and desktop visual checks.
8. Run production build and available tests locally or in an approved environment.
9. Inspect accessibility, metadata, broken links and browser console.
10. Review Vercel project/root-directory and branch deployment settings separately.
11. Obtain explicit production deployment authorisation.

## 10. Status

This is a website implementation and publication-control draft. It does not establish a governing body, adopt sport rules, register intellectual property or authorise deployment.
