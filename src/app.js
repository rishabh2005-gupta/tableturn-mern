'use strict';
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const db = require('./db');
const log =require('./log');
const { document } = require('./openapi');
const tableRepository = require('./tables/repository');
const partyRepository = require('./parties/repository');
const waitlistRepository = require('./waitlist/repository');
const seatingRepository = require('./seatings/repository');
const eventRepository = require('./events/repository');
const { makeTableService } = require('./tables/service');
const { makeTableRouter } = require('./tables/router');
const { makeWaitlistService } = require('./waitlist/service');
const { makeWaitlistRouter } = require('./waitlist/router');
const { makePartyService } = require('./parties/service');
const { makePartyRouter } = require('./parties/router');
const { makeSeatingService } = require('./seatings/service');
const { makeSeatingRouter } = require('./seatings/router');
const { makeLastRoute, errorHandler } = require('./errors/middleware');
const { Unavailable } = require('./errors') ;
/** Builds the Express app. It never connects to the database and never listens: server.js and tests do that. */
function createApp({ settings, clock }) {
 
  const app = express();
  const { inTransaction } =db ;
  const tables = makeTableService({ repository: tableRepository, seatings: seatingRepository, clock });
  const waitlist = makeWaitlistService({
    waitlist: waitlistRepository, tables: tableRepository, events: eventRepository, settings, clock, inTransaction,
  });
  const parties = makePartyService({
    repository: partyRepository, seatings: seatingRepository, events: eventRepository,
  });

 
  const seatings = makeSeatingService({seatings: seatingRepository, parties: partyRepository, tables: tableRepository, events: eventRepository,settings, 
  clock,inTransaction,
  });
  app.use( log.requests);
  app.use(express.json());
  app.get('/openapi.json', (req, res) => res.json(document));
  // Up only while the database answers: a container check can trust it.
  app.get('/healthz',async (req, res) => {
    await db.ping().catch(()=>{
throw new Unavailable();
    });
    res.json({ status: 'ok' });
    });
    
  app.use('/docs', swaggerUi.serve, swaggerUi.setup(document));
  app.use(makeTableRouter(tables));
  app.use(makeWaitlistRouter(waitlist));
  app.use(makePartyRouter(parties));
  app.use(makeSeatingRouter(seatings));
  app.use(makeLastRoute(document.paths));
  app.use(errorHandler);
  return app;
}

module.exports = { createApp };