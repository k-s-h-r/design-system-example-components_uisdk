# デジタル庁デザインシステム UI SDK 版

デジタル庁デザインシステムのコンポーネントを React 19 と UI SDK で実装したサンプル集です。React Aria 版の構成と Tailwind CSS のスタイルを引き継ぎ、フォームはデジタル庁の公式 React サンプルを参照しています。

## Storybook を起動する

Node.js 20.19 以上の 20 系、または Node.js 22.12 以上を使ってください。

```sh
npm ci
npm run storybook
```

[Storybook を開く](http://localhost:6006)と、各コンポーネントを操作できます。複数の入力欄を組み合わせた例は、`Component → FormControl → FormSample → お問い合わせフォーム` にあります。入力内容は画面内で確認できます。

## Storybook を Cloudflare で公開する

`storybook-static/` を Cloudflare Workers Static Assets で配信します。公開コマンドには、`cf` が対応する Node.js が必要です。たとえば Node.js 24.22 以降の 24 系が使えます。

```sh
npm ci
npx --yes cf@1.0.0-rc.6 auth login
npm run storybook:deploy
```

ログインは初回だけで済みます。公開コマンドは Storybook をビルドして `design-system-example-components-uisdk` という Worker にデプロイします。公開 URL はデプロイ結果に表示されます。認証やアップロードをせずに検証するには `npm run storybook:deploy -- --dry-run` を実行します。

[Cloudflare CLI の静的ファイル公開手順](https://developers.cloudflare.com/cf/projects/#deploy-a-static-assets-directory)

GitHub リポジトリを Workers Builds に接続して公開する場合は、デプロイコマンドに `npx wrangler deploy` を指定します。`wrangler.jsonc` に従って Storybook がビルドされ、`storybook-static/` が配信されます。

## React アプリで使う

使いたいコンポーネントのソースを、自分のアプリの `src/components/` にコピーします。参照しているコンポーネントや `src/components/utils.ts` も、ディレクトリの構成を保ってコピーし、必要な依存パッケージをアプリに追加します。

`src/index.css` を参考に、Tailwind CSS 4 とデジタル庁デザインシステムのテーマをアプリの CSS に取り込みます。次の例では、`@/` がアプリの `src/` を指します。

```tsx
import { Button } from '@/components/Button';
import { TextField } from '@/components/FormControl';
import { Input } from '@/components/InputText';

export function ContactForm() {
  return (
    <form>
      <TextField label="氏名" name="name" isRequired errorMessage="氏名を入力してください。">
        <Input autoComplete="name" />
      </TextField>
      <Button type="submit">送信</Button>
    </form>
  );
}
```

`DatePicker` は一体型が既定です。分離型にするには `layout="separated"`、カレンダーを付けるには `withCalendar` を指定します。`onValueChange` とフォーム送信で受け取る文字列は、年月日なら `YYYY-MM-DD`、`precision="year-month"` なら `YYYY-MM`、`precision="month-day"` なら `--MM-DD` です。

従来の組み立て用パーツは、`DatePicker` の `layout`、`precision`、`withCalendar` などのプロパティに移行できます。

ブラウザ標準の選択欄を使う `Select` は、`SelectField` に入れるとラベルやエラーが関連付けられます。ダイアログは `Dialog` の中に `DialogTrigger` と `DialogContent` を置きます。

## 確認コマンド

```sh
npm run lint
npm test -- --run
npm run build
npm run storybook:build
```

## 参照元

- [デジタル庁デザインシステム](https://design.digital.go.jp/)
- [土台にした React Aria 版](https://github.com/k-s-h-r/design-system-example-components_react-aria/tree/c30a45883ce446890b2ee86e50ec9612daa0623b)
- [フォームの参照元にした公式 React 版](https://github.com/digital-go-jp/design-system-example-components-react/tree/e637c6820a8ceb5b1c28719e3260afdab89c2b57)
- [UI SDK の React コンポーネント](https://ui-sdk.dev/docs/react/components)

ライセンスは MIT です。[LICENSE](./LICENSE)
