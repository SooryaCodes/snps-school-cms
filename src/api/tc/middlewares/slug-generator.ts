/**
 * Middleware to auto-generate slug from studentName + dateOfBirth
 */

export default (config, { strapi }) => {
  return async (ctx, next) => {
    // Check if this is a create or update request for TC
    if (ctx.request.body?.data) {
      const data = ctx.request.body.data;
      
      if (data.studentName && data.dateOfBirth) {
        const dobDate = new Date(data.dateOfBirth);
        const formattedDob = dobDate.toISOString().split('T')[0];
        
        const nameSlug = data.studentName
          .toLowerCase()
          .trim()
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-')
          .replace(/-+/g, '-');
        
        ctx.request.body.data.slug = `${nameSlug}-${formattedDob}`;
      }
    }
    
    await next();
  };
};
