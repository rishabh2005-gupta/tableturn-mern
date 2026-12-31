'use strict';

/** The same instant without its milliseconds: every time the app stores and answers is to the whole second. */
function wholeSecond(date) {
  return new Date(Math.floor(date.getTime() / 1000) * 1000);
}
/** Whole elapsed minutes between two instants, rounded down. */
function minutesBetween(start, end) {
  return Math.floor((end.getTime() - start.getTime()) / 60000);
}
/** An instant as the API writes it: ISO 8601 in UTC, to the whole second, ending in Z. */
function iso(date) {
  return wholeSecond(date).toISOString().replace('.000Z', 'Z');
}

module.exports = { wholeSecond, iso ,minutesBetween};