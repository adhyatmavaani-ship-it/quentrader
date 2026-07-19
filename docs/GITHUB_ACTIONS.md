# GitHub Actions guide

The CI workflow runs for every push and pull request on Node 20. It installs from the lockfile, then executes type checking, linting, any available `test` script, and the production build. A failure in any command fails the check.

Protect the default branch by requiring the `CI / verify` status check before merge.
