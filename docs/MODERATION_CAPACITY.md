# Moderation capacity

Reports are reviewed by people. The public site must only say what the system can do today.

## Staffing calculator

```
reports_per_day      = expected new reports per day
minutes_per_report   = average review time (single reviewer), plus second review for severity 3 and 4 or clustered
productive_minutes   = minutes a reviewer can review per shift (usually 240 to 300)
reviews_per_reviewer = productive_minutes / minutes_per_report
reviewers_needed     = ceil(reports_per_day * (1 + share_needing_two) / reviews_per_reviewer)
```

Example: 40 reports a day, 12 minutes each, 20 percent need two reviewers, 270 productive minutes.
`reviews_per_reviewer = 22.5`, so `reviewers_needed = ceil(40 * 1.2 / 22.5) = 3`.

## Settings the API reads

`REVIEWERS_ON_DUTY`, `REVIEWS_PER_REVIEWER_PER_DAY`, `BACKLOG_BUSY_DAYS`, `REVIEW_TARGET_DAYS`, `INTAKE_PAUSED`.

`GET /api/backlog` returns `normal`, `busy` or `paused`. The public banner text comes from that state. With nobody on duty the state is `busy`. The public text never states a number of hours or days (rule 7). `REVIEW_TARGET_DAYS` is internal only.

## Open decision

Submission time is stored at day precision (rule 2), so review age is counted in whole days, not the 72 hour timers in the brief. Confirm this is acceptable, or accept a finer time stored only until decision.
