'use strict';
const { Party } = require('../parties/repository');

/** The next party id in the branch: 'W' and a number of at least three digits, W001 first.*/
async function nextId(branchId,session) {
  const count = await Party.countDocuments({ branchId }, { session });
  return `W${String(count + 1).padStart(3, '0')}`;
}

/** How many parties of the branch are still waiting (a new party's position is one more). */
function waitingCount(branchId,session) {
  return Party.countDocuments({ branchId, state: 'waiting' }, { session });
}

async function insert(party,session) {
  await Party.create([party],{ session });
}

module.exports = { nextId, waitingCount, insert };