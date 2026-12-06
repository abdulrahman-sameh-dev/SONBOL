# SONBOL — Ethics, Data and Responsible AI Use

Required by Trainee Guidance section 16.

## Data collected

| Data | Who | Why | Where it lives |
|---|---|---|---|
| Farmer name, phone, village or area, plot area, crop, irrigation | Farm owner at intake | To arrange the sample visit and contact the farmer | Application database |
| Soil sample records and laboratory reports | Field staff and laboratory | To produce the recommendation | Application database (PDF stored in the database, 5 MB limit) |
| Recommendation and follow-up notes | Engineer and field staff | To give advice and follow up | Application database |

No financial account data, no national ID, no health data.

## Controls in place

- Consent is captured at intake and stored with the farm record.
- The public status page is reached through a random tracking token; there is no farmer login and no browsable list of cases.
- Staff access is role-based (admin, operations, field, engineer); the export endpoints refuse unauthorised roles.
- Personal data is masked where it is not needed for the task.

## Controls that are planned, not built

- **12-month deletion** of case data is a policy statement, not a job in the code.
- **Token revocation within 2 hours** is a documented procedure with no automated feature.
- **Weekly backups and a restore drill** are not implemented.

Say "planned" when asked. Do not describe these as working controls.

## Interviews

15 structured interviews were conducted in the pilot area with farm owners (275 feddan in total). Participation was voluntary, the purpose of the research was explained, and only the information needed for the study was collected. Responses are aggregated; no individual is named in the documentation. **Unconfirmed:** the written consent or information sheet used in the field has not been supplied, and the name of the research centre the interviewing team member works for has not been recorded.

## AI use

AI tools were used to draft and check documentation, to help produce the presentation and to review the application code. Every number in the plan, the model and the presentation was checked against the team's own sources or the application code before it was used. The team, not the tool, is responsible for the content. Disclose AI assistance if the organizer asks for it.

## Photo and image licences

See `../CREDITS.md`.
