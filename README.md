# Minimal reproduction upgrade sb issue in vite-plus

```sh
# Install vite-plus
curl -fsSL https://vite.plus | bash

# Install dependencies
vp install

# Upgrade storybook
vpx storybook@latest upgrade
```

## Version

```
vp --version

vp v0.1.12

Local vite-plus:
  vite-plus  v0.1.12

Tools:
  vite             v8.0.0
  rolldown         v1.0.0-rc.9
  vitest           v4.1.0
  oxfmt            v0.40.0
  oxlint           v1.55.0
  oxlint-tsgolint  v0.17.0
  tsdown           v0.21.3

Environment:
  Package manager  pnpm v10.32.1
  Node.js          Not found
```