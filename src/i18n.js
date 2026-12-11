export const languages = ['en', 'zh-Hans', 'zh-Hant']
export const copy = (language, phrase) => {
  const variants = phrase.split('|')
  return variants[languages.indexOf(language)] || variants[0]
}
