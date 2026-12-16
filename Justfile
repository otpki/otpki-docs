set dotenv-load := false

# ------------------------------------------------------------------
# Paths / Config
# ------------------------------------------------------------------

root := justfile_directory()
bin_path := root / "bin"
tool_path := root / ".tool/bin"

export PATH := tool_path + ":" + bin_path + ":" + env_var("PATH")
export AQUA_ROOT_DIR := root / ".tool"

default:
    @just --list

shell:
    exec "${SHELL:-/bin/sh}" -i

# -----------------------------
# aqua bootstrap + installs
# -----------------------------

tools-dir:
    mkdir -p "{{ tool_path }}"

aqua: tools-dir
    test -x "{{ tool_path }}/aqua" || curl -sSfL https://raw.githubusercontent.com/aquaproj/aqua-installer/v4.2.1/aqua-installer | bash

tools: tools-aqua

tools-aqua *packages: aqua
    aqua install {{ packages }}

npm-install:
    npm ci

alias install := npm-install

dev:
    npm start

format:
    npm run format

lint:
    npm run lint
    npm run typecheck

lint-fix:
    npm run lint:fix

build:
    npm run build

check: tools npm-install lint build
