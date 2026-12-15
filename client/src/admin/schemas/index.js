import { HOME_SCHEMA } from './home';
import { MISSION_SCHEMA } from './mission';
import { ABOUT_SCHEMA, MISSION_VISION_SCHEMA } from './staticPages';

export const PAGE_SCHEMAS = {
  home: HOME_SCHEMA,
  about: ABOUT_SCHEMA,
  'mission-vision': MISSION_VISION_SCHEMA,
};

export function schemaForPage(page) {
  if (!page) return null;
  return page.kind === 'mission' ? MISSION_SCHEMA : PAGE_SCHEMAS[page.slug] || null;
}

export function firstSectionKey(schema) {
  return schema?.sections?.[0]?.key || '';
}

export function sectionFor(schema, key) {
  if (!schema) return null;
  return schema.sections.find((section) => section.key === key) || schema.sections[0] || null;
}

export function sectionCount(page) {
  return schemaForPage(page)?.sections?.length || 1;
}
