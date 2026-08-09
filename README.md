# Animation — Historical Frontend Motion Experiments

Small historical collection of static HTML / CSS / JavaScript animation experiments.

The repository does not use a modern application framework or package manager. It contains several independent demo folders that can be opened as static pages and studied as early motion / interaction prototypes.

## Repository structure

```text
animation1/
animation2/
btn/
```

Each experiment keeps its own HTML, CSS / SCSS, JavaScript, and supporting assets.

## `animation1`

The first experiment is a rotating / typing text-headline interaction.

The page contains a headline such as:

```text
My favourite food is pizza / sushi / steak
```

and uses:

- static HTML;
- CSS / SCSS;
- jQuery 2.1.1;
- Modernizr;
- animated word transitions.

The HTML title is:

```text
Анимация Текста
```

## Technology

- HTML5
- CSS / SCSS
- JavaScript
- jQuery
- Modernizr

No build step is required for the committed static output.

## Running locally

Because the demos are static, they can be served with any simple local HTTP server.

For example, from the repository root:

```bash
python -m http.server 8000
```

Then open a path such as:

```text
http://localhost:8000/animation1/
```

Serving through HTTP is preferable to opening files directly because browser security behavior can differ for `file://` URLs.

## Historical-code caveat

The code uses older frontend dependencies and naming patterns, including jQuery / Modernizr and `cd-*` component classes common in frontend tutorial / snippet ecosystems of that period.

Treat this repository as a **historical interaction study**, not as a modern production component library.

Before republishing individual demos, review source comments, copied snippets, fonts, and original tutorial / component attribution where applicable. This README does not claim that every animation pattern was authored from scratch.

## Portfolio use

This repository is useful as evidence of early hands-on web motion experimentation:

- text animation;
- CSS transitions;
- JavaScript interaction;
- small isolated component prototypes.

It should be presented as an archive of experiments rather than a standalone product.

## Current status

**Historical static frontend experiment archive.** No current framework migration or production deployment is implied.

## License

No repository-wide license is assumed by this README. Verify third-party snippets, fonts, libraries, and source attribution before redistribution.