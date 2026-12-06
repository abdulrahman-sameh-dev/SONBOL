# SONBOL — UI/UX Guidelines and Wireframe Inventory

## Principles

1. **Two minutes, no account.** The farmer path is a single form and a result page. No registration, no app store, no password.
2. **One decision per screen.** Staff screens show the current gate and the next permitted action, nothing else.
3. **The control must be visible.** When approval is blocked, the screen says why ("you prepared this recommendation") rather than failing silently.
4. **Readable on a phone in the field.** Large tap targets, high contrast, no hover-only actions.
5. **Arabic first-class.** Every screen exists in English and Arabic with full right-to-left layout, not a machine translation layer.

## Wireframe inventory

Static wireframes were not produced as images; the working screens are the live prototype, which is the artefact the panel will see. Each screen below is a wireframe equivalent, described and linked.

| Screen | Route | Actor | Key elements |
|---|---|---|---|
| Home | `/` | Public | Problem, four-step service, illustrative photos with credit, entry to the request form |
| Request form | `/request` | Farm owner | Name, phone, governorate, village or area, plot area, crop, irrigation, consent, submit |
| Request confirmation | `/request/done` | Farm owner | Tracking code, tracking link, copy and share actions, PDF receipt |
| Status page | `/s/<token>` | Farm owner with link | Stored owner name, gate progress, advice when published, no case list |
| Receipt | `/s/<token>/receipt` | Farm owner | Printable receipt with QR code |
| Demo case | `/demo` | Reviewer | A fictional case showing the full path with sample data |
| Staff login | `/login` | Staff | Email and password |
| Case list and detail | `/cases`, `/cases/<id>` | Staff | Gate state, next action, sample, report, recommendation, order |
| Admin | `/admin` | Administrator | Users, roles, password reset, deactivation |
| KPI | `/kpi` | Manager | Counts and timestamps, no targets |
| User management | `/users` | Administrator | Create and deactivate users |

## Visual identity

| Token | Value | Use |
|---|---|---|
| Deep green | `#123B29` | Primary brand, headers, buttons |
| Mid green | `#2E6B40` | Secondary actions, accents |
| Cream | `#F1F3EC` | Page background |
| Gold | `#E3A21A` | Highlight, emphasis on a single element |
| Ink | `#16251B` | Body text on light surfaces |
| Muted sage | `#55655A` | Secondary text |
| Font — headings | Space Grotesk | Slide and page headings |
| Font — body | Inter | Body copy, tables, UI labels |

Typography scale: page title 32–40 px, section heading 18–24 px, body 14–16 px, caption 12 px. Line length capped at about 90 characters.

## Accessibility

- Colour contrast meets WCAG AA for body text on cream and on deep green.
- Every form field has a visible label, not a placeholder alone.
- Focus states are visible; the form is operable by keyboard.
- No information is carried by colour alone: gate states are labelled, not only coloured.
- Images carry alternative text; decorative images are marked decorative.

**Not yet assessed:** a screen-reader pass and a full keyboard walk-through have not been recorded. Say "not assessed" if asked.
