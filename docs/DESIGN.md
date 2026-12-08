# Design

## Visual World

A warm, illustrated portfolio that mixes three references: an illustrator's
cover page (big rounded title, sparkles, soft blobs), a retro personal web page
(window title bars, pill tabs) and a scrapbook (polaroid photo, tape, paper
clip, sticky notes, ticket-shaped course cards).

## Color and Material

- Dark olive-brown page `#2c2824` with a faint dot pattern; panels `#4a4236`.
- Cream paper `#efe5cc` for reading surfaces, dark ink `#2f2a24`.
- Accents: yellow `#f5d65b`, wine `#7b3236`, sage `#8c9a6e`; pastel lavender,
  pink and mint only as small decorations.
- Headings use a light highlighter stroke, never a full colored block.

## Typography

- Fredoka: cover title, logo, card titles.
- DM Serif Display: section titles and the name in "Sobre".
- Caveat: short handwritten kickers and captions only.
- Geist Sans for body text; Geist Mono for code and window bar labels.

## Composition

Header with pill tabs that follow the section on screen → cover with typed code
window → tech marquee → Sobre (polaroid + bio) → Habilidades (grouped skills +
tool tiles) → Por que trabalhar comigo? (three sticky notes) → Cursos →
Projetos (filters: Todos, Back-End, Front-End, Banco de dados) → Estudos
(notebook paper with code notes from `lib/studies.ts`, topic filter, copy
button) → Contato.
Every panel carries a retro window bar.

## Motion and Accessibility

- Cover: letters pop in, code types line by line, light follows the pointer.
- Sections fade up once when they enter the screen.
- Hover feedback on letters, buttons, notes, polaroid, tiles and project cards.
- No constant motion on content blocks; the marquee pauses on hover.
- With reduced motion, everything is shown without animation.

## Responsive Rules

Two-column panels stack under 860px. Under 600px the "início" tab is hidden
(the logo goes home), skill groups stack and course cards wrap. No horizontal
scrolling at any width.
