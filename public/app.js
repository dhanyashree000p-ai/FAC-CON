});

document.addEventListener('change', e => {
  const k = e.target.dataset.f;
  if (!k || k === 'q' || k === 'msg' || k === 'sched_msg' || k === 'sched_custom') return;
  const v = e.target.value;
  if (k === 'reason' && S.b) {
    S.b.reason = v;
  } else if (k === 'sched_reason' && S.sched) {
    S.sched.reason_id = v;
    render();
  } else if (k === 'tt_fac') {
    S.tt_fac = v;
    render();
  } else {
    S[k] = v;
    render();
  }
});

function draw() {
  const a = document.activeElement;
  if (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && a.closest('main')) return;
  render();
}

// Initial Bootstrapping
async function init() {
  initRealtime();
  await fetchBootstrap();
}
