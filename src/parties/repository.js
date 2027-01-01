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

/**
 * The waiting parties larger than `covers` that a table of `seats` could still seat, the one that joined first first.
 */
function largerWaiting(branchId, covers, seats, session) {
  return Party.find({branchId , state: 'waiting', covers: { $gt: covers, $lte: seats }})
.sort({ joinedAt: 1, partyId: 1 }).session(session).lean();
}

module.exports = { Party, byId, markSeated, setState,largerWaiting };