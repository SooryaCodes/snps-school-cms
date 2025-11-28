/**
 * tc service
 */

import { factories } from '@strapi/strapi';

// Helper function to generate slug
const generateSlug = (studentName: string, dateOfBirth: string | Date): string => {
  const dobDate = new Date(dateOfBirth);
  const formattedDob = dobDate.toISOString().split('T')[0];
  
  const nameSlug = studentName
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
  
  return `${nameSlug}-${formattedDob}`;
};

export default factories.createCoreService('api::tc.tc', ({ strapi }) => ({
  async create(params) {
    // Generate slug before creating
    if (params.data.studentName && params.data.dateOfBirth) {
      params.data.slug = generateSlug(
        params.data.studentName as string, 
        params.data.dateOfBirth as string
      );
    }
    
    // Call the default core service
    const result = await super.create(params);
    return result;
  },

  async update(entityId, params) {
    // If studentName or dateOfBirth is being updated, regenerate slug
    if (params.data.studentName || params.data.dateOfBirth) {
      const currentEntry = await strapi.entityService.findOne('api::tc.tc', entityId, {});
      
      const finalName = (params.data.studentName || currentEntry.studentName) as string;
      const finalDob = (params.data.dateOfBirth || currentEntry.dateOfBirth) as string;
      
      if (finalName && finalDob) {
        params.data.slug = generateSlug(finalName, finalDob);
      }
    }
    
    // Call the default core service
    const result = await super.update(entityId, params);
    return result;
  }
}));

