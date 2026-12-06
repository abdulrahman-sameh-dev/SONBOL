# SONBOL — Analysis and Design Diagrams

Every diagram below is Mermaid source and renders on GitHub. They describe the system that exists at commit `5833c04` plus the documentation branch; where a behaviour is planned rather than built, the diagram says so.

## 1. Use case diagram

```mermaid
flowchart LR
  FO([Farm owner])
  FS([Field staff])
  OP([Operations staff])
  EN([Engineer])
  AD([Administrator])
  LB([Laboratory])
  SP([Compost supplier])

  subgraph S["SONBOL platform"]
    UC1["UC-01 Submit soil request"]
    UC2["UC-02 Record and dispatch sample"]
    UC3["UC-03 Upload lab report"]
    UC4["UC-04 Approve recommendation (G3)"]
    UC5["UC-05 Release compost order (G5)"]
    UC6["UC-06 Close case (G6)"]
    UC7["UC-07 Check status by tracking link"]
    UC8["UC-08 Manage users and roles"]
    UC9["UC-09 Export cases and KPIs"]
  end

  FO --> UC1
  FO --> UC7
  FS --> UC2
  FS --> UC6
  OP --> UC3
  OP --> UC5
  EN --> UC4
  AD --> UC8
  OP --> UC9
  LB -.->|issues report| UC3
  SP -.->|supplies batch| UC5
  UC4 -.->|includes| G3["Constraint: approver is not the preparer"]
```

## 2. Data flow diagram — context level (level 0)

```mermaid
flowchart LR
  FO([Farm owner])
  LB([Laboratory])
  SP([Supplier])
  PM([Project manager / sponsor])
  SYS(("SONBOL service<br/>1.0"))

  FO -- "request, payment at G1" --> SYS
  SYS -- "tracking link, advice, order status" --> FO
  LB -- "soil report PDF" --> SYS
  SYS -- "sample dispatch" --> LB
  SP -- "batch specification, invoice" --> SYS
  SYS -- "purchase order, deposit confirmation" --> SP
  SYS -- "KPI, EVM and case status" --> PM
```

## 3. Data flow diagram — level 1

```mermaid
flowchart TB
  FO([Farm owner])
  LB([Laboratory])
  OP([Operations / field staff])
  EN([Engineer])

  P1["P1 Intake and validation"]
  P2["P2 Sample custody (G1)"]
  P3["P3 Lab report ingestion (G2)"]
  P4["P4 Recommendation and approval (G3)"]
  P5["P5 Order and supply (G4, G5)"]
  P6["P6 Follow-up and closure (G6)"]
  P7["P7 Status publication"]
  P8["P8 Reporting and export"]

  D1[("D1 farms and plots")]
  D2[("D2 cases and gate records")]
  D3[("D3 samples and lab reports")]
  D4[("D4 recommendations, orders, follow-ups")]
  D5[("D5 users and roles")]

  FO -->|"intake data"| P1
  P1 --> D1
  P1 --> D2
  OP -->|"sample data"| P2
  P2 --> D3
  P2 --> D2
  LB -->|"report PDF"| P3
  P3 --> D3
  P3 --> D2
  EN -->|"approval decision"| P4
  P4 --> D4
  P4 --> D2
  OP -->|"order confirmation"| P5
  P5 --> D4
  P5 --> D2
  OP -->|"delivery and survey"| P6
  P6 --> D4
  P6 --> D2
  D2 --> P7
  P7 -->|"gate progress"| FO
  D2 --> P8
  D4 --> P8
  P8 -->|"CSV, KPI"| OP
  D5 -.->|"authorises"| P1
  D5 -.->|"authorises"| P4
  D5 -.->|"authorises"| P5
```

## 4. Sequence diagram — G3 approval (the control the project is built around)

```mermaid
sequenceDiagram
  autonumber
  actor E as Engineer (independent)
  actor O as Operations staff
  participant UI as Staff portal (Next.js)
  participant S as Server action
  participant DB as Postgres

  O->>UI: Open case, upload lab report
  UI->>S: submitLabReport(caseId, file, sampleId)
  S->>DB: verify sample ID matches case
  DB-->>S: match
  S->>DB: insert lab_reports, record gate G2
  S-->>UI: G2 passed
  E->>UI: Open draft recommendation
  UI->>S: approveRecommendation(caseId)
  S->>DB: read recommendation.prepared_by and current user
  alt current user is the preparer
    S-->>UI: refusal — self-approval blocked
    Note over S,DB: No gate row is written. This is REQ-005.
  else current user is a different engineer
    S->>DB: insert case_gates(G3, passed_by, passed_at)
    S->>DB: publish advice to the case status token
    S-->>UI: G3 passed, advice published
  end
```

## 5. Activity diagram — farmer journey

```mermaid
flowchart TD
  A([Farm owner opens the public page]) --> B[Fill the intake form]
  B --> C{Valid data?}
  C -- No --> B
  C -- Yes --> D[Case created, tracking code issued]
  D --> E[Farm owner pays EGP 2,700 at G1 - manual check]
  E --> F[Field staff records the sample and dispatches it]
  F --> G[Laboratory returns the report]
  G --> H{Sample ID matches?}
  H -- No --> I[Rejected, case held]
  H -- Yes --> J[Engineer reviews and drafts advice]
  J --> K{Approver is a different engineer?}
  K -- No --> L[Blocked by the system]
  K -- Yes --> M[Advice published to the farmer]
  M --> N{Farmer wants inputs?}
  N -- No --> R[Follow-up and closure]
  N -- Yes --> O[75% deposit paid - manual check]
  O --> P{G3 and G4 passed, no open critical issue?}
  P -- No --> Q[Order blocked]
  P -- Yes --> S[Supplier purchase order released]
  S --> T[Delivery confirmed]
  T --> R
  R --> U{Satisfaction 4 of 5 or more?}
  U -- No --> V[Case held open for correction]
  U -- Yes --> W([Case closed into farm history])
```

## 6. State diagram — case lifecycle across G1–G6

```mermaid
stateDiagram-v2
  [*] --> Intake
  Intake --> G1_Sample: form submitted
  G1_Sample --> Rejected: unlabelled bag or damaged seal
  G1_Sample --> G2_LabReport: sample logged and dispatched
  G2_LabReport --> Rejected: sample ID mismatch or missing unit
  G2_LabReport --> G3_Advice: report linked to case
  G3_Advice --> Blocked_SelfApproval: preparer attempts approval
  Blocked_SelfApproval --> G3_Advice: different engineer acts
  G3_Advice --> AdvicePublished: independent sign-off recorded
  AdvicePublished --> G4_Product: farmer requests supply
  AdvicePublished --> G6_Closure: farmer declines inputs
  G4_Product --> Rejected: foreign matter or unverified source
  G4_Product --> G5_Order: batch cleared
  G5_Order --> Blocked_NoDeposit: 75% deposit missing
  Blocked_NoDeposit --> G5_Order: deposit received
  G5_Order --> Delivered: purchase order released and delivered
  Delivered --> G6_Closure: delivery confirmed
  G6_Closure --> Held: satisfaction below 4 of 5 or open complaint
  Held --> G6_Closure: corrective action
  G6_Closure --> [*]: saved to farm history
  Rejected --> [*]
```

## 7. Class diagram (domain model)

The application is written in TypeScript with functions and SQL rather than classes, so this diagram is the domain model expressed as classes: it documents the entities and their relationships, not the runtime structure.

```mermaid
classDiagram
  class Farm {
    +int id
    +string code
    +string ownerName
    +string phone
    +string village
    +bool consent
  }
  class Plot {
    +int id
    +string code
    +string crop
    +string irrigation
    +decimal areaFeddan
  }
  class Case {
    +int id
    +string code
    +string statusToken
    +string status
    +open() void
    +close() void
  }
  class GateRecord {
    +string gate
    +int passedBy
    +datetime passedAt
    +string note
  }
  class Sample {
    +string sampleCode
    +datetime collectedAt
    +string depthCm
  }
  class LabReport {
    +string labName
    +datetime receivedAt
    +file pdf
  }
  class Recommendation {
    +int preparedBy
    +int approvedBy
    +text body
    +approve(engineer) bool
  }
  class ProductOrder {
    +decimal amount
    +bool depositReceived
  }
  class FollowUp {
    +datetime doneAt
    +text note
  }
  class User {
    +string name
    +string role
    +bool active
  }

  Farm "1" --> "*" Plot
  Farm "1" --> "*" Case
  Plot "1" --> "*" Case
  Case "1" --> "*" GateRecord
  Case "1" --> "0..1" Sample
  Sample "1" --> "0..1" LabReport
  Case "1" --> "0..1" Recommendation
  Case "1" --> "0..1" ProductOrder
  Case "1" --> "*" FollowUp
  User "1" --> "*" Case : created
  User "1" --> "*" GateRecord : passed
  Recommendation --> User : preparedBy / approvedBy
```

## 8. Entity-relationship diagram

See [`2026-12-06_SONBOL_ERDiagram_v1.0.md`](2026-12-06_SONBOL_ERDiagram_v1.0.md). It is generated from the migrations, which are the source of truth.
