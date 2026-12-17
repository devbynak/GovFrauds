# Incident, abuse and takedown playbook (draft)

## Incident
1. Pause intake (`INTAKE_PAUSED=true`). 2. Preserve the audit log. 3. Rotate `AUTH_SECRET` to end all desk sessions. 4. Assess whether any raw text could have been exposed. 5. Tell affected people through the public notice, never by tracing reporters. 6. Write a post incident note.

## Abuse and flooding
Lower `SUBMITS_PER_HOUR` or `FLOOD_PER_MINUTE`, pause intake if needed. Clustered duplicates are flagged for reviewers, never deleted automatically.

## Takedown
A named person or office may ask for a published report to be reviewed. A second reviewer decides. The decision is recorded in the audit log by reference. Timelines depend on counsel (Pending).
