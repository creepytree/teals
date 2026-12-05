<!--
README template for a consumer app of the teals design framework that serves its prebuilt
files itself — any backend, or a static site. Copy to the consumer's repo root as README.md and
replace every @placeholder@. Header, *about*, *the framework files* and the disclaimer stay
verbatim; *run* / *configuration* keep their shape and only gain the app's own steps.
A FastAPI app uses README.consumer.md, a Lit app or browser extension README.consumer.npm.md.
-->

<div align="center">

# <img src="https://raw.githubusercontent.com/creepytree/teals/main/assets/teals_swatch.svg" width="42" alt="" align="absmiddle">@appname@

@Web app | Static site@ for @purpose@

<a href="example.png"><img src="example.png" width="666" alt="Example"></a>

</div>

# about

@One sentence feature and purpose@

@- Feature list@

# run

@Requirements list — runtime / language version, web server@

```bash
@the commands that start the app or build the site@
```

## docker

@Only if the app ships an image: pull / build / compose, as in the other templates@

# configuration

| Setting   | Default   | Description   |
| --------- | --------- | ------------- |
| @setting@ | @default@ | @description@ |

# the framework files

The UI comes from [teals](https://github.com/creepytree/teals), kept as copied files in
`@vendor dir@/` (`bundle/` is what the pages load, `contracts/` the catalog, `docs/` its docs) —
never edited here. To take a new framework release:

```bash
git clone --depth 1 https://github.com/creepytree/teals /tmp/teals
rsync -a --delete /tmp/teals/dist/bundle/ @vendor dir@/bundle/
rsync -a --delete /tmp/teals/dist/contracts/ @vendor dir@/contracts/
rsync -a --delete /tmp/teals/docs/ @vendor dir@/docs/
```

---

> **Disclaimer:** fully agentic project — built entirely by AI against the [teals](https://github.com/creepytree/teals) design framework (see [AGENTS.md](AGENTS.md)).
