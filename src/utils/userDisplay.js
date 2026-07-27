export const userDisplayName = (value, fallback = 'کاربر سوکانکس') => {
  if (!value) return fallback
  if (typeof value === 'string') return value
  const fullName = [value.first_name, value.last_name].filter(Boolean).join(' ').trim()
  return fullName || value.full_name || value.display_name || value.name || value.username || fallback
}

export const contentAuthorName = (item, fallback) => {
  const explicitName = item?.author_full_name || item?.author_name || item?.created_by_name || item?.instructor_name
  if (explicitName) return explicitName
  return userDisplayName(item?.author || item?.created_by || item?.instructor, fallback)
}
