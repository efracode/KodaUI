// Wave 4 (Ch25-Ch28) on-demand channel builders aggregator
'use strict';

const { createComposerDraftsBuilders } = require('./builders-ch25.cjs');
const { createCh26Builders } = require('./builders-ch26.cjs');
const { createCh27Builders } = require('./builders-ch27.cjs');
const { createCh28Ch29Builders } = require('./builders-ch28-ch29.cjs');

function createV11ChannelBuilders(deps) {
  return {
    ...createComposerDraftsBuilders(deps),
    ...createCh26Builders(deps),
    ...createCh27Builders(deps),
    ...createCh28Ch29Builders(deps),
  };
}

module.exports = { createV11ChannelBuilders };
