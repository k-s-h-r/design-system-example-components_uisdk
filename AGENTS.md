# デジタル庁デザインシステム UI SDK 版

React 19、Tailwind CSS 4、UI SDK でデジタル庁デザインシステムのコンポーネントを実装するサンプル集です。

- UI SDK の実装に触れる前に `node_modules/@ui-sdk/core/skills/ui-sdk/SKILL.md` と `node_modules/@ui-sdk/react/docs/llms.txt` を参照する。primitive を追加する場合は同ディレクトリの `core.md` と `rendering.md` も参照する。
- スタイルにはデジタル庁デザインシステムのトークンと `src/components/utils.ts` の `tv`、`twMerge` を使う。
- コンポーネント更新時は公開 export と Storybook の使用例を確認する。
- `npm run lint`、`npm test -- --run`、`npm run build`、`npm run storybook:build` で動作を確認する。

## pstack model configuration

feature, refactoring: gpt-6.2-sol
bug-fix: gpt-6.2-sol
perf-issue: gpt-6.2-sol
hillclimb: gpt-6.2-sol
judgment and prose: gpt-6.2-sol
strongest judgment: gpt-6.2-astra
arena runners: gpt-6.2-astra, gpt-6.2-sol, gpt-6.1-terra, gpt-6-luna
arena cross-judge pool: gpt-6.2-astra, gpt-6.2-sol, gpt-6.1-terra, gpt-6-luna
swarm workers: gpt-6.2-sol
interrogate reviewers: gpt-6.2-astra, gpt-6.2-sol, gpt-6.1-terra, gpt-6-luna
thermos reviewers: gpt-6.2-sol
no-comments reviewer: gpt-6.2-sol

default effort: session
