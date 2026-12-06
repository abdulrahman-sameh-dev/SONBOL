# SONBOL data model (ER diagram)

Generated from `migrations/001_init.sql` and `migrations/002_requests.sql` (commit 5833c04 plus this branch). Column lists are trimmed to 14 per table. The migrations are the source of truth.

```mermaid
erDiagram
  farms ||--o{ plots : "farm_id"
  farms ||--o{ cases : "farm_id"
  plots ||--o{ cases : "plot_id"
  users ||--o{ cases : "created_by"
  cases ||--o{ case_gates : "case_id"
  users ||--o{ case_gates : "passed_by"
  cases ||--o{ samples : "case_id"
  users ||--o{ samples : "collected_by"
  cases ||--o{ lab_reports : "case_id"
  samples ||--o{ lab_reports : "sample_id"
  users ||--o{ lab_reports : "uploaded_by"
  cases ||--o{ recommendations : "case_id"
  users ||--o{ recommendations : "prepared_by"
  users ||--o{ recommendations : "approved_by"
  cases ||--o{ follow_ups : "case_id"
  users ||--o{ follow_ups : "done_by"
  cases ||--o{ issues : "case_id"
  cases ||--o{ product_orders : "case_id"
  cases ||--o{ farm_requests : "case_id"
  users {
    serial id
    text name
    text email
    text password_hash
    text role
    boolean active
    timestamptz created_at
  }
  farms {
    serial id
    text code
    text owner_name
    text phone
    text village
    boolean consent
    text contact_pref
    text notes
    timestamptz created_at
  }
  plots {
    serial id
    int farm_id
    text code
    text crop
    text variety
    text growth_stage
    text irrigation
    numeric area_feddan
  }
  cases {
    serial id
    text code
    int farm_id
    int plot_id
    text package
    text status_token
    int created_by
    timestamptz created_at
    timestamptz closed_at
  }
  case_gates {
    int case_id
    text gate
    int passed_by
    timestamptz passed_at
    text note
  }
  samples {
    serial id
    int case_id
    text sample_code
    timestamptz collected_at
    int collected_by
    text depth_cm
    int points
    text lab_name
    timestamptz dispatched_at
    timestamptz received_at
    text custody_note
    boolean identity_ok
    boolean custody_ok
    boolean lab_accepted
  }
  lab_reports {
    serial id
    int case_id
    int sample_id
    date report_date
    text methods
    text results
    text file_name
    text file_mime
    bytea file_data
    boolean right_sample
    boolean tests_complete
    boolean units_checked
    int uploaded_by
    timestamptz created_at
  }
  recommendations {
    serial id
    int case_id
    int version
    jsonb sections
    text status
    int prepared_by
    int approved_by
    timestamptz approved_at
    timestamptz created_at
  }
  follow_ups {
    serial id
    int case_id
    text kind
    date due_at
    timestamptz done_at
    text note
    text farmer_feedback
    int done_by
  }
  issues {
    serial id
    int case_id
    text kind
    boolean critical
    text description
    text status
    text disposition
    timestamptz created_at
    timestamptz closed_at
  }
  product_orders {
    serial id
    int case_id
    text product_name
    text supplier_name
    text quantity
    text status
    date delivery_date
    boolean docs_checked
    text note
    timestamptz created_at
  }
  audit_log {
    bigserial id
    timestamptz at
    int user_id
    text action
    text entity
    int entity_id
    jsonb detail
  }
  farm_requests {
    serial id
    text code
    text status_token
    text name
    text phone
    text governorate
    text village
    numeric area_feddan
    text crop
    text irrigation
    text concern
    boolean consent
    text lang
    text status
  }
```
Notes
- `status_token` on `cases` and on `farm_requests` is a random 128-bit hex string used by the public status link.
- `audit_log` records the acting user, action, entity and entity id.
- `recommendations.prepared_by` and `approved_by` are separate columns; the G3 rule refuses an approver who is the preparer.
