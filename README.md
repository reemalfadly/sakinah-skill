# Sakinah Skill · سكينة: مهارة الواجهات الإسلامية

A design kit by Eng. Reem Al-Fadhli (iconReem) for building Islamic app and web interfaces and social posts in Arabic (RTL), with a calm turquoise-velvet and gold identity taken from the Sakina app.

It contains: a Claude skill (`sakinah-skill`) that opens with short questions asked one at a time as choice buttons inside the chat (type, post format, duration, slide count, theme with real color cards, size, audience, then a free-text idea) and then designs straight from the answers; it teaches Claude the design tokens, layout, RTL rules, accessibility (WCAG AA), dark mode, components and a quality checklist. Also standalone HTML templates (adhkar landing page, prayer-times page, verse card, Quran reader, dhikr card with a tasbih counter, carousel slides, vertical reel and horizontal video), four commands (`/sakinah-skill:islamic-page`, `/sakinah-skill:ayah-card`, `/sakinah-skill:carousel`, `/sakinah-skill:reel`), an offline verse-card generator and carousel generator (PNG and ZIP export), a Node script that exports the reel templates to MP4 (H.264, yuv420p, 30 fps) through headless Chrome and ffmpeg, and an optional visual brief form (`templates/brief-form.html`) for environments without native choice buttons. Every HTML tool has a large Copy button with a visible "go back to the chat and paste it" confirmation. The kit does not include a Quran text database.

Node, puppeteer, Chrome and ffmpeg are tools the user installs; they are not bundled.

Religious-content rules are mandatory: Claude must never write a verse or hadith from memory. Verses are pasted from a verified source (for example tanzil.net or the Madinah Mushaf), always with surah name, verse number and the source name. Short well-known adhkar names are written as ordinary names, while their virtue and transmitted count stay a `[يوثَّق من مصدر]` slot. Religious content must be reviewed by a human before publishing.

Edit a template in one sentence: ask Claude, for example, "change the landing page color to green" or "add a qibla section to the prayer-times page".

Attribution: the two example verses (Ayat al-Kursi and Surat al-Ikhlas) are the Uthmani text of the Tanzil Project, https://tanzil.net, CC BY 3.0, unmodified. The Sakinah lockup (the golden-mosque icon with the word «سكينة» beneath it, in `templates/assets` and `.claude-plugin/icon.png`) may be used freely as long as it always appears as the full lockup, so every use advertises the Sakinah app; using the icon alone, removing the word, or using it as another product's logo is not allowed. Everything the tools export or Claude builds with the skill carries the lockup by default, and the export tools check for it automatically.

Full Arabic guide: see `README-AR.md`. Licensing and third-party terms: `LICENSE`, `LICENSE-NOTES.md`, and the `licenses` folder.

الدليل الكامل بالعربية في `README-AR.md`.
