export const ABOUT_SCHEMA = {
  title: 'About',
  sections: [
    {
      key: 'header',
      label: 'Header strip',
      description: 'The small title above the hero.',
      fields: [{ type: 'text', key: '__root', label: 'Title' }],
    },
    {
      key: 'hero',
      label: 'Hero',
      description: 'The opening statement and photo.',
      fields: [
        { type: 'text', key: 'titleLead', label: 'Title line 1' },
        { type: 'text', key: 'titleMid', label: 'Title line 2' },
        { type: 'text', key: 'titleAccent', label: 'Accent text' },
        { type: 'textarea', key: 'paragraph', label: 'Paragraph', rows: 5 },
        { type: 'text', key: 'buttonLabel', label: 'Button label' },
        { type: 'text', key: 'buttonTo', label: 'Button link' },
        { type: 'image', key: 'image', label: 'Photo' },
        {
          type: 'list',
          key: 'cards',
          label: 'Floating cards',
          itemLabel: 'Card',
          fields: [
            { type: 'text', key: 'value', label: 'Value' },
            { type: 'text', key: 'label', label: 'Label' },
          ],
        },
      ],
    },
    {
      key: 'missionVision',
      label: 'Mission and vision',
      description: 'The two-column story block.',
      fields: [
        { type: 'image', key: 'image', label: 'Photo' },
        { type: 'text', key: 'eyebrow', label: 'Eyebrow' },
        { type: 'text', key: 'missionTitle', label: 'Mission heading' },
        { type: 'text', key: 'missionAccent', label: 'Mission accent' },
        { type: 'textarea', key: 'missionText', label: 'Mission text', rows: 5 },
        { type: 'text', key: 'visionTitle', label: 'Vision heading' },
        { type: 'text', key: 'visionAccent', label: 'Vision accent' },
        { type: 'textarea', key: 'visionText', label: 'Vision text', rows: 5 },
      ],
    },
    {
      key: 'values',
      label: 'Values',
      description: 'The five value cards.',
      fields: [
        { type: 'text', key: 'eyebrow', label: 'Eyebrow' },
        { type: 'text', key: 'title', label: 'Heading' },
        {
          type: 'list',
          key: 'items',
          label: 'Values',
          itemLabel: 'Value',
          fields: [
            { type: 'text', key: 'icon', label: 'Icon class' },
            { type: 'text', key: 'title', label: 'Title' },
            { type: 'textarea', key: 'text', label: 'Description', rows: 2 },
          ],
        },
      ],
    },
    {
      key: 'stats',
      label: 'Impact stats',
      description: 'The six numbers.',
      fields: [
        {
          type: 'list',
          key: 'items',
          label: 'Stats',
          itemLabel: 'Stat',
          fields: [
            { type: 'text', key: 'icon', label: 'Icon class' },
            { type: 'text', key: 'value', label: 'Value' },
            { type: 'text', key: 'label', label: 'Label' },
          ],
        },
      ],
    },
    {
      key: 'testimonials',
      label: 'Testimonials',
      description: 'What people say.',
      fields: [
        { type: 'text', key: 'eyebrow', label: 'Eyebrow' },
        { type: 'text', key: 'title', label: 'Heading' },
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
  ],
};

export const MISSION_VISION_SCHEMA = {
  title: 'Mission / Vision',
  sections: [
    {
      key: 'banner',
      label: 'Banner',
      description: 'The page banner.',
      fields: [
        { type: 'image', key: 'image', label: 'Background image' },
        { type: 'text', key: 'title', label: 'Title' },
        { type: 'text', key: 'breadcrumb', label: 'Breadcrumb' },
      ],
    },
    {
      key: 'mission',
      label: 'Mission',
      description: 'The mission card.',
      fields: [
        { type: 'image', key: 'image', label: 'Photo' },
        { type: 'text', key: 'title', label: 'Title' },
        { type: 'textarea', key: 'text', label: 'Text', rows: 6 },
      ],
    },
    {
      key: 'values',
      label: 'Values',
      description: 'The value list between the two cards.',
      fields: [
        { type: 'text', key: 'title', label: 'Heading' },
        {
          type: 'list',
          key: 'items',
          label: 'Values',
          itemLabel: 'Value',
          fields: [
            { type: 'text', key: 'icon', label: 'Icon class' },
            { type: 'text', key: 'label', label: 'Label' },
          ],
        },
      ],
    },
    {
      key: 'vision',
      label: 'Vision',
      description: 'The vision card.',
      fields: [
        { type: 'image', key: 'image', label: 'Photo' },
        { type: 'text', key: 'title', label: 'Title' },
        { type: 'textarea', key: 'text', label: 'Text', rows: 6 },
      ],
    },
  ],
};

