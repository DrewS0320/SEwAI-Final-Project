# KartScope Database Design

**Database:** PostgreSQL (Supabase-hosted for the final shared application)
**Source of structural truth:** [`database/schema.sql`](../database/schema.sql)
**Document status:** Describes the checked-in schema as supplied for the December 8, 2026 submission.

## 1. Entity-relationship diagram

```mermaid
erDiagram
    users ||--o{ race_results : owns
    users ||--o{ password_reset_tokens : has
    users {
        INTEGER id PK
        VARCHAR_50 username
        VARCHAR_255 email UK
        TEXT password_hash
        TIMESTAMPTZ created_at
    }
    race_results {
        INTEGER id PK
        INTEGER user_id FK
        VARCHAR_100 track_name
        NUMERIC_5_2 score
        INTEGER finish_time_ms
        JSONB analysis_data
        TIMESTAMPTZ created_at
    }
    password_reset_tokens {
        INTEGER id PK
        INTEGER user_id FK
        TEXT token_hash UK
        TIMESTAMPTZ expires_at
        TIMESTAMPTZ used_at
        TIMESTAMPTZ created_at
    }
```

Each user may have zero or more saved race results and zero or more password-reset token records. Each race result and each reset-token row belongs to **exactly one user** through a non-null foreign key.

## 2. Table definitions

### `users`

| Column | PostgreSQL type | Constraints / meaning |
|---|---|---|
| `id` | `SERIAL` | Primary key; auto-generated integer identifier |
| `username` | `VARCHAR(50)` | Required; **not** declared unique in the checked-in SQL |
| `email` | `VARCHAR(255)` | Required and unique |
| `password_hash` | `TEXT` | Required; stores password hash, not plaintext |
| `created_at` | `TIMESTAMPTZ` | Defaults to current timestamp |

### `race_results`

| Column | PostgreSQL type | Constraints / meaning |
|---|---|---|
| `id` | `SERIAL` | Primary key |
| `user_id` | `INTEGER` | Required; foreign key to `users(id)` with `ON DELETE CASCADE` |
| `track_name` | `VARCHAR(100)` | Required |
| `score` | `NUMERIC(5,2)` | Required; `CHECK (score BETWEEN 0 AND 100)` |
| `finish_time_ms` | `INTEGER` | Required; `CHECK (finish_time_ms > 0)` |
| `analysis_data` | `JSONB` | Required; stores detailed analysis metrics and other result data |
| `created_at` | `TIMESTAMPTZ` | Defaults to current timestamp |

The index `idx_race_results_user_id` on `race_results(user_id)` supports lookups of saved races for a particular account.

### `password_reset_tokens`

| Column | PostgreSQL type | Constraints / meaning |
|---|---|---|
| `id` | `SERIAL` | Primary key |
| `user_id` | `INTEGER` | Required; foreign key to `users(id)` with `ON DELETE CASCADE` |
| `token_hash` | `TEXT` | Required and unique; stores a hashed reset token |
| `expires_at` | `TIMESTAMPTZ` | Required; token-expiration timestamp |
| `used_at` | `TIMESTAMPTZ` | Optional; can record token redemption |
| `created_at` | `TIMESTAMPTZ` | Required; defaults to current timestamp |

## 3. Relationships and integrity rules

- **User → Race results (1:N):** A saved result belongs to one `users.id`. Deleting its user cascades to that user's saved races.
- **User → Reset tokens (1:N):** A reset token belongs to one `users.id`. Deleting its user cascades to the token records.
- **Unique constraints:** `users.email` and `password_reset_tokens.token_hash` must not repeat.
- **Value constraints:** The schema enforces scores in the inclusive range 0–100 and positive finish times in milliseconds.
- **JSONB:** `analysis_data` is required, but the database schema does not independently enforce a fixed internal JSON shape.
- **Nullability detail:** `created_at` is given a default value on `users` and `race_results`, but the SQL does **not** explicitly declare those two columns `NOT NULL`. `password_reset_tokens.created_at` is explicitly `NOT NULL`.

## 4. Design rationale and boundaries

The relational columns support core querying and integrity checking, while `analysis_data` keeps detailed race output flexible as metrics evolve. Account ownership is explicit through foreign keys rather than relying on usernames or filenames. Password and recovery-token hashes reduce the need to store credential material in plaintext.

The final shared database is hosted on Supabase; the early Docker-based local database plan is no longer the primary deployment architecture. Authentication, authorization, password-reset policy, and per-user data filtering are implemented at the application layer. **This schema does not, by itself, demonstrate that PostgreSQL row-level security policies are enabled.**

**Verification boundary:** The ER diagram and constraints are derived from the committed SQL file, not an independent inspection of the live Supabase database. If the hosted database has been changed manually without updating `schema.sql`, the live schema may differ.

**Related documentation:** [Architecture](architecture.md) · [Requirements](requirements.md) · [Setup](setup.md)
