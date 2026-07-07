Blog Management Dashboard
You'll build a dashboard for managing blog posts. Start with local mock data, then progressively enhance the application as new requirements are introduced.

1. Search Capability 🔍
Implement a client-side search feature to help users quickly find blog posts.

Functionality
Users should be able to type into a search box.

Behavior
The table should update dynamically to display blog posts whose title contains the search query.

Bonus

Search should be case-insensitive.

Display a friendly empty state when no blogs match.

2. Sorting Capability 📊
Enable users to organize the table by clicking column headers.

Functionality
Clicking a column header should sort the table.

Behavior
Support ascending and descending sorting for the following columns:

Title

Author

Updated Date

Views

Bonus

Display a visual indicator showing the current sort direction.

3. Integrate Live Data 🧬
Replace the hardcoded mock data with data from an API.

Task
Fetch blog data from the backend when the page loads.

Requirements
Replace local mock data with API data.

Show a loading state while fetching.

Display an error message if the request fails.

Preserve the existing table functionality.

4. Server-Side Search 📡
The number of blog posts has grown significantly, making client-side searching inefficient.

Task
Move search functionality to the backend.

Requirements
Query the backend using a search parameter (e.g. ?search=react).

Remove client-side filtering.

Show a loading indicator while searching.

Avoid unnecessary requests (bonus: debounce the search input).

5. Add Pagination 📑
The blog database now contains thousands of posts.

Task
Implement server-side pagination.

Requirements
Fetch one page at a time.

Include Previous and Next buttons.

Disable Previous on the first page.

Disable Next on the final page.

Preserve search and sorting when changing pages.