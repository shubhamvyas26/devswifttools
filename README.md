# DevSwiftTools

**[devswifttools.com](https://www.devswifttools.com)**: 516 free tools for developers and everyday work, plus guides and interview prep. No sign-up, and your files stay on your device.

[![Buy me a coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-FFDD00?style=flat&logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/shubhamvyas)

This repository is the public home of the site:

- **[Issues](https://github.com/shubhamvyas26/devswifttools/issues)**: bug reports and requests. When a page breaks, its *Report it on GitHub* button opens a prefilled issue here.
- **[Quiz questions](quiz/)**: every question in the [quiz](https://www.devswifttools.com/quiz). Add one with a pull request and it goes live once merged.
- **[Sample schemas](schemas/)**: the ready-made schemas in the [Mock Data Generator](https://www.devswifttools.com/tools/mock-data-generator). Add one with a pull request and it appears on the site within a few hours, no deploy needed.

## Contents

- [How to use the tools](#how-to-use-the-tools)
- [All tools](#all-tools)
- [Mock data schemas](#mock-data-schemas)
- [Quiz](#quiz)
- [How to contribute](#how-to-contribute)
- [License](#license)

## How to use the tools

Every tool works the same way:

1. **Open the tool** from the list below, or search for it with **⌘K** / **Ctrl K** on the site.
2. **Give it your input**: paste text, type, or drop a file onto the page. Many tools take several files at once.
3. **Read the result** as you type. Change the options to tune it.
4. **Copy or download** the output with the buttons above it.

Your data stays in your browser: formatters, converters, PDF, image and media tools all run on your own device, and nothing you paste or drop is uploaded. A few tools need the network by nature (DNS lookup, currency rates), and say so on the page.

Each tool's **Guide** link below explains its options with examples. The full docs live at [devswifttools.com/docs](https://www.devswifttools.com/docs).

## All tools

Click a section to open it. Each tool links to its page and its guide.

### Developer tools

<details>
<summary><b>Code & data</b>: Format, convert, validate and generate.</summary>

#### Formatters & minifiers

Make code readable, or make it small.

| Tool | What it does | How to use |
| --- | --- | --- |
| [JSON Formatter](https://www.devswifttools.com/tools/json-formatter) | Pretty-print, validate and minify JSON. | [Guide](https://www.devswifttools.com/docs/formatters#json-formatter) |
| [XML Formatter](https://www.devswifttools.com/tools/xml-formatter) | Indent and validate XML documents. | [Guide](https://www.devswifttools.com/docs/formatters#xml-formatter) |
| [YAML Formatter](https://www.devswifttools.com/tools/yaml-formatter) | Clean up indentation and check YAML syntax. | [Guide](https://www.devswifttools.com/docs/formatters#yaml-formatter) |
| [SQL Formatter](https://www.devswifttools.com/tools/sql-formatter) | Readable queries with consistent keyword casing. | [Guide](https://www.devswifttools.com/docs/formatters#sql-formatter) |
| [HTML Formatter](https://www.devswifttools.com/tools/html-formatter) | Indent markup for review and diffs. | [Guide](https://www.devswifttools.com/docs/formatters#html-formatter) |
| [CSS Formatter](https://www.devswifttools.com/tools/css-formatter) | Consistent indentation and one declaration per line. | [Guide](https://www.devswifttools.com/docs/formatters#css-formatter) |
| [Markdown Formatter](https://www.devswifttools.com/tools/markdown-formatter) | Normalise headings, lists and spacing in Markdown. | [Guide](https://www.devswifttools.com/docs/formatters#markdown-formatter) |
| [JSON5 Formatter](https://www.devswifttools.com/tools/json5-formatter) | Format JSON5, comments and trailing commas included. | [Guide](https://www.devswifttools.com/docs/formatters#json5-formatter) |
| [SQL Minifier](https://www.devswifttools.com/tools/sql-minifier) | Put a query on one line without touching its strings. | [Guide](https://www.devswifttools.com/docs/formatters#sql-minifier) |
| [CSS Minifier](https://www.devswifttools.com/tools/css-minifier) | Strip comments and whitespace from CSS. | [Guide](https://www.devswifttools.com/docs/formatters#css-minifier) |
| [HTML Minifier](https://www.devswifttools.com/tools/html-minifier) | Remove comments and whitespace between tags. | [Guide](https://www.devswifttools.com/docs/formatters#html-minifier) |
| [Markdown Table Generator](https://www.devswifttools.com/tools/markdown-table-generator) | Make a Markdown table from CSV or pasted rows. | [Guide](https://www.devswifttools.com/docs/formatters#markdown-table-generator) |

#### JSON

Reshape, escape and type JSON.

| Tool | What it does | How to use |
| --- | --- | --- |
| [JSON → TypeScript](https://www.devswifttools.com/tools/json-to-typescript) | Generate TypeScript interfaces from JSON. | [Guide](https://www.devswifttools.com/docs/json#json-to-typescript) |
| [JSON Sort Keys](https://www.devswifttools.com/tools/json-sort-keys) | Alphabetise keys at every depth. | [Guide](https://www.devswifttools.com/docs/json#json-sort-keys) |
| [JSON Flatten](https://www.devswifttools.com/tools/json-flatten) | Turn nested objects into dot-path keys. | [Guide](https://www.devswifttools.com/docs/json#json-flatten) |
| [JSON Unflatten](https://www.devswifttools.com/tools/json-unflatten) | Rebuild nested JSON from dot-path keys. | [Guide](https://www.devswifttools.com/docs/json#json-unflatten) |
| [JSON Escape](https://www.devswifttools.com/tools/json-escape) | Turn any text into a JSON string literal. | [Guide](https://www.devswifttools.com/docs/json#json-escape) |
| [JSON Unescape](https://www.devswifttools.com/tools/json-unescape) | Turn a JSON string literal back into text. | [Guide](https://www.devswifttools.com/docs/json#json-unescape) |
| [Schema Generator](https://www.devswifttools.com/tools/schema-generator) | Fill a JSON shape with realistic data. | [Guide](https://www.devswifttools.com/docs/json#schema-generator) |
| [JSONPath Tester](https://www.devswifttools.com/tools/json-path) | Query JSON with JSONPath, filters included. | [Guide](https://www.devswifttools.com/docs/json#json-path) |
| [JSON Tree Viewer](https://www.devswifttools.com/tools/json-viewer) | Browse JSON as a collapsible tree. | [Guide](https://www.devswifttools.com/docs/json#json-viewer) |
| [JSON Schema Generator](https://www.devswifttools.com/tools/json-schema) | Infer a JSON Schema from sample data. | [Guide](https://www.devswifttools.com/docs/json#json-schema) |
| [JSON Diff](https://www.devswifttools.com/tools/json-diff) | Changes between two JSON documents, or a JSON Patch. | [Guide](https://www.devswifttools.com/docs/json#json-diff) |

#### Converters

One format in, another out.

| Tool | What it does | How to use |
| --- | --- | --- |
| [JSON → SQL](https://www.devswifttools.com/tools/json-to-sql) | Generate SQL from JSON data. | [Guide](https://www.devswifttools.com/docs/converters#json-to-sql) |
| [JSON → CSV](https://www.devswifttools.com/tools/json-to-csv) | Flatten JSON arrays into CSV. | [Guide](https://www.devswifttools.com/docs/converters#json-to-csv) |
| [JSON → YAML](https://www.devswifttools.com/tools/json-to-yaml) | Convert JSON to YAML. | [Guide](https://www.devswifttools.com/docs/converters#json-to-yaml) |
| [YAML → JSON](https://www.devswifttools.com/tools/yaml-to-json) | Convert YAML to JSON. | [Guide](https://www.devswifttools.com/docs/converters#yaml-to-json) |
| [CSV → JSON](https://www.devswifttools.com/tools/csv-to-json) | Turn CSV rows into JSON objects. | [Guide](https://www.devswifttools.com/docs/converters#csv-to-json) |
| [CSV → SQL](https://www.devswifttools.com/tools/csv-to-sql) | INSERT statements, and optionally CREATE TABLE, from CSV. | [Guide](https://www.devswifttools.com/docs/converters#csv-to-sql) |
| [Markdown → HTML](https://www.devswifttools.com/tools/md-to-html) | Render Markdown to HTML. | [Guide](https://www.devswifttools.com/docs/converters#md-to-html) |
| [HTML → Markdown](https://www.devswifttools.com/tools/html-to-markdown) | Convert HTML into clean Markdown. | [Guide](https://www.devswifttools.com/docs/converters#html-to-markdown) |
| [Base64 → Image](https://www.devswifttools.com/tools/base64-to-image) | Preview and save images from Base64. | [Guide](https://www.devswifttools.com/docs/converters#base64-to-image) |
| [Color Converter](https://www.devswifttools.com/tools/color-converter) | HEX, RGB and HSL, with a contrast check. | [Guide](https://www.devswifttools.com/docs/converters#color-converter) |
| [TOML ↔ JSON](https://www.devswifttools.com/tools/toml-converter) | Convert TOML to JSON and back. | [Guide](https://www.devswifttools.com/docs/converters#toml-converter) |
| [JSON → Go Struct](https://www.devswifttools.com/tools/json-to-go) | Go structs with json tags from a JSON sample. | [Guide](https://www.devswifttools.com/docs/converters#json-to-go) |
| [JSON → Java Class](https://www.devswifttools.com/tools/json-to-java) | Java classes from a JSON sample. | [Guide](https://www.devswifttools.com/docs/converters#json-to-java) |
| [JSON → Python Dataclass](https://www.devswifttools.com/tools/json-to-python) | Python dataclasses from a JSON sample. | [Guide](https://www.devswifttools.com/docs/converters#json-to-python) |
| [JSON → C# Class](https://www.devswifttools.com/tools/json-to-csharp) | C# classes from a JSON sample. | [Guide](https://www.devswifttools.com/docs/converters#json-to-csharp) |
| [Docker Run → Compose](https://www.devswifttools.com/tools/docker-run-to-compose) | Turn a docker run command into docker-compose.yml. | [Guide](https://www.devswifttools.com/docs/converters#docker-run-to-compose) |

#### Encoding & decoding

Bytes, escapes and ciphers, both ways.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Base64 Encoder](https://www.devswifttools.com/tools/base64-generator) | Encode and decode Base64 text. | [Guide](https://www.devswifttools.com/docs/encoding#base64-generator) |
| [URL Encoder](https://www.devswifttools.com/tools/url-encoder) | Percent-encode and decode text and URLs. | [Guide](https://www.devswifttools.com/docs/encoding#url-encoder) |
| [HTML Entity Encoder](https://www.devswifttools.com/tools/html-entities) | Escape text as HTML entities. | [Guide](https://www.devswifttools.com/docs/encoding#html-entities) |
| [HTML Entity Decoder](https://www.devswifttools.com/tools/html-decode) | Turn HTML entities back into characters. | [Guide](https://www.devswifttools.com/docs/encoding#html-decode) |
| [Hex Encoder](https://www.devswifttools.com/tools/hex-encoder) | Text to UTF-8 bytes in hexadecimal. | [Guide](https://www.devswifttools.com/docs/encoding#hex-encoder) |
| [Hex Decoder](https://www.devswifttools.com/tools/hex-decoder) | Hexadecimal bytes back to text. | [Guide](https://www.devswifttools.com/docs/encoding#hex-decoder) |
| [Text ⇄ Binary](https://www.devswifttools.com/tools/binary-converter) | Text to 8-bit binary and back. | [Guide](https://www.devswifttools.com/docs/encoding#binary-converter) |
| [Text ⇄ ASCII Codes](https://www.devswifttools.com/tools/ascii-converter) | Characters to decimal byte values and back. | [Guide](https://www.devswifttools.com/docs/encoding#ascii-converter) |
| [Text ⇄ Octal](https://www.devswifttools.com/tools/octal-converter) | Characters to octal byte values and back. | [Guide](https://www.devswifttools.com/docs/encoding#octal-converter) |
| [Unicode Escapes](https://www.devswifttools.com/tools/unicode-converter) | Text to \u escapes and back. | [Guide](https://www.devswifttools.com/docs/encoding#unicode-converter) |
| [Unicode Code Points](https://www.devswifttools.com/tools/code-point-converter) | Text to U+ code points and back. | [Guide](https://www.devswifttools.com/docs/encoding#code-point-converter) |
| [Base32](https://www.devswifttools.com/tools/base32-encoder) | RFC 4648 Base32 encode and decode. | [Guide](https://www.devswifttools.com/docs/encoding#base32-encoder) |
| [ROT13](https://www.devswifttools.com/tools/rot13) | The classic letter-rotation cipher. | [Guide](https://www.devswifttools.com/docs/encoding#rot13) |
| [Morse Code](https://www.devswifttools.com/tools/morse-code) | Text to Morse code and back. | [Guide](https://www.devswifttools.com/docs/encoding#morse-code) |
| [ASCII Table](https://www.devswifttools.com/tools/ascii-table) | All 128 ASCII codes in decimal, hex, octal and binary. | [Guide](https://www.devswifttools.com/docs/encoding#ascii-table) |
| [Gzip Compressor](https://www.devswifttools.com/tools/gzip-compressor) | Compress text to Base64 gzip, or decompress it. | [Guide](https://www.devswifttools.com/docs/encoding#gzip-compressor) |
| [Punycode Converter](https://www.devswifttools.com/tools/punycode-converter) | Convert internationalized domain names to xn-- form and back. | [Guide](https://www.devswifttools.com/docs/encoding#punycode-converter) |

#### Extract & regex

Pull structured bits out of text.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Regex Tester](https://www.devswifttools.com/tools/regex-tester) | Live matches and capture groups. | [Guide](https://www.devswifttools.com/docs/extract#regex-tester) |
| [Regex Visualizer](https://www.devswifttools.com/tools/regex-visualizer) | Draw a regular expression as a railroad diagram. | [Guide](https://www.devswifttools.com/docs/extract#regex-visualizer) |
| [Regex Match Extractor](https://www.devswifttools.com/tools/regex-match-extractor) | Every match or capture group, as a list. | [Guide](https://www.devswifttools.com/docs/extract#regex-match-extractor) |
| [Regex Splitter](https://www.devswifttools.com/tools/regex-splitter) | Split text on a regular expression. | [Guide](https://www.devswifttools.com/docs/extract#regex-splitter) |
| [Regex Escape](https://www.devswifttools.com/tools/regex-escape) | Escape special characters for a literal match. | [Guide](https://www.devswifttools.com/docs/extract#regex-escape) |
| [Extract URLs](https://www.devswifttools.com/tools/extract-urls) | Every link in a block of text. | [Guide](https://www.devswifttools.com/docs/extract#extract-urls) |
| [Extract Emails](https://www.devswifttools.com/tools/extract-emails) | Every email address in a block of text. | [Guide](https://www.devswifttools.com/docs/extract#extract-emails) |
| [Extract Phone Numbers](https://www.devswifttools.com/tools/extract-phone-numbers) | Phone numbers in many common formats. | [Guide](https://www.devswifttools.com/docs/extract#extract-phone-numbers) |
| [Extract Numbers](https://www.devswifttools.com/tools/extract-numbers) | Every number, thousands separators included. | [Guide](https://www.devswifttools.com/docs/extract#extract-numbers) |
| [Extract Hashtags](https://www.devswifttools.com/tools/extract-hashtags) | Collect #hashtags from posts. | [Guide](https://www.devswifttools.com/docs/extract#extract-hashtags) |
| [Extract Mentions](https://www.devswifttools.com/tools/extract-mentions) | Collect @mentions from posts. | [Guide](https://www.devswifttools.com/docs/extract#extract-mentions) |
| [Regex Library](https://www.devswifttools.com/tools/regex-library) | Tested patterns for emails, URLs, IPs, dates and more. | [Guide](https://www.devswifttools.com/docs/extract#regex-library) |

#### Dev utilities

Small jobs from a working day.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Mermaid Live Editor](https://www.devswifttools.com/tools/mermaid-editor) | Write Mermaid code and see the diagram, then save it as SVG or PNG. | [Guide](https://www.devswifttools.com/docs/dev#mermaid-editor) |
| [Cron Expression Builder](https://www.devswifttools.com/tools/cron-expression) | Read cron schedules in plain English. | [Guide](https://www.devswifttools.com/docs/dev#cron-expression) |
| [Git Branch Name Generator](https://www.devswifttools.com/tools/git-branch-name) | Clean branch names from a ticket title. | [Guide](https://www.devswifttools.com/docs/dev#git-branch-name) |
| [LLM Token Counter](https://www.devswifttools.com/tools/llm-token-counter) | Count tokens for GPT models and estimate cost. | [Guide](https://www.devswifttools.com/docs/dev#llm-token-counter) |
| [SemVer Parser](https://www.devswifttools.com/tools/semver-parser) | Major, minor, patch, pre-release and the next versions. | [Guide](https://www.devswifttools.com/docs/dev#semver-parser) |
| [SQL IN Clause Generator](https://www.devswifttools.com/tools/sql-in-clause) | A list of values to IN (…), deduplicated. | [Guide](https://www.devswifttools.com/docs/dev#sql-in-clause) |
| [SemVer Range Checker](https://www.devswifttools.com/tools/semver-calculator) | Test versions against npm ranges, sort and bump. | [Guide](https://www.devswifttools.com/docs/dev#semver-calculator) |
| [SQL INSERT Generator](https://www.devswifttools.com/tools/sql-insert-generator) | JSON or CSV to INSERT and upsert statements. | [Guide](https://www.devswifttools.com/docs/dev#sql-insert-generator) |
| [.gitignore Generator](https://www.devswifttools.com/tools/gitignore-generator) | Combined .gitignore for your stacks. | [Guide](https://www.devswifttools.com/docs/dev#gitignore-generator) |
| [Conventional Commit Builder](https://www.devswifttools.com/tools/conventional-commit) | Well-formed commit messages, with checks. | [Guide](https://www.devswifttools.com/docs/dev#conventional-commit) |
| [Git Commands](https://www.devswifttools.com/tools/git-commands) | Searchable git cheat sheet, undo recipes included. | [Guide](https://www.devswifttools.com/docs/dev#git-commands) |

#### Playgrounds

Try code live, then share it as an image.

| Tool | What it does | How to use |
| --- | --- | --- |
| [HTML Playground](https://www.devswifttools.com/tools/html-playground) | HTML, CSS and JS with a live preview and console. | [Guide](https://www.devswifttools.com/docs/playground#html-playground) |
| [CSS Playground](https://www.devswifttools.com/tools/css-playground) | Style a page of common elements live. | [Guide](https://www.devswifttools.com/docs/playground#css-playground) |
| [JavaScript Playground](https://www.devswifttools.com/tools/javascript-playground) | Run JavaScript in a sandbox and see console output. | [Guide](https://www.devswifttools.com/docs/playground#javascript-playground) |
| [Code to Image](https://www.devswifttools.com/tools/code-to-image) | Highlighted code as a PNG or SVG for slides and posts. | [Guide](https://www.devswifttools.com/docs/playground#code-to-image) |
| [Markdown Editor](https://www.devswifttools.com/tools/markdown-editor) | Write Markdown with a live preview, export HTML. | [Guide](https://www.devswifttools.com/docs/playground#markdown-editor) |

#### CSV & data

Check, clean, sort and chart tables. Every CSV tool also opens Excel files.

| Tool | What it does | How to use |
| --- | --- | --- |
| [CSV Validator](https://www.devswifttools.com/tools/csv-validator) | Ragged rows, duplicate headers and quoting errors. | [Guide](https://www.devswifttools.com/docs/data#csv-validator) |
| [CSV Formatter](https://www.devswifttools.com/tools/csv-formatter) | Trim cells and normalise quoting. | [Guide](https://www.devswifttools.com/docs/data#csv-formatter) |
| [CSV Delimiter Converter](https://www.devswifttools.com/tools/csv-delimiter-converter) | Switch between comma, tab, semicolon and pipe. | [Guide](https://www.devswifttools.com/docs/data#csv-delimiter-converter) |
| [CSV Duplicate Rows](https://www.devswifttools.com/tools/csv-duplicates) | Find or remove exact duplicate rows. | [Guide](https://www.devswifttools.com/docs/data#csv-duplicates) |
| [Mock Data Generator](https://www.devswifttools.com/tools/mock-data-generator) | Fake records for tests and demos. | [Guide](https://www.devswifttools.com/docs/data#mock-data-generator) |
| [CSV Studio](https://www.devswifttools.com/tools/csv-studio) | Open a CSV or Excel file as a table; pick, rename and slice columns, then export. | [Guide](https://www.devswifttools.com/docs/data#csv-studio) |
| [CSV Analyzer](https://www.devswifttools.com/tools/csv-analyzer) | Type, gaps, unique values, min, max and mean per column. | [Guide](https://www.devswifttools.com/docs/data#csv-analyzer) |
| [CSV Cleaner](https://www.devswifttools.com/tools/csv-cleaner) | Trim cells, drop empty and duplicate rows, fix headers. | [Guide](https://www.devswifttools.com/docs/data#csv-cleaner) |
| [CSV Sort & Filter](https://www.devswifttools.com/tools/csv-sort-filter) | Filter rows with simple conditions and sort by any column. | [Guide](https://www.devswifttools.com/docs/data#csv-sort-filter) |
| [Split CSV Column](https://www.devswifttools.com/tools/csv-split-column) | Split one column into several on a separator. | [Guide](https://www.devswifttools.com/docs/data#csv-split-column) |
| [Merge CSV Columns](https://www.devswifttools.com/tools/csv-merge-columns) | Join columns into one with a separator. | [Guide](https://www.devswifttools.com/docs/data#csv-merge-columns) |
| [Fill From Other Sheets](https://www.devswifttools.com/tools/fill-from-other-sheets) | Fill empty cells of one sheet from other sheets by a key column, most trusted sheet first. | [Guide](https://www.devswifttools.com/docs/data#fill-from-other-sheets) |
| [Join CSV Files](https://www.devswifttools.com/tools/join-csv-files) | Join two or more files on a key column, like VLOOKUP or a SQL join. | [Guide](https://www.devswifttools.com/docs/data#join-csv-files) |
| [Search CSV Files](https://www.devswifttools.com/tools/search-csv-files) | Find the rows matching a list of values across one or many files. | [Guide](https://www.devswifttools.com/docs/data#search-csv-files) |
| [Merge CSV Files](https://www.devswifttools.com/tools/merge-csv-files) | Stack the rows of several CSV or Excel files into one, columns matched by name. | [Guide](https://www.devswifttools.com/docs/data#merge-csv-files) |
| [Update CSV From Another CSV](https://www.devswifttools.com/tools/update-csv-from-another-csv) | Update a master file from another by a key: changed values, new rows, blanks kept. | [Guide](https://www.devswifttools.com/docs/data#update-csv-from-another-csv) |
| [Compare CSV Files](https://www.devswifttools.com/tools/compare-csv-files) | Compare two files by a key: matches, mismatches, missing rows and duplicates. | [Guide](https://www.devswifttools.com/docs/data#compare-csv-files) |
| [CSV Find & Replace](https://www.devswifttools.com/tools/csv-find-replace) | Replace text in some or all columns, as part of a cell, the whole cell or a regex. | [Guide](https://www.devswifttools.com/docs/data#csv-find-replace) |
| [CSV Group By](https://www.devswifttools.com/tools/csv-group-by) | Sum, count or average by group, pivot tables, value counts and unpivot. | [Guide](https://www.devswifttools.com/docs/data#csv-group-by) |
| [CSV Formula Column](https://www.devswifttools.com/tools/csv-formula) | Add a calculated column with IF, ROUND, CONCAT, DATE_DIFF and more. | [Guide](https://www.devswifttools.com/docs/data#csv-formula) |
| [CSV to Chart](https://www.devswifttools.com/tools/csv-chart) | Bar, line, area or pie chart from CSV, as SVG or PNG. | [Guide](https://www.devswifttools.com/docs/data#csv-chart) |

#### Excel

Open .xlsx, .xls and .ods workbooks in the browser: view, convert and export.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Excel Viewer](https://www.devswifttools.com/tools/excel-viewer) | Open an Excel workbook as a table, sheet by sheet, without Excel. | [Guide](https://www.devswifttools.com/docs/excel#excel-viewer) |
| [Excel to CSV](https://www.devswifttools.com/tools/excel-to-csv) | Save any sheet of an Excel file as CSV, with the delimiter you need. | [Guide](https://www.devswifttools.com/docs/excel#excel-to-csv) |
| [Excel to JSON](https://www.devswifttools.com/tools/excel-to-json) | Turn a sheet into a JSON array of objects keyed by its header row. | [Guide](https://www.devswifttools.com/docs/excel#excel-to-json) |
| [Excel to SQL](https://www.devswifttools.com/tools/excel-to-sql) | INSERT statements (and a CREATE TABLE) from a sheet, for Postgres, MySQL, SQLite or SQL Server. | [Guide](https://www.devswifttools.com/docs/excel#excel-to-sql) |
| [CSV to Excel](https://www.devswifttools.com/tools/csv-to-excel) | Turn a CSV into an .xlsx file that keeps leading zeros and long IDs. | [Guide](https://www.devswifttools.com/docs/excel#csv-to-excel) |

#### Generators

IDs, random values and placeholder text.

| Tool | What it does | How to use |
| --- | --- | --- |
| [UUID / GUID Generator](https://www.devswifttools.com/tools/uuid-generator) | Generate UUIDs and GUIDs. | [Guide](https://www.devswifttools.com/docs/generators#uuid-generator) |
| [Nano ID Generator](https://www.devswifttools.com/tools/nanoid-generator) | Short, URL-safe IDs with a custom alphabet. | [Guide](https://www.devswifttools.com/docs/generators#nanoid-generator) |
| [Random String Generator](https://www.devswifttools.com/tools/random-string) | Random strings from the character set you pick. | [Guide](https://www.devswifttools.com/docs/generators#random-string) |
| [Random Number Generator](https://www.devswifttools.com/tools/random-number) | Secure random numbers, unique or sorted. | [Guide](https://www.devswifttools.com/docs/generators#random-number) |
| [Random Color Generator](https://www.devswifttools.com/tools/random-color) | Random colors as HEX, RGB and HSL. | [Guide](https://www.devswifttools.com/docs/generators#random-color) |
| [Lorem Ipsum Generator](https://www.devswifttools.com/tools/lorem-ipsum) | Placeholder paragraphs, sentences or words. | [Guide](https://www.devswifttools.com/docs/generators#lorem-ipsum) |
| [ULID Generator](https://www.devswifttools.com/tools/ulid-generator) | Sortable 26-character IDs that start with the time. | [Guide](https://www.devswifttools.com/docs/generators#ulid-generator) |
| [MAC Address Generator](https://www.devswifttools.com/tools/mac-address-generator) | Random locally administered MAC addresses. | [Guide](https://www.devswifttools.com/docs/generators#mac-address-generator) |

</details>

<details>
<summary><b>Web & security</b>: URLs, HTTP, networking, hashes, keys and QR codes.</summary>

#### Web & URLs

Take URLs apart and clean them up.

| Tool | What it does | How to use |
| --- | --- | --- |
| [URL Parser](https://www.devswifttools.com/tools/url-parser) | Protocol, host, path, query and hash, decoded. | [Guide](https://www.devswifttools.com/docs/web#url-parser) |
| [URL Cleaner](https://www.devswifttools.com/tools/url-cleaner) | Strip utm_, fbclid, gclid and other trackers. | [Guide](https://www.devswifttools.com/docs/web#url-cleaner) |
| [Query String Parser](https://www.devswifttools.com/tools/query-string-parser) | Every URL parameter, decoded, as a table or JSON. | [Guide](https://www.devswifttools.com/docs/web#query-string-parser) |
| [GitHub URL Parser](https://www.devswifttools.com/tools/github-url-parser) | Owner, repo, branch, clone and raw links. | [Guide](https://www.devswifttools.com/docs/web#github-url-parser) |
| [IP Address Converter](https://www.devswifttools.com/tools/ip-converter) | IPv4 as dotted, integer, hex and binary. | [Guide](https://www.devswifttools.com/docs/web#ip-converter) |
| [Query String Builder](https://www.devswifttools.com/tools/query-string-builder) | Key = value lines to an encoded query string. | [Guide](https://www.devswifttools.com/docs/web#query-string-builder) |
| [UTM Link Builder](https://www.devswifttools.com/tools/utm-builder) | Campaign links with utm_ parameters, checked. | [Guide](https://www.devswifttools.com/docs/web#utm-builder) |
| [User-Agent Parser](https://www.devswifttools.com/tools/user-agent) | Browser, engine, OS and device from a User-Agent. | [Guide](https://www.devswifttools.com/docs/web#user-agent) |
| [Keyboard Tester](https://www.devswifttools.com/tools/keyboard-tester) | See key, code and modifiers for every key press, and test each key. | [Guide](https://www.devswifttools.com/docs/web#keyboard-tester) |
| [robots.txt Generator](https://www.devswifttools.com/tools/robots-txt-generator) | Build a robots.txt with disallow rules and a sitemap line. | [Guide](https://www.devswifttools.com/docs/web#robots-txt-generator) |
| [Sitemap Generator](https://www.devswifttools.com/tools/sitemap-generator) | A sitemap.xml from a list of URLs. | [Guide](https://www.devswifttools.com/docs/web#sitemap-generator) |
| [.htaccess Generator](https://www.devswifttools.com/tools/htaccess-generator) | HTTPS, www and redirect rules for Apache. | [Guide](https://www.devswifttools.com/docs/web#htaccess-generator) |
| [Nginx Config Generator](https://www.devswifttools.com/tools/nginx-config-generator) | A server block for a proxy, static site or SPA. | [Guide](https://www.devswifttools.com/docs/web#nginx-config-generator) |
| [Meta Tag Generator](https://www.devswifttools.com/tools/meta-tag-generator) | Title, description, Open Graph and Twitter tags. | [Guide](https://www.devswifttools.com/docs/web#meta-tag-generator) |
| [Schema Markup Generator](https://www.devswifttools.com/tools/schema-markup-generator) | JSON-LD for articles, products, FAQs and businesses. | [Guide](https://www.devswifttools.com/docs/web#schema-markup-generator) |
| [Browser Info](https://www.devswifttools.com/tools/browser-info) | Screen, features and settings of this browser. | [Guide](https://www.devswifttools.com/docs/web#browser-info) |

#### HTTP & APIs

Requests, status codes and headers.

| Tool | What it does | How to use |
| --- | --- | --- |
| [cURL Converter](https://www.devswifttools.com/tools/curl-converter) | curl commands to fetch, axios, Python, Go, PHP and HTTPie. | [Guide](https://www.devswifttools.com/docs/http#curl-converter) |
| [cURL Command Builder](https://www.devswifttools.com/tools/curl-generator) | Build a curl command from a form. | [Guide](https://www.devswifttools.com/docs/http#curl-generator) |
| [fetch() Generator](https://www.devswifttools.com/tools/fetch-generator) | JavaScript fetch code for any request. | [Guide](https://www.devswifttools.com/docs/http#fetch-generator) |
| [Axios Generator](https://www.devswifttools.com/tools/axios-generator) | Axios request code from a form. | [Guide](https://www.devswifttools.com/docs/http#axios-generator) |
| [HTTPie Generator](https://www.devswifttools.com/tools/httpie-generator) | HTTPie commands from a form. | [Guide](https://www.devswifttools.com/docs/http#httpie-generator) |
| [HTTP Status Codes](https://www.devswifttools.com/tools/http-status) | Every status code, and when to use it. | [Guide](https://www.devswifttools.com/docs/http#http-status) |
| [HTTP Headers](https://www.devswifttools.com/tools/http-headers-reference) | Request and response headers, CORS and security. | [Guide](https://www.devswifttools.com/docs/http#http-headers-reference) |
| [MIME Types](https://www.devswifttools.com/tools/mime-lookup) | File extensions to Content-Type and back. | [Guide](https://www.devswifttools.com/docs/http#mime-lookup) |

#### QR codes & barcodes

QR codes and barcodes as crisp SVG or PNG.

| Tool | What it does | How to use |
| --- | --- | --- |
| [QR Code Generator](https://www.devswifttools.com/tools/qr-generator) | Text or links to a QR code. | [Guide](https://www.devswifttools.com/docs/qr#qr-generator) |
| [WiFi QR Code](https://www.devswifttools.com/tools/wifi-qr) | Guests scan to join your network. | [Guide](https://www.devswifttools.com/docs/qr#wifi-qr) |
| [vCard QR Code](https://www.devswifttools.com/tools/vcard-qr) | A contact card people can scan. | [Guide](https://www.devswifttools.com/docs/qr#vcard-qr) |
| [QR Code Scanner](https://www.devswifttools.com/tools/qr-scanner) | Read QR codes from screenshots and photos. | [Guide](https://www.devswifttools.com/docs/qr#qr-scanner) |
| [Barcode Generator](https://www.devswifttools.com/tools/barcode-generator) | Code 128 barcodes for labels, tickets and stock. | [Guide](https://www.devswifttools.com/docs/qr#barcode-generator) |
| [EAN-13 Barcode](https://www.devswifttools.com/tools/ean-barcode) | Retail EAN-13 barcodes with the check digit. | [Guide](https://www.devswifttools.com/docs/qr#ean-barcode) |
| [UPC-A Barcode](https://www.devswifttools.com/tools/upc-barcode) | UPC-A barcodes for North American retail. | [Guide](https://www.devswifttools.com/docs/qr#upc-barcode) |

#### Networking

Subnets, CIDR blocks, IPv6 and permissions.

| Tool | What it does | How to use |
| --- | --- | --- |
| [DNS Lookup](https://www.devswifttools.com/tools/dns-lookup) | A, AAAA, MX, TXT and other records for a domain. | [Guide](https://www.devswifttools.com/docs/network#dns-lookup) |
| [Subnet Calculator](https://www.devswifttools.com/tools/subnet-calculator) | Network, broadcast, host range and mask for any CIDR. | [Guide](https://www.devswifttools.com/docs/network#subnet-calculator) |
| [Subnet Splitter](https://www.devswifttools.com/tools/cidr-splitter) | Split a block by count, hosts or prefix. | [Guide](https://www.devswifttools.com/docs/network#cidr-splitter) |
| [IP Range to CIDR](https://www.devswifttools.com/tools/ip-range-to-cidr) | Ranges to CIDRs, CIDRs to ranges, and merging. | [Guide](https://www.devswifttools.com/docs/network#ip-range-to-cidr) |
| [IPv6 Calculator](https://www.devswifttools.com/tools/ipv6-calculator) | Compress, expand, classify and get the reverse DNS name. | [Guide](https://www.devswifttools.com/docs/network#ipv6-calculator) |
| [chmod Calculator](https://www.devswifttools.com/tools/chmod-calculator) | Octal, symbolic and plain-English Unix permissions. | [Guide](https://www.devswifttools.com/docs/network#chmod-calculator) |

#### Security

Secrets, hashes and tokens, made locally.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Password Generator](https://www.devswifttools.com/tools/password-generator) | Strong random passwords. | [Guide](https://www.devswifttools.com/docs/security#password-generator) |
| [Secret Key Generator](https://www.devswifttools.com/tools/secret-generator) | Random keys as hex, Base64 or Base64URL. | [Guide](https://www.devswifttools.com/docs/security#secret-generator) |
| [SHA-256 Hash](https://www.devswifttools.com/tools/hash-generator) | Hash text with SHA-256. | [Guide](https://www.devswifttools.com/docs/security#hash-generator) |
| [JWT Decoder](https://www.devswifttools.com/tools/jwt-decoder) | Read a token's header, payload and expiry. | [Guide](https://www.devswifttools.com/docs/security#jwt-decoder) |
| [PIN Generator](https://www.devswifttools.com/tools/pin-generator) | Random numeric PINs. | [Guide](https://www.devswifttools.com/docs/security#pin-generator) |
| [Text Redactor](https://www.devswifttools.com/tools/text-redactor) | Black out emails, phone and card numbers, and IPs. | [Guide](https://www.devswifttools.com/docs/security#text-redactor) |
| [JWT Generator & Verifier](https://www.devswifttools.com/tools/jwt-generator) | Sign HS256/384/512 tokens, or check a signature. | [Guide](https://www.devswifttools.com/docs/security#jwt-generator) |
| [HMAC Generator](https://www.devswifttools.com/tools/hmac-generator) | HMAC-SHA256/384/512 signatures, hex or Base64. | [Guide](https://www.devswifttools.com/docs/security#hmac-generator) |
| [SHA Hashes](https://www.devswifttools.com/tools/sha-hash) | SHA-1, SHA-256, SHA-384 and SHA-512 at once. | [Guide](https://www.devswifttools.com/docs/security#sha-hash) |
| [Key Pair Generator](https://www.devswifttools.com/tools/key-pair-generator) | RSA, ECDSA and Ed25519 keys as PEM and JWK. | [Guide](https://www.devswifttools.com/docs/security#key-pair-generator) |
| [SSH Key Generator](https://www.devswifttools.com/tools/ssh-key-generator) | Ed25519 or RSA keys in OpenSSH format. | [Guide](https://www.devswifttools.com/docs/security#ssh-key-generator) |
| [2FA Code Generator (TOTP)](https://www.devswifttools.com/tools/totp-generator) | Live one-time codes, or a new secret and otpauth link. | [Guide](https://www.devswifttools.com/docs/security#totp-generator) |
| [Encrypt / Decrypt Text](https://www.devswifttools.com/tools/encrypt-text) | AES-256-GCM with a password, all in your browser. | [Guide](https://www.devswifttools.com/docs/security#encrypt-text) |
| [Passphrase Generator](https://www.devswifttools.com/tools/passphrase-generator) | Memorable random word passphrases, with entropy. | [Guide](https://www.devswifttools.com/docs/security#passphrase-generator) |
| [Bcrypt Generator](https://www.devswifttools.com/tools/bcrypt-generator) | Hash a password with bcrypt, or check one against a hash. | [Guide](https://www.devswifttools.com/docs/security#bcrypt-generator) |
| [htpasswd Generator](https://www.devswifttools.com/tools/htpasswd-generator) | A ready-to-paste htpasswd line with bcrypt or SHA-1. | [Guide](https://www.devswifttools.com/docs/security#htpasswd-generator) |
| [Basic Auth Generator](https://www.devswifttools.com/tools/basic-auth-generator) | The Authorization: Basic header for a username and password. | [Guide](https://www.devswifttools.com/docs/security#basic-auth-generator) |
| [BIP39 Mnemonic Generator](https://www.devswifttools.com/tools/bip39-generator) | Make or validate a 12 to 24 word recovery phrase. | [Guide](https://www.devswifttools.com/docs/security#bip39-generator) |
| [SAML Decoder](https://www.devswifttools.com/tools/saml-decoder) | Decode a SAMLRequest or SAMLResponse into readable XML. | [Guide](https://www.devswifttools.com/docs/security#saml-decoder) |
| [X.509 Certificate Decoder](https://www.devswifttools.com/tools/x509-decoder) | Read a certificate or CSR: subject, dates, SANs, key. | [Guide](https://www.devswifttools.com/docs/security#x509-decoder) |
| [PGP Tool](https://www.devswifttools.com/tools/pgp-tool) | Generate keys, encrypt and decrypt text with OpenPGP. | [Guide](https://www.devswifttools.com/docs/security#pgp-tool) |

</details>

<details>
<summary><b>Design & CSS</b>: CSS generators, color, type, SVG and sizes.</summary>

#### CSS generators

Copy-ready CSS with a live preview.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Gradient Generator](https://www.devswifttools.com/tools/gradient-generator) | Linear, radial and conic gradients. | [Guide](https://www.devswifttools.com/docs/css#gradient-generator) |
| [Box Shadow Generator](https://www.devswifttools.com/tools/css-shadow) | Soft, layered or inset box shadows. | [Guide](https://www.devswifttools.com/docs/css#css-shadow) |
| [Text Shadow Generator](https://www.devswifttools.com/tools/text-shadow-generator) | Glow, neon, outline, 3D and retro text. | [Guide](https://www.devswifttools.com/docs/css#text-shadow-generator) |
| [Border Radius Generator](https://www.devswifttools.com/tools/border-radius) | Round each corner, with the shortest shorthand. | [Guide](https://www.devswifttools.com/docs/css#border-radius) |
| [Glassmorphism Generator](https://www.devswifttools.com/tools/glassmorphism-generator) | Frosted glass cards with backdrop-filter. | [Guide](https://www.devswifttools.com/docs/css#glassmorphism-generator) |
| [Neumorphism Generator](https://www.devswifttools.com/tools/neumorphism-generator) | Soft UI surfaces: flat, concave, convex or pressed. | [Guide](https://www.devswifttools.com/docs/css#neumorphism-generator) |
| [Neo-Brutalism Generator](https://www.devswifttools.com/tools/neo-brutalism-generator) | Thick borders, hard shadows, flat color. | [Guide](https://www.devswifttools.com/docs/css#neo-brutalism-generator) |
| [CSS Button Generator](https://www.devswifttools.com/tools/css-button-generator) | A styled button with hover and focus states. | [Guide](https://www.devswifttools.com/docs/css#css-button-generator) |
| [CSS Blob Generator](https://www.devswifttools.com/tools/css-blob-generator) | Organic blob shapes, optionally morphing. | [Guide](https://www.devswifttools.com/docs/css#css-blob-generator) |
| [CSS Noise Generator](https://www.devswifttools.com/tools/css-noise-generator) | Film-grain texture as a tiny inline SVG. | [Guide](https://www.devswifttools.com/docs/css#css-noise-generator) |
| [Pattern Generator](https://www.devswifttools.com/tools/pattern-generator) | Dots, grids, stripes, checks and zigzags in pure CSS. | [Guide](https://www.devswifttools.com/docs/css#pattern-generator) |
| [Background Generator](https://www.devswifttools.com/tools/background-generator) | Aurora, glow and spotlight hero backgrounds. | [Guide](https://www.devswifttools.com/docs/css#background-generator) |
| [Mesh Gradient Generator](https://www.devswifttools.com/tools/mesh-gradient-generator) | Blended multi-color gradients; regenerate for new ones. | [Guide](https://www.devswifttools.com/docs/css#mesh-gradient-generator) |
| [Flexbox Playground](https://www.devswifttools.com/tools/flexbox-playground) | Set direction, alignment, wrap and gap, and watch the boxes move. | [Guide](https://www.devswifttools.com/docs/css#flexbox-playground) |
| [CSS Grid Generator](https://www.devswifttools.com/tools/css-grid-generator) | Columns, rows and gap as copy-ready grid CSS. | [Guide](https://www.devswifttools.com/docs/css#css-grid-generator) |
| [Cubic-Bezier Generator](https://www.devswifttools.com/tools/cubic-bezier-generator) | Edit an easing curve and watch a ball follow it. | [Guide](https://www.devswifttools.com/docs/css#cubic-bezier-generator) |
| [Clip-Path Generator](https://www.devswifttools.com/tools/clip-path-generator) | Triangle, hexagon, star and more as clip-path shapes. | [Guide](https://www.devswifttools.com/docs/css#clip-path-generator) |
| [CSS clamp() Generator](https://www.devswifttools.com/tools/clamp-generator) | Fluid sizes that scale between two viewport widths. | [Guide](https://www.devswifttools.com/docs/css#clamp-generator) |

#### Color, type & SVG

Palettes, type scales, fonts and SVG files.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Palette Generator](https://www.devswifttools.com/tools/palette-generator) | Shades 50–950 or color-wheel schemes from one color. | [Guide](https://www.devswifttools.com/docs/design#palette-generator) |
| [Color Blindness Simulator](https://www.devswifttools.com/tools/color-blindness-simulator) | See colors as people with color blindness do. | [Guide](https://www.devswifttools.com/docs/design#color-blindness-simulator) |
| [Type Scale Generator](https://www.devswifttools.com/tools/type-scale) | Modular font-size scales as CSS, Tailwind or SCSS. | [Guide](https://www.devswifttools.com/docs/design#type-scale) |
| [Font Pairing](https://www.devswifttools.com/tools/font-pairing) | Tried-and-tested Google Font pairs, ready to paste. | [Guide](https://www.devswifttools.com/docs/design#font-pairing) |
| [Font Preview](https://www.devswifttools.com/tools/font-inspector) | Any Google or installed font at every size and weight. | [Guide](https://www.devswifttools.com/docs/design#font-inspector) |
| [Open Graph Image Maker](https://www.devswifttools.com/tools/og-image-maker) | A 1200×630 social preview image as SVG or PNG. | [Guide](https://www.devswifttools.com/docs/design#og-image-maker) |
| [SVG Viewer](https://www.devswifttools.com/tools/svg-tools) | Preview SVG, check its size and safety, export PNG. | [Guide](https://www.devswifttools.com/docs/design#svg-tools) |
| [SVG Optimizer](https://www.devswifttools.com/tools/svg-optimizer) | Shrink SVG files with SVGO, in your browser. | [Guide](https://www.devswifttools.com/docs/design#svg-optimizer) |
| [SVG to PNG](https://www.devswifttools.com/tools/svg-to-png) | Convert SVG files to PNG at any width. | [Guide](https://www.devswifttools.com/docs/design#svg-to-png) |

#### Sizes & ratios

Units, grids, ratios and print sizes.

| Tool | What it does | How to use |
| --- | --- | --- |
| [px ⇄ rem Converter](https://www.devswifttools.com/tools/px-to-rem) | Convert numbers or whole CSS between px and rem. | [Guide](https://www.devswifttools.com/docs/sizing#px-to-rem) |
| [Viewport Unit Calculator](https://www.devswifttools.com/tools/viewport-calculator) | px to vw and vh for a given screen, and back. | [Guide](https://www.devswifttools.com/docs/sizing#viewport-calculator) |
| [8px Grid Calculator](https://www.devswifttools.com/tools/grid-calculator) | Snap sizes to the nearest grid step. | [Guide](https://www.devswifttools.com/docs/sizing#grid-calculator) |
| [Spacing Scale Generator](https://www.devswifttools.com/tools/spacing-calculator) | A spacing scale as CSS variables, Tailwind or JSON. | [Guide](https://www.devswifttools.com/docs/sizing#spacing-calculator) |
| [Golden Ratio Calculator](https://www.devswifttools.com/tools/golden-ratio) | φ multiples, divisions and sequences. | [Guide](https://www.devswifttools.com/docs/sizing#golden-ratio) |
| [Aspect Ratio Calculator](https://www.devswifttools.com/tools/aspect-ratio) | Simplify a ratio and resize while keeping it. | [Guide](https://www.devswifttools.com/docs/sizing#aspect-ratio) |
| [DPI & Print Size](https://www.devswifttools.com/tools/dpi-calculator) | How big an image prints, and the pixels a print needs. | [Guide](https://www.devswifttools.com/docs/sizing#dpi-calculator) |
| [Resolution Calculator](https://www.devswifttools.com/tools/resolution-calculator) | Megapixels, aspect ratio and screen PPI. | [Guide](https://www.devswifttools.com/docs/sizing#resolution-calculator) |

</details>

### Everyday tools

<details>
<summary><b>Text & writing</b>: Count, clean, compare and restyle text.</summary>

#### Text

Clean, sort, count and compare text.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Typing Test](https://www.devswifttools.com/tools/typing-test) | Test your typing speed and accuracy in 30, 60 or 120 seconds. | [Guide](https://www.devswifttools.com/docs/text#typing-test) |
| [Case Converter](https://www.devswifttools.com/tools/case-converter) | camelCase, snake_case, kebab-case and more. | [Guide](https://www.devswifttools.com/docs/text#case-converter) |
| [Diff Checker](https://www.devswifttools.com/tools/diffchecker) | Compare text, code, JSON, YAML, CSV, Word and PDF files. | [Guide](https://www.devswifttools.com/docs/text#diffchecker) |
| [Text Cleaner](https://www.devswifttools.com/tools/text-cleaner) | Trim, collapse spaces, drop invisible characters. | [Guide](https://www.devswifttools.com/docs/text#text-cleaner) |
| [Text Analyzer](https://www.devswifttools.com/tools/text-analyzer) | Words, characters, sentences and reading time. | [Guide](https://www.devswifttools.com/docs/text#text-analyzer) |
| [Find & Replace](https://www.devswifttools.com/tools/find-replace) | Plain, case-insensitive or regex replace. | [Guide](https://www.devswifttools.com/docs/text#find-replace) |
| [Sort Lines](https://www.devswifttools.com/tools/sort-lines) | A–Z, natural, numeric or by length. | [Guide](https://www.devswifttools.com/docs/text#sort-lines) |
| [Remove Duplicate Lines](https://www.devswifttools.com/tools/remove-duplicate-lines) | Keep the first of every repeated line. | [Guide](https://www.devswifttools.com/docs/text#remove-duplicate-lines) |
| [Remove Empty Lines](https://www.devswifttools.com/tools/remove-empty-lines) | Delete blank lines. | [Guide](https://www.devswifttools.com/docs/text#remove-empty-lines) |
| [Reverse Lines](https://www.devswifttools.com/tools/reverse-lines) | Flip the order of lines. | [Guide](https://www.devswifttools.com/docs/text#reverse-lines) |
| [Shuffle Lines](https://www.devswifttools.com/tools/shuffle-lines) | Put lines in a random order. | [Guide](https://www.devswifttools.com/docs/text#shuffle-lines) |
| [Trim Whitespace](https://www.devswifttools.com/tools/trim-whitespace) | Strip spaces from the start or end of each line. | [Guide](https://www.devswifttools.com/docs/text#trim-whitespace) |
| [Remove Extra Spaces](https://www.devswifttools.com/tools/remove-extra-spaces) | Collapse runs of spaces to one. | [Guide](https://www.devswifttools.com/docs/text#remove-extra-spaces) |
| [Line Numbers](https://www.devswifttools.com/tools/line-numbers) | Add or remove line numbers. | [Guide](https://www.devswifttools.com/docs/text#line-numbers) |
| [Whitespace Visualizer](https://www.devswifttools.com/tools/whitespace-visualizer) | Reveal tabs, no-break spaces and invisible characters. | [Guide](https://www.devswifttools.com/docs/text#whitespace-visualizer) |
| [Unicode Inspector](https://www.devswifttools.com/tools/unicode-inspector) | Code point, bytes and type of every character. | [Guide](https://www.devswifttools.com/docs/text#unicode-inspector) |
| [Smart Quotes to Straight](https://www.devswifttools.com/tools/smart-quotes) | Curly quotes, dashes and ellipses to plain ASCII. | [Guide](https://www.devswifttools.com/docs/text#smart-quotes) |
| [Strip HTML Tags](https://www.devswifttools.com/tools/strip-html-tags) | Plain text from HTML markup. | [Guide](https://www.devswifttools.com/docs/text#strip-html-tags) |
| [Slug Generator](https://www.devswifttools.com/tools/slug-generator) | Turn titles into URL slugs. | [Guide](https://www.devswifttools.com/docs/text#slug-generator) |
| [Duplicate Word Finder](https://www.devswifttools.com/tools/duplicate-word-finder) | Spot doubled and overused words. | [Guide](https://www.devswifttools.com/docs/text#duplicate-word-finder) |
| [Repeated Phrase Finder](https://www.devswifttools.com/tools/repeated-phrase-finder) | Phrases you used more than once. | [Guide](https://www.devswifttools.com/docs/text#repeated-phrase-finder) |
| [Markdown TOC](https://www.devswifttools.com/tools/markdown-toc) | A table of contents with GitHub-style anchors. | [Guide](https://www.devswifttools.com/docs/text#markdown-toc) |
| [Markdown Link Extractor](https://www.devswifttools.com/tools/markdown-link-extractor) | Every link, image and reference in a Markdown file. | [Guide](https://www.devswifttools.com/docs/text#markdown-link-extractor) |

#### Social & fun text

Posts that fit, captions that keep their breaks, and fancy text.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Social Character Counter](https://www.devswifttools.com/tools/social-character-counter) | Will it fit on X, Threads, Instagram or LinkedIn? | [Guide](https://www.devswifttools.com/docs/social#social-character-counter) |
| [Thread Splitter](https://www.devswifttools.com/tools/thread-splitter) | Split long text into numbered posts. | [Guide](https://www.devswifttools.com/docs/social#thread-splitter) |
| [Caption Formatter](https://www.devswifttools.com/tools/caption-formatter) | Instagram captions that keep their line breaks. | [Guide](https://www.devswifttools.com/docs/social#caption-formatter) |
| [Line Break Formatter](https://www.devswifttools.com/tools/line-break-formatter) | Remove, join or convert line breaks. | [Guide](https://www.devswifttools.com/docs/social#line-break-formatter) |
| [Hashtag Formatter](https://www.devswifttools.com/tools/hashtag-formatter) | Words and phrases into clean hashtags. | [Guide](https://www.devswifttools.com/docs/social#hashtag-formatter) |
| [Fancy Text Generator](https://www.devswifttools.com/tools/fancy-text-generator) | Bold, italic, script and more Unicode styles. | [Guide](https://www.devswifttools.com/docs/social#fancy-text-generator) |
| [Fancy Text to Plain Text](https://www.devswifttools.com/tools/fancy-to-plain-text) | Turn styled Unicode back into normal text. | [Guide](https://www.devswifttools.com/docs/social#fancy-to-plain-text) |
| [Number to Words](https://www.devswifttools.com/tools/number-to-words) | Numbers in words, ordinals or the Indian system. | [Guide](https://www.devswifttools.com/docs/social#number-to-words) |
| [Amount in Words (Cheque)](https://www.devswifttools.com/tools/amount-in-words) | Money amounts written out for cheques. | [Guide](https://www.devswifttools.com/docs/social#amount-in-words) |
| [Meme Generator](https://www.devswifttools.com/tools/meme-generator) | Classic top and bottom meme text. | [Guide](https://www.devswifttools.com/docs/social#meme-generator) |
| [Social Image Maker](https://www.devswifttools.com/tools/social-image-maker) | A text graphic sized for any platform. | [Guide](https://www.devswifttools.com/docs/social#social-image-maker) |
| [Social Image Resizer](https://www.devswifttools.com/tools/social-image-resizer) | Fit a photo to Instagram, X, LinkedIn or YouTube sizes. | [Guide](https://www.devswifttools.com/docs/social#social-image-resizer) |
| [Profile Picture Maker](https://www.devswifttools.com/tools/profile-picture-maker) | A round profile picture with a colored ring. | [Guide](https://www.devswifttools.com/docs/social#profile-picture-maker) |
| [Zalgo Text Generator](https://www.devswifttools.com/tools/zalgo-text) | Ẓ̷a̴l̸g̶o̷ glitch text to copy and paste. | [Guide](https://www.devswifttools.com/docs/social#zalgo-text) |

</details>

<details>
<summary><b>PDF & documents</b>: Merge, split, sign and protect PDFs, or make invoices.</summary>

#### View & edit

Read, present and edit PDFs right in the page.

| Tool | What it does | How to use |
| --- | --- | --- |
| [PDF Viewer](https://www.devswifttools.com/tools/pdf-viewer) | Read a PDF with zoom, page jump and search. | [Guide](https://www.devswifttools.com/docs/pdf-view#pdf-viewer) |
| [PDF Presentation Mode](https://www.devswifttools.com/tools/pdf-presentation) | Show a PDF full screen, one slide at a time. | [Guide](https://www.devswifttools.com/docs/pdf-view#pdf-presentation) |
| [PDF Editor](https://www.devswifttools.com/tools/pdf-editor) | Add text, boxes, highlights, white-out and images; reorder and rotate pages. | [Guide](https://www.devswifttools.com/docs/pdf-view#pdf-editor) |

#### Convert to & from PDF

Images, text, Markdown and HTML in; images, text and HTML out.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Images to PDF](https://www.devswifttools.com/tools/images-to-pdf) | Combine photos and scans into one PDF. | [Guide](https://www.devswifttools.com/docs/pdf-convert#images-to-pdf) |
| [PDF to Images](https://www.devswifttools.com/tools/pdf-to-images) | Every page as PNG, JPEG or WebP. | [Guide](https://www.devswifttools.com/docs/pdf-convert#pdf-to-images) |
| [PDF Screenshot](https://www.devswifttools.com/tools/pdf-screenshot) | A sharp 300 DPI image of one page. | [Guide](https://www.devswifttools.com/docs/pdf-convert#pdf-screenshot) |
| [PDF to Text](https://www.devswifttools.com/tools/pdf-to-text) | Pull the text out of a PDF. | [Guide](https://www.devswifttools.com/docs/pdf-convert#pdf-to-text) |
| [PDF to HTML](https://www.devswifttools.com/tools/pdf-to-html) | Text, headings and paragraphs as a web page. | [Guide](https://www.devswifttools.com/docs/pdf-convert#pdf-to-html) |
| [Extract PDF Images](https://www.devswifttools.com/tools/pdf-images) | Save the pictures inside a PDF, at full quality. | [Guide](https://www.devswifttools.com/docs/pdf-convert#pdf-images) |
| [Text to PDF](https://www.devswifttools.com/tools/text-to-pdf) | Turn plain text into a clean PDF. | [Guide](https://www.devswifttools.com/docs/pdf-convert#text-to-pdf) |
| [Markdown to PDF](https://www.devswifttools.com/tools/markdown-to-pdf) | Headings, lists, code and links, laid out as a PDF. | [Guide](https://www.devswifttools.com/docs/pdf-convert#markdown-to-pdf) |
| [HTML to PDF](https://www.devswifttools.com/tools/html-to-pdf) | Turn HTML into a readable PDF. | [Guide](https://www.devswifttools.com/docs/pdf-convert#html-to-pdf) |

#### Organize pages

Merge, split, reorder and rotate, without uploading.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Merge PDF](https://www.devswifttools.com/tools/pdf-merge) | Join PDFs into one, in the order you choose. | [Guide](https://www.devswifttools.com/docs/pdf-pages#pdf-merge) |
| [Split PDF](https://www.devswifttools.com/tools/pdf-split) | One PDF into many: every page, every N pages, or ranges. | [Guide](https://www.devswifttools.com/docs/pdf-pages#pdf-split) |
| [Extract Pages](https://www.devswifttools.com/tools/pdf-extract) | Keep only the pages you need. | [Guide](https://www.devswifttools.com/docs/pdf-pages#pdf-extract) |
| [Delete Pages](https://www.devswifttools.com/tools/pdf-delete-pages) | Remove pages for good. | [Guide](https://www.devswifttools.com/docs/pdf-pages#pdf-delete-pages) |
| [Remove Blank Pages](https://www.devswifttools.com/tools/pdf-delete-blank) | Find and drop empty pages, such as scanner backs. | [Guide](https://www.devswifttools.com/docs/pdf-pages#pdf-delete-blank) |
| [Reorder Pages](https://www.devswifttools.com/tools/pdf-reorder) | Put pages in a new order. | [Guide](https://www.devswifttools.com/docs/pdf-pages#pdf-reorder) |
| [Page Organizer](https://www.devswifttools.com/tools/pdf-organizer) | Reorder, rotate, repeat and insert blank pages in one go. | [Guide](https://www.devswifttools.com/docs/pdf-pages#pdf-organizer) |
| [Rotate Pages](https://www.devswifttools.com/tools/pdf-rotate) | Turn some or all pages by 90° or 180°. | [Guide](https://www.devswifttools.com/docs/pdf-pages#pdf-rotate) |
| [Duplicate Pages](https://www.devswifttools.com/tools/pdf-duplicate) | Repeat pages in place or at the end. | [Guide](https://www.devswifttools.com/docs/pdf-pages#pdf-duplicate) |
| [Reverse Pages](https://www.devswifttools.com/tools/pdf-reverse) | Last page first. | [Guide](https://www.devswifttools.com/docs/pdf-pages#pdf-reverse) |
| [Extract Odd or Even Pages](https://www.devswifttools.com/tools/pdf-extract-odd-even) | Keep only the odd or the even pages. | [Guide](https://www.devswifttools.com/docs/pdf-pages#pdf-extract-odd-even) |
| [Merge Front & Back Scans](https://www.devswifttools.com/tools/pdf-interleave) | Interleave a fronts PDF and a backs PDF. | [Guide](https://www.devswifttools.com/docs/pdf-pages#pdf-interleave) |

#### Page layout & print

Pages per sheet, booklets, crops, sizes and margins.

| Tool | What it does | How to use |
| --- | --- | --- |
| [N-up PDF (Pages per Sheet)](https://www.devswifttools.com/tools/pdf-n-up) | Print 2, 4, 9 or 16 pages on one sheet. | [Guide](https://www.devswifttools.com/docs/pdf-layout#pdf-n-up) |
| [PDF Booklet Maker](https://www.devswifttools.com/tools/pdf-booklet) | Impose pages to print, fold and staple a booklet. | [Guide](https://www.devswifttools.com/docs/pdf-layout#pdf-booklet) |
| [Crop PDF](https://www.devswifttools.com/tools/pdf-crop) | Trim the margins of pages. | [Guide](https://www.devswifttools.com/docs/pdf-layout#pdf-crop) |
| [Resize PDF Pages](https://www.devswifttools.com/tools/pdf-resize) | Change the page size to A4, Letter and more. | [Guide](https://www.devswifttools.com/docs/pdf-layout#pdf-resize) |
| [Add Margins to PDF](https://www.devswifttools.com/tools/pdf-margins) | Add space around pages, for binding or notes. | [Guide](https://www.devswifttools.com/docs/pdf-layout#pdf-margins) |

#### Stamp & sign

Watermarks, page numbers, headers, Bates numbers and signatures.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Add Watermark](https://www.devswifttools.com/tools/pdf-watermark) | Stamp text across your pages. | [Guide](https://www.devswifttools.com/docs/pdf-edit#pdf-watermark) |
| [Add Page Numbers](https://www.devswifttools.com/tools/pdf-page-numbers) | Number pages, in the style you choose. | [Guide](https://www.devswifttools.com/docs/pdf-edit#pdf-page-numbers) |
| [PDF Header & Footer](https://www.devswifttools.com/tools/pdf-header-footer) | File name, date and page numbers at the top or bottom. | [Guide](https://www.devswifttools.com/docs/pdf-edit#pdf-header-footer) |
| [Add Date to PDF](https://www.devswifttools.com/tools/pdf-add-date) | Stamp a date on the pages. | [Guide](https://www.devswifttools.com/docs/pdf-edit#pdf-add-date) |
| [Bates Numbering](https://www.devswifttools.com/tools/pdf-bates) | Legal page IDs that continue across files. | [Guide](https://www.devswifttools.com/docs/pdf-edit#pdf-bates) |
| [Sign PDF](https://www.devswifttools.com/tools/pdf-sign) | Place your signature image or typed name. | [Guide](https://www.devswifttools.com/docs/pdf-edit#pdf-sign) |

#### Protect & clean

Passwords, redaction, metadata and compression.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Protect PDF](https://www.devswifttools.com/tools/pdf-protect) | Add a password (AES-256). | [Guide](https://www.devswifttools.com/docs/pdf-secure#pdf-protect) |
| [Unlock PDF](https://www.devswifttools.com/tools/pdf-unlock) | Remove the password from a PDF you can open. | [Guide](https://www.devswifttools.com/docs/pdf-secure#pdf-unlock) |
| [Change PDF Password](https://www.devswifttools.com/tools/pdf-change-password) | Replace the password. | [Guide](https://www.devswifttools.com/docs/pdf-secure#pdf-change-password) |
| [Restrict PDF Permissions](https://www.devswifttools.com/tools/pdf-restrict) | Block printing, copying or editing. | [Guide](https://www.devswifttools.com/docs/pdf-secure#pdf-restrict) |
| [Redact PDF (secure)](https://www.devswifttools.com/tools/pdf-redact) | Black out words for real: the text is removed, not covered. | [Guide](https://www.devswifttools.com/docs/pdf-secure#pdf-redact) |
| [Remove PDF Metadata](https://www.devswifttools.com/tools/pdf-remove-metadata) | Strip author, title and XMP data. | [Guide](https://www.devswifttools.com/docs/pdf-secure#pdf-remove-metadata) |
| [Flatten PDF Form](https://www.devswifttools.com/tools/pdf-flatten) | Make filled-in form fields part of the page. | [Guide](https://www.devswifttools.com/docs/pdf-secure#pdf-flatten) |
| [Compress PDF](https://www.devswifttools.com/tools/pdf-compress) | Shrink a PDF by re-encoding its images. | [Guide](https://www.devswifttools.com/docs/pdf-secure#pdf-compress) |

#### Inspect & analyze

Pages, sizes, fonts, colors, metadata and differences.

| Tool | What it does | How to use |
| --- | --- | --- |
| [PDF Metadata](https://www.devswifttools.com/tools/pdf-inspector) | Read and edit title, author and more. | [Guide](https://www.devswifttools.com/docs/pdf-inspect#pdf-inspector) |
| [PDF Page Counter](https://www.devswifttools.com/tools/pdf-page-counter) | Page counts for one PDF or a hundred. | [Guide](https://www.devswifttools.com/docs/pdf-inspect#pdf-page-counter) |
| [PDF Page Size & Orientation](https://www.devswifttools.com/tools/pdf-page-dimensions) | Every page's size in mm, inches and points. | [Guide](https://www.devswifttools.com/docs/pdf-inspect#pdf-page-dimensions) |
| [PDF Version Checker](https://www.devswifttools.com/tools/pdf-version) | PDF version, PDF/A, encryption and more. | [Guide](https://www.devswifttools.com/docs/pdf-inspect#pdf-version) |
| [PDF Font Inspector](https://www.devswifttools.com/tools/pdf-fonts) | Which fonts are used, and are they embedded? | [Guide](https://www.devswifttools.com/docs/pdf-inspect#pdf-fonts) |
| [PDF Attachment Extractor](https://www.devswifttools.com/tools/pdf-attachments) | Save files attached inside a PDF. | [Guide](https://www.devswifttools.com/docs/pdf-inspect#pdf-attachments) |
| [PDF Color Space Inspector](https://www.devswifttools.com/tools/pdf-color-space) | RGB, CMYK and spot colors, page by page. | [Guide](https://www.devswifttools.com/docs/pdf-inspect#pdf-color-space) |
| [PDF Structure Inspector](https://www.devswifttools.com/tools/pdf-structure) | Objects, bookmarks, forms, layers and JavaScript. | [Guide](https://www.devswifttools.com/docs/pdf-inspect#pdf-structure) |
| [PDF Size Analyzer](https://www.devswifttools.com/tools/pdf-size-analyzer) | What makes a PDF big: images, fonts or content. | [Guide](https://www.devswifttools.com/docs/pdf-inspect#pdf-size-analyzer) |
| [PDF Word Counter](https://www.devswifttools.com/tools/pdf-word-counter) | Words, characters and reading time. | [Guide](https://www.devswifttools.com/docs/pdf-inspect#pdf-word-counter) |
| [Compare PDFs](https://www.devswifttools.com/tools/pdf-compare) | Find the text differences between two PDFs. | [Guide](https://www.devswifttools.com/docs/pdf-inspect#pdf-compare) |

#### Resumes, invoices & documents

ATS-friendly resumes, and clean PDF invoices, receipts and quotes, made in your browser.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Resume Builder](https://www.devswifttools.com/tools/resume-builder) | An ATS-friendly resume as PDF and Word, from career templates. | [Guide](https://www.devswifttools.com/docs/docs#resume-builder) |
| [Invoice Generator](https://www.devswifttools.com/tools/invoice-generator) | A professional PDF invoice in a minute. | [Guide](https://www.devswifttools.com/docs/docs#invoice-generator) |
| [Timesheet to Invoice](https://www.devswifttools.com/tools/invoice-hours) | Bill hours at an hourly rate. | [Guide](https://www.devswifttools.com/docs/docs#invoice-hours) |
| [Receipt Generator](https://www.devswifttools.com/tools/receipt-generator) | A PDF receipt for a payment. | [Guide](https://www.devswifttools.com/docs/docs#receipt-generator) |
| [Quote / Estimate Generator](https://www.devswifttools.com/tools/quote-generator) | A priced quote with a valid-until date. | [Guide](https://www.devswifttools.com/docs/docs#quote-generator) |
| [Simple Bill Generator](https://www.devswifttools.com/tools/bill-generator) | A quick bill for a sale. | [Guide](https://www.devswifttools.com/docs/docs#bill-generator) |
| [Proforma Invoice](https://www.devswifttools.com/tools/proforma-invoice) | A preliminary invoice before shipping. | [Guide](https://www.devswifttools.com/docs/docs#proforma-invoice) |
| [Credit Note](https://www.devswifttools.com/tools/credit-note) | Refund or credit against an invoice. | [Guide](https://www.devswifttools.com/docs/docs#credit-note) |
| [Purchase Order Generator](https://www.devswifttools.com/tools/purchase-order) | A PDF purchase order for a supplier. | [Guide](https://www.devswifttools.com/docs/docs#purchase-order) |
| [Expense Report](https://www.devswifttools.com/tools/expense-report) | Itemised expenses for reimbursement. | [Guide](https://www.devswifttools.com/docs/docs#expense-report) |
| [Packing Slip](https://www.devswifttools.com/tools/packing-slip) | What is in the box, for the recipient. | [Guide](https://www.devswifttools.com/docs/docs#packing-slip) |

</details>

<details>
<summary><b>Images & files</b>: Compress, convert and edit images, and look inside files.</summary>

#### Image basics

Compress, resize, crop and rotate, one image or a hundred.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Image Compressor](https://www.devswifttools.com/tools/image-compress) | Shrink JPEG, PNG and WebP files with a quality slider. | [Guide](https://www.devswifttools.com/docs/images#image-compress) |
| [Image Resizer](https://www.devswifttools.com/tools/image-resize) | Resize to exact pixels or a percentage. | [Guide](https://www.devswifttools.com/docs/images#image-resize) |
| [Image Cropper](https://www.devswifttools.com/tools/image-crop) | Crop to 1:1, 16:9, 4:5 or exact pixels. | [Guide](https://www.devswifttools.com/docs/images#image-crop) |
| [Circle Crop](https://www.devswifttools.com/tools/circle-crop) | Cut a round profile picture with a transparent background. | [Guide](https://www.devswifttools.com/docs/images#circle-crop) |
| [Image Rotator](https://www.devswifttools.com/tools/image-rotate) | Rotate by 90°, 180° or any angle, and flip. | [Guide](https://www.devswifttools.com/docs/images#image-rotate) |
| [Batch Image Processor](https://www.devswifttools.com/tools/batch-images) | Resize, crop, rotate and convert many images at once. | [Guide](https://www.devswifttools.com/docs/images#batch-images) |
| [Photo Editor](https://www.devswifttools.com/tools/photo-editor) | Light, color, crop, rotate and export in one place. | [Guide](https://www.devswifttools.com/docs/images#photo-editor) |
| [Image Splitter](https://www.devswifttools.com/tools/image-split) | Cut an image into a grid of tiles. | [Guide](https://www.devswifttools.com/docs/images#image-split) |
| [Image Combiner](https://www.devswifttools.com/tools/image-combine) | Join images side by side, stacked or in a grid. | [Guide](https://www.devswifttools.com/docs/images#image-combine) |
| [Contact Sheet](https://www.devswifttools.com/tools/contact-sheet) | A grid of thumbnails with file names. | [Guide](https://www.devswifttools.com/docs/images#contact-sheet) |
| [Image Compare](https://www.devswifttools.com/tools/image-compare) | Highlight every pixel that changed between two images. | [Guide](https://www.devswifttools.com/docs/images#image-compare) |
| [Image Viewer](https://www.devswifttools.com/tools/image-viewer) | Size, dimensions, transparency and average color. | [Guide](https://www.devswifttools.com/docs/images#image-viewer) |
| [Image to Base64](https://www.devswifttools.com/tools/image-to-base64) | Turn an image into a data URI for HTML or CSS. | [Guide](https://www.devswifttools.com/docs/images#image-to-base64) |

#### Image converters

Change format: PNG, JPEG, WebP, ICO and GIF.

| Tool | What it does | How to use |
| --- | --- | --- |
| [HEIC to JPG](https://www.devswifttools.com/tools/heic-to-jpg) | Open iPhone HEIC photos as JPEG. | [Guide](https://www.devswifttools.com/docs/image-convert#heic-to-jpg) |
| [Image to Text (OCR)](https://www.devswifttools.com/tools/image-to-text) | Read the text in a screenshot or photo. | [Guide](https://www.devswifttools.com/docs/image-convert#image-to-text) |
| [Image Converter](https://www.devswifttools.com/tools/image-convert) | Convert between PNG, JPEG and WebP. | [Guide](https://www.devswifttools.com/docs/image-convert#image-convert) |
| [JPG to PNG](https://www.devswifttools.com/tools/jpg-to-png) | Convert JPEG photos to PNG. | [Guide](https://www.devswifttools.com/docs/image-convert#jpg-to-png) |
| [PNG to JPG](https://www.devswifttools.com/tools/png-to-jpg) | Convert PNG to JPEG, with a background for transparency. | [Guide](https://www.devswifttools.com/docs/image-convert#png-to-jpg) |
| [JPG to WebP](https://www.devswifttools.com/tools/jpg-to-webp) | Smaller files for the web. | [Guide](https://www.devswifttools.com/docs/image-convert#jpg-to-webp) |
| [PNG to WebP](https://www.devswifttools.com/tools/png-to-webp) | Keep transparency, cut the size. | [Guide](https://www.devswifttools.com/docs/image-convert#png-to-webp) |
| [WebP to JPG](https://www.devswifttools.com/tools/webp-to-jpg) | Open WebP images anywhere. | [Guide](https://www.devswifttools.com/docs/image-convert#webp-to-jpg) |
| [WebP to PNG](https://www.devswifttools.com/tools/webp-to-png) | WebP to lossless PNG. | [Guide](https://www.devswifttools.com/docs/image-convert#webp-to-png) |
| [AVIF to JPG](https://www.devswifttools.com/tools/avif-to-jpg) | Convert AVIF images to JPEG. | [Guide](https://www.devswifttools.com/docs/image-convert#avif-to-jpg) |
| [AVIF to PNG](https://www.devswifttools.com/tools/avif-to-png) | Convert AVIF images to PNG. | [Guide](https://www.devswifttools.com/docs/image-convert#avif-to-png) |
| [BMP to PNG](https://www.devswifttools.com/tools/bmp-to-png) | Turn bitmaps into compact PNGs. | [Guide](https://www.devswifttools.com/docs/image-convert#bmp-to-png) |
| [GIF to PNG](https://www.devswifttools.com/tools/gif-to-png) | Save the first frame of a GIF as PNG. | [Guide](https://www.devswifttools.com/docs/image-convert#gif-to-png) |
| [Image to ICO](https://www.devswifttools.com/tools/image-to-ico) | Pack an image into a multi-size .ico. | [Guide](https://www.devswifttools.com/docs/image-convert#image-to-ico) |
| [GIF Maker](https://www.devswifttools.com/tools/gif-maker) | Turn a set of images into an animated GIF. | [Guide](https://www.devswifttools.com/docs/image-convert#gif-maker) |
| [GIF Frame Extractor](https://www.devswifttools.com/tools/gif-frames) | Save every frame of an animated GIF as PNG. | [Guide](https://www.devswifttools.com/docs/image-convert#gif-frames) |

#### Photo effects & filters

Adjust light and color, or apply a look.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Image Filters](https://www.devswifttools.com/tools/image-filters) | Brightness, contrast, saturation, warmth, blur and more. | [Guide](https://www.devswifttools.com/docs/effects#image-filters) |
| [Image Effects](https://www.devswifttools.com/tools/image-effects) | See every effect on your photo at once. | [Guide](https://www.devswifttools.com/docs/effects#image-effects) |
| [Grayscale Image](https://www.devswifttools.com/tools/grayscale-image) | Black and white, or partly desaturated. | [Guide](https://www.devswifttools.com/docs/effects#grayscale-image) |
| [Sepia Filter](https://www.devswifttools.com/tools/sepia-filter) | A warm, old-photo tone. | [Guide](https://www.devswifttools.com/docs/effects#sepia-filter) |
| [Invert Colors](https://www.devswifttools.com/tools/invert-image) | A photo negative. | [Guide](https://www.devswifttools.com/docs/effects#invert-image) |
| [Duotone Effect](https://www.devswifttools.com/tools/duotone-generator) | Map shadows and highlights to two colors. | [Guide](https://www.devswifttools.com/docs/effects#duotone-generator) |
| [Posterize Image](https://www.devswifttools.com/tools/posterize-image) | Reduce to a few flat tones. | [Guide](https://www.devswifttools.com/docs/effects#posterize-image) |
| [Black & White Threshold](https://www.devswifttools.com/tools/threshold-image) | Pure black and white, no gray. | [Guide](https://www.devswifttools.com/docs/effects#threshold-image) |
| [Emboss Effect](https://www.devswifttools.com/tools/emboss-image) | A raised, stamped look. | [Guide](https://www.devswifttools.com/docs/effects#emboss-image) |
| [Edge Detection](https://www.devswifttools.com/tools/edge-detection) | Outline the shapes in a photo. | [Guide](https://www.devswifttools.com/docs/effects#edge-detection) |
| [Photo to Pencil Sketch](https://www.devswifttools.com/tools/photo-to-sketch) | Turn a photo into a pencil drawing. | [Guide](https://www.devswifttools.com/docs/effects#photo-to-sketch) |
| [Halftone Generator](https://www.devswifttools.com/tools/halftone-generator) | Comic and print-style dot patterns. | [Guide](https://www.devswifttools.com/docs/effects#halftone-generator) |
| [Pixelate Image](https://www.devswifttools.com/tools/pixel-art-maker) | Big pixels, optionally with fewer colors. | [Guide](https://www.devswifttools.com/docs/effects#pixel-art-maker) |
| [Colorize Image](https://www.devswifttools.com/tools/colorize-image) | Tint a photo with one color. | [Guide](https://www.devswifttools.com/docs/effects#colorize-image) |
| [Vignette](https://www.devswifttools.com/tools/vignette-effect) | Darken the edges, draw the eye in. | [Guide](https://www.devswifttools.com/docs/effects#vignette-effect) |
| [Film Grain](https://www.devswifttools.com/tools/film-grain) | Add analog-style grain. | [Guide](https://www.devswifttools.com/docs/effects#film-grain) |
| [Blur Image](https://www.devswifttools.com/tools/blur-image) | Soft Gaussian-style blur. | [Guide](https://www.devswifttools.com/docs/effects#blur-image) |
| [Sharpen Image](https://www.devswifttools.com/tools/sharpen-image) | Crisper detail with an unsharp mask. | [Guide](https://www.devswifttools.com/docs/effects#sharpen-image) |
| [Gamma Correction](https://www.devswifttools.com/tools/gamma-correction) | Lift or deepen the midtones. | [Guide](https://www.devswifttools.com/docs/effects#gamma-correction) |
| [Hue Shift](https://www.devswifttools.com/tools/hue-shift) | Rotate every color around the wheel. | [Guide](https://www.devswifttools.com/docs/effects#hue-shift) |
| [Solarize](https://www.devswifttools.com/tools/solarize-image) | The darkroom effect: bright tones flip. | [Guide](https://www.devswifttools.com/docs/effects#solarize-image) |
| [Image to ASCII Art](https://www.devswifttools.com/tools/image-to-ascii) | Draw a picture with text characters. | [Guide](https://www.devswifttools.com/docs/effects#image-to-ascii) |
| [Color Blindness Check (Image)](https://www.devswifttools.com/tools/image-color-blindness) | See a picture the way color-blind people do. | [Guide](https://www.devswifttools.com/docs/effects#image-color-blindness) |

#### Edit, annotate & mockups

Text, watermarks, frames, cutouts and device mockups.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Add Text to Image](https://www.devswifttools.com/tools/add-text-to-image) | Meme-style text with an outline. | [Guide](https://www.devswifttools.com/docs/image-edit#add-text-to-image) |
| [Add Caption](https://www.devswifttools.com/tools/add-caption) | A caption bar above or below a photo. | [Guide](https://www.devswifttools.com/docs/image-edit#add-caption) |
| [Image Watermark](https://www.devswifttools.com/tools/image-watermark) | Stamp your name or ©, once or tiled. | [Guide](https://www.devswifttools.com/docs/image-edit#image-watermark) |
| [Blur & Redact](https://www.devswifttools.com/tools/image-redact) | Hide faces, names and numbers before sharing. | [Guide](https://www.devswifttools.com/docs/image-edit#image-redact) |
| [Add Border & Frame](https://www.devswifttools.com/tools/image-border) | A colored border, with rounded corners if you like. | [Guide](https://www.devswifttools.com/docs/image-edit#image-border) |
| [Rounded Corners](https://www.devswifttools.com/tools/rounded-corners) | Round the corners of an image. | [Guide](https://www.devswifttools.com/docs/image-edit#rounded-corners) |
| [AI Background Remover](https://www.devswifttools.com/tools/ai-background-remover) | Cut a subject out of a photo with an AI model. | [Guide](https://www.devswifttools.com/docs/image-edit#ai-background-remover) |
| [Remove Solid Background](https://www.devswifttools.com/tools/remove-background) | Make a flat background color transparent. | [Guide](https://www.devswifttools.com/docs/image-edit#remove-background) |
| [Remove White Background](https://www.devswifttools.com/tools/remove-white-background) | Turn white into transparent, for logos and products. | [Guide](https://www.devswifttools.com/docs/image-edit#remove-white-background) |
| [Green Screen Remover](https://www.devswifttools.com/tools/green-screen-remover) | Key out a green background. | [Guide](https://www.devswifttools.com/docs/image-edit#green-screen-remover) |
| [Signature Extractor](https://www.devswifttools.com/tools/signature-extractor) | Lift a signature off paper onto transparency. | [Guide](https://www.devswifttools.com/docs/image-edit#signature-extractor) |
| [Screenshot Studio](https://www.devswifttools.com/tools/screenshot-studio) | Put a screenshot on a gradient with a shadow. | [Guide](https://www.devswifttools.com/docs/image-edit#screenshot-studio) |
| [Browser Mockup](https://www.devswifttools.com/tools/browser-mockup) | Frame a screenshot in a browser window. | [Guide](https://www.devswifttools.com/docs/image-edit#browser-mockup) |
| [Phone Mockup](https://www.devswifttools.com/tools/phone-mockup) | Put a screenshot in a phone frame. | [Guide](https://www.devswifttools.com/docs/image-edit#phone-mockup) |
| [Laptop Mockup](https://www.devswifttools.com/tools/laptop-mockup) | Put a screenshot on a laptop screen. | [Guide](https://www.devswifttools.com/docs/image-edit#laptop-mockup) |

#### Icons & image info

Favicons, app icons, sprites, palettes and metadata.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Favicon Generator](https://www.devswifttools.com/tools/favicon-generator) | favicon.ico, PNGs, touch icon and manifest from one image. | [Guide](https://www.devswifttools.com/docs/icons#favicon-generator) |
| [App Icon Generator](https://www.devswifttools.com/tools/app-icon-generator) | Every iOS and Android icon size from one image. | [Guide](https://www.devswifttools.com/docs/icons#app-icon-generator) |
| [Letter / Emoji Favicon](https://www.devswifttools.com/tools/text-favicon) | A favicon from a letter or emoji, no image needed. | [Guide](https://www.devswifttools.com/docs/icons#text-favicon) |
| [Placeholder Image](https://www.devswifttools.com/tools/placeholder-image) | Any size, any color, as SVG or PNG. | [Guide](https://www.devswifttools.com/docs/icons#placeholder-image) |
| [Sprite Sheet Generator](https://www.devswifttools.com/tools/sprite-sheet-generator) | Pack icons into one image plus the CSS. | [Guide](https://www.devswifttools.com/docs/icons#sprite-sheet-generator) |
| [Color Extractor](https://www.devswifttools.com/tools/color-extractor) | The main colors of an image, as hex and CSS. | [Guide](https://www.devswifttools.com/docs/icons#color-extractor) |
| [EXIF Viewer](https://www.devswifttools.com/tools/exif-viewer) | Camera, date, GPS and every other tag in a photo. | [Guide](https://www.devswifttools.com/docs/icons#exif-viewer) |
| [EXIF Remover](https://www.devswifttools.com/tools/exif-remover) | Strip location and camera data before sharing. | [Guide](https://www.devswifttools.com/docs/icons#exif-remover) |

#### Files & archives

Checksums, ZIPs, encryption and folders.

| Tool | What it does | How to use |
| --- | --- | --- |
| [File Hash / Checksum](https://www.devswifttools.com/tools/file-hash) | MD5, SHA-1, SHA-256, SHA-512 and CRC32 of any file. | [Guide](https://www.devswifttools.com/docs/files#file-hash) |
| [File Inspector](https://www.devswifttools.com/tools/file-inspector) | What a file really is, from its bytes. | [Guide](https://www.devswifttools.com/docs/files#file-inspector) |
| [Hex Viewer](https://www.devswifttools.com/tools/hex-viewer) | Read the raw bytes of any file. | [Guide](https://www.devswifttools.com/docs/files#hex-viewer) |
| [Encrypt File](https://www.devswifttools.com/tools/encrypt-file) | Lock files with a password (AES-256). | [Guide](https://www.devswifttools.com/docs/files#encrypt-file) |
| [ZIP Extractor](https://www.devswifttools.com/tools/zip-tool) | Open a .zip and save the files inside. | [Guide](https://www.devswifttools.com/docs/files#zip-tool) |
| [ZIP Creator](https://www.devswifttools.com/tools/zip-create) | Pack files or a folder into a .zip. | [Guide](https://www.devswifttools.com/docs/files#zip-create) |
| [File Size Analyzer](https://www.devswifttools.com/tools/file-size-analyzer) | What takes up the space in a folder. | [Guide](https://www.devswifttools.com/docs/files#file-size-analyzer) |
| [Batch Rename](https://www.devswifttools.com/tools/batch-rename) | Rename many files with a pattern. | [Guide](https://www.devswifttools.com/docs/files#batch-rename) |
| [Duplicate File Finder](https://www.devswifttools.com/tools/duplicate-files) | Find identical files by content. | [Guide](https://www.devswifttools.com/docs/files#duplicate-files) |
| [File Compare](https://www.devswifttools.com/tools/file-compare) | Are two files identical? Where do they differ? | [Guide](https://www.devswifttools.com/docs/files#file-compare) |

</details>

<details>
<summary><b>Audio & video</b>: Trim, convert, record and inspect media.</summary>

#### Edit audio

Trim, fade, speed up and clean up sound files.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Audio Trimmer](https://www.devswifttools.com/tools/audio-trimmer) | Cut a clip out of an audio file, with optional fades. | [Guide](https://www.devswifttools.com/docs/audio-edit#audio-trimmer) |
| [Change Audio Volume](https://www.devswifttools.com/tools/audio-volume) | Make audio louder or quieter, in decibels. | [Guide](https://www.devswifttools.com/docs/audio-edit#audio-volume) |
| [Normalize Audio](https://www.devswifttools.com/tools/normalize-audio) | Bring the loudest peak to a set level. | [Guide](https://www.devswifttools.com/docs/audio-edit#normalize-audio) |
| [Audio Fade In / Out](https://www.devswifttools.com/tools/audio-fade) | Fade the start and end of a track smoothly. | [Guide](https://www.devswifttools.com/docs/audio-edit#audio-fade) |
| [Change Audio Speed](https://www.devswifttools.com/tools/audio-speed) | Play faster or slower; pitch follows. | [Guide](https://www.devswifttools.com/docs/audio-edit#audio-speed) |
| [Change Tempo (Keep Pitch)](https://www.devswifttools.com/tools/audio-tempo) | Faster or slower without the chipmunk effect. | [Guide](https://www.devswifttools.com/docs/audio-edit#audio-tempo) |
| [Pitch Shifter](https://www.devswifttools.com/tools/audio-pitch) | Raise or lower the pitch by semitones, same length. | [Guide](https://www.devswifttools.com/docs/audio-edit#audio-pitch) |
| [Reverse Audio](https://www.devswifttools.com/tools/reverse-audio) | Play a sound backwards. | [Guide](https://www.devswifttools.com/docs/audio-edit#reverse-audio) |
| [Remove Silence](https://www.devswifttools.com/tools/remove-silence) | Cut long pauses out of speech or recordings. | [Guide](https://www.devswifttools.com/docs/audio-edit#remove-silence) |
| [Stereo / Mono](https://www.devswifttools.com/tools/stereo-to-mono) | Mix to mono, split, or swap left and right. | [Guide](https://www.devswifttools.com/docs/audio-edit#stereo-to-mono) |
| [Audio Joiner](https://www.devswifttools.com/tools/audio-joiner) | Join audio files end to end, with gaps or crossfades. | [Guide](https://www.devswifttools.com/docs/audio-edit#audio-joiner) |
| [Audio to WAV Converter](https://www.devswifttools.com/tools/audio-converter) | Convert MP3, M4A, OGG or FLAC to WAV; change sample rate. | [Guide](https://www.devswifttools.com/docs/audio-edit#audio-converter) |

#### Generate sound

Test tones, noise and signals, made in the page.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Tone Generator](https://www.devswifttools.com/tools/tone-generator) | Sine, square, sawtooth or triangle at any frequency. | [Guide](https://www.devswifttools.com/docs/audio-gen#tone-generator) |
| [White / Pink / Brown Noise](https://www.devswifttools.com/tools/noise-generator) | Noise for focus, sleep or testing. | [Guide](https://www.devswifttools.com/docs/audio-gen#noise-generator) |
| [Frequency Sweep](https://www.devswifttools.com/tools/frequency-sweep) | A tone that glides from one frequency to another. | [Guide](https://www.devswifttools.com/docs/audio-gen#frequency-sweep) |
| [Binaural Beats](https://www.devswifttools.com/tools/binaural-beats) | Two slightly different tones, one per ear. | [Guide](https://www.devswifttools.com/docs/audio-gen#binaural-beats) |
| [DTMF Tone Generator](https://www.devswifttools.com/tools/dtmf-generator) | Phone keypad tones for any number. | [Guide](https://www.devswifttools.com/docs/audio-gen#dtmf-generator) |

#### Inspect & visualize

See what is inside a sound or video file.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Audio Inspector](https://www.devswifttools.com/tools/audio-inspector) | Duration, sample rate, peak, loudness and clipping. | [Guide](https://www.devswifttools.com/docs/av-inspect#audio-inspector) |
| [Waveform Viewer](https://www.devswifttools.com/tools/audio-waveform) | Draw an audio file as a waveform image. | [Guide](https://www.devswifttools.com/docs/av-inspect#audio-waveform) |
| [Audio Spectrogram](https://www.devswifttools.com/tools/audio-spectrogram) | Frequencies over time, as a heat map. | [Guide](https://www.devswifttools.com/docs/av-inspect#audio-spectrogram) |
| [Video Metadata](https://www.devswifttools.com/tools/video-inspector) | Resolution, duration, bitrate, tracks and codecs. | [Guide](https://www.devswifttools.com/docs/av-inspect#video-inspector) |

#### Edit video

Trim, crop, resize and convert video in the browser.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Trim Video](https://www.devswifttools.com/tools/video-trim) | Keep only the part of a video you want. | [Guide](https://www.devswifttools.com/docs/video#video-trim) |
| [Crop Video](https://www.devswifttools.com/tools/video-crop) | Crop to square, vertical, widescreen or a custom box. | [Guide](https://www.devswifttools.com/docs/video#video-crop) |
| [Resize Video](https://www.devswifttools.com/tools/video-resize) | Scale a video to a new width. | [Guide](https://www.devswifttools.com/docs/video#video-resize) |
| [Compress Video](https://www.devswifttools.com/tools/video-compress) | Make a video file smaller. | [Guide](https://www.devswifttools.com/docs/video#video-compress) |
| [Rotate / Flip Video](https://www.devswifttools.com/tools/video-rotate) | Turn a sideways video upright, or mirror it. | [Guide](https://www.devswifttools.com/docs/video#video-rotate) |
| [Change Video Speed](https://www.devswifttools.com/tools/video-speed) | Speed a video up or slow it down. | [Guide](https://www.devswifttools.com/docs/video#video-speed) |
| [Remove Audio from Video](https://www.devswifttools.com/tools/mute-video) | Make a silent copy of a video. | [Guide](https://www.devswifttools.com/docs/video#mute-video) |
| [Video Converter (WebM / MP4)](https://www.devswifttools.com/tools/video-converter) | Re-encode a video as WebM or MP4. | [Guide](https://www.devswifttools.com/docs/video#video-converter) |
| [Video to GIF](https://www.devswifttools.com/tools/video-to-gif) | Turn a clip into an animated GIF. | [Guide](https://www.devswifttools.com/docs/video#video-to-gif) |
| [Video Frame Extractor](https://www.devswifttools.com/tools/video-frames) | Save stills from a video as images. | [Guide](https://www.devswifttools.com/docs/video#video-frames) |
| [Video Thumbnails](https://www.devswifttools.com/tools/video-thumbnails) | A contact sheet of frames from a video. | [Guide](https://www.devswifttools.com/docs/video#video-thumbnails) |
| [Extract Audio from Video](https://www.devswifttools.com/tools/extract-audio) | Save the soundtrack of a video as WAV. | [Guide](https://www.devswifttools.com/docs/video#extract-audio) |

#### Record & capture

Your screen, camera and microphone, recorded in the tab.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Screen Recorder](https://www.devswifttools.com/tools/screen-recorder) | Record your screen, a window or a tab, with sound. | [Guide](https://www.devswifttools.com/docs/record#screen-recorder) |
| [Webcam Recorder](https://www.devswifttools.com/tools/webcam-recorder) | Record video from your camera. | [Guide](https://www.devswifttools.com/docs/record#webcam-recorder) |
| [Voice Recorder](https://www.devswifttools.com/tools/voice-recorder) | Record your microphone. | [Guide](https://www.devswifttools.com/docs/record#voice-recorder) |
| [Webcam Photo](https://www.devswifttools.com/tools/webcam-photo) | Take a photo with your camera, with a timer. | [Guide](https://www.devswifttools.com/docs/record#webcam-photo) |
| [Text to Speech](https://www.devswifttools.com/tools/text-to-speech) | Hear text read aloud with your device's voices. | [Guide](https://www.devswifttools.com/docs/record#text-to-speech) |
| [Speech to Text](https://www.devswifttools.com/tools/speech-to-text) | Speak and get the words as text. | [Guide](https://www.devswifttools.com/docs/record#speech-to-text) |
| [Mic Test](https://www.devswifttools.com/tools/mic-test) | Check your microphone with a live level meter and playback. | [Guide](https://www.devswifttools.com/docs/record#mic-test) |
| [Webcam Test](https://www.devswifttools.com/tools/webcam-test) | Check your camera, its resolution and frame rate. | [Guide](https://www.devswifttools.com/docs/record#webcam-test) |

</details>

<details>
<summary><b>Calculators & everyday</b>: Money, health, dates, units and quick math.</summary>

#### Date & time

Timestamps, zones, durations and calendars.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Timestamp Converter](https://www.devswifttools.com/tools/timestamp-converter) | Unix epoch to dates and back. | [Guide](https://www.devswifttools.com/docs/time#timestamp-converter) |
| [Time Zone Converter](https://www.devswifttools.com/tools/timezone-converter) | UTC to any time zone and back. | [Guide](https://www.devswifttools.com/docs/time#timezone-converter) |
| [ISO 8601 Formatter](https://www.devswifttools.com/tools/iso-8601-formatter) | A date as ISO 8601, RFC 2822, Unix and more. | [Guide](https://www.devswifttools.com/docs/time#iso-8601-formatter) |
| [Relative Time](https://www.devswifttools.com/tools/relative-time) | "3 days ago" or "in 2 hours" for any date. | [Guide](https://www.devswifttools.com/docs/time#relative-time) |
| [Date Difference](https://www.devswifttools.com/tools/date-difference) | Days, weeks, months and weekdays between two dates. | [Guide](https://www.devswifttools.com/docs/time#date-difference) |
| [Working Days Calculator](https://www.devswifttools.com/tools/working-days) | Business days between dates, minus holidays. | [Guide](https://www.devswifttools.com/docs/time#working-days) |
| [Add / Subtract Days](https://www.devswifttools.com/tools/add-days) | The date N calendar or business days away. | [Guide](https://www.devswifttools.com/docs/time#add-days) |
| [Week Number](https://www.devswifttools.com/tools/week-number) | ISO week number and day of the year. | [Guide](https://www.devswifttools.com/docs/time#week-number) |
| [Time Calculator](https://www.devswifttools.com/tools/time-calculator) | Add and subtract hours, minutes and seconds. | [Guide](https://www.devswifttools.com/docs/time#time-calculator) |
| [Duration Calculator](https://www.devswifttools.com/tools/duration-calculator) | Total durations and convert them to ISO 8601. | [Guide](https://www.devswifttools.com/docs/time#duration-calculator) |
| [World Clock](https://www.devswifttools.com/tools/world-clock) | Live time in several cities, with working hours. | [Guide](https://www.devswifttools.com/docs/time#world-clock) |

#### Numbers & units

Bases, units and quick statistics.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Unit Converter](https://www.devswifttools.com/tools/unit-converter) | Convert between common units. | [Guide](https://www.devswifttools.com/docs/math#unit-converter) |
| [Number Base Converter](https://www.devswifttools.com/tools/number-base-converter) | Binary, octal, decimal, hex and base 36, any size. | [Guide](https://www.devswifttools.com/docs/math#number-base-converter) |
| [Statistics Calculator](https://www.devswifttools.com/tools/statistics-calculator) | Mean, median, mode, standard deviation, percentiles. | [Guide](https://www.devswifttools.com/docs/math#statistics-calculator) |
| [Roman Numerals](https://www.devswifttools.com/tools/roman-numerals) | Numbers to Roman numerals and back. | [Guide](https://www.devswifttools.com/docs/math#roman-numerals) |

#### Calculators

Percentages, fractions, equations and a proper scientific calculator.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Percentage Calculator](https://www.devswifttools.com/tools/percentage-calculator) | X% of Y, X as a % of Y, and the reverse. | [Guide](https://www.devswifttools.com/docs/calc#percentage-calculator) |
| [Percentage Change](https://www.devswifttools.com/tools/percentage-change) | Increase or decrease from one number to another. | [Guide](https://www.devswifttools.com/docs/calc#percentage-change) |
| [Scientific Calculator](https://www.devswifttools.com/tools/scientific-calculator) | Functions, powers, factorials, variables and ans. | [Guide](https://www.devswifttools.com/docs/calc#scientific-calculator) |
| [Fraction Calculator](https://www.devswifttools.com/tools/fraction-calculator) | Add, subtract, multiply and divide fractions exactly. | [Guide](https://www.devswifttools.com/docs/calc#fraction-calculator) |
| [Ratio Calculator](https://www.devswifttools.com/tools/ratio-calculator) | Simplify a ratio and scale it. | [Guide](https://www.devswifttools.com/docs/calc#ratio-calculator) |
| [Proportion Calculator](https://www.devswifttools.com/tools/proportion-calculator) | Solve A/B = C/X for X. | [Guide](https://www.devswifttools.com/docs/calc#proportion-calculator) |
| [Weighted Average](https://www.devswifttools.com/tools/weighted-average) | Average with weights, for grades and portfolios. | [Guide](https://www.devswifttools.com/docs/calc#weighted-average) |
| [Unit Price Comparison](https://www.devswifttools.com/tools/unit-price) | Which pack is the better deal? | [Guide](https://www.devswifttools.com/docs/calc#unit-price) |
| [Quadratic Equation Solver](https://www.devswifttools.com/tools/quadratic-solver) | Real and complex roots of ax² + bx + c. | [Guide](https://www.devswifttools.com/docs/calc#quadratic-solver) |
| [Exponent & Root Calculator](https://www.devswifttools.com/tools/exponent-calculator) | Powers and nth roots, with big exact results. | [Guide](https://www.devswifttools.com/docs/calc#exponent-calculator) |
| [Logarithm Calculator](https://www.devswifttools.com/tools/logarithm-calculator) | log in any base, plus ln, log10 and log2. | [Guide](https://www.devswifttools.com/docs/calc#logarithm-calculator) |
| [Modulo Calculator](https://www.devswifttools.com/tools/modulo-calculator) | a mod n, and the remainder programmers get. | [Guide](https://www.devswifttools.com/docs/calc#modulo-calculator) |
| [Factorial Calculator](https://www.devswifttools.com/tools/factorial-calculator) | Exact n! up to 10,000. | [Guide](https://www.devswifttools.com/docs/calc#factorial-calculator) |
| [Prime Number Checker](https://www.devswifttools.com/tools/prime-checker) | Is it prime? If not, its prime factors. | [Guide](https://www.devswifttools.com/docs/calc#prime-checker) |
| [GCD & LCM Calculator](https://www.devswifttools.com/tools/gcd-lcm) | Greatest common divisor and least common multiple. | [Guide](https://www.devswifttools.com/docs/calc#gcd-lcm) |

#### Money & loans

Interest, loans, savings, tax and splitting the bill.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Loan Calculator](https://www.devswifttools.com/tools/loan-calculator) | Monthly payment, interest and a payoff schedule. | [Guide](https://www.devswifttools.com/docs/finance#loan-calculator) |
| [EMI Calculator](https://www.devswifttools.com/tools/emi-calculator) | Equated monthly installments for any loan. | [Guide](https://www.devswifttools.com/docs/finance#emi-calculator) |
| [Mortgage Calculator](https://www.devswifttools.com/tools/mortgage-calculator) | Monthly cost with tax, insurance and fees. | [Guide](https://www.devswifttools.com/docs/finance#mortgage-calculator) |
| [Compound Interest](https://www.devswifttools.com/tools/compound-interest) | Growth with compounding and monthly deposits. | [Guide](https://www.devswifttools.com/docs/finance#compound-interest) |
| [Simple Interest](https://www.devswifttools.com/tools/simple-interest) | Interest on a principal over time. | [Guide](https://www.devswifttools.com/docs/finance#simple-interest) |
| [SIP Calculator](https://www.devswifttools.com/tools/sip-calculator) | What monthly investing grows to, with step-ups. | [Guide](https://www.devswifttools.com/docs/finance#sip-calculator) |
| [CAGR Calculator](https://www.devswifttools.com/tools/cagr-calculator) | Compound annual growth rate between two values. | [Guide](https://www.devswifttools.com/docs/finance#cagr-calculator) |
| [ROI Calculator](https://www.devswifttools.com/tools/roi-calculator) | Return on investment, total and per year. | [Guide](https://www.devswifttools.com/docs/finance#roi-calculator) |
| [Inflation Calculator](https://www.devswifttools.com/tools/inflation-calculator) | What money will cost, or be worth, in the future. | [Guide](https://www.devswifttools.com/docs/finance#inflation-calculator) |
| [Savings Goal Calculator](https://www.devswifttools.com/tools/savings-goal) | How much to save each month to reach a goal. | [Guide](https://www.devswifttools.com/docs/finance#savings-goal) |
| [Rule of 72](https://www.devswifttools.com/tools/rule-of-72) | How long money takes to double. | [Guide](https://www.devswifttools.com/docs/finance#rule-of-72) |
| [Currency Converter](https://www.devswifttools.com/tools/currency-converter) | Convert between currencies at the latest ECB rates. | [Guide](https://www.devswifttools.com/docs/finance#currency-converter) |
| [VAT / GST / Sales Tax](https://www.devswifttools.com/tools/vat-calculator) | Add tax to a price, or take it out. | [Guide](https://www.devswifttools.com/docs/finance#vat-calculator) |
| [Discount Calculator](https://www.devswifttools.com/tools/discount-calculator) | Sale price and savings, with stacked discounts. | [Guide](https://www.devswifttools.com/docs/finance#discount-calculator) |
| [Tip Calculator](https://www.devswifttools.com/tools/tip-calculator) | Tip and total, split between people. | [Guide](https://www.devswifttools.com/docs/finance#tip-calculator) |
| [Split Bill Calculator](https://www.devswifttools.com/tools/split-bill) | Each person's share, with tip and rounding. | [Guide](https://www.devswifttools.com/docs/finance#split-bill) |
| [Hourly / Annual Salary](https://www.devswifttools.com/tools/salary-calculator) | Convert pay between hourly, monthly and yearly. | [Guide](https://www.devswifttools.com/docs/finance#salary-calculator) |
| [Freelance Rate Calculator](https://www.devswifttools.com/tools/freelance-rate-calculator) | The hourly rate that pays what you need. | [Guide](https://www.devswifttools.com/docs/finance#freelance-rate-calculator) |
| [IBAN Validator](https://www.devswifttools.com/tools/iban-validator) | Check an IBAN's format and checksum. | [Guide](https://www.devswifttools.com/docs/finance#iban-validator) |

#### Business & marketing

Margins, break-even and ad metrics.

| Tool | What it does | How to use |
| --- | --- | --- |
| [Profit Margin Calculator](https://www.devswifttools.com/tools/profit-margin) | Profit, margin and markup from cost and price. | [Guide](https://www.devswifttools.com/docs/business#profit-margin) |
| [Markup Calculator](https://www.devswifttools.com/tools/markup-calculator) | Selling price from cost and markup. | [Guide](https://www.devswifttools.com/docs/business#markup-calculator) |
| [Break-even Calculator](https://www.devswifttools.com/tools/break-even-calculator) | Units and revenue needed to cover costs. | [Guide](https://www.devswifttools.com/docs/business#break-even-calculator) |
| [Revenue Calculator](https://www.devswifttools.com/tools/revenue-calculator) | Monthly revenue with growth, month by month. | [Guide](https://www.devswifttools.com/docs/business#revenue-calculator) |
| [Commission Calculator](https://www.devswifttools.com/tools/commission-calculator) | Sales commission and total pay. | [Guide](https://www.devswifttools.com/docs/business#commission-calculator) |
| [ROAS Calculator](https://www.devswifttools.com/tools/roas-calculator) | Return on ad spend, and break-even ROAS. | [Guide](https://www.devswifttools.com/docs/business#roas-calculator) |
| [Conversion Rate Calculator](https://www.devswifttools.com/tools/conversion-rate) | Conversions as a share of visitors. | [Guide](https://www.devswifttools.com/docs/business#conversion-rate) |
| [CTR Calculator](https://www.devswifttools.com/tools/ctr-calculator) | Click-through rate from clicks and impressions. | [Guide](https://www.devswifttools.com/docs/business#ctr-calculator) |
| [CPM Calculator](https://www.devswifttools.com/tools/cpm-calculator) | Cost per thousand impressions. | [Guide](https://www.devswifttools.com/docs/business#cpm-calculator) |
| [CPC Calculator](https://www.devswifttools.com/tools/cpc-calculator) | Cost per click. | [Guide](https://www.devswifttools.com/docs/business#cpc-calculator) |

#### Health, home & time

BMI, calories, costs, timers and a metronome.

| Tool | What it does | How to use |
| --- | --- | --- |
| [BMI Calculator](https://www.devswifttools.com/tools/bmi-calculator) | Body mass index, in metric or imperial. | [Guide](https://www.devswifttools.com/docs/life#bmi-calculator) |
| [Pregnancy Due Date Calculator](https://www.devswifttools.com/tools/pregnancy-due-date) | Due date and weeks so far from your last period. | [Guide](https://www.devswifttools.com/docs/life#pregnancy-due-date) |
| [Ovulation Calculator](https://www.devswifttools.com/tools/ovulation-calculator) | Ovulation day, fertile window and next period. | [Guide](https://www.devswifttools.com/docs/life#ovulation-calculator) |
| [Water Intake Calculator](https://www.devswifttools.com/tools/water-intake-calculator) | Daily water from your weight and exercise. | [Guide](https://www.devswifttools.com/docs/life#water-intake-calculator) |
| [Body Fat Calculator](https://www.devswifttools.com/tools/body-fat-calculator) | US Navy body fat estimate from tape measurements. | [Guide](https://www.devswifttools.com/docs/life#body-fat-calculator) |
| [Spin the Wheel](https://www.devswifttools.com/tools/spin-the-wheel) | Put names on a wheel and spin it for a random pick. | [Guide](https://www.devswifttools.com/docs/life#spin-the-wheel) |
| [Calorie Calculator (TDEE)](https://www.devswifttools.com/tools/calorie-calculator) | Daily calories to maintain, lose or gain. | [Guide](https://www.devswifttools.com/docs/life#calorie-calculator) |
| [Age Calculator](https://www.devswifttools.com/tools/age-calculator) | Exact age in years, months and days. | [Guide](https://www.devswifttools.com/docs/life#age-calculator) |
| [Running Pace Calculator](https://www.devswifttools.com/tools/pace-calculator) | Pace, time and race predictions. | [Guide](https://www.devswifttools.com/docs/life#pace-calculator) |
| [Fuel Cost Calculator](https://www.devswifttools.com/tools/fuel-cost-calculator) | What a trip costs in fuel. | [Guide](https://www.devswifttools.com/docs/life#fuel-cost-calculator) |
| [Electricity Cost Calculator](https://www.devswifttools.com/tools/electricity-cost-calculator) | What an appliance costs to run. | [Guide](https://www.devswifttools.com/docs/life#electricity-cost-calculator) |
| [Stopwatch](https://www.devswifttools.com/tools/stopwatch) | A precise stopwatch with laps. | [Guide](https://www.devswifttools.com/docs/life#stopwatch) |
| [Countdown Timer](https://www.devswifttools.com/tools/timer) | Count down with an alarm at zero. | [Guide](https://www.devswifttools.com/docs/life#timer) |
| [Pomodoro Timer](https://www.devswifttools.com/tools/pomodoro-timer) | Focus sessions and breaks, with alerts. | [Guide](https://www.devswifttools.com/docs/life#pomodoro-timer) |
| [Countdown](https://www.devswifttools.com/tools/countdown-timer) | Days, hours and minutes until a date. | [Guide](https://www.devswifttools.com/docs/life#countdown-timer) |
| [Metronome](https://www.devswifttools.com/tools/metronome) | Steady clicks at any tempo, with tap tempo. | [Guide](https://www.devswifttools.com/docs/life#metronome) |
| [Dice Roller & Coin Flip](https://www.devswifttools.com/tools/dice-roller) | Roll any dice, or flip coins. | [Guide](https://www.devswifttools.com/docs/life#dice-roller) |
| [Random Picker](https://www.devswifttools.com/tools/random-picker) | Pick a winner, shuffle a list or make teams. | [Guide](https://www.devswifttools.com/docs/life#random-picker) |

</details>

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

### Layout

```
schemas/<category>/<id>.json   one schema per file
schemas/index.json             all schemas in one file, built by the script below; the site reads this
tokens.json                    the tokens the site can fill
scripts/build-index.mjs        validates schemas and rebuilds the index (Node 18+, no install)
quiz/categories.yaml           the quiz categories
quiz/<section>/<category>/<id>.yaml  one quiz question per file
quiz/dist/                     built from the questions on every merge; the site reads this
scripts/build-quiz.mjs         validates questions and builds quiz/dist/ (npm run quiz:check)
scripts/run-code.mjs           runs code questions and checks their answers (npm run quiz:run)
```

## Quiz

The [quiz](https://www.devswifttools.com/quiz) plays rounds of ten questions, easy to hard, with a hint for each and a detailed explanation after every answer. Tech categories include code: work out what a snippet prints, or what's wrong with it. Scores stay in the player's browser.

Every question is a YAML file in [`quiz/`](quiz/), so anyone can add or fix one with a pull request. Your GitHub name appears under each question you add. See [CONTRIBUTING.md](CONTRIBUTING.md#add-a-quiz-question).

**Tech**

| Category | What it covers |
| --- | --- |
| [Go](https://www.devswifttools.com/quiz#go) | Goroutines, channels, interfaces and the quirks of the language. |
| [JavaScript](https://www.devswifttools.com/quiz#javascript) | Closures, the event loop, coercion and modern syntax. |
| [Node.js](https://www.devswifttools.com/quiz#nodejs) | Streams, modules, the event loop and the runtime APIs. |
| [System design](https://www.devswifttools.com/quiz#system-design) | Scaling, caching, queues, consistency and trade-offs. |
| [LLD](https://www.devswifttools.com/quiz#lld) | Object-oriented design, SOLID and design patterns. |
| [Networking](https://www.devswifttools.com/quiz#networking) | TCP, HTTP, DNS, TLS and what happens on the wire. |
| [Databases](https://www.devswifttools.com/quiz#databases) | SQL, indexes, transactions and isolation levels. |
| [OS & concurrency](https://www.devswifttools.com/quiz#os-concurrency) | Processes, threads, memory, locks and scheduling. |
| [Cloud](https://www.devswifttools.com/quiz#cloud) | Compute, storage, networking and running things in the cloud. |
| [AI](https://www.devswifttools.com/quiz#ai) | Machine learning basics, LLMs, embeddings and evaluation. |

**Everyday**

| Category | What it covers |
| --- | --- |
| [General knowledge](https://www.devswifttools.com/quiz#general-knowledge) | A bit of everything. |
| [Science](https://www.devswifttools.com/quiz#science) | Physics, chemistry, biology and space. |
| [History](https://www.devswifttools.com/quiz#history) | People, empires and events that shaped the world. |
| [Geography](https://www.devswifttools.com/quiz#geography) | Countries, capitals, rivers and mountains. |
| [Sports](https://www.devswifttools.com/quiz#sports) | Rules, records and great moments. |

A category appears on the site once it has 10 questions.

## How to contribute

DevSwiftTools is built and run by one person. There are two ways to help, and both are very welcome.

### On GitHub

- **Add quiz questions**: one YAML file per question under `quiz/`. See [CONTRIBUTING.md](CONTRIBUTING.md#add-a-quiz-question).
- **Report a bug**: [open an issue](https://github.com/shubhamvyas26/devswifttools/issues/new) with the tool's link, what you did, what you expected and what happened. A screenshot helps.
- **Ask for a tool or a feature**: open an issue and describe the job you want done.
- **Add a mock data schema**: add a file under `schemas/<category>/` and open a pull request. See [CONTRIBUTING.md](CONTRIBUTING.md) for the steps and the checks it must pass.
- **Fix a typo or a guide**: issues pointing at wrong or unclear text are as useful as code.
- **Star the repo** and share the site with a friend. It helps more than you'd think.

Security problems: please don't open a public issue. See [SECURITY.md](SECURITY.md).

### Buy me a coffee ☕

The site is free and will stay free. If a tool saved you time, you can keep it running and growing by [buying me a coffee](https://buymeacoffee.com/shubhamvyas). Every cup pays for hosting and a few more tools :)

[![Buy me a coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/shubhamvyas)

## License

[GPL-2.0](LICENSE).
