# Google Sans

Source: [Google Fonts Google Sans v14.000](https://github.com/googlefonts/googlesans/releases/tag/v14.000).

The bundled Regular (400), Medium (500), and Bold (700) files come from the release's static font builds. SemiBold (600) is a static instance of its Roman variable font, with optical size 18 and grade 0. All four files retain the Google Sans family and upstream license metadata. The derived SemiBold instance has its own PostScript identifier, GoogleSans-SemiBold, so native font registration cannot collide with Regular.

Files are subset to Latin, Latin Extended, general punctuation, currency symbols, and letterlike symbols. Together they occupy 430,208 bytes. Urdu text uses the platform's glyph fallback; no substitute Latin family is loaded.

The font is distributed under the SIL Open Font License in [OFL.txt](OFL.txt). FontTools 4.67.0 was used only during asset preparation and is not an application dependency.

The application loads explicit Expo font aliases for all four weights before dismissing the native splash screen. The original Calculator palette and layout use those same aliases.
