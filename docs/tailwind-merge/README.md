# Tailwind クラスの結合ルール

クラスの結合には `cn` の標準ルールを使います。`utils.ts` の `twMerge` と `tv` は、デジタル庁デザインシステムのトークンを追加して使います。[結合処理の設定](../../src/components/utils.ts)・[トークンの定義](../../src/lib/tailwind-merge-config.ts)

## 方針

- `@digital-go-jp/tailwind-theme-plugin` のトークンを、`cn` が対応する `theme` の項目に登録します。
- 独自の色名も `cn` の既定ルールで色として扱います。
- `list-lower-latin`、`list-circle`、`list-square` は `classGroups` に登録します。
- 既存コードで使う旧タイポグラフィトークンも `text` に登録します。

## 登録している namespace

- `text`: digital-go-jp typography token
- `font-weight`: `400`, `500`, `700`
- `leading`: `100`, `120`, `130`, `140`, `150`, `160`, `170`, `175`, `1-0`, `1-2`, `1-3`, `1-4`, `1-5`, `1-6`, `1-7`, `1-75`
- `radius`: `4`, `6`, `8`, `12`, `16`, `24`, `32`, `full`
- `breakpoint`: `desktop`, `desktop-admin`
- `aspect`: `1/1`, `3/2`, `16/9`
- `shadow`: `1` から `8`
- `classGroups.list-style-type`: `lower-latin`, `circle`, `square`

## 更新手順

1. `@digital-go-jp/tailwind-theme-plugin` のトークン定義を確認する。
2. `theme` に対応する項目があるトークンを追加する。
3. `theme` に項目がないユーティリティを `classGroups` に追加する。
4. トークンを更新したら、旧トークンが既存コードで使われているかを確認する。
5. `npm test -- --run` でクラス結合のテストを実行する。[テスト](../../src/components/utils.test.ts)

## 参照元

- [cn の設定 API](https://github.com/shadcn-ui/cn#custom-themes)
- [デジタル庁の Tailwind テーマ](https://github.com/digital-go-jp/tailwind-theme-plugin)
