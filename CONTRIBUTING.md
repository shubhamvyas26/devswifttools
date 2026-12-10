# Contributing

Thanks for helping. There are three ways to contribute here.

## Report a bug or ask for something

Open an [issue](https://github.com/shubhamvyas26/devswifttools/issues/new/choose). For a bug, say which page, what you did, what you expected and what happened. Don't paste real passwords, tokens or personal data: the tools run in your browser, and so should your secrets.

## Add or improve a sample schema

1. Fork this repository.
2. Add `schemas/<category>/<id>.json`. Use an existing category folder if one fits. The file name is the `id`: lowercase words joined by `-`.
3. Fill in `id`, `name`, `category`, `description` and `schema` (one record). Use only tokens from [`tokens.json`](tokens.json).
4. Rebuild the index and check it:

   ```sh
   node scripts/build-index.mjs
   node scripts/build-index.mjs --check
   ```

5. Commit the schema file and `schemas/index.json` together, and open a pull request.

The check runs on every pull request. It fails on invalid JSON, a missing field, an id that doesn't match its file name, a duplicate id, an unknown token, or an index that wasn't rebuilt.

**Good schemas** look like real data someone would test with: realistic field names, sensible nesting, and no real people, companies or secrets.

**Need a token that isn't in the list?** Open an issue asking for it. New tokens need a change on the site before a schema can use them.

## Add a quiz question

Every question in the [quiz](https://www.devswifttools.com/quiz) is one YAML file at `quiz/<tech|everyday>/<category>/<id>.yaml`. The file name is the id: lowercase words joined by `-`. The categories are in [`quiz/categories.yaml`](quiz/categories.yaml).

There are three types:

- `choice`: a question and four answers.
- `output`: a code snippet; the answers are what it might print. Go and JavaScript snippets are run in CI, so the marked answer must be the real output.
- `bug`: a code snippet; the answers describe what might be wrong with it.

```yaml
id: nil-channel-send
category: go
difficulty: medium            # easy | medium | hard
type: output                  # choice | output | bug
question: What happens when this program runs?
code: |
  package main

  func main() {
  	var ch chan int
  	ch <- 1
  }
lang: go                      # go | javascript | node | sql | yaml | bash | text
options:
  - Panics with "send on nil channel"
  - "Blocks forever (fatal error: all goroutines are asleep - deadlock!)"
  - Compile error
  - Sends 1 and exits
answer: 1                     # position of the right option, counting from 0
hint: A nil channel is never ready for anything.
explanation: |
  At least 80 characters on why the answer is right and why the tempting
  wrong one is wrong. **bold**, `code` and fenced code blocks work.
learn: /learn/go              # optional: a lesson on devswifttools.com
author: your-github-name
```

Quote any option that contains `: `, or YAML reads it as a mapping.

**Steps**

1. Fork the repo and add your file.
2. Run `npm install`, then `npm test` and `npm run quiz:check`. For code questions, `npm run quiz:run` runs them (needs Go and Node 22+). For an output question whose answer is long, end the option with the key part in brackets, like `Blocks forever (fatal error: ...)`: the check then only needs the output to contain the bracketed text.
3. Open a pull request. The same checks run there. Don't edit `quiz/dist/`: it is rebuilt when your pull request is merged.

**Good questions**

- One clearly right answer, and wrong ones that are tempting, not silly.
- No trick wording. The difficulty is in the subject, not the sentence.
- Current versions: today's Go, JavaScript and Node.js behaviour.
- Short code, under about 15 lines.
- A hint that nudges without giving the answer away.
- Your own words. Don't copy questions from other quiz sites or books.

**Found a wrong answer?** Use *Wrong? Report it* under the question on the site, or open a [wrong quiz answer issue](https://github.com/shubhamvyas26/devswifttools/issues/new?template=wrong-quiz-answer.yml).
