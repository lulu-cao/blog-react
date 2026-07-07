# Search Capability Development Plan

## Overview
Implement a client-side search feature for the blog management dashboard that allows users to filter blog posts by title with real-time results and visual highlighting.

## User Stories

**US-1:** User can access the blog dashboard
- As a user, I want to navigate to a dedicated `/blogs` route to see the blog management dashboard

**US-2:** User can search blog posts by title
- As a user, I want to type in a search box and see blog posts filtered by title in real-time
- Search should be case-insensitive
- Results should update with each keystroke but be debounced to avoid excessive updates

**US-3:** User can see search matches highlighted
- As a user, I want to see matched search terms highlighted in the results for quick visual identification

**US-4:** User sees friendly empty state
- As a user, I want to see a helpful message when no blogs match my search query

## Feature Requirements

### Primary Features
1. **New Route** — Create `/blogs` route with blog management dashboard
2. **MUI Table** — Display blogs in an MUI Table component with columns:
   - Title
   - Author (username)
   - Updated Date
   - Views (Note: mock.txt does not include views count; add to mock data or skip for v1)
3. **Search Input** — Text input field above the table for search queries
4. **Debounced Filtering** — Update table results with debounce (recommended: 300ms)
5. **Case-Insensitive Search** — Search ignores case differences
6. **Match Highlighting** — Highlight matching title text in the table cells
7. **Empty State** — Display user-friendly message when no results found

### Data Source
- Use mock data from `mock.txt` (8 blog posts from `blogs` array)
- Import users and blogs into the dashboard component

## Technical Approach

### File Structure
```
app/
  blogs/
    page.tsx          # Main dashboard page (server component)
    BlogsTable.tsx    # MUI Table component (client component)
    SearchInput.tsx   # Search input with debounce (client component)
    HighlightText.tsx # Match highlighting utility component (client component)
lib/
  useDebounce.ts      # Custom hook for debouncing search input
```

### Component Breakdown

#### **BlogsTable.tsx** (Client Component)
- Props: `blogs: Blog[]`, `searchQuery: string`
- Renders MUI TableContainer with Table
- Columns: id, title, author.username, updatedAt
- Rows: Filtered blogs (title search)
- Uses HighlightText for title cell content
- Handles empty table state

#### **SearchInput.tsx** (Client Component)
- Props: `onSearch: (query: string) => void`
- MUI TextField component
- Debounced onChange handler
- Clear button to reset search
- Displays search query hint text

#### **HighlightText.tsx** (Client Component)
- Props: `text: string`, `query: string`
- Wraps matched portions in `<mark>` tag with styling
- Case-insensitive matching
- Returns JSX with highlighted segments

#### **useDebounce.ts** (Custom Hook)
- Props: `value: string`, `delay: number`
- Returns debounced value
- Configurable delay (default: 300ms)

#### **app/blogs/page.tsx** (Server Component)
- Imports mock blogs and users
- Imports BlogsTable and SearchInput as client children
- Passes data to client components via props

### Mock Data Note
The `mock.txt` does not include a `views` field. For the Search Capability feature (which only searches title), this is not a blocker. However, for future features (Sorting Capability), consider adding:
```javascript
views: Math.floor(Math.random() * 10000) // or actual view count
```

## Implementation Steps

### Phase 1: Foundation
1. Create `app/blogs/page.tsx` as server component
2. Create `app/blogs/BlogsTable.tsx` with static MUI Table
3. Import mock data and render blogs in table
4. Style table with TailwindCSS + MUI theme

### Phase 2: Search Functionality
1. Create `lib/useDebounce.ts` custom hook
2. Create `SearchInput.tsx` component with debounced onChange
3. Implement client-side filtering logic in page component
4. Wire SearchInput to BlogsTable filter

### Phase 3: Polish
1. Create `HighlightText.tsx` component for match highlighting
2. Integrate HighlightText into BlogsTable title column
3. Add empty state message to BlogsTable
4. Add loading skeleton or visual feedback during debounce delay
5. Test case-insensitivity and edge cases

### Phase 4: Testing
1. Test search with various queries (partial match, case variations, no match)
2. Test highlight rendering with special characters
3. Verify debounce prevents excessive re-renders
4. Test empty state displays correctly
5. Test table accessibility (ARIA labels, keyboard navigation)

## Acceptance Criteria

- [ ] `/blogs` route exists and displays blog dashboard
- [ ] MUI Table displays all 8 mock blogs with Title, Author, Updated Date columns
- [ ] Search input accepts text and filters table by title
- [ ] Search is case-insensitive (e.g., "react" matches "React")
- [ ] Table updates in real-time with debounced delay (~300ms)
- [ ] Matching title text is highlighted with visual distinction (e.g., `<mark>` tag)
- [ ] Empty state message displays when no blogs match search
- [ ] Table remains sorted (if sorting was previous feature) while searching
- [ ] No console errors; TypeScript strict mode passes

## Styling Considerations

- Use MUI Table, TableContainer, TableHead, TableBody, TableRow, TableCell
- Use TailwindCSS for spacing, padding, and utility classes (flex, gap, etc.)
- Highlight matches with `<mark>` tag styled with yellow/gold background for visibility
- Empty state: centered message with icon (e.g., MUI SearchOff icon)
- Maintain consistency with existing app bar styling (MUI + TailwindCSS blend)

## Dependencies
- `@mui/material` — Already installed, use Table components
- No new dependencies required (custom debounce hook)

## Estimated Effort
- Foundation: 30 min
- Search + debounce: 20 min
- Highlighting: 15 min
- Polish + testing: 20 min
- **Total: ~85 minutes**

## Notes
- The mock data uses `new Date()` objects, which will cause issues on server-side if component is SSR. Keep components client-side or serialize dates.
- Consider adding a "rows per page" limit later for large datasets (currently 8 rows).
- Search is title-only per spec; future enhancements could add author/content search.
