---
title: Getting Started
sidebar_position: 2
toc_max_heading_level: 2
---

Use this quick start to run OTPKI locally with Docker Compose. The [Docker Compose guide](./deploy/docker.md) has the full environment variable table and sign-in details. For Kubernetes, see [Helm](./deploy/helm.mdx) or the [Kubernetes Operator](./deploy/operator.mdx).

## Prerequisites

- Docker 24.0 or later and Docker Compose v2.0 or later.
- The demo Compose bundle and credentials for the OmniTrust container registry.

## Step 1: Request registry credentials

Use the [OmniTrust contact form](https://omnitrust.com/contact-us/) or ask your sales representative for the demo Compose bundle and registry access. Sign in with the supplied credentials.

```sh
docker login hub.omnitrustregistry.com
```

## Step 2: Configure Development Environment

Copy and edit the provided `compose/dev.env`.

### Key variables

The defaults use `APP_NAME=pki` and `APP_DOMAIN=$APP_NAME.localhost`. Change the Keycloak bootstrap and PostgreSQL passwords before starting the stack. See the [Docker Compose environment variables](./deploy/docker.md#key-variables) for the full table.

## Step 3: Start Full Stack

Run this command from the directory containing the bundle's `compose.yml` and supporting YAML files.

```sh
docker compose --env-file ./compose/dev.env --profile prod up -d
```

The stack runs OTPKI with PostgreSQL, Traefik, Keycloak, and OpenTelemetry.

## Step 4: Access the Web UI

- Open the [OTPKI web UI](https://pki.localhost) and sign in with the account in the supplied `realm.json`. The demo credentials are `admin@otpki.local` and the temporary password `password`.
- Open [Keycloak Admin](https://pki.localhost/kc) with the bootstrap administrator credentials you set in `compose/dev.env`.

Change the temporary passwords when prompted. If you changed `APP_DOMAIN`, use your configured hostname in both addresses.

## Next steps

After you sign in, use the [Basic User Management Guide](./guides/basic-user-mgmt-guide.mdx) to configure access or the [Three-Tier PKI Guide](./guides/three-tier-pki-guide.md) to set up a certificate authority hierarchy.
