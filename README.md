# vue3-rabbit

目前存在的问题：

1、没有updateCart接口，在购物车列表页面， 加减商品数量只是实现了本地同步，
没有与数据库同步，点击进入到结算界面的时候同步的是数据库中的数量而不是购物车中的数量。

2、直接购买功能，原系统没有，需要提供一个返回结算商品信息的功能，目前是依赖购物车中的
商品信息的数据进行部分修改，没有购物车的话没有办法直接结算。

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Compile and Minify for Production

```sh
pnpm build
```

### Lint with [ESLint](https://eslint.org/)

```sh
pnpm lint
```
