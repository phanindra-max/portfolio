# Minimal Portfolio HTML Template

An HTML Template for a minimal portfolio. Made with Bootstrap and modernizr.js for great compatibility.

## Local Preview
- Serve the site through a local web server so the shared header/footer partials can be fetched correctly (`python -m http.server 8000`).
- Visit `http://localhost:8000` in your browser and refresh after changes.

## Updating Shared Content
- Edit `partials/header.html` to change the logo, navigation labels, or menu links in one place.
- Edit `partials/footer.html` to update contact details and social links across every page.

## Page-Specific Content
- The `data-page` attribute on each page's `<body>` controls the active state in the navigation (`projects`, `about`, `contact`, `resume`, `highlights`).
- Update the content sections within `index.html`, `about.html`, `contact.html`, and `work.html` as needed; shared structure stays DRY via the partials.
- Drop your resume file at `assets/pdf/resume.pdf` to refresh the embedded viewer on `resume.html` (the page falls back to a download link if the file is missing).
- Add or edit highlights in `career-highlights.html`; duplicate the placeholder card and adjust the details plus linked image under `assets/img/`.