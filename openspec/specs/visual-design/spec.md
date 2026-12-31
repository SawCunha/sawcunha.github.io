# visual-design Specification

## Purpose

TBD - created by archiving change portfolio-modernization. Update Purpose after archive.

## Requirements

### Requirement: Color palette

The visual system SHALL use combination v2-32 from Sanzo Wada's _A Dictionary of Color Combinations_ (vol. 2, #32, print tone), with the brand teal `#80dbd9` in place of Pale King's Blue. Values live only in `src/tokens.css`, as CSS variables for a light and a dark theme:

- Lead `#0c1d43` (navy): header, presentation band and footer, the same in both themes
- Teal: titles, links and icons use `--primary-text` (`#03706f` light, `#80dbd9` dark); buttons use `--action`
- Khaki `#bc892b`: only what is current (badge and divider of current experiences)
- Background `#fdf6eb` light, `#0c111d` dark; cards, text and borders are derived

Gradients between two colors SHALL NOT be used. Text SHALL reach 4.5:1 contrast on the area where it sits, in both themes.

#### Scenario: Colors come from the tokens

- **WHEN** the app renders in either theme
- **THEN** the presentation band is `#0c1d43` and every other area uses the variables of that theme

### Requirement: Light and dark theme

The site SHALL follow the system theme until the person picks one with the header button. The choice SHALL be kept in `localStorage` and applied before the first paint. The button SHALL have an accessible name saying which theme it switches to.

#### Scenario: First visit

- **WHEN** nothing was chosen yet
- **THEN** the theme matches `prefers-color-scheme` and follows its changes

#### Scenario: Choice kept

- **WHEN** the person switches the theme and reloads the page
- **THEN** the chosen theme is applied, with no flash of the other one

### Requirement: Card backgrounds

Project cards SHALL use the `card` token and Skill cards SHALL be transparent, so dark brand icons keep their contrast. Both use a 1px `hairline` border and no gradient. Technology chips use `chip` with teal text; only action buttons are filled with teal. In the light theme, skill icons sit on a dark tile, because they were drawn for dark backgrounds.

#### Scenario: Cards render without gradient

- **WHEN** the Skills and Projects sections render
- **THEN** each card has a flat background with a subtle border

### Requirement: Skill cards have no star rating

The Skill component SHALL display only: icon (40×40) and skill name text. The `rating` prop, `Rating` styled component, and all star indicators SHALL be removed.

#### Scenario: Skill card shows icon and name only

- **WHEN** the Skills section renders
- **THEN** each card shows only the technology icon and name, no star indicators

### Requirement: Project card information hierarchy

Project cards SHALL display in this order:

1. Project title with external link icon
2. Project description text
3. Technology chips row

#### Scenario: Project card order

- **WHEN** a Project card renders
- **THEN** description text appears above the technology chips row

### Requirement: Typography

Titles SHALL use `Cunha`, the font made for this site (`tools/fonte-cunha`), and all other text `Figtree` (OFL). Both are served from `/fonts`, with no request to Google Fonts. Sizes live in `tokens.ts`:

- Name: `display`; section titles: `h2`; card, company and category titles: `lead`
- Body text: `body`, line height 1.5, at most `48ch` (about 66 letters), left aligned, never justified

#### Scenario: Fonts are self-hosted

- **WHEN** the page loads
- **THEN** fonts come from `/fonts` and no request goes to `fonts.googleapis.com` or `fonts.gstatic.com`

### Requirement: Presentation section information hierarchy

The Presentation section SHALL display in this visual priority order:

1. Full name — Cunha, `display` size, highest visual weight
2. Job title (office) — Figtree 500, `lead` size, teal
3. Bio/description — body text
4. Nickname — smallest, muted text color, prefixed with `@`

#### Scenario: Name is most prominent element

- **WHEN** the Presentation section renders
- **THEN** the full name has the largest font size and weight of all personal info elements

### Requirement: Dividers are subtle

Sections SHALL be separated by a 1px line in the `hairline` token.

#### Scenario: Dividers render with reduced visual weight

- **WHEN** two sections follow each other
- **THEN** a single 1px low-opacity line separates them

### Requirement: Experiences section consistent with About

The Experiences section SHALL use the same visual structure as About: vertical divider accent + description text per item. Multiple experience items SHALL have consistent spacing between them.

#### Scenario: Experiences renders multiple items

- **WHEN** the Experiences section renders
- **THEN** each experience item shows a vertical divider on the left (gold when current) and description text on the right, with equal spacing between items

#### Scenario: Experiences key prop

- **WHEN** the experiences list maps over items
- **THEN** each rendered item has a unique `key` prop (no React warnings in console)
