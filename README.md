# wansie-design-site

WANSIE DESIGN Webサイトのフロントエンドを担当するリポジトリです。

## パッケージのインストール

リポジトリをクローンしたら、ディレクトリに移動して`pnpm install`を実行してください。

注）

- `pnpm`コマンドがインストールされた状態で実行してください。
- コマンドのインストール方法は多数あるため、ここでは省略します。

## Visual Studio Codeのセットアップ

エディタはVisual Studio Codeを推奨します。  
https://code.visualstudio.com/ からダウンロードしてください。

インストールが完了したら推奨する拡張機能がポップアップされるので、インストールをお願いします。  
特に重要度が高いのはESLint・Prettier・Tailwind CSSです。

## 環境変数

- 1. `cp .env.example .env.development.local`を実行する
- 2. 作成された`.env.development.local`の値を埋める
  - 具体的な値は担当者に確認してください

### 新規追加時にやること

カスタムの環境変数は型ヒントが出ないため、本プロジェクトではグローバルの型定義(`globals.d.ts`)に追加する策を取っています。  
変数を新しく追加したときは、`globals.d.ts`にも型定義を同様に追加してください。

**.env.example**

```diff
FOO=
+BAR=
```

**.env.development.local**

```diff
FOO=foo
+BAR=bar
```

**globals.d.ts**

```diff
namespace NodeJS {
  interface ProcessEnv {
    FOO: string | undefined;
+    BAR: string | undefined;
  }
}
```

## 開発をはじめる

- `pnpm dev`
  - ローカル環境で起動します。
  - ターミナルの記載の通り`http://localhost:3000`にアクセスすると確認できます。
- `pnpm lint:fix`
  - ESLintを実行してコードチェックを行います。
  - 自動修正（Autofix）に対応します。
- `pnpm format`
  - Prettierを実行してコードフォーマットを行います。
- `pnpm storybook`
  - Storybookで作られたコンポーネントカタログを起動します。

**その他のコマンド**

- `npx tsc --noEmit`
  - TypeScriptの型チェックを行います。

## ドキュメント全般

[このリポジトリの`docs`ディレクトリ](https://github.com/hasedev0001/wansie-design-site/tree/develop/docs)を参照してください。

## GitHubの設定について

Issue, プルリクエストに関わる設定値は次のようにしています。

- プルリクエストのマージオプション: 3つとも有効（既定）。どれを選んでもOKです。
- プルリクエストをマージした後の、自動ブランチ削除: ON
- プルリクエストをマージした後の、関連Issueの自動クローズ: OFF
