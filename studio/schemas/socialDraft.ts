import { defineType, defineField } from 'sanity';

export const socialDraft = defineType({
  name: 'socialDraft',
  title: 'Social Draft',
  type: 'document',
  fields: [
    defineField({
      name: 'relatedPost',
      title: 'Related Blog Post',
      type: 'reference',
      to: [{ type: 'blogPost' }],
    }),
    defineField({
      name: 'platform',
      title: 'Platform',
      type: 'string',
      options: { list: [{ title: 'LinkedIn', value: 'linkedin' }, { title: 'Houzz', value: 'houzz' }], layout: 'radio' },
    }),
    defineField({ name: 'caption', title: 'Caption', type: 'text', rows: 6 }),
    defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: { list: ['pending', 'posted', 'skipped'], layout: 'radio' },
      initialValue: 'pending',
    }),
    defineField({ name: 'scheduledFor', title: 'Scheduled For', type: 'datetime' }),
    defineField({ name: 'postedAt', title: 'Posted At', type: 'datetime', readOnly: true }),
    defineField({ name: 'notes', title: 'Notes', type: 'text', rows: 2 }),
  ],
  preview: {
    select: { title: 'caption', subtitle: 'platform', status: 'status' },
    prepare({ title, subtitle, status }) {
      const icon = status === 'posted' ? '✅' : status === 'pending' ? '⏳' : '⏭';
      return { title: title?.slice(0, 60) || 'Untitled draft', subtitle: `${icon} ${subtitle}` };
    },
  },
});
