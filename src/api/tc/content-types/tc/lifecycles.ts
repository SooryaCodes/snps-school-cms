/**
 * Lifecycle callbacks for the TC collection
 * Automatically generates slug from studentName + dateOfBirth
 */

export default {
  async beforeCreate(event) {
    const { data } = event.params;
    
    if (data.studentName && data.dateOfBirth) {
      // Format the date as YYYY-MM-DD
      const dobDate = new Date(data.dateOfBirth);
      const formattedDob = dobDate.toISOString().split('T')[0];
      
      // Create slug from name and DOB
      // Example: "John Doe" + "2010-05-15" -> "john-doe-2010-05-15"
      const nameSlug = data.studentName
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '') // Remove special characters
        .replace(/\s+/g, '-')      // Replace spaces with hyphens
        .replace(/-+/g, '-');      // Replace multiple hyphens with single hyphen
      
      data.slug = `${nameSlug}-${formattedDob}`;
    }
  },

  async beforeUpdate(event) {
    const { data } = event.params;
    
    // Only regenerate slug if name or DOB changed
    if (data.studentName || data.dateOfBirth) {
      const currentEntry = await strapi.entityService.findOne(
        'api::tc.tc',
        event.params.where.id,
        {}
      );
      
      const studentName = data.studentName || currentEntry.studentName;
      const dateOfBirth = data.dateOfBirth || currentEntry.dateOfBirth;
      
      if (studentName && dateOfBirth) {
        const dobDate = new Date(dateOfBirth);
        const formattedDob = dobDate.toISOString().split('T')[0];
        
        const nameSlug = studentName
          .toLowerCase()
          .trim()
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-')
          .replace(/-+/g, '-');
        
        data.slug = `${nameSlug}-${formattedDob}`;
      }
    }
  }
};
