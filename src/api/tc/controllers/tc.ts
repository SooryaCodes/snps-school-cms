/**
 * tc controller
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::tc.tc', ({ strapi }) => ({
  async create(ctx) {
    // Generate slug before creating
    if (ctx.request.body.data) {
      const { studentName, dateOfBirth } = ctx.request.body.data;
      
      if (studentName && dateOfBirth) {
        const dobDate = new Date(dateOfBirth);
        const formattedDob = dobDate.toISOString().split('T')[0];
        
        const nameSlug = studentName
          .toLowerCase()
          .trim()
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-')
          .replace(/-+/g, '-');
        
        ctx.request.body.data.slug = `${nameSlug}-${formattedDob}`;
      }
    }
    
    // Call the default core create controller
    const response = await super.create(ctx);
    return response;
  },

  async update(ctx) {
    // Generate slug before updating
    if (ctx.request.body.data) {
      const { studentName, dateOfBirth } = ctx.request.body.data;
      
      if (studentName || dateOfBirth) {
        // Get current entry to fill in missing fields
        const currentEntry = await strapi.entityService.findOne('api::tc.tc', ctx.params.id, {});
        
        const finalName = studentName || currentEntry.studentName;
        const finalDob = dateOfBirth || currentEntry.dateOfBirth;
        
        if (finalName && finalDob) {
          const dobDate = new Date(finalDob);
          const formattedDob = dobDate.toISOString().split('T')[0];
          
          const nameSlug = finalName
            .toLowerCase()
            .trim()
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');
          
          ctx.request.body.data.slug = `${nameSlug}-${formattedDob}`;
        }
      }
    }
    
    // Call the default core update controller
    const response = await super.update(ctx);
    return response;
  }
}));

