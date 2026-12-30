# Resources

The external documents this repository relies on. Other documents name these entries instead of linking outside the repository (ADR-0010). *Normative* entries bind the implementation; *informative* entries do not.

## Normative architecture and shared resources

| Source | Reviewed revision | Application |
|---|---|---|
| [Architecture instructions](https://github.com/nuxt-layers/architecture/blob/master/AGENTS.md) | `06d6051f3a641c6bdc3964ce26d2dbb370d8deb0` | Authority and agent scope |
| [Development protocol](https://github.com/nuxt-layers/architecture/blob/master/CONTRIBUTING.md) | `06d6051f3a641c6bdc3964ce26d2dbb370d8deb0` | Acceptance gates and contribution process |
| [Clock conceptual design](https://github.com/nuxt-layers/architecture/blob/master/docs/services/clock/services-record.md) | `06d6051f3a641c6bdc3964ce26d2dbb370d8deb0` | Approved ownership, interfaces, semantics and acceptance |
| [Clock descriptor](https://github.com/nuxt-layers/architecture/blob/master/docs/services/clock/artefact.json) | `06d6051f3a641c6bdc3964ce26d2dbb370d8deb0` | Interface IDs and relationships |
| [Capability standard](https://github.com/nuxt-layers/architecture/blob/master/docs/standards/capability-standard.md) | `06d6051f3a641c6bdc3964ce26d2dbb370d8deb0` | Public contract and dependencies |
| [Engineering standard](https://github.com/nuxt-layers/architecture/blob/master/docs/standards/engineering-standard.md) | `06d6051f3a641c6bdc3964ce26d2dbb370d8deb0` | Engineering and verification |
| [ADR-0010](https://github.com/nuxt-layers/architecture/blob/master/docs/decisions/ADR-0010-documentation-style.md) | `06d6051f3a641c6bdc3964ce26d2dbb370d8deb0` | Documentation responsibilities |
| [ADR-0012](https://github.com/nuxt-layers/architecture/blob/master/docs/decisions/ADR-0012-trivial-composition.md) | `06d6051f3a641c6bdc3964ce26d2dbb370d8deb0` | Composition and public contracts |
| [ADR-0021](https://github.com/nuxt-layers/architecture/blob/master/docs/decisions/ADR-0021-outcome-directed-machine-assisted-development.md) | `06d6051f3a641c6bdc3964ce26d2dbb370d8deb0` | Outcome-directed execution and contract-led artefact delivery |
| [TypeScript Package Standard](https://github.com/nuxt-layers/architecture/blob/master/docs/standards/typescript-package-standard.md) | `06d6051f3a641c6bdc3964ce26d2dbb370d8deb0` | Compiled portable entry points and optional framework dependencies |
| [Composition Standard](https://github.com/nuxt-layers/architecture/blob/master/docs/standards/composition-standard.md) | `06d6051f3a641c6bdc3964ce26d2dbb370d8deb0` | Independent composition and protected application boundary |
| [ADR-0013](https://github.com/nuxt-layers/architecture/blob/master/docs/decisions/ADR-0013-development-toolchain-baseline.md) | `c557688acce978b5c5b74dfb3c8e9817e4cc8a79` | Actual toolchain and synchronisation |
| [ADR-0023](https://github.com/nuxt-layers/architecture/blob/master/docs/decisions/ADR-0023-pre-implementation-contracts-and-repository-declarations.md) | `c557688acce978b5c5b74dfb3c8e9817e4cc8a79` | Declaration schemas and target status |
| [Declaration schemas](https://github.com/nuxt-layers/architecture/tree/master/schemas) | `c557688acce978b5c5b74dfb3c8e9817e4cc8a79` | Capability, infrastructure and toolchain shape |
| [Infrastructure contract](https://github.com/nuxt-layers/infrastructure/blob/master/CONTRACT.md) | `b1930758332ebd8cdfda102c0ce9ac4182496ffb` | Desktop UTC assurance, host-owned evidence |
| [Shared repository resources](https://github.com/nuxt-layers-test/development-tools/tree/master/docs) | `7c6d160bf069d82a63b19903e1a210ab32dafced49ee3bd29082014108c8cd69` | Contribution and agent instructions, Git, editor and Node configuration, provisioning and synchronisation |
| [Development Tools catalogue](https://github.com/nuxt-layers-test/development-tools/blob/master/toolchain-catalogue.json) | `7c6d160bf069d82a63b19903e1a210ab32dafced49ee3bd29082014108c8cd69` | Toolchain catalogue; toolchain.json records the snapshot this repository uses |

## Provider contracts

Informative snapshots reviewed for the contract. Each provider's current published contract governs.

| Entry | Use | Reviewed reference |
|---|---|---|
| Error Normalisation | Error catalogue and public projection | [CONTRACT.md](https://github.com/nuxt-layers/error-normalisation/blob/master/CONTRACT.md) |
| Configuration | Optional governed settings | [CONTRACT.md](https://github.com/nuxt-layers/configuration/blob/master/CONTRACT.md) |
| UI | Optional diagnostics components | [CONTRACT.md](https://github.com/nuxt-layers/ui/blob/master/CONTRACT.md) |
| Theme Manager | Optional diagnostics theme | [CONTRACT.md](https://github.com/nuxt-layers/theme-manager/blob/master/CONTRACT.md) |

## Technical standards

Normative.

The Clock conceptual design's governing standards and external references apply in full. Its normative reference set includes RFC 3339, RFC 9557, RFC 9110, RFC 5322, RFC 7519, RFC 5280, ISO 8601-1/-2, ECMA-262 Temporal, ECMA-402, IANA tzdb, BCP 47, Unicode CLDR, WHATWG HTML and WCAG 2.2. Use the authoritative links and editions in the pinned architecture resource register, not independent local copies.

## Owner-approved architecture amendment

| Source | Reviewed revision | Application |
|---|---|---|
| [Clock native display and common-zone amendment](https://github.com/nuxt-layers/architecture/pull/277) | `3195bb08ddfb56d00bcb0706317cc9c0036399f5`; owner-authorised proposal, protected master merge pending | Native display wording may vary; common zone inventory, exact temporal semantics, native formatting references and server-preserved initial hydration |

## Runtime interfaces

| Source | Reviewed revision | Application |
|---|---|---|
| [Nitro package metadata](https://registry.npmjs.org/nitropack/2.14.0), public export `nitropack/runtime` | npm package `nitropack@2.14.0`, public `useEvent(): H3Event` declaration | Request-bound server operations; requires `experimental.asyncContext: true` |
