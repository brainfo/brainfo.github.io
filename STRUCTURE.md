# Repository Structure

This repository has been optimized for better organization and reduced redundancy.

## Directory Structure

```
├── _includes/          # Jekyll includes
├── _layouts/           # Jekyll layouts
├── _posts/             # Blog posts
├── assets/             # All static assets
│   ├── css/           # Stylesheets
│   ├── js/            # JavaScript files
│   ├── fonts/         # Web fonts
│   └── images/        # Images
├── book/              # GitBook content
├── content/           # Research and academic content
│   ├── publications/  # PDFs and research papers
│   ├── projects/      # Project files
│   └── images/        # Research-related images
├── less/              # LESS source files
├── pwa/               # Progressive Web App files
└── _archive_book_quarto/  # Archived duplicate content

## Key Changes Made

1. **Removed redundancy**: Eliminated duplicate `book_quarto/` directory
2. **Consolidated assets**: Moved all CSS, JS, fonts, and images to `assets/` directory
3. **Organized research content**: Moved research materials to `content/` directory
4. **Updated build process**: Modified Gruntfile.js and package.json for new structure
5. **Improved .gitignore**: Added comprehensive ignore patterns
6. **Cleaned up**: Removed `.DS_Store` files and `_site/` directory

## Build Commands

- `npm run build`: Build production assets and Jekyll site
- `npm run serve`: Serve development site with live reload
- `npm run dev`: Run development with asset watching

## Notes

- The `_site/` directory is now properly excluded and will be generated on build
- Asset paths have been updated in configuration files
- Research content is now organized by type (publications, projects, etc.)