let passed = 0;
let failed = 0;

export function test(name, fn) {
  try {
    fn();
    passed++;
    log('✅ ' + name);
  } catch (e) {
    failed++;
    log('❌ ' + name + ': ' + e.message);
  }
}

export function assert(condition, msg) {
  if (!condition) throw new Error(msg ?? 'Assertion failed');
}

export function assertEqual(a, b, msg) {
  if (a !== b) throw new Error(msg ?? `Expected "${b}", got "${a}"`);
}

export function assertNotEqual(a, b, msg) {
  if (a === b) throw new Error(msg ?? `Expected values to differ, both are "${a}"`);
}

export function summary() {
  const total = passed + failed;
  log(`\nTotal: ${total} | ✅ ${passed} passed | ❌ ${failed} failed`);
}

function log(msg) {
  const p = document.createElement('p');
  p.textContent = msg;
  if (msg.startsWith('❌')) p.style.color = '#dc2626';
  if (msg.startsWith('\n')) p.style.marginTop = '12px';
  const results = document.getElementById('results') ?? document.body;
  results.appendChild(p);
  console.log(msg);
}
