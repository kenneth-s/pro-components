# Updating @kenneth-s/pro-components

This fork publishes a public package on GitHub Packages. The fork uses its own
release sequence. Version `3.1.12-4` tracks [upstream 37cfecacf](https://github.com/ant-design/pro-components/commit/37cfecacf7b598916f00e4640c955e9800339647),
whose manifest reads `3.0.0`.

## Bring in upstream changes

Clone `kenneth-s/pro-components` as `origin`. Add the upstream remote once.

```sh
git remote add upstream https://github.com/ant-design/pro-components.git
git fetch origin master
git switch -c managed/next origin/master
git fetch upstream master
git merge --no-commit --no-ff upstream/master
```

Check the changes against upstream with `git diff upstream/master`.
Keep the English provider, field and message defaults, the ESM entry, the
CommonJS require export, the empty gitHooks, the package scope, repository
and GitHub registry. Check the React, antd and rc-component ranges against
the consuming application. Upstream compiles declarations with React 18
types. Run the consuming application's type check with React 19 too.

Bump the fork version in `package.json` and `src/version.ts`. Preserve the
upstream version entry. Update the lockfile with pnpm if dependencies changed.

## Verify and release

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run build
pnpm run check:build-outputs
pnpm run check:declarations
pnpm run check:published-types
pnpm test tests/provider/intlRuntime.test.tsx tests/provider/viVnFallback.test.tsx tests/field/fieldLocaleParity.test.ts
npm pack --ignore-scripts
```

Test the packed file in the consuming app, including forms, type checks and
the development server. Push the release branch to origin and open a PR
against master. Publish the exact tarball you tested with an account that
has write:packages.

```sh
npm publish "./kenneth-s-pro-components-<version>.tgz" --ignore-scripts --registry=https://npm.pkg.github.com --access public --tag latest
```

Replace `<version>` with the release version. Use an npm user configuration
or the existing `GITHUB_TOKEN` placeholder for authentication. Keep tokens out
of version control. Consumers map `@kenneth-s:registry=https://npm.pkg.github.com`
in their npm configuration, pin the exact version, and import directly from
`@kenneth-s/pro-components`.
