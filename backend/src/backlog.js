/**
 * Public backlog state. The public page text is derived from this, so it can only say what the
 * system can currently keep (rule 7). No fixed review time is ever promised.
 */
export function backlogState(reports, config, today = new Date().toISOString().slice(0, 10)) {
  const open = reports.filter((r) => r.status === 'open' || r.status === 'awaiting_second');
  const dayMs = 86_400_000;
  const age = (r) => Math.max(0, Math.round((Date.parse(today) - Date.parse(r.receivedDay)) / dayMs));
  const oldest = open.reduce((m, r) => Math.max(m, age(r)), 0);
  const perDay = config.reviewersOnDuty * config.reviewsPerReviewerPerDay;
  const daysToClear = perDay > 0 ? Math.ceil(open.length / perDay) : null;
  let state = 'normal';
  if (config.intakePaused) state = 'paused';
  else if (config.reviewersOnDuty === 0 || oldest > config.backlogBusyDays) state = 'busy';
  const text = {
    paused: 'New reports are paused right now. Nothing you send will be accepted until intake reopens.',
    busy: 'Reviews are running behind. Reports are still accepted, but publishing can take longer than usual.',
    normal: 'Reports are accepted and reviewed by people. There is no fixed time for review.',
  }[state];
  return { state, text, openCount: open.length, oldestDays: oldest, daysToClear, targetDays: config.reviewTargetDays };
}
