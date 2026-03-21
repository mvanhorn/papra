export const PROPERTY_TYPE_LABEL_I18N_KEYS = {
  text: 'custom-properties.types.text',
  number: 'custom-properties.types.number',
  date: 'custom-properties.types.date',
  boolean: 'custom-properties.types.boolean',
  select: 'custom-properties.types.select',
  multi_select: 'custom-properties.types.multi_select',
} as const;

export const CUSTOM_PROPERTY_KEY_REGEX = /^[a-z](?:[a-z0-9]|-(?!-))*[a-z0-9]$/;
