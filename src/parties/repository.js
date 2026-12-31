'use strict';
const mongoose = require('mongoose');

const Party = mongoose.model('Party', new mongoose.Schema({
  branchId: { type: String, required: true },
  partyId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  covers: { type: Number, required: true },
  phone: { type: String, default: null },
  state: { type: String, enum: ['waiting', 'seated', 'left', 'cleared'], default: 'waiting' },
  joinedAt: { type: Date, required: true },
  position: { type: Number, required: true },
  quotedMinutes: { type: Number, required: true },
  quotedAt:     { type: Date,   required: true },
  waitedMinutes:{ type: Number, default: null },
}, { collection: 'parties' }));

/** The next party id in the branch: 'W' and a number of at least three digits, W001 first.*/
async function nextId(branchId,session) {
  const count = await Party.countDocuments({ branchId }, { session });
  return `W${String(count + 1).padStart(3, '0')}`;
}

function waitingCount(branchId,session) {
  return Party.countDocuments({ branchId, state: 'waiting' }, { session });
}

async function insert(party,session) {
  await Party.create([party],{ session });
}

function byId(branchId, partyId,session) {
  return Party.findOne({ branchId, partyId }).session(session).lean();
}

/** The party is at a table: no longer waiting, its real wait stamped once. */
async function markSeated( branchId, partyId, waitedMinutes,session ) {
  await Party.updateOne( { branchId, partyId }, { $set: { state: 'seated', waitedMinutes } }, { session } );
}

async function setState(branchId, partyId, state, session) {
  await Party.updateOne({ branchId, partyId }, { $set: { state } }, { session });
}

module.exports = { nextId, waitingCount, insert, byId, markSeated,setState };