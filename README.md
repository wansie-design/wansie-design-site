# wansie-design-site

WANSIE DESIGN Webサイトのフロントエンドを担当するリポジトリです。

## パッケージのインストール

リポジトリをクローンしたら、ディレクトリに移動して`npm install`を実行してください。

## 開発環境

エディタはVisual Studio Code（以後VSCodeと略記）を推奨します。  
https://code.visualstudio.com/ からダウンロードしてください。

インストールが完了したら推奨する拡張機能がポップアップされるので、インストールをお願いします。  
特に重要度が高いのはESLint・Prettier・Tailwind CSSです。

## 開発をはじめる

**npm scripts**

- `npm run dev`
  - ローカル環境で起動します。
  - ターミナルの記載の通り`http://localhost:3000`にアクセスすると確認できます。
- `npm run lint:fix`
  - ESLintを実行してコードチェックを行います。
  - 自動修正（Autofix）に対応します。
- `npm run format`
  - Prettierを実行してコードフォーマットを行います。
- `npm run storybook`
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
