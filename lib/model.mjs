const schema = {
  dish: {
    category: 'string',
    price: 'number',
    dietary: 'strings',
    allergens: 'strings',
  },
};
export function validateEntries(posts) {
  const slugs = new Set(posts.map((p) => p.slug));
  if (slugs.size !== posts.length) throw new Error('Duplicate entry slug.');
  for (const post of posts) {
    const m = post.metadata,
      fields = schema[m.kind];
    if (!fields) throw new Error('Unknown content kind for ' + post.slug);
    for (const [key, type] of Object.entries(fields)) {
      const v = m[key];
      const valid =
        type === 'strings'
          ? Array.isArray(v) &&
            v.every((x) => typeof x === 'string' && x.trim())
          : type === 'number'
            ? Number.isSafeInteger(v) && v >= 0
            : typeof v === 'string' && v.trim();
      if (!valid) throw new Error('Invalid ' + key + ' for ' + post.slug);
    }
    if (
      m.kind === 'release' &&
      (!['stable', 'preview'].includes(m.channel) ||
        !m.changes.length ||
        m.changes.some((v) => !['feature', 'improvement', 'fix'].includes(v)))
    )
      throw new Error('Invalid release classification.');
    if (
      m.kind === 'letter' &&
      (m.issue < 1 ||
        posts.some((p) => p !== post && p.metadata.issue === m.issue))
    )
      throw new Error('Letter issues must be unique positive integers.');
    if (m.kind === 'project' && !['orbit', 'grid', 'type'].includes(m.art))
      throw new Error('Unknown project artwork.');
    if (
      m.kind === 'dish' &&
      !['Small plates', 'Mains', 'Something sweet'].includes(m.category)
    )
      throw new Error('Unknown menu category.');
    if (
      m.kind === 'place' &&
      (!['Street', 'Green space', 'Shared space'].includes(m.habitat) ||
        !['park', 'rain', 'street', 'bench', 'shop', 'courtyard'].includes(
          m.icon,
        ) ||
        m.related.some((slug) => !slugs.has(slug) || slug === post.slug))
    )
      throw new Error('Invalid guide relationship or classification.');
    if (
      m.kind === 'session' &&
      (!/T.*(Z|[+-]\d{2}:\d{2})$/.test(m.startsAt) ||
        !/T.*(Z|[+-]\d{2}:\d{2})$/.test(m.endsAt) ||
        !Number.isFinite(Date.parse(m.startsAt)) ||
        !Number.isFinite(Date.parse(m.endsAt)) ||
        Date.parse(m.endsAt) <= Date.parse(m.startsAt) ||
        !['Make', 'Think'].includes(m.track))
    )
      throw new Error('Invalid session schedule.');
  }
  return posts;
}
