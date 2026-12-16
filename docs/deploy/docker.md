---
title: Docker Compose
sidebar_position: 1
toc_min_heading_level: 2
toc_max_heading_level: 2
---

Run the OTPKI evaluation stack locally with Docker Compose.

## Prerequisites

- Docker 24.0 or later
- Docker Compose v2.0 or later

## Request registry credentials

Use the [OmniTrust contact form](https://omnitrust.com/contact-us/) or ask your sales representative for registry credentials and the demo Docker Compose resources. Sign in with the supplied credentials.

```bash
docker login hub.omnitrustregistry.com
```

## Configure the environment

Copy and edit the example environment file, `compose/dev.env`.

### Key variables

| Variable | Default | Description |
|---|---|---|
| `APP_NAME` | `pki` | Application name and prefix for the primary domain |
| `APP_DOMAIN` | `$APP_NAME.localhost` | Primary domain |
| `KC_BOOTSTRAP_ADMIN_USERNAME` | `admin` | Keycloak bootstrap administrator username |
| `KC_BOOTSTRAP_ADMIN_PASSWORD` | `admin` | Keycloak bootstrap administrator password |
| `POSTGRES_PASSWORD` | `postgres` | PostgreSQL password |

:::warning
Change the default credentials before starting the stack.
:::

## Start the stack

Run this command from the directory containing the supplied `compose.yml` and supporting YAML files.

```bash
docker compose --env-file ./compose/dev.env --profile prod up -d
```

The bundle runs OTPKI in a single container alongside PostgreSQL, Traefik, an OpenTelemetry observability stack, and Keycloak. Use the addresses served by Traefik to access the stack.

## Sign in

| Interface | Address | Account |
| --- | --- | --- |
| OTPKI web UI | [https://pki.localhost](https://pki.localhost) | Use the credentials from the supplied `realm.json`. The demo account is `admin@otpki.local` with the temporary password `password`. |
| Keycloak Admin | [https://pki.localhost/kc](https://pki.localhost/kc) | Use the bootstrap administrator credentials configured in `compose/dev.env`. |

Change the temporary passwords when prompted at first sign-in.
If you changed `APP_DOMAIN`, substitute your configured hostname in both addresses.

