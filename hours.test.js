/* Opening-hours tests. Run: node hours.test.js
   Covers the two things that break on restaurant sites: a shift that closes
   after midnight, and a Friday with different hours. Times are Africa/Cairo. */
const assert = require('assert');
const Hours = require('./hours.js');
const DATA = require('./content.js');

const tz = DATA.hours.tz;
const schedule = DATA.hours.schedule;

/* Build a Date whose Cairo wall clock is the given day/time.
   We search for a UTC instant that lands on that Cairo wall clock, which keeps
   the test independent of the machine's own timezone. */
function cairoDate(weekday, hh, mm) {
  // Start from a known Sunday and walk forward in 15-minute steps.
  const base = Date.UTC(2026, 11, 6, 0, 0, 0); // Sunday 6 Dec 2026, 00:00 UTC
  const start = base + weekday * 86400000 - 86400000;
  for (let offset = 0; offset < 172800000; offset += 60000) {
    const candidate = new Date(start + offset);
    const parts = Hours.zonedParts(candidate, tz);
    if (parts.weekday === weekday && parts.minutes === hh * 60 + mm) return candidate;
  }
  throw new Error('no instant found for ' + weekday + ' ' + hh + ':' + mm);
}

let passed = 0;
function check(name, actual, expected) {
  assert.deepStrictEqual(actual, expected, name + ': expected ' + JSON.stringify(expected) + ', got ' + JSON.stringify(actual));
  passed++;
}

// Saturday 6 Dec 2026 = weekday 6
check('open at 12:00 Saturday (opening minute)',
  Hours.statusAt(schedule, cairoDate(6, 12, 0), tz).open, true);
check('closed at 11:59 Saturday (before opening)',
  Hours.statusAt(schedule, cairoDate(6, 11, 59), tz).open, false);
check('open at 23:30 Saturday',
  Hours.statusAt(schedule, cairoDate(6, 23, 30), tz).open, true);
check('open at 00:30 Sunday (after-midnight carry-over from Saturday)',
  Hours.statusAt(schedule, cairoDate(0, 0, 30), tz).open, true);
check('closed at 01:00 Sunday (closing minute)',
  Hours.statusAt(schedule, cairoDate(0, 1, 0), tz).open, false);
check('closed at 09:00 Sunday',
  Hours.statusAt(schedule, cairoDate(0, 9, 0), tz).open, false);

// Friday = weekday 5, opens 13:00 and closes 02:00
check('closed at 12:30 Friday (Friday opens late)',
  Hours.statusAt(schedule, cairoDate(5, 12, 30), tz).open, false);
check('open at 13:00 Friday',
  Hours.statusAt(schedule, cairoDate(5, 13, 0), tz).open, true);
check('open at 01:30 Saturday (Friday shift runs past midnight)',
  Hours.statusAt(schedule, cairoDate(6, 1, 30), tz).open, true);
check('closed at 02:00 Saturday (Friday shift ends)',
  Hours.statusAt(schedule, cairoDate(6, 2, 0), tz).open, false);

// Next opening time when closed
const closedMorning = Hours.statusAt(schedule, cairoDate(1, 9, 0), tz);
check('closed Monday morning reports the next opening time',
  closedMorning.open === false && closedMorning.opensAt, '12:00');

// The status carries the closing time while open, for the "closes at" label
const openShift = Hours.statusAt(schedule, cairoDate(2, 20, 0), tz);
check('open status carries closing time', openShift.closesAt, '01:00');

// Every section has items and a price on each item
DATA.menu.sections.forEach((section) => {
  assert.ok(section.items.length > 0, 'section ' + section.id + ' has items');
  section.items.forEach((item) => {
    assert.ok(typeof item.price === 'number' && item.price > 0, 'price on ' + item.ar);
    assert.ok(item.ar && item.en, 'both names on ' + item.ar);
  });
});
passed++;

// Both dictionaries carry the same keys
const arKeys = Object.keys(DATA.i18n.ar).sort();
const enKeys = Object.keys(DATA.i18n.en).sort();
assert.deepStrictEqual(arKeys, enKeys, 'ar and en dictionaries have the same keys');
passed++;

console.log('ok — ' + passed + ' checks passed');
