import { safeUrl } from './safeUrl';

// Fields a caller may override through the `newResults` prop.
const URL_FIELDS = ['url', 'image', 'favicon', 'video'];
const TEXT_FIELDS = ['site_name', 'title', 'description'];

// Returns a new results object with the caller's override applied, or the
// original object when the override is missing or not allowed. Never mutates
// `results`. URL fields go through safeUrl, like the scraped values do; text
// fields must be strings. Any other key is ignored.
export const applyUpdatedProperty = (results, updatedProperty) => {
  if (!results || !updatedProperty || typeof updatedProperty !== 'object') {
    return results;
  }
  const { key, value } = updatedProperty;
  if (URL_FIELDS.includes(key)) {
    return { ...results, [key]: safeUrl(value) };
  }
  if (TEXT_FIELDS.includes(key) && typeof value === 'string') {
    return { ...results, [key]: value };
  }
  return results;
};
