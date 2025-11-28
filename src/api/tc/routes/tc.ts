/**
 * tc router
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::tc.tc', {
  config: {
    create: {
      middlewares: ['api::tc.slug-generator'],
    },
    update: {
      middlewares: ['api::tc.slug-generator'],
    },
  },
});
