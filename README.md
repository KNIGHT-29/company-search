# Company Search

A fast, responsive, client-side company discovery tool built for the FileSure recruitment take-home assignment.

Designed for chartered accountants, lawyers and business owners who need to identify companies quickly and confidently, even when names are incomplete, misspelled or identical.

## Live Demo

🔗 https://company-search-indol.vercel.app

## Features

### Intelligent Search

- Search by current company name, former name or CIN.
- Typo-tolerant search powered by Fuse.js.
- Support for partial CINs and registration number suffixes.
- Normalisation of abbreviations such as Pvt Ltd and Private Limited.
- Exact matches prioritised over approximate matches.
- Match indicators that explain why a company appeared.
- Relevant "Did you mean?" suggestions.

### Company Discovery

- State and status filters with dynamic result counts.
- Multiple selections within each filter category.
- Sorting by relevance, name, incorporation date and paid-up capital.
- Paginated results for easier browsing.
- Duplicate company names preserved as separate entities using unique CINs.

### User Experience

- Responsive desktop and mobile layouts.
- Colour-coded company status badges.
- Search term highlighting.
- One-click CIN copying.
- Company detail drawer.
- Indian currency formatting in lakhs and crores.
- Keyboard shortcuts and accessible controls.
- Subtle animations and visual feedback.
- Helpful empty states and filter-aware feedback.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Component-based UI |
| Vite | Development and production builds |
| Tailwind CSS v4 | Styling and responsive layouts |
| Fuse.js | Fuzzy name matching |
| Lucide React | Interface icons |
| Motion for React | Interface animations |
| Node.js Test Runner | Automated unit testing |
| Vercel | Production deployment |

## Dataset

The application uses the synthetic company dataset provided with the assignment.

| Metric | Value |
|---|---:|
| Total companies | 600 |
| Unique company names | 424 |
| Unique CINs | 600 |
| Registered states | 10 |
| Companies with former names | 90 |
| Active | 339 |
| Amalgamated | 91 |
| Strike Off | 85 |
| Under Liquidation | 85 |

The original CSV is converted into static JSON before being consumed by the application.

All company information is fictional and intended for demonstration purposes. This application is not connected to the official MCA registry.

## Search Architecture

The search engine separates data preparation, normalisation, matching, ranking and filtering from the presentation layer.

```text
companies.csv
      |
      v
CSV-to-JSON conversion
      |
      v
Precomputed company index
      |
      v
Query normalisation
      |
      +------------------------+
      |                        |
      v                        v
CIN matching             Name matching
                         Current / Former
                               |
                               v
                         Fuzzy fallback
      |                        |
      +------------------------+
                |
                v
       Ranking & deduplication
                |
                v
         Filters & sorting
                |
                v
         Paginated results
```

### Search Decisions

- CIN is used as the unique company identifier instead of company name.
- Name normalisation handles case, punctuation, spacing and legal suffix abbreviations.
- Direct matching takes priority over fuzzy matching to reduce irrelevant results.
- CIN matching supports full identifiers, partial identifiers and minor typing errors.
- Fuzzy suggestions are distinguished from confirmed search matches.
- Search data is indexed in advance rather than repeatedly normalised on every keystroke.

### Filter Behaviour

Multiple values within a filter category use OR logic.

Different categories use AND logic.

For example, selecting Delhi and Maharashtra along with Active returns active companies registered in either state.

Facet counts update dynamically based on the search query and selections in the other filter category.

## Example Searches

| Query | Demonstrates |
|---|---|
| Manthan Logistics | Current company name |
| Manthan Logstics | Typo tolerance |
| Manthan Logistics Pvt Ltd | Abbreviation normalisation |
| Everline Foods | Former company name |
| U63241UP2023PTC100000 | Exact CIN |
| 100000 | Partial CIN |

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `/` | Focus the search input |
| `Esc` | Dismiss an open dialog or clear the search |

## Project Structure

```text
company-search/
├── data/
│   └── companies.csv
├── scripts/
│   └── convert-csv.mjs
├── public/
├── src/
│   ├── components/       # Reusable UI components
│   ├── data/             # Generated JSON dataset
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Search, ranking and utilities
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tests/                # Automated unit tests
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 22.12+ or a compatible newer LTS version
- npm

### Installation

```bash
git clone https://github.com/KNIGHT-29/company-search.git
cd company-search
npm ci
npm run dev
```

Open the local URL displayed in the terminal.

No backend, database, API keys or environment variables are required.

### Regenerate the Dataset

```bash
npm run data:convert
```

### Run Automated Tests

```bash
npm test
```

### Check Code Quality

```bash
npm run lint
```

### Production Build

```bash
npm run build
npm run preview
```

## Testing

Automated tests cover:

- Name and CIN normalisation
- Company indexing
- Exact and partial CIN matching
- Typo tolerance and former name matching
- Search ranking and duplicate name handling
- Dynamic filtering and facet counts
- Currency and date formatting
- Text highlighting
- Sorting and pagination
- Search suggestions and edge cases

## Design Philosophy

The interface prioritises trust, clarity and discoverability.

A restrained colour palette, clear visual hierarchy and consistent spacing make company information easy to scan. Status badges, monospace CINs and visible company metadata help users distinguish similarly named companies.

Animations provide interaction feedback without distracting users from their primary task.

The mobile experience is designed around compact company cards, accessible controls and an independently accessible filter panel.

## Engineering Trade-offs

- A fully client-side architecture keeps deployment simple and removes network latency during searches.
- Static JSON is appropriate for the supplied dataset of 600 companies.
- Fuzzy matching prioritises precision over returning loosely related results.
- Pagination limits unnecessary DOM rendering.
- Lazy loading and code splitting help reduce the initial application bundle.

For a substantially larger production dataset, server-side indexed search and pagination would be worth considering.

## Deployment

The application is deployed on Vercel using the Vite framework preset.

- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `dist`
- Environment variables: None required

## Author

**Romit Singh**

GitHub: https://github.com/KNIGHT-29

Built as part of the FileSure recruitment take-home assignment.