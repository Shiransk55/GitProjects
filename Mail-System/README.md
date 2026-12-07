# Mail-System (Pure UI/UX)

A pure static HTML/CSS/JavaScript Gmail-inspired webmail UI/UX extracted from the Mail-System project, ready to host on **GitHub Pages** without any backend, Python, or OAuth credentials.

## Folder Structure

```text
Mail-System/
├── index.html          # Sign-in screen (GitHub Pages entry point)
├── inbox.html          # Main webmail UI/UX
├── css/
│   └── style.css       # Custom layout and component styles
├── js/
│   ├── data.js         # Client-side sample emails & folder renderer
│   ├── jquery.js       # Folder tabs, selection, search, and bulk actions
│   └── DOMjs.js        # Rich-text compose editor & sidebar interactions
└── img/                # Icons and logo assets
```

## Features

- **Sign-in & Inbox Flow**: `index.html` links directly into `inbox.html` (and `LogOut` returns to `index.html`).
- **Category Tabs & Sidebar Folders**: Switch between Primary, Promotions, Social, Updates, Starred, Snoozed, Sent, Drafts, Important, Chats, Scheduled, All Mail, Spam, Trash, and Forums, plus a collapsible sidebar.
- **Interactive Mail Management**: Star/unstar emails, mark read/unread, select by filter (All, None, Read, Unread, Starred, Unstarred), move between labels, delete to Trash, and read full messages.
- **Rich-Text Compose Modal**: Expand/minimize/close modal with font family, text size, bold, italic, underline, strikethrough, text/background color picker, alignment, links, emoji picker, and file attachment previews. Sending adds the message directly to the **Sent** folder.
- **Live & Advanced Search**: Instant keyword filtering and multi-field advanced search popover.

## Hosting on GitHub Pages

1. Create a new GitHub repository (e.g., `Mail-System`) and upload the contents of this `Mail-System` folder to the repository root.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` (and `/ (root)`), and click **Save**.
4. Your site will be live at `https://<your-username>.github.io/Mail-System/`.
