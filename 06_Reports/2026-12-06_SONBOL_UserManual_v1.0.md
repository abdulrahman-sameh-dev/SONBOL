# SONBOL — User Manual (draft v0.1)

Status: **draft, not reviewed by the team and not tested with a real user.** Written from the working prototype at https://sonbol-self.vercel.app on 6 Dec 2026. Do not present it as approved until Nada has walked through it with one person who has never seen the system.

## 1. Farm owner — request a soil analysis

1. Open **https://sonbol-self.vercel.app** on any phone. No app, no account.
2. Press the request button on the home page.
3. Fill in: your name, your phone number, the governorate, the village or area, the plot area in feddan, the crop (or the crop you plan to grow), and how you irrigate.
4. Read the consent line and tick it.
5. Press submit. The confirmation page shows a **tracking code** (for example `R-0004`) and a **tracking link**.
6. Use the buttons on that page to copy the code, copy the link, share on WhatsApp, or save a PDF receipt. Keep the link: it is the only way back to your case, because there is no login.
7. Open the tracking link at any time to see how far your case has progressed through the six gates. The page shows your name as registered and the gate status. Advice appears only after an engineer has approved it.

If the link is lost, contact the team with your phone number and the tracking code.

## 2. Field staff — record a sample (G1)

1. Sign in at `/login` with the staff account you were given.
2. Open the case from `/cases`.
3. Record the sample code, the collection date and the depth, and attach the sample photo.
4. Confirm custody. The gate G1 is recorded and the case moves to G2.
5. Dispatch the sample to the qualified laboratory.

A sample without a label or with a damaged seal must be rejected at this step. The system will not accept a dispatch without the required evidence.

## 3. Operations staff — upload a laboratory report (G2) and release an order (G5)

**G2:** open the case, upload the laboratory PDF and enter the sample ID. The system checks that the ID matches the case. A mismatch is rejected and the gate is not passed.

**G5:** the order can be released only when G3 and G4 are passed and no critical issue is open. The 75% deposit is checked by a person before you confirm; the system does not record the money.

## 4. Engineer — approve a recommendation (G3)

1. Sign in and open the case with a passed G2.
2. Read the laboratory report and the draft recommendation.
3. Press approve.

If you prepared the draft, the system refuses and explains why. That is deliberate: the engineer who prepares advice cannot approve it. A second, qualified engineer must do it.

## 5. Administrator — manage users

1. Sign in with an administrator account.
2. Open `/users` to create a user, set the role and deactivate a user who has left.
3. Open `/admin` to reset a password.

Roles: admin, operations, field, engineer. Give each person the smallest role that lets them do their job.

## 6. Manager — read the KPI page and export data

1. Open `/kpi` for counts and timestamps of cases and gates. The page shows activity, not targets.
2. Export a CSV from `/api/export/<kind>` where `kind` is one of `cases`, `samples`, `lab_reports`, `recommendations`, `orders`, `follow_ups`, `issues`, `audit`. Only admin and operations can export.

## 7. What the system does not do

- It does not take payments or record deposits.
- It does not send messages to farmers; the team calls or messages them.
- It does not back up data automatically, and there is no restore procedure yet.
- It does not delete data after 12 months; that policy is not implemented.
- It has no farmer login, so there is no farmer-side history page.

## 8. If something goes wrong

| Symptom | What to do |
|---|---|
| Page does not open | Check the address and the connection; try again in a minute |
| Tracking link does not open | Copy the link completely, including the part after `/s/` |
| Cannot sign in | Ask the administrator to reset the password |
| Form refuses to submit | Check the phone number and the plot area; both are required |
| Error after an action | Note the time and the case code, tell the technical lead |
