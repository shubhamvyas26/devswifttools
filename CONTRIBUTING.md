# Contributing

Thanks for helping. There are two ways to contribute here.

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
