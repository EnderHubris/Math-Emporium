# Math Emporium

## About
This React project built with [Bun](https://bun.com/) serves as a scalable website that can be integrated into GitHub Pages
to serve various topics involved in Mathematics with practice problems viewers can use
to practice published topics.

In order to render the Mathematic visuals this project uses [Mafs](https://mafs.dev/guides/get-started/hello-f-x),
a set of opinionated React components for creating math visualizations. On top of utilizing `react-katex` for general
expression/equation rendering.

## Handling Dependencies
```console
bun add package
bun add -d @types/package
```

## Adding new Topics
When adding new topics to this emporium developers need the following
- Create a new topics TS file in `src/topics` i.e., `src/topics/group_theory.ts`
- Add a new entry in `src/types/Topics.ts`, import the exported `SECTIONS` variable and append a new object in the `TOPICS` array
- Create a new directory in `src/pages` i.e., `src/pages/GroupTheory`
    - Use `Section-Template.tsx` to create the section tsx files for the new topic

## References
- [Precalculus - Graphical, Numerical, Algebraic (8th Edition); Franklin D. Demana](https://iblog.dearbornschools.org/mrkcalc/wp-content/uploads/sites/1385/2017/09/Precalculus-by-Demana-Waits-TEXTBOOK-1.pdf)