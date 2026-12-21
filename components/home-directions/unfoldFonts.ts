import { Archivo_Black, Crimson_Text, DM_Sans, Noto_Serif } from 'next/font/google'

// The Unfold app's own type stack, used only by the home page phone screens.
export const ufDisplay = Archivo_Black({ subsets: ['latin'], weight: '400', display: 'swap', variable: '--uf-display' })
export const ufBody = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '700'], display: 'swap', variable: '--uf-body' })
export const ufSerif = Crimson_Text({ subsets: ['latin'], weight: '400', display: 'swap', variable: '--uf-serif' })
// Greek headword on the word study screen (Crimson Text has no Greek glyphs).
export const ufGreek = Noto_Serif({ subsets: ['greek'], weight: '400', display: 'swap', variable: '--uf-greek' })

export const ufFontVars = [ufDisplay.variable, ufBody.variable, ufSerif.variable, ufGreek.variable].join(' ')
