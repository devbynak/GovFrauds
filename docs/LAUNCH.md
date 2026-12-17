# Launch checklist

Staged rollout: set `ENABLED_STATES` and `ENABLED_OFFICE_TYPES` (empty means all), widen in steps. `INTAKE_PAUSED=true` stops intake at once.

- [ ] Postgres store added and tested
- [ ] Name, domain and trademark check done
- [ ] Pilot office type chosen
- [ ] Counsel reviewed terms, privacy, grievance, takedown
- [ ] Grievance officer, team, funding, governance filled in (all Pending today)
- [ ] Hindi and Malayalam translated and reviewed (not built yet)
- [ ] Security review of THREAT_MODEL, backup drill done
- [ ] Reviewers trained, `REVIEWERS_ON_DUTY` set, capacity calculator run
- [ ] `DEMO_DATA=false`, banner gone, no sample records visible
- [ ] Incident and takedown playbooks rehearsed
- [ ] Axe, Lighthouse and E2E runs passed (not set up yet)
