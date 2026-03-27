import { defineType, defineField } from 'sanity';

export const workshop = defineType({
  name: 'workshop',
  title: 'Workshop',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title', maxLength: 96 }, validation: (R) => R.required() }),
    defineField({
      name: 'format',
      title: 'Format',
      type: 'string',
      options: { list: [{ title: 'Half-Day (4h)', value: 'half-day' }, { title: 'Full-Day (8h)', value: 'full-day' }, { title: 'Multi-Day (2–3 days)', value: 'multi-day' }], layout: 'radio' },
      validation: (R) => R.required(),
    }),
    defineField({ name: 'duration', title: 'Duration Label', type: 'string', placeholder: 'e.g. 4 hours' }),
    defineField({ name: 'excerpt', title: 'Excerpt', type: 'text', rows: 3 }),
    defineField({ name: 'coverImage', title: 'Cover Image', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'curriculum',
      title: 'Curriculum',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'deliverables',
      title: 'What You\'ll Leave With',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'pricing',
      title: 'Pricing',
      type: 'object',
      fields: [
        { name: 'from', title: 'Starting From (USD)', type: 'number' },
        { name: 'currency', title: 'Currency Symbol', type: 'string', initialValue: '$' },
        { name: 'notes', title: 'Pricing Notes', type: 'string' },
      ],
    }),
    defineField({ name: 'availability', title: 'Available for Booking', type: 'boolean', initialValue: true }),
    defineField({ name: 'bookingUrl', title: 'Booking URL (Calendly)', type: 'url' }),
    defineField({ name: 'seoTitle', title: 'SEO Title', type: 'string', validation: (R) => R.max(60) }),
    defineField({ name: 'seoDescription', title: 'SEO Description', type: 'text', rows: 2, validation: (R) => R.max(160) }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'format', media: 'coverImage' },
    prepare({ title, subtitle, media }) {
      const fmtMap: Record<string, string> = { 'half-day': '½ Day', 'full-day': 'Full Day', 'multi-day': 'Multi-Day' };
      return { title, subtitle: fmtMap[subtitle] || subtitle, media };
    },
  },
});
