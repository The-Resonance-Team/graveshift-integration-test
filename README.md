# Graveshift GitHub integration test

This public repository is a reference target for testing the [Graveshift](https://github.com/The-Resonance-Team/graveshift) GitHub integration.

Use synthetic code, issues, and pull requests only. Do not add credentials, private source code, or real incident data.

The organization-only Graveshift Integration App is installed on this repository for testing. Customer onboarding, webhooks, and synchronization are not configured yet.

## Sample application

`src/total.ts` contains a small synthetic order calculation. Run its tests with Bun:

```sh
bun test
```

The sample has no production data or external dependencies.
