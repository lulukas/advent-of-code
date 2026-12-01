# Advent of Code

Solutions are organized by year and zero-padded day: `<year>/<day>/index.js`.
Each day exports `getPart1` and `getPart2`; the year's `solutions.js` registers
both functions for every available day.

## Running solutions

Run a day's sample input (the year defaults to 2026):

```sh
npm test -- 01
npm test -- 01 2024
```

Run a day's real input:

```sh
npm start -- 01
npm start -- 01 2024
```

The equivalent direct command is `node index.js <test|real> <day> [year]`.
Inputs are read from `<year>/<day>/test.txt` or `real.txt` respectively.
Real puzzle inputs are not included in the repository; save your own as
`real.txt` in the corresponding day folder.

## Starting a new year

The 2026 folder contains day folders `01` through `25`, each with an `index.js`,
`test.txt`, and both part exports. Implement both exports for a day, put that
day's Advent of Code sample in `test.txt`, and add both functions to
`2026/solutions.js`. The runner imports the year's registry in `index.js`.

New day modules initially use explicit "not implemented" placeholders, so
running an unfinished day reports that work remains instead of appearing to
succeed. Start with Day 1 by adding its sample input and implementing both
parts; then run `npm test -- 01`.
