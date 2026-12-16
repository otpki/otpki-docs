# OTPKI Docs

This repository contains the documentation site for OTPKI. Use the [OTPKI product repositories](https://github.com/otpki) to verify product behavior, configuration, and UI terminology.

## Local development

Initialize the protobuf submodule and install the development tools. `just tools` installs the Node.js, npm, Buf, and OpenAPI generator versions pinned in `.aqua.yaml` into the repository's `.tool` directory.

```bash
git submodule update --init --recursive
just tools
just npm-install
```

Run `just dev` to serve the site at http://localhost:3001 or `just build` to build the static site. Both commands generate the public API reference from the pinned `external/otpki-protobuf` revision.

## Development checks

Run `just check` to install dependencies, check formatting and types, run ESLint, and build the website. CI uses the same lint and build recipes. For focused changes, run `just lint` to check the site code or `just lint-fix` to apply formatting and ESLint fixes.

## Documentation history

Edit the current documentation in `docs/`. Each page shows the date of its most recent Git change and links to its history on GitHub. Build from a full Git checkout to include revision dates.

## OpenAPI reference

To update the protobuf source to the upstream default branch, run:

```bash
git submodule update --init --remote external/otpki-protobuf
npm run openapi:generate
```

Include the updated submodule revision in the docs change. Buf generates `static/openapi/otpki.openapi.yaml` using `buf.gen.openapi.yaml`. The site serves the generated YAML as a download and displays it in Scalar.

The Scalar viewer also offers `otpki-protos.tar.gz`, which contains the public protobuf sources and their imports from the pinned revision. Keep `static/scalar.js` and the viewer options in `static/api-reference/reference.js` aligned with the OTPKI EE API docs.
