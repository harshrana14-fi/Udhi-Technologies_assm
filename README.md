# Priya's Biology Progress — Student Progress Screen

Built with Next.js (App Router), React, TypeScript and Tailwind CSS for the
Udhi Technologies Frontend Developer Intern assignment.

## Running locally

```bash
npm i
npm run dev
```

Open http://localhost:3000.


## Two questions

1. **Design decisions:**
  I added a Focus Next callout and exam countdown so students know what to prioritise.
  Topics are sorted by what needs attention first, making the next action clear.
  
2. **AI tools used:** 
  I used Claude for the basic code structure and GitHub Copilot to fix bugs, improve the implementation.
  Two issue I caught was uneven card spacing and the color fill of progress bar(Claude uses same color ie. green with progress % for each progress bar, which is looking very bad, So I simplified the color fill code of progress bar and then restored equal-height grid rows.
