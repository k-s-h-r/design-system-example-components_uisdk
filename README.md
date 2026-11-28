# デジタル庁デザインシステム UI SDK 版

デジタル庁デザインシステムのコンポーネントを React 19 と UI SDK で実装したサンプル集です。React Aria 版の構成と Tailwind CSS のスタイルを引き継ぎ、フォームはデジタル庁の公式 React サンプルを参照しています。

## Storybook を起動する

Node.js 20.19 以上の 20 系、または Node.js 22.12 以上を使ってください。

```sh
npm ci
npm run storybook
```

[Storybook を開く](http://localhost:6006)と、各コンポーネントを操作できます。複数の入力欄を組み合わせた例は、`Component → FormControl → FormSample → お問い合わせフォーム` にあります。入力内容は画面内で確認できます。

## React アプリで使う

`npm run build` で、コンポーネント、型宣言、CSS が `dist/` に出力されます。ローカルパッケージとしてアプリに追加した場合は、コンポーネントと CSS を読み込みます。

```tsx
import { Button, Input, TextField } from 'design-system-example-components-uisdk';
import 'design-system-example-components-uisdk/styles.css';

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

日付は `onValueChange` で `YYYY-MM-DD` 形式の文字列として受け取れます。ブラウザ標準の選択欄を使う `Select` は、`SelectField` に入れるとラベルやエラーが関連付けられます。ダイアログは `Dialog` の中に `DialogTrigger` と `DialogContent` を置きます。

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
