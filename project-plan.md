# Final Project Plan

## Milestone 1: Plan

Path: A — extend the existing full-stack blog application

### Enhancement: Markdown posts and categories

What the user will see: Users can write posts with Markdown and preview the formatted content before saving. Posts display formatted Markdown and a category, and visitors can filter the home page to find posts in a chosen category.

Back-end changes: Add a category field to the Post model with a fixed set of allowed values and a default of General for existing posts. Validate the category on create and update, and filter `GET /api/posts` by an optional category query parameter. Markdown stays as plain text in the existing body field.

Front-end changes: Render post bodies and a form preview with `react-markdown` and `remark-gfm`, without enabling raw HTML. Show a readable, plain-text Markdown-free preview on post cards. Add a category selector to the post form, display the category on cards and post details, and add an All/categories filter to the home page.

New packages: `react-markdown`, `remark-gfm`, and `remove-markdown`

What I will test:

- Headings, bold, italic, links, ordered and unordered lists, tables, and code blocks render correctly in the preview and post detail page.
- HTML typed into a post is displayed as text and is never executed.
- Post cards show readable previews without Markdown syntax or unfinished formatting.
- Users can choose a category when creating and editing a post, and the category displays on cards and post detail pages.
- Filtering by a category shows only matching posts, while All shows every post.
- The server rejects missing or invalid categories, and posts created before the change still display with the General category.

### Task List

- [x] Add the category field, allowed values, validation, and API filtering - project week 1
- [x] Add Markdown rendering, a form preview, and readable post-card previews - project week 2
- [x] Add category selection and display, then implement filtering and verify both enhancements - project week 3

### Completed: Markdown enhancement

- [x] Added Markdown rendering with `react-markdown` and `remark-gfm` to post details and the live form preview. Raw HTML remains disabled.
- [x] Updated post cards to show readable, Markdown-free excerpts limited to 150 characters.
- [x] Verified the frontend production build, Markdown rendering for headings/bold/links, and that script tags are escaped as text.

### AI Usage

AI will be used to ensure the code can function and add the extra effects to the blog, I will write the methods myself and ask AI to fix them and explain WHY they work.

UPDATE ON AI USAGE:
AI was used to perfect the code and fiux any crashes and bugs and vuleralbilities in the code as VC wouldn't stop asking.