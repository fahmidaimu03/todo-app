# To-Do Application

A to-do app built with HTML, CSS and plain JavaScript (ES modules). It loads tasks from the API, and lets the user add, complete and delete tasks. Changes live in memory only.

**API used:** `https://dummyjson.com/todos?limit=10` (DummyJSON, free, no key)

**Files:**
- `js/api.js` - fetches the tasks from the API and converts them to `{ id, title, completed }`. Nothing else.
- `js/ui.js` - builds and updates the HTML (list, count, states, form messages). Nothing else.
- `js/main.js` - holds the data and connects `api.js` and `ui.js`.

**Run it:** open the folder in VS Code and use Live Server (modules do not work on `file://`).
