# 冷媒配管 工程・進捗管理アプリ（Firebase版）

スマホのホーム画面に追加して使える Web アプリ（PWA）です。
- 画面：GitHub Pages（無料）
- ログイン・データ保存：Firebase（Authentication＋Firestore。無料の Spark プランで利用可）
- 別端末の変更は、自動で即時に反映されます。

## セットアップ手順（約20〜30分・コードを書く作業はありません）

### 1. Firebase プロジェクトを作る
https://console.firebase.google.com → 「プロジェクトを追加」→ 名前を付ける（Google アナリティクスは不要）

### 2. データベース（Firestore）を作る
1. 左メニュー「構築」→ **Firestore Database** → 「データベースを作成」
2. ロケーション：**asia-northeast1（東京）**、モード：**本番モード**
3. 「ルール」タブを開き、`firestore.rules` の中身を貼り付けて **公開**
   （ログインIDを MITSUTOYO 以外にする場合は、ルール内のメールアドレスも同じものに変更）

### 3. 共通ログインを作る（ここで初めてパスワードを決めます）
1. 左メニュー「構築」→ **Authentication** →「始める」→ ログイン方法で **メール/パスワード** を有効にする（「メールリンク」はオフ）
2. 「ユーザー」タブ →「ユーザーを追加」
   - メール：`<IDを小文字にしたもの>@example.com`（例：ID が MITSUTOYO なら `mitsutoyo@example.com`）
   - パスワード：推測されにくいもの（6文字以上）
3. 「設定」→「ユーザーの操作」に「作成（登録）を有効にする」がある場合は **オフ**
4. 「設定」→「承認済みドメイン」に `<GitHubのユーザー名>.github.io` を追加（念のため）
- アプリのログイン画面には ID（例：MITSUTOYO）とパスワードを入力します。パスワードは画面の「PW変更」で変更できます。
- 万一ほかの人がアカウントを作っても、`firestore.rules` により、共通アカウント以外はデータを読み書きできません。

### 4. config.js を編集する
1. Firebase の「プロジェクトの設定」（歯車）→「マイアプリ」→ **ウェブ（</>）** で、アプリを登録
   （「Firebase Hosting も設定する」はチェック不要）
2. 表示される `firebaseConfig` の `apiKey` `authDomain` `projectId` `appId` を、`config.js` に貼り付けて保存

### 5. GitHub に載せて公開する
1. GitHub で新しいリポジトリを作成（Public。Private で Pages を使うには有料プランが必要）
2. このフォルダの中身をすべてアップロード（`.github` フォルダも必要。Web画面でアップロードできない場合は、
   Add file → Create new file でファイル名に `.github/workflows/pages.yml` と入力して中身を貼り付け）
3. **Settings → Pages → Build and deployment → Source を「GitHub Actions」** にする
4. `main` ブランチに保存（push）すると、自動テスト → 公開が実行されます（Actions タブで確認）
5. 公開URL：`https://<ユーザー名>.github.io/<リポジトリ名>/`

### 6. スマホにインストール
- Android（Chrome）：URLを開く → メニュー → 「アプリをインストール」または「ホーム画面に追加」
- iPhone（Safari）：URLを開く → 共有ボタン → 「ホーム画面に追加」

## 構成
| ファイル | 内容 |
|---|---|
| index.html | アプリ本体（画面と操作） |
| logic.js | 進捗率・遅延・状態の計算（自動テスト対象） |
| config.js | Firebase の接続情報（手順4で編集） |
| firestore.rules | データベースのアクセスルール（手順2で貼り付け） |
| tests/ | 自動テスト（`npm test`） |
| .github/workflows/pages.yml | テスト→公開の自動化 |
| sw.js / manifest.webmanifest / icon-*.png | ホーム画面追加用 |

## 運用・注意
- 画面の更新は、ファイルを修正して push すれば自動で再公開されます（テストに失敗すると公開されません）。
- 同じ工事を同時に編集した場合は、後から保存した方が優先されます。
- バックアップ：画面上部の「バックアップ」で、全データをJSONファイルとして保存できます（定期的な保存をおすすめします）。復元機能はまだありません。
- Spark（無料）プランの上限は、Firestore の読み取り5万回／書き込み2万回（1日あたり）です。通常の現場利用では十分な量です。
- オフラインでの編集には対応していません。
- claude.ai 上の試作版のデータは、この版には引き継がれません。
