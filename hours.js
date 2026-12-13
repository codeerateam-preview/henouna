/* هنونة — opening-hours logic.
   No DOM, no globals beyond the exported object, so it can be unit-tested in Node.
   Handles after-midnight closing (a shift that opens at 12:00 and closes at 01:00
   is still open at 00:30 the next day) and a different Friday shift. */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Hours = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  function toMinutes(hhmm) {
    var parts = String(hhmm).split(':');
    return parseInt(parts[0], 10) * 60 + parseInt(parts[1] || '0', 10);
  }

  /* Wall-clock parts of `date` in an IANA zone: { weekday 0=Sunday..6=Saturday, minutes } */
  function zonedParts(date, tz) {
    var fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hour12: false,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
    var parts = fmt.formatToParts(date);
    var map = {};
    for (var i = 0; i < parts.length; i++) map[parts[i].type] = parts[i].value;
    var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    var hour = parseInt(map.hour, 10) % 24;
    return { weekday: days[map.weekday], minutes: hour * 60 + parseInt(map.minute, 10) };
  }

  /* Which shift is running, if any.
     A shift belongs to the day it opened. After-midnight hours (close < open) are
     checked against the previous day's shift as well. */
  function statusAt(schedule, date, tz) {
    var now = zonedParts(date, tz);
    var yesterday = (now.weekday + 6) % 7;
    var best = null;

    for (var i = 0; i < schedule.length; i++) {
      var shift = schedule[i];
      var open = toMinutes(shift.open);
      var close = toMinutes(shift.close);
      var overnight = close <= open;

      var opensToday = shift.days.indexOf(now.weekday) !== -1;
      var openedYesterday = shift.days.indexOf(yesterday) !== -1;

      var isOpen = false;
      if (opensToday && !overnight && now.minutes >= open && now.minutes < close) isOpen = true;
      if (opensToday && overnight && now.minutes >= open) isOpen = true;
      if (openedYesterday && overnight && now.minutes < close) isOpen = true;

      if (isOpen) {
        return { open: true, shift: shift, closesAt: shift.close, weekday: now.weekday };
      }
      if (opensToday && now.minutes < open && (!best || open < best.at)) {
        best = { at: open, shift: shift };
      }
    }

    return { open: false, opensAt: best ? best.shift.open : null, shift: best ? best.shift : null };
  }

  return { toMinutes: toMinutes, zonedParts: zonedParts, statusAt: statusAt };
});
