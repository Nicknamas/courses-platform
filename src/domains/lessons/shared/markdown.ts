import MarkdownIt from 'markdown-it'
import { createHighlighterCoreSync } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'
import typescript from 'shiki/langs/typescript.mjs'
import githubDark from 'shiki/themes/github-dark.mjs'

const highlighter = createHighlighterCoreSync({
  engine: createJavaScriptRegexEngine(),
  langs: [typescript],
  themes: [githubDark],
})

export const markdown = new MarkdownIt({
  html: false,
  highlight: (code, lang) => highlighter.getLoadedLanguages().includes(lang)
    ? highlighter.codeToHtml(code, { lang, theme: 'github-dark', rootStyle: false })
    : '',
})
