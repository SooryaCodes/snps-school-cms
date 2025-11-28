// import type { Core } from '@strapi/strapi';

// Helper function to generate slug
const generateSlug = (studentName: string, dateOfBirth: string): string => {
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

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   */
  register({ strapi }) {
    // Subscribe to TC lifecycle events
    strapi.db.lifecycles.subscribe({
      models: ['api::tc.tc'],

      async beforeCreate(event) {
        const { data } = event.params;
        
        if (data.studentName && data.dateOfBirth) {
          data.slug = generateSlug(data.studentName, data.dateOfBirth);
          console.log('Generated slug on create:', data.slug);
        }
      },

      async beforeUpdate(event) {
        const { data, where } = event.params;
        
        if (data.studentName || data.dateOfBirth) {
          // Get current entry
          const currentEntry = await strapi.db.query('api::tc.tc').findOne({
            where: { id: where.id },
          });
          
          const finalName = data.studentName || currentEntry?.studentName;
          const finalDob = data.dateOfBirth || currentEntry?.dateOfBirth;
          
          if (finalName && finalDob) {
            data.slug = generateSlug(finalName, finalDob);
            console.log('Generated slug on update:', data.slug);
          }
        }
      },
    });
  },

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   */
  bootstrap(/* { strapi }: { strapi: Core.Strapi } */) {},
};
