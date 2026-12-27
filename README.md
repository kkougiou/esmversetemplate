# esmversetemplate

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25688041.svg)](https://doi.org/10.5281/zenodo.25688041)

Shared Bootstrap 5 `pkgdown` template package for the seven-package **ESM-verse** suite (`bivrfexact`, `fastnulls`, `fastrelief`, `fastesm`, `fastbiodiv`, `fastcons`, and `esmverse`).

## Purpose

Centralises website styling (`inst/pkgdown/BS5/extra.scss`), light/dark mode support (`light-switch: true`), KaTeX math configuration, the unified seven-package ecosystem navigation dropdown, and the shared footer in one repository so all seven package websites stay visually consistent with zero duplicated CSS.

## Usage in ESM-verse Packages

Add `esmversetemplate` strictly as a website build dependency in `DESCRIPTION` (zero runtime or CRAN dependency):

```dcf
Config/Needs/website: kkougiou/esmversetemplate
```

And reference it in `_pkgdown.yml`:

```yaml
template:
  package: esmversetemplate
  bootstrap: 5
  light-switch: true
  math-rendering: katex
```

## Licence

Licensed under **GNU GPL v3.0 only** (`GPL-3` / SPDX `GPL-3.0-only`).
