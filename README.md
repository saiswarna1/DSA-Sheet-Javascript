# DSA Sheet in JavaScript

Hi! This is where I keep my LeetCode practice while I learn data structures and algorithms in JavaScript. I'm still learning, so some solutions are rough and a few are still works in progress. I'll tidy them up as I go.

## How it's organised

Problems sit in folders by topic. Right now there's only `Strings/`, and more will come. Every problem gets two files, both named after its LeetCode slug:

- `<problem-slug>.md` holds the question and a link back to LeetCode
- `<problem-slug>.js` holds my attempt at solving it

## What I've worked on so far

### Strings

| # | Problem | Files |
|---|---------|-------|
| 3 | [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) | [code](Strings/longest-substring-without-repeating-characters.js) · [question](Strings/longest-substring-without-repeating-characters.md) |
| 165 | [Compare Version Numbers](https://leetcode.com/problems/compare-version-numbers/) | [code](Strings/compare-version-numbers.js) · [question](Strings/compare-version-numbers.md) |
| 3545 | [Minimum Deletions for At Most K Distinct Characters](https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/) | [code](Strings/minimum-deletions-for-at-most-k-distinct-characters.js) · [question](Strings/minimum-deletions-for-at-most-k-distinct-characters.md) |
| 3844 | [Longest Almost-Palindromic Substring](https://leetcode.com/problems/longest-almost-palindromic-substring/) | [code](Strings/longest-almost-palindromic-substring.js) · [question](Strings/longest-almost-palindromic-substring.md) |

## Trying one out

You need [Node.js](https://nodejs.org/) installed. Then run any solution from this folder:

```bash
node Strings/<problem-slug>.js
```

For example:

```bash
node Strings/longest-almost-palindromic-substring.js
```

Not every file prints something yet. Some only define the function, so add a `console.log(...)` at the bottom with your own test input to see the result.
