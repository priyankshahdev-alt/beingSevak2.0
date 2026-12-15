/**
 * Editor schema for mission pages. The data shape is the existing
 * MISSION_PAGES object, so the live template keeps working unchanged.
 */
export const MISSION_SCHEMA = {
  title: 'Mission',
  sections: [
    {
      key: 'hero',
      label: 'Hero',
      description: 'The image, intro and two counters at the top.',
      fields: [
        { type: 'image', key: 'image', label: 'Hero image' },
        { type: 'text', key: 'alt', label: 'Alt text' },
        { type: 'textarea', key: 'paragraph', label: 'Intro paragraph', rows: 5 },
        {
          type: 'list',
          key: 'stats',
          label: 'Hero counters',
          itemLabel: 'Counter',
          fields: [
            { type: 'text', key: 'value', label: 'Value' },
            { type: 'text', key: 'label', label: 'Label' },
          ],
        },
      ],
    },
    {
      key: 'stats',
      label: 'Stat strip',
      description: 'The three numbers under the hero.',
      fields: [
        {
          type: 'list',
          key: '__root',
          label: 'Stats',
          itemLabel: 'Stat',
          fields: [
            { type: 'text', key: 'value', label: 'Value' },
            { type: 'text', key: 'label', label: 'Label' },
          ],
        },
      ],
    },
    {
      key: 'about',
      label: 'About the mission',
      description: 'Story, badge and feature cards.',
      fields: [
        { type: 'text', key: 'eyebrow', label: 'Eyebrow' },
        { type: 'text', key: 'title', label: 'Heading' },
        { type: 'textarea', key: 'text', label: 'Paragraph', rows: 5 },
        { type: 'image', key: 'image', label: 'Photo' },
        { type: 'text', key: 'imageAlt', label: 'Photo alt text' },
        { type: 'text', key: 'badge.value', label: 'Badge value' },
        { type: 'text', key: 'badge.label', label: 'Badge label' },
        {
          type: 'list',
          key: 'features',
          label: 'Feature cards',
          itemLabel: 'Feature',
          fields: [
            { type: 'text', key: 'icon', label: 'Icon class (Font Awesome)' },
            { type: 'text', key: 'title', label: 'Title' },
            { type: 'textarea', key: 'text', label: 'Text', rows: 2 },
          ],
        },
      ],
    },
    {
      key: 'gallery',
      label: 'Gallery',
      description: 'Photos from the field.',
      fields: [
        { type: 'text', key: 'eyebrow', label: 'Eyebrow' },
        { type: 'text', key: 'title', label: 'Heading' },
        { type: 'textarea', key: 'text', label: 'Paragraph', rows: 2 },
        {
          type: 'list',
          key: 'photos',
          label: 'Photos',
          itemLabel: 'Photo',
          maxItems: 8,
          fields: [
            { type: 'image', key: 'src', label: 'Image' },
            { type: 'text', key: 'alt', label: 'Alt text' },
          ],
        },
      ],
    },
    {
      key: 'cta',
      label: 'Donate block',
      description: 'The closing call to action.',
      fields: [
        { type: 'text', key: 'tag', label: 'Eyebrow' },
        { type: 'text', key: 'title', label: 'Heading' },
        { type: 'textarea', key: 'text', label: 'Paragraph', rows: 3 },
        { type: 'text', key: 'primaryTo', label: 'Donate link (optional)' },
      ],
    },
  ],
};
