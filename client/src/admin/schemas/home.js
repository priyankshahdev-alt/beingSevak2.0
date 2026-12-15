/**
 * The Home page editor is generated from this schema. Adding a field here
 * adds it to the admin form; the data shape matches HOME_DEFAULTS.
 */
export const HOME_SCHEMA = {
  title: 'Home',
  sections: [
    {
      key: 'hero',
      label: 'Hero slideshow',
      description: 'Images that rotate at the top of the homepage.',
      fields: [
        {
          type: 'list',
          key: 'slides',
          label: 'Slides',
          itemLabel: 'Slide',
          maxItems: 12,
          fields: [
            { type: 'image', key: 'image', label: 'Background image' },
            { type: 'text', key: 'alt', label: 'Alt text (optional)' },
          ],
        },
      ],
    },
    {
      key: 'about',
      label: 'About section',
      description: 'The introduction under the hero.',
      fields: [
        { type: 'image', key: 'image', label: 'Photo' },
        { type: 'text', key: 'title', label: 'Heading' },
        { type: 'textarea', key: 'body', label: 'Paragraph', rows: 4 },
        { type: 'text', key: 'visionTitle', label: 'Vision heading' },
        { type: 'textarea', key: 'visionText', label: 'Vision text', rows: 2 },
        { type: 'text', key: 'missionTitle', label: 'Mission heading' },
        { type: 'textarea', key: 'missionText', label: 'Mission text', rows: 2 },
        { type: 'text', key: 'cta.label', label: 'Button label' },
        { type: 'text', key: 'cta.to', label: 'Button link' },
      ],
    },
    {
      key: 'impactTicker',
      label: 'Impact ticker',
      description: 'The scrolling stat strip.',
      fields: [
        {
          type: 'list',
          key: 'items',
          label: 'Items',
          itemLabel: 'Stat',
          fields: [
            { type: 'text', key: 'number', label: 'Number' },
            { type: 'text', key: 'label', label: 'Label' },
            { type: 'image', key: 'image', label: 'Icon image' },
          ],
        },
      ],
    },
    {
      key: 'education',
      label: 'Education spotlight',
      description: 'The sponsor-a-child block.',
      fields: [
        { type: 'image', key: 'image', label: 'Photo' },
        { type: 'text', key: 'amount', label: 'Amount' },
        { type: 'text', key: 'amountNote', label: 'Amount note' },
        { type: 'text', key: 'title', label: 'Heading' },
        { type: 'text', key: 'accent', label: 'Heading accent' },
        { type: 'textarea', key: 'lead', label: 'Lead text', rows: 3 },
        { type: 'text', key: 'giveTitle', label: 'Card title' },
        { type: 'textarea', key: 'giveText', label: 'Card text', rows: 2 },
        { type: 'text', key: 'primaryLabel', label: 'Primary button label' },
        { type: 'text', key: 'primaryTo', label: 'Primary button link' },
        { type: 'text', key: 'secondaryLabel', label: 'Secondary button label' },
        { type: 'text', key: 'secondaryTo', label: 'Secondary button link' },
      ],
    },
    {
      key: 'eyeHealth',
      label: 'Eye health',
      description: 'Vision programme with counters.',
      fields: [
        { type: 'image', key: 'image', label: 'Photo' },
        { type: 'text', key: 'title', label: 'Heading' },
        { type: 'textarea', key: 'text', label: 'Paragraph', rows: 3 },
        {
          type: 'list',
          key: 'stats',
          label: 'Counters',
          itemLabel: 'Counter',
          fields: [
            { type: 'number', key: 'value', label: 'Number' },
            { type: 'text', key: 'label', label: 'Label' },
          ],
        },
        { type: 'text', key: 'ctaLabel', label: 'Button label' },
        { type: 'text', key: 'ctaTo', label: 'Button link' },
      ],
    },
    {
      key: 'urgentAppeals',
      label: 'Urgent appeals',
      description: 'The scrolling appeal cards.',
      fields: [
        {
          type: 'list',
          key: 'items',
          label: 'Appeals',
          itemLabel: 'Appeal',
          fields: [
            { type: 'text', key: 'title', label: 'Title' },
            { type: 'textarea', key: 'blurb', label: 'Description', rows: 2 },
            { type: 'text', key: 'progress', label: 'Progress (e.g. 78%)' },
            { type: 'text', key: 'funded', label: 'Funded label' },
            { type: 'text', key: 'raised', label: 'Raised label' },
            { type: 'image', key: 'image', label: 'Image' },
            { type: 'text', key: 'to', label: 'Link' },
          ],
        },
      ],
    },
    {
      key: 'stories',
      label: 'Impact stories',
      description: 'The editorial story carousel.',
      fields: [
        {
          type: 'list',
          key: 'items',
          label: 'Stories',
          itemLabel: 'Story',
          fields: [
            { type: 'text', key: 'title', label: 'Title' },
            { type: 'text', key: 'category', label: 'Category' },
            { type: 'textarea', key: 'description', label: 'Description', rows: 2 },
            { type: 'image', key: 'image', label: 'Image' },
            { type: 'text', key: 'path', label: 'Link' },
          ],
        },
      ],
    },
    {
      key: 'mostNeeded',
      label: 'Most needed',
      description: 'The four priority cards.',
      fields: [
        {
          type: 'list',
          key: 'items',
          label: 'Cards',
          itemLabel: 'Card',
          fields: [
            { type: 'text', key: 'title', label: 'Title' },
            { type: 'textarea', key: 'text', label: 'Description', rows: 2 },
            { type: 'text', key: 'progress', label: 'Progress (e.g. 78%)' },
            { type: 'text', key: 'funded', label: 'Funded label' },
            { type: 'text', key: 'raised', label: 'Raised label' },
            { type: 'image', key: 'image', label: 'Image' },
            { type: 'text', key: 'to', label: 'Link' },
          ],
        },
      ],
    },
    {
      key: 'celebrityNotes',
      label: 'Celebrity notes',
      description: 'Messages shown in the celebrity rail.',
      fields: [
        {
          type: 'list',
          key: 'items',
          label: 'Notes',
          itemLabel: 'Note',
          fields: [
            { type: 'image', key: 'image', label: 'Photo' },
            { type: 'textarea', key: 'message', label: 'Message', rows: 4 },
            { type: 'text', key: 'likes', label: 'Likes' },
            { type: 'text', key: 'comments', label: 'Comments' },
          ],
        },
      ],
    },
    {
      key: 'metro',
      label: 'Metro initiative',
      description: 'Bottle crusher and sanitary pad programme.',
      fields: [
        { type: 'text', key: 'title', label: 'Heading' },
        { type: 'text', key: 'subtitle', label: 'Subtitle' },
        { type: 'textarea', key: 'lead', label: 'Lead paragraph', rows: 3 },
        {
          type: 'list',
          key: 'steps',
          label: 'Process steps',
          itemLabel: 'Step',
          fields: [
            { type: 'text', key: 'step', label: 'Number' },
            { type: 'text', key: 'title', label: 'Title' },
            { type: 'textarea', key: 'description', label: 'Description', rows: 2 },
            { type: 'image', key: 'image', label: 'Image' },
            { type: 'text', key: 'alt', label: 'Alt text' },
          ],
        },
        {
          type: 'list',
          key: 'stats',
          label: 'Stats',
          itemLabel: 'Stat',
          fields: [
            { type: 'text', key: 'value', label: 'Value' },
            { type: 'text', key: 'label', label: 'Label' },
          ],
        },
        {
          type: 'list',
          key: 'initiatives',
          label: 'Initiatives',
          itemLabel: 'Initiative',
          fields: [
            { type: 'text', key: 'title', label: 'Title' },
            { type: 'image', key: 'image', label: 'Image' },
            { type: 'text', key: 'alt', label: 'Alt text' },
            { type: 'textarea', key: 'blurb', label: 'Description', rows: 2 },
            { type: 'text', key: 'cta.label', label: 'Button label' },
            { type: 'text', key: 'cta.to', label: 'Button link' },
          ],
        },
        {
          type: 'list',
          key: 'pillars',
          label: 'Pillars',
          itemLabel: 'Pillar',
          fields: [
            { type: 'text', key: 'icon', label: 'Icon class (Font Awesome)' },
            { type: 'text', key: 'title', label: 'Title' },
            { type: 'textarea', key: 'text', label: 'Text', rows: 2 },
          ],
        },
        { type: 'text', key: 'ctaLabel', label: 'Main button label' },
        { type: 'text', key: 'ctaTo', label: 'Main button link' },
      ],
    },
    {
      key: 'promise',
      label: 'Our promise',
      description: 'The closing promise block.',
      fields: [
        { type: 'image', key: 'logo', label: 'Logo' },
        { type: 'text', key: 'title', label: 'Heading' },
        { type: 'text', key: 'accent', label: 'Heading accent' },
        { type: 'textarea', key: 'body1', label: 'First paragraph', rows: 3 },
        { type: 'textarea', key: 'body2', label: 'Second paragraph', rows: 3 },
      ],
    },
    {
      key: 'activities',
      label: 'Activities',
      description: 'The activity image marquee.',
      fields: [
        {
          type: 'list',
          key: 'items',
          label: 'Activities',
          itemLabel: 'Activity',
          fields: [
            { type: 'image', key: 'image', label: 'Image' },
            { type: 'text', key: 'title', label: 'Title' },
          ],
        },
      ],
    },
    {
      key: 'partners',
      label: 'Partners',
      description: 'Partner logos, in order.',
      fields: [
        {
          type: 'stringList',
          key: 'items',
          label: 'Logos',
          itemLabel: 'Logo',
        },
      ],
    },
    {
      key: 'impactStats',
      label: 'Impact stats',
      description: 'The 11 Years of Impact bento.',
      fields: [
        {
          type: 'list',
          key: 'items',
          label: 'Stats',
          itemLabel: 'Stat',
          fields: [
            { type: 'number', key: 'value', label: 'Number' },
            { type: 'text', key: 'label', label: 'Label' },
            { type: 'text', key: 'icon', label: 'Icon class' },
            { type: 'checkbox', key: 'featured', label: 'Featured tile' },
            { type: 'text', key: 'note', label: 'Note (optional)' },
          ],
        },
      ],
    },
    {
      key: 'testimonials',
      label: 'Donor testimonials',
      description: 'What our donors say.',
      fields: [
        {
          type: 'list',
          key: 'items',
          label: 'Testimonials',
          itemLabel: 'Testimonial',
          fields: [
            { type: 'textarea', key: 'quote', label: 'Quote', rows: 3 },
            { type: 'text', key: 'name', label: 'Name' },
            { type: 'text', key: 'role', label: 'Role' },
          ],
        },
      ],
    },
    {
      key: 'latestUpdates',
      label: 'Latest updates',
      description: 'Monthly report images.',
      fields: [
        {
          type: 'list',
          key: 'months',
          label: 'Months',
          itemLabel: 'Month',
          fields: [
            { type: 'text', key: 'label', label: 'Label' },
            { type: 'image', key: 'image', label: 'Report image' },
          ],
        },
      ],
    },
    {
      key: 'featuredProjects',
      label: 'Featured projects',
      description: 'The project carousel.',
      fields: [
        {
          type: 'list',
          key: 'items',
          label: 'Projects',
          itemLabel: 'Project',
          fields: [
            { type: 'text', key: 'name', label: 'Name' },
            { type: 'textarea', key: 'bio', label: 'Description', rows: 2 },
            { type: 'text', key: 'tag', label: 'Tag' },
            { type: 'image', key: 'image', label: 'Image' },
            { type: 'text', key: 'bgColor', label: 'Card background' },
          ],
        },
      ],
    },
    {
      key: 'newsletter',
      label: 'Newsletter',
      description: 'The stay-connected block.',
      fields: [
        { type: 'text', key: 'title', label: 'Heading' },
        { type: 'text', key: 'accent', label: 'Heading accent' },
        { type: 'text', key: 'text', label: 'Text' },
      ],
    },
  ],
};
