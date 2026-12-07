# DevSwiftTools

The public home of [DevSwiftTools](https://devswifttools.com): free developer tools that run in your browser, plus guides and interview prep.

This repository holds what the community can see and change:

- **[Issues](https://github.com/shubhamvyas26/devswifttools/issues)**: bug reports and requests. When a page breaks, its *Report it on GitHub* button opens a prefilled issue here.
- **[Sample schemas](schemas/)**: the ready-made schemas in the [Mock Data Generator](https://devswifttools.com/tools/mock-data-generator). Add one with a pull request and it appears on the site within a few hours, no deploy needed.

## Mock data schemas

A schema is one JSON record with `{{token}}` placeholders. The site fills each token with a realistic value, once per record, for up to 100,000 records.

```json
{
  "id": "user-basic",
  "name": "User (Basic)",
  "category": "Users & People",
  "description": "Basic user profile with essential fields",
  "schema": {
    "id": "{{uuid}}",
    "email": "{{email}}",
    "age": "{{age}}",
    "city": "{{city|unique}}",
    "isActive": true
  }
}
```

- A value that is only a token keeps its type: `"{{age}}"` becomes a number.
- Ids, emails, usernames and phone numbers never repeat within a run. Add `|unique` to any other token to stop it repeating.
- Text around a token stays: `"Hello {{first_name}}"`.
- [`tokens.json`](tokens.json) lists every token with an example.

The same tokens work in the [Schema Generator](https://devswifttools.com/tools/schema-generator), where you write your own schema.

## Layout

```
schemas/<category>/<id>.json   one schema per file
schemas/index.json             all schemas in one file, built by the script below; the site reads this
tokens.json                    the tokens the site can fill
scripts/build-index.mjs        validates schemas and rebuilds the index (Node 18+, no install)
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Security problems: see [SECURITY.md](SECURITY.md).

## License

[GPL-2.0](LICENSE).
