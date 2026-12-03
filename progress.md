# progress

## 決まったこと(2026-10-16)
- 対象はエンジニア(就職・転職)向けで、デザインはシンプル・ミニマルにする。
- 公開先は GitHub Pages(1qLa.github.io)で、完成したら published/ から直下の index.html に反映する。

- デザインは、全画面の背景(画像または動画)と中央の挨拶を最初に置く構成にする。参考は https://tashi.design/(構成のみ参考にし、素材は使わない)。
- index.html と assets/ をリポジトリ直下に置き、https://1qLa.github.io/ の最初のページにする(2026-10-16 に drafts/ から移動)。内容は、制作物・連絡先は実際のもの、About は仮の文章。

- サイトの表記は、見出し・ナビ(About / Skills / Works / Contact)・項目名は英語のまま、トップの自己紹介と各説明文は日本語にする(2026-10-17 に決定。2026-10-16 に一度、全体を英語にしていた)。背景のデモ素材は、猫のSVG画像を作って使う。

- 名前は本名ではなく GitHub のユーザー名 1qLa を使う。連絡先は GitHub とメール。
- 制作物は4つ(networkgame、nfc_light、calendar_epaper、aws_Terraform)。授業の課題は載せない。経歴の項目は、情報がないため外した。
- networkgame は、桃太郎が枠の中を歩く3Dの表示にする(ゲームそのものは動かさず、「Play」で公開版へリンクする)。

## 完了
- デモデータの雛形を drafts/index.html に作成した(1ページ構成: 自己紹介 / スキル / 制作物 / 経歴 / 連絡先。当時は日本語表記)。

- 全画面ヒーロー(背景スロット + 中央の挨拶)を drafts/index.html に作った。
- 表記を英語に直し、背景に猫のSVG(assets/hero-cat.svg)を埋め込んだ。
- 全体を明るい配色に変更した(ダークモード対応を外し、背景の猫は昼の絵に差し替えた)。
- 背景画像が表示されなかった原因は、画像の置き場所が index.html と合っていなかったこと。画像は index.html と同じ階層の assets/ に置く。
- 名前と連絡先を差し替え、制作物4つを実際のリポジトリの内容に置き換えた。画像は nfc_light と calendar_epaper の README のものを使い、aws_Terraform は画像なし。桃太郎は assets/models/momotaro.glb を Three.js(CDN 読み込み)で歩かせた。
- ブラウザ(Chrome)のスクリーンショットで、ヒーローと各制作物の表示を確認した。桃太郎が往復して動くところは、スクリーンショットでは確認できていない。
- 背景の猫を、飼い猫の写真(3枚)を参考にしたドット絵に差し替えた。丘の上を歩いて往復し、ときどき座ってまばたき・しっぽを振る。絵は tools/make_cat_sprite.py で作り、assets/cat-sprite.png に出力する。写真そのものはリポジトリに入れていない。
- ブラウザ(Chrome)のスクリーンショットで、座り・歩き(左右反転)・スマホ幅の表示を確認した。連続して動くところは確認できていない。
- 猫のドット絵に、ノルウェージャンフォレストキャットの特徴(太くふさふさの尻尾、胸のたてがみ、大きな耳と先の房、三角寄りの顔)を足した。猫種は本人から聞いた情報。
- 猫の襟毛を、前に張り出す塊から、あごの下に垂れるぎざぎざの胸当てに直した。
- 背景を屋外(空と丘)から、家の中のドット絵に変えた。キャットタワー、爪研ぎ(ポールと段ボール)、ペットベッド、窓、毛糸玉がある。絵は tools/make_room_bg.py で作り、assets/hero-bg.png に出力する(古い assets/hero-bg.svg は削除)。挨拶文と重ならないよう、家具は左右と床に置いた。スマホ幅では、背景を小さくして下に寄せ、猫も小さくしている。
- ブラウザ(Chrome)のスクリーンショットで、PC幅(1280px)とスマホ幅(500px)の表示を確認した。
- 猫の胸の毛を、塊に見えていたのを直し、あごの下に収まる毛束(尖った房)の形にした。胴の白い胸は外し、白は胸当てと前足の先だけにした。画像を差し替えたときに古い絵が残らないよう、index.html の画像URLに ?v=3 を付けた(画像を変えたら番号を上げる)。
- (取りやめ)時間帯で猫の行動と部屋の色が変わる仕組みは、2026-10-17 に外した。
- 批判的意見(claude.ai、2026-10-17 受領。2次面接は 10/19)への対応のうち、事実が要らない分を行った: 時計の `--:--` を出さない、埋め草の文を削除、ドリフト検知を先頭に移し、構成図(CloudTrail → EventBridge → SNS → SQS → Lambda → Slack)と KMS の記述(README の内容)を追加。
- 上の方針に合わせて、トップ・About・各作品・Contact・時計の行動表示を日本語にした。見出しの大きさは、日本語に合わせて小さくした。内容は今ある情報を日本語にしただけで、志望職種などはまだ入っていない。
- 2026-10-17 の決定: 上部の時計の文字表示と、時間帯で変わる行動・背景はなし。背景の壁に丸い掛け時計(見ている人の現在時刻を指す針つき)を置き、猫はずっと毛糸玉で遊ぶ。窓は昼の景色で固定。背景は assets/hero-bg.png の1枚(tools/make_room_bg.py)。針は index.html の canvas で描く。
- ブラウザ(Chrome)のスクリーンショットで、PC幅とスマホ幅の表示、掛け時計の針の位置(確認時刻 18:56 に合っている)、猫が毛糸玉の前で構える姿を確認した。
- 2026-10-17 の決定(追加): 本名の金島拓矢を、トップの見出し「金島拓矢 Portfolio」、左上のロゴ、タイトル、フッターに使う(以前は GitHub のユーザー名 1qLa のみとしていた。GitHub への連絡先リンクはそのまま)。トップの下の一文は外す。掛け時計は 12:00 で固定にし、針も背景の絵に含めた(canvas と時刻の処理は削除)。About に、通っている学校、卒業年月、簡単な自己紹介を書く(本人から聞いて反映する)。
- ブラウザ(Chrome)のスクリーンショットで、PC幅とスマホ幅の表示を確認した。
- 2026-10-17 の決定(追加): 左上のロゴは削除。About に「ECCコンピュータ専門学校に在学中で、2028年に卒業予定」を記載(28卒と聞いた。卒業月は未確認なので書いていない)。自己紹介の文章は、本人の指示で当面デモのまま(制作物から書いた仮の文章)。
- CI/CD を勉強するため、React に移行する方針(別ブランチ react-migration で進める。移行が済むまでは、公開中の静的サイトを main に保つ)。
- React への移行をブランチ react-migration で作った(2026-10-17)。Vite + React 19、ESLint、Vitest(19件)、Three.js は桃太郎の枠が必要になってから別ファイルで読み込む。見た目は静的版と同じ(PC幅・スマホ幅のトップ、Works の各カードをブラウザで確認)。
- CI/CD を作った: CI(PR・ブランチの push で lint / テスト / ビルド)と、CD(main への push で確認してから GitHub Pages に公開)。Actions は SHA で固定し、Dependabot で更新を知らせる。
- 注意: main に取り込む前に、GitHub の Settings → Pages → Source を「GitHub Actions」に変える必要がある(README に手順あり)。変えずに取り込むと、公開サイトが壊れる。公開前に、面接(10/19)との兼ね合いで、いつ切り替えるかを本人が決める。
- 見出しを2段にした(名前は太く大きく、Portfolio は細く小さく、両脇に短い線)。公開中の静的版(main)と React 版の両方に反映した。
- 事故の記録: 2026-10-17、main に .gitignore がない状態で `git add -A` をして、node_modules(約1万ファイル)と dist を main にコミット・push してしまった。公開サイトの表示には影響しなかったが、リポジトリが汚れた。新しいコミット(36f85e7)で取り除き、.gitignore を追加した。ただし履歴には残っている。履歴から消すには強制 push が必要で、取り消せない操作なので、本人の判断を待つ(消さなくても、動作や安全性には影響しない。容量が増えただけ)。
- 作品を、白いカード(縁・角丸・薄い影)で囲んだ。ページ全体の背景は、真っ白から部屋に近い温かいクリーム色(#fbf5ea)に変え、トップの下端(床)がその色へ溶けるようにぼかして、スクロールしたときの急な色の変化をなくした。公開中の静的版(main)と React 版の両方に反映した。
- Skills の各項目に、言語・技術のアイコンを付けた(Simple Icons、CC0。ページに直接埋め込み、外部サービスには頼らない)。AWS のロゴは Simple Icons に無いので、雲の図形で代用(ロゴには似せていない)。「Git / GitHub」は Git と GitHub に分けた。GitHub のリンク(各作品・Contact)にも GitHub のアイコンを付けた。
- 発表スライド(Canva)のリンクは、各 GitHub の README にあるので、サイトからは外した(Canva の /edit リンクが公開される懸念も、サイト上では解消)。公開中の静的版(main)と React 版の両方に反映。
- 2026-10-17: React 版を公開に切り替えた。GitHub の Pages の Source を「GitHub Actions」に変更(本人が操作)後、react-migration を main に取り込んで push(早送り、衝突なし)。Actions の「Deploy to GitHub Pages」が build・deploy とも成功し、https://1qLa.github.io/ が React 版になった(トップのPC幅・スマホ幅の表示、JS/CSS、3Dと画像のファイルの取得を確認)。以降は、main への push で、lint・テスト・ビルドを通ったものだけが自動で公開される。
- Dependabot が、依存パッケージと Actions の更新のプルリクエストを作り始めた(週に1回)。内容を確認して、CI が通れば取り込む。
- 戻し方: Pages の Source を「Deploy from a branch」に戻し、main を git revert する(旧静的版は履歴に残っている)。
- 作品の GitHub / Play リンクと、Contact のリンク(GitHub・メール)を、Skills と同じ角丸のチップにした(アイコン付き。マウスを乗せると枠が青くなって少し浮く。リンクとして押せる)。Gmail のアイコンも付けた。移行のときに落ちていた「視差効果を減らす」設定のルールを戻した。
- 2026-10-17: Skills から、Kotlin、FastAPI、Nginx、Blender を削除した(本人の指示。自分で書いていない技術を載せない方針)。残りは Python / JavaScript / C++ (Arduino) / HCL (Terraform)、Vue.js 3 / Three.js / PlatformIO、AWS / Terraform / Docker / Git / GitHub。作品カードの「使用技術」の行には、まだこの4つが残っている(下の「次にやること」参照)。
- 2026-10-17: 作品カードに「開発期間」「担当」(LighTouch は「状況」も)を追加した。内容は各 GitHub の README に書かれているものをそのまま使った(networkgame: 約4〜5ヶ月 / 企画発案、フロントエンド(3D描画・UIロジック全般)の実装。nfc_light: 約4〜5ヶ月 / マイコンへの書き込み(NFC認証・BLE通信・ライト制御))。calendar_epaper と aws_Terraform の README には担当・体制の記載がないので、何も書いていない。
- LighTouch の README の「開発状況」が、検証・実装は進行中、仕上げは未着手のため、サイトの説明を「開発しています」に直し、状況に「開発中」と書いた(完成品に見えないようにするため)。
- 2026-10-17(本人から聞いた事実): AWS ドリフト検知は「ゼミでの個人研究」。E-Paper Calendar の担当は「C++による電子ペーパーへの描画」。これを作品カードの「形態」「担当」に反映した。どちらの開発期間も聞いていないので、書いていない。作品カードの role は [項目名, 内容] の組のリストに変えた(項目ごとに自由に書ける)。
- 2026-10-18: claude.ai のデザイン案A「ドット絵の世界観を本文まで通す」を、ブランチ pixel-design に組み込んだ(main にはまだ取り込んでいない。取り込むかは本人が決める)。太い茶色の枠、ずらし影、角のない四角、ドット風フォント(DotGothic16、OFL-1.1、サイトに同梱)、押すと沈むボタン。トップは部屋の中央に名前のカード、About は文章と事実の表、Skills は3つの枠、Works は注目カード(ドリフト検知)+2列、Contact は枠と猫、フッター。
- 案から採用しなかったもの: 左上のロゴ(本人が以前「いらない」と指示)、日本語の見出し(本人が以前「項目名は英語」と指示)、本人に確認していない内容(「チーム開発」「設計・実装すべて」「完成」、ドリフト検知・電子ペーパーの期間、卒業の「3月」、「今は…認証・認可の挙動を測る制作に取り組んでいます」、MCP認可検証のカード[空欄が多い])。案の「クラウドセキュリティ志望」と「志望分野に近い作品」の札は、案の文言のまま入れた(違えば直す。Hero.jsx、About.jsx、works.js の3か所)。
- ブランチの確認方法: `git switch pixel-design && npm ci && npm run dev` で、手元で見られる。問題なければ main に取り込む(CD が自動で公開する)。
- 2026-10-18: pixel-design を main に取り込んだ(本人の指示。早送り、衝突なし)。Actions の「Deploy to GitHub Pages」が成功し、https://1qLa.github.io/ がドット絵のデザインになった(公開側の CSS にフォント、見出し4つ、作品カード4つ、リンク先、トップのスクリーンショットを確認)。ブランチ pixel-design は、そのまま残している(不要なら削除してよい)。
- 2026-10-19: トップの名前を、古いテレビの画面の中に映す案(claude.ai の案A-selection)を、ブランチ tv-hero に組み込んだ(main にはまだ取り込んでいない)。アンテナ、画面(走査線、「CH 01」、名前・志望・学校)、ダイヤル2つ、通気口、電源ランプ、ボタンを置く木の台。テレビが背景の壁掛け時計を隠すので、時計は背景の絵から外し、テレビの左上に CSS で置き直した(12:00 固定)。テレビの飾りは aria-hidden で読み上げから外している。
- 確認: lint、テスト(24件)、ビルドが通った。Chrome のスクリーンショットで、PC幅(1280px)・スマホ幅(500px)の表示を確認した。
- 2026-10-19: テレビが浮いて見えたため、中央の床の段ボール爪研ぎを背景から削除し、PC幅ではテレビ台の脚が床(背景の絵 y=134)に着くよう、Hero.jsx で位置を合わせた。スマホ幅は背景が下の一部だけなので、従来どおり上寄せ(まだ浮いて見える)。ブランチ tv-stand。
- 2026-10-19: 時計をテレビ追加前の絵(丸い壁掛け時計、12:00)に戻し、アンテナの上に置いた(tools/make_room_bg.py が src/assets/clock.png を出力)。右の縦長の爪研ぎは右・下へ、猫用ベッドは下へずらし、テレビと重ならないようにした。ブランチ clock-move(main には未マージ)。

## 次にやること(面接前の優先順。事実は本人から聞く)
1. 各作品の担当範囲は、4作品とも済み。残りは、calendar_epaper と aws_Terraform の開発期間と、チーム人数(どの README にも無い)。両リポジトリの README にも、サイトと同じ内容(形態・担当)を書いておくと、食い違わない。
2. Skills を、使用経験の度合い(メイン / 触った程度)で整理する(自分で書いていない技術の削除は済み)。作品カードの「使用技術」の行(Blender、Kotlin、FastAPI、Nginx)をどうするか決める。
3. About の自己紹介を、本人の言葉に直す(今はデモ)。卒業月と志望職種を入れるか決める。
4. MCP認可検証を「制作中」として載せる(内容を聞く)。
5. 作品説明に「難しかった点 → 切り分け → 結果(数字)」を足す(数字は本人が確認したものだけ)。
7. 各 GitHub の README にある Canva のリンクが、閲覧専用(/view)か確認する(3つが /edit に転送された)。未ログインの別ブラウザで開けるかも確認する。
8. 連絡先メールを就活用に揃える。
9. リポジトリ名 aws_Terraform の変更(変更すると旧URLからは転送されるが、このサイトと README のリンクも直す)と、各 README の整理。
- 公開リポジトリ networkgame に、データベースの接続情報(backend/.env)が含まれている。パスワードの変更と、リポジトリからの削除を検討する。

- 2026-11-17: 自分のドメイン（1qla.com、www.1qla.com）で公開するための Terraform を、ブランチ custom-domain の infra/ に書いた（S3 非公開バケット + CloudFront（OAC）+ us-east-1 の ACM 証明書 + Route 53 の A/AAAA）。state は別プロジェクトと同じバケットの portfolio/terraform.tfstate。init -backend=false と validate は通った。plan と apply は、AWS にログインしてから行う。アカウント ID などは infra/backend.hcl と infra/terraform.tfvars（Git に入れない。.example を用意）。
- 公開は、apply のあと scripts/upload.sh（ビルド、S3 へ同期、キャッシュ削除）を手で実行して行う。GitHub Pages（1qLa.github.io）は、1qla.com が動くことを確認するまで、そのままにする。main には、まだ取り込まない（取り込むと deploy.yml が走る）。
- 2026-11-17(決定): 1qla.com は、別作品(MCP認可検証)の基盤と同居する。向こうは `*.probe.1qla.com`(診断用、ALB 東京)と `authz.1qla.com`(管理画面、CloudFront)を使い、証明書も別々に持つ。ゾーンは両方とも `data` で参照するだけで、作らない(本人が向こうの dns.tf を確認)。そのため、こちらの apply と向こうの base の apply は、順番を問わず別々に進められる。出典: 本人が向こうのディレクトリから貼った内容(2026-11-17)。ドメインは ACTIVE、期限 2027-11-12、自動更新とプライバシー保護オン(2026-11-12 に本人が CLI で確認)。
- 2026-11-17(決定): サブドメインにするのは、Web で動く作品(authz、networkgame の Play)だけ。ほかの作品は GitHub リンクのまま。`*.1qla.com` のワイルドカード証明書と、ワイルドカードの DNS レコードは作らない(作品ごとに個別の名前と証明書にする)。probe は診断IDごとの一時的な名前なので、サイトからはリンクしない。
- 2026-11-17: custom-domain の plan を確認した(プロファイル mcp-personal)。追加17、変更0、削除0。ゾーンの既存レコードは NS・SOA と、向こうの検証用 CNAME(authz、probe)だけで、同名の衝突なし。apply はまだ(本人の許可待ち)。
## 次にやること(1qla.com)
1. infra/ で terraform apply(証明書の DNS 検証と CloudFront の作成に、数分〜十数分かかる)。
2. scripts/upload.sh でビルドと S3 への同期。https://1qla.com と https://www.1qla.com の表示を確認する。
3. 確認できたら、Works に authz.1qla.com へのリンクを足す(authz が動いてから)。GitHub Pages は、1qla.com が動くまでそのまま。
- 2026-11-17(確認): CloudFront の従量課金には、毎月の無料枠(Always Free)がある。インターネットへの転送 1 TB、HTTP/HTTPS リクエスト 1,000 万、CloudFront Functions 200 万回。無効化は、月 1,000 パスまで追加料金なし。出典: https://aws.amazon.com/cloudfront/pricing/pay-as-you-go/(確認日 2026-11-17)。Notion の試算(月1万表示で約1.2ドル)は、無料枠を含めていないので、実際は CloudFront 分がほぼ 0 になる見込み(月10万表示でも、転送約100 GB・リクエスト約50万で、枠内)。
- 同じく確認: CloudFront には、別に「フラット料金プラン」(Free は月0ドル、転送 100 GB・リクエスト 100 万、超過料金なし、ロギングなどは含まれない)がある。出典: https://aws.amazon.com/cloudfront/pricing/(確認日 2026-11-17)。今の Terraform は従量課金のディストリビューションで、フラット料金プランは使っていない。
- 未確認: 無料枠がアカウント全体で合算されるか(authz の CloudFront と共有か)、リージョンごとの扱い。AWS のログイン後、Billing の Free Tier の画面で見られる。
- 2026-11-17: custom-domain の apply を実行した(追加17、変更0、削除0)。scripts/upload.sh でビルドと S3 への同期、キャッシュ削除も済み。確認: https://1qla.com/ と https://www.1qla.com/ が 200(証明書の検証に成功、タイトルは「金島拓矢 | Portfolio」)、JS・CSS・3D モデル(.glb)が 200、http は https へ 301。GitHub Pages(1qLa.github.io)は、そのまま残している。ブラウザでの見た目(PC幅・スマホ幅)は、まだ見ていない。
- 未対応: ブランチ custom-domain は、未コミット(progress.md)・未 push・main 未取り込み。今後の更新は、本人が scripts/upload.sh を手で実行して公開する(main に取り込むと deploy.yml が GitHub Pages へ公開する。両方に出る形になる)。
- 2026-11-17(決定): AWS への公開を、GitHub Actions + OIDC で自動化する(CodePipeline は使わない。既存の CI を活かすため)。infra/ci.tf に、GitHub 用 OIDC プロバイダ(このアカウントには無かった)と、IAM ロール portfolio-github-deploy を追加し、apply した(追加3、変更0、削除0)。ロールを引き受けられるのは、リポジトリ 1qLa/1qLa.github.io の main ブランチだけ。権限は、このバケットへの ListBucket・PutObject・DeleteObject と、このディストリビューションの CreateInvalidation だけ。
- GitHub に登録した値: secret AWS_DEPLOY_ROLE_ARN、variable S3_BUCKET、variable CLOUDFRONT_DISTRIBUTION_ID(リポジトリ 1qLa/1qLa.github.io)。
- .github/workflows/deploy.yml に、ジョブ deploy-aws を追加した(build のあと、Pages への公開と並行して、S3 同期と CloudFront の無効化を行う)。新しく使う Actions は SHA で固定(upload-artifact v7.0.2、download-artifact v8.0.2、configure-aws-credentials v6.3.0。確認日 2026-11-17)。YAML の構文と lint は通った。
- まだ試していない: deploy-aws の実行。信頼条件が main だけなので、ブランチからは試せない。main に取り込んだとき、初めて動く(同時に GitHub Pages にも公開される)。失敗したときは、Pages は影響を受けない(ジョブは別)。直し方は、deploy.yml の修正か、infra/ci.tf の信頼条件の確認。
- 2026-11-19: About の本文を、本人の言葉に書き換えた(src/components/About.jsx)。「授業でクラウド(AWS)を1年学び、インターンで認証・認可を学んでから、セキュリティ方面に関心があり、クラウドセキュリティエンジニアを目指しています。ゼミではTerraformで、AWSの構成ドリフトについての研究をしています。/ ICTトラブルシューティングコンテストやMBSD Cybersecurity Challengesなどのコンテストにも参加した経験があります。」右の表は変えていない。lint、テスト(24件)、ビルドは通った。ブラウザでの見た目は未確認。未コミット(ブランチ custom-domain)。「次にやること」の3番(自己紹介)は、卒業月と志望職種を表に足すかどうかだけが残り。
- 公開しない方針(メモにあるが、サイトには出さない): 内定先と、オファー面談の予定、辞退した会社、インターン先の社名、経歴(高校中退)、最寄り駅、趣味。載せる場合は、本人の許可を得てから。
- 2026-11-19: About の右の表から「受賞」を削除した(本人の指示)。表は、志望・学校・卒業の3項目。
- 2026-11-19: About の本文に「AIのセキュリティにも興味があります。」を追加した(本人の指示)。2文ごとの段落にするため、段落を並べ替えた(1段落目: 志望・授業・インターン・AIのセキュリティ、2段落目: ゼミ・コンテスト)。
- 2026-11-19: About の本文を、本人が選んだ文面に差し替えた(「専門学校の授業でAWSを1年間学び、インターンで認証・認可に触れたことをきっかけに、セキュリティ分野に関心を持つようになりました。現在はクラウドセキュリティエンジニアを目指しており、AIセキュリティにも興味があります。/ ゼミではTerraformを用いて、AWS環境の構成ドリフトに関する研究に取り組んでいます。また、ICTトラブルシューティングコンテストやMBSD Cybersecurity Challengesなどのコンテストにも参加してきました。」)。未コミット(ブランチ custom-domain)。
- 2026-11-19: Works に就職作品「MCP Authorization Checker」を追加した(ドリフト検知の次、2列の先頭)。内容は、リポジトリ 1qLa/mcp-authorization-checker(非公開)の develop ブランチの docs/checklist.md、docs/probe-design.md、progress.md と、本人のメモ(開発期間 2026年9月〜2027年1月、学校の AWS アカウント)から。形態は「就職作品」、状況は「開発中(診断用サーバーの認可の入口まで。認可サーバー、判定、結果画面を作成中)」。担当は、聞いていないので書いていない。リポジトリが非公開のため、リンクなし。カード(WorkCard.jsx)とテスト(works.test.js)を、links が無くてもよい形に直した(テスト26件、通過)。公開したら GitHub のリンクを足す(公開前に docs/ のリソース ID などの確認が要る)。
- 2026-11-19: 作品「Packets of Long Ago (昔々のパケットたち)」の題名を「昔々のパケットたち」に変えた(本人の指示)。
- 決めていない(本人に確認): MCP Authorization Checker の担当(個人かチームか)、カードの位置(今は2列の先頭)。桃太郎のカードの「コンセプト賞を受賞」の記載は、About の表から外したあとも残っている(works.js の本文)。
- 2026-11-19: MCP Authorization Checker のカードを、リポジトリの README(develop、2026-11-19 の版。出典 https://github.com/1qLa/mcp-authorization-checker 、確認日 2026-11-19)に合わせて書き直した。本文は3段落(背景: AIごとに OAuth 2.1 の対応が違う / 診断用サーバーに接続させて全通信を記録し、MCP 2025-06-18 のルールで AI を使わずに合否を付ける / 診断のときだけ Terraform で起動して削除)。使用技術に Starlette を追加(認可サーバーを自作する決定、2026-11-19)。状況は README の表に合わせた(設計、常設基盤、観測用 MCP サーバーの認可の入口まで。認可サーバー、判定、API、管理画面は未実装)。
- 書いていないこと(README にあるが、サイトに出すかは本人の判断): 診断対象の AI の名前(Claude、Copilot、Meta Muse など)、予定の構成(Lambda、API Gateway、Cognito、React、CloudFront)、費用の数字。
- 2026-11-19: About・Works の変更をコミットし(aaa373a)、custom-domain を main に早送りで取り込んで push した。deploy.yml の初回実行(run 44447954269): build 成功、GitHub Pages(deploy)成功、deploy-aws は失敗(configure-aws-credentials で「Not authorized to perform sts:AssumeRoleWithWebIdentity」)。
- 原因: このリポジトリは OIDC の sub が不変の ID 形式(use_immutable_subject: true、sub_claim_prefix は repo:1qLa@170410213/1qLa.github.io@1416528793)で、信頼条件の repo:1qLa/1qLa.github.io:ref:refs/heads/main と一致しなかった。出典: gh api repos/1qLa/1qLa.github.io/actions/oidc/customization/sub(確認日 2026-11-19)。
- 直し方: infra/ci.tf の信頼条件を、変数 github_sub_prefix(上の ID 形式)を使う形に変更した(validate は通った)。apply は、AWS のセッションが切れているため未実施(aws login --profile mcp-personal のあとに、plan を確認して apply)。そのあと、Actions の deploy を再実行する(gh run rerun)。
- 2026-11-19(解決): ci.tf の信頼条件を ID 形式に直して apply した(変更1)。診断用ワークフローで、実際のトークンの sub が repo:1qLa@170410213/1qLa.github.io@1416528793:ref:refs/heads/<ブランチ> の形であることを確認(診断用ブランチ oidc-debug は、確認後に削除)。apply の直後の再実行は同じエラーで失敗し、少し待ってからの再実行(run 44447954269)で、deploy-aws が成功した(IAM のポリシー変更の反映待ちと見られる。原因の断定はしていない)。https://1qla.com で、新しい About、MCP Authorization Checker、題名「昔々のパケットたち」を確認し、「受賞」の行が無いことも確認した。
- 学び: 信頼ポリシーを変えた直後は、数十秒〜数分、反映を待ってから再実行する。このリポジトリの OIDC sub は、名前ではなく ID 形式(変えるときは gh api repos/1qLa/1qLa.github.io/actions/oidc/customization/sub で確認)。
- 次の確認: main への push だけで、deploy-aws が自動で成功すること(再実行ではない、2回目の実行)。
- 2026-11-19: Works の文言を削った(本人の指示)。MCP Authorization Checker の「状況」は「開発中」だけにし、本文の3段落目(診断用の環境を、診断のときだけ Terraform で起動して削除する)を外した。LighTouch の本文から「設定の変更は、本体の物理ボタンを押している間だけできます。」を外した。lint、テスト、ビルドは通った。未コミット。
- 2026-11-19: ブランチ custom-domain を削除した(ローカルとリモート。main に全部入っていることを確認してから)。残っているブランチで、main に無いコミットが0のもの: pixel-design、tv-hero、tv-stand、clock-move、react-migration(削除するかは本人が決める)。
- 2026-11-19(決定、本人の指示): GitHub Pages(1qLa.github.io)は、そのまま残す。桃太郎のカードの「コンセプト賞を受賞」の記載も、そのまま残す。ブランチ pixel-design、tv-hero、tv-stand、clock-move、react-migration を削除した(ローカルとリモート。どれも main に無いコミットは0だった)。残っているのは main と、Dependabot のブランチだけ。
- 2026-11-19: タブに表示される名前(index.html の title)を「金島拓矢 | Portfolio」から「1qla | Portfolio」に変えた(本人の指示)。
- 2026-11-19: スマホ幅(600px 以下)のトップを直した(未コミット)。(1) テレビの画面の文字を、語のまとまりごとに折り返す(「クラウドセキュリティ / エンジニア志望」、「ECCコンピュータ専門学校 ／ / 2028年卒業予定」。.nb の inline-block)。(2) テレビ台の脚が床に着くようにした。背景を幅いっぱいに広げて下に寄せ(Hero の高さを「脚の下から床の手前の端まで」にして、JS で計算)、猫と毛糸玉の位置も、床の帯に合わせた。(3) 壁掛け時計の上半分がヘッダーに隠れていたのを、上の余白を足して直した。トップは画面いっぱいの高さではなくなり、スマホでは、トップの下に About が見え始める。
- 確認: lint、テスト(26件、geometry のスマホ幅のテストを新しい計算に更新)、ビルドが通った。Chrome(ヘッドレス)で、iframe を使い、390px・360px・500px・320px の本物のレイアウト幅で撮って、PC幅(1100px)が変わらないことも確認した。実機での確認はまだ。
- 2026-11-19(方針の変更、本人の指示): スマホ幅のトップは、上の個別の調整をやめ、「PC の画面をそのまま縮小して見せる」方式にした(未コミット)。Hero.jsx で、PC の画面(1280x800)を .hero-frame の中に組み、スマホ幅(600px 以下)では横幅 ÷ 1280 の倍率(--k)で transform: scale して縮める。縮めても寸法は1280x800のままなので、テレビの位置・猫の動き・床との位置は、PC と同じ計算になる。geometry.js のスマホ用の計算と、折り返し用の .nb は不要になったため削除した。
- 確認: lint、テスト(25件)、ビルドが通った。Chrome(ヘッドレス)で、iframe を使い、390px・320px・500px の本物のレイアウト幅で、PC と同じ見た目の縮小になっていること、PC幅(1100px)が変わらないことを確認した。文字は小さくなる(390px で約0.3倍)。実機での確認はまだ。
- 2026-11-19: スマホ幅のトップ(PCの画面を縮小する方式、コミット 02878bd)を、本人が実機で確認し、問題なしとのこと。
- 2026-11-24(本人の依頼、未コミット): 参考サイト https://yaso-design13.github.io/ (確認日 2026-11-24、公開されている HTML/CSS/JS を読んだ)のように、各作品を大きく見せ、トップにも動きを付けた。作り方を真似るのではなく、考え方だけ取り入れた(コードは写していない)。(1) Works: 作品を1列にし、画像・3Dのある作品は、広い画面(861px以上)で画像と文章を左右に並べ、1つおきに左右を入れ替える。画面に入ったら、下からふわっと現れる(WorkCard.jsx の IntersectionObserver と .reveal)。(2) トップ: テレビの電源が入り(縦に広がる)、画面の文字が1行ずつ打たれ、カーソルが点滅する。アンテナがゆれ、「制作物を見る」ボタンが上下する。動きを減らす設定(prefers-reduced-motion)のときは、すべて止めて、最初から表示する。
- 確認: lint、テスト(25件)、ビルドが通った。Chrome をリモート操作して、実時間で待ってから撮り、PC幅(1100px)とスマホ幅(390px)で、文字が打たれて全部表示されること、作品が左右交互に並ぶことを確認した。実機での確認はまだ。
- 2026-11-24(本人の依頼、未コミット): ゼミの研究のカード(works.js の aws-drift)を、後期の内容に更新した。出典: https://github.com/1qLa/aws_Terraform の feature/auth-extension ブランチ(直近のコミット 703221a、2026-11-23。main の README は前期の内容のまま)。progress.md と、monitoring.tf・config.tf を読んだ(確認日 2026-11-24)。
- 更新したところ: 使用技術(Config、DynamoDB、Cognito、API Gateway、AgentCore Gateway、Secrets Manager を追加、KMS を外した)、開発期間(2026年6月〜、コミット履歴の最初が 2026-06-08)、状況(後期の拡張を開発中、検知・申告・承認・調査は動作確認済み)、本文(台帳への記録、Cognito で申告、権限が上のグループが承認、調査 Tool)、構成の流れ(Config → EventBridge → SNS → SQS → Lambda → AgentCore Gateway)、「セキュリティ上の工夫」。
- 外したもの: 前期の「Lambda の環境変数の Slack Webhook URL を KMS で暗号化」。後期は Webhook を Lambda から外し、Slack の bot token を Secrets Manager に置くため、事実と合わなくなった。
- 書いていないこと(本人の判断): 最上位のグループだけは、同じ最上位の別の人も承認できる例外、Slack のチャンネルや各種 ID、費用を抑えるために Config の記録対象を SG だけに絞ったこと、権限不足で管理者に依頼した経緯。
- 確認: lint、テスト(25件)、ビルドが通った。Chrome の画面で、カードの表示が崩れていないことを確認した。
- 2026-11-24(本人の依頼、未コミット): ゼミ(aws-drift)と就活作品(MCP Authorization Checker)のカードに、構成図を、階層ごとに切り替えて載せた(「全体」のタブと、領域別のタブ。全体の図の領域の箱を押しても切り替わる)。決めたこと(本人の選択): タブは「全体 → 領域別」、MCP の図は概要レベルに絞って載せる(非公開リポジトリの図を公開してよいと本人が答えた。ドメイン名・アカウント・ARN は載せない)。
- 図の作り方: 本人が最初に選んだ「既存のPNGを使う」は、使えなかった。リポジトリの architecture/png の4枚は 2026-11-05 版で、11-23 の設計(Gateway を通知用・調査用に分けたこと、Secrets Manager、最上位の例外)が入っていなかった。最新の drafts/drift-notifier-zones.drawio(ea5093c、2026-11-23)は、ここに draw.io がなく、PNG に書き出せない。そのため、本人の同意を得て「サイト用に描き直す」にした。箱と矢印のデータ(src/data/arch.js)から SVG を描く(src/components/ArchDiagram.jsx、ArchTabs.jsx)。AWS の公式アイコンは使っていない(利用条件の記述が、公式ページに正式なライセンス条文として載っていないため。sources/aws-icons/README.md)。
- 出典(確認日 2026-11-24): ゼミ = https://github.com/1qLa/aws_Terraform の feature/auth-extension ブランチ drafts/drift-notifier-zones.drawio。就活作品 = https://github.com/1qLa/mcp-authorization-checker (非公開)の develop ブランチ architecture/mcp-authz-probe.drawio。MCP の図の下に「設計図です。開発中のため、すべてが実装済みではありません。」と書いた。
- 変えたこと: ゼミのカードにあった旧「構成」の流れ(6つの箱)は、検知タブの図に置き換えて外した。
- 確認: lint、テスト(25件)、ビルドが通った。Chrome をリモート操作して、PC幅(1100px)で全タブ(ゼミ5、MCP4)を撮り、箱・矢印・番号が重ならないことを確認。スマホ幅(390px)は、図が横スクロールになる(文字が小さくなりすぎないように、最小幅 720px)。実機での確認はまだ。
- 2026-11-24(本人の依頼、未コミット): タブのアイコン(ファビコン)を設定した。素材は、サイトの猫のスプライト(src/assets/cat-sprite.png の座っている猫、4コマ目)の顔のまわり 24x24 を、ドット絵のまま拡大して、背景 #f6e6cf にのせたもの。public/favicon.png(64x64)と public/apple-touch-icon.png(180x180、ホーム画面用)、index.html に link を追加。確認: lint とビルドが通り、dist に出力され、プレビューで 200(image/png)。ブラウザのタブでの見え方は、まだ見ていない。
- 2026-11-27(本人の指示、未コミット): LighTouch のカードから、「開発中」の札と、状況の行(開発中(動作検証と、アプリとの連携を進行中))を外した。理由: ライトが光るようになった(本人から聞いた)。本文の「開発しています」は、そのまま。
- 2026-11-27: AWS の料金を確認した(個人アカウント、プロファイル mcp-personal、Cost Explorer、2026-11-01〜11-27、見込みの値)。利用分 1.12 USD は、すべてクレジットで相殺(請求 0)。ほかに、ドメイン登録(Amazon Registrar)16 USD と税 1.6 USD がある(クレジットの対象外で、この2つが実際の請求)。ポートフォリオの分: Route 53 0.51、S3 0.003、CloudFront 0、ACM 0。残りは就活作品(mcp-authz-probe)の分: KMS 0.49、ELB 0.10、VPC 0.01、ECS 0.007、ECR 0.002。10月は0。予測(GetCostForecast)は、履歴が足りず出なかった。クレジットの残高は、API では見られない(請求コンソールで確認)。Cost Explorer の API を4回使った(1回 0.01 USD)。
- 2026-12-01(本人の依頼、未コミット): LighTouch と E-Paper Calendar の画像を、スライド(画像・動画の切り替え)にした(src/components/MediaSlides.jsx。自動では切り替えず、矢印・点・左右キー・スワイプで送る。動画は音なしでくり返し、表示中かつ画面に入っているときだけ再生。一時停止ボタン付き。動きを減らす設定では最初から止める)。
- 素材(本人のダウンロードフォルダ、2026-12-01): 「Freesia　プレゼン.mp4」(ライトの動作、6.3秒、1920x1080)、「Freesia　プレゼン.jpg」(利用イメージのイラスト)、「e.c.o.mov」(電子ペーパーの操作、26.7秒、854x480)。動画の中身は、AVFoundation で場面を取り出して確認した(ライト: NFCタグをかざすと点灯し、もう一度かざすと消灯。電子ペーパー: 画面に触れて、月と週の表示を切り替え)。
- 変換: ライトの動画は avconvert の Preset1280x720 で 1280x720 に(5.9MB → 3.9MB)。電子ペーパーは画質を保つため、形式だけ mp4 に(6.4MB、音声トラックは残るが、サイトでは常に無音)。ポスター画像(読み込み前の静止画)は、動画から取り出した場面(ライトは点灯中)。イラストは幅1280の JPEG に。置き場所は src/assets/works/。
- スライドの順: LighTouch = 動作の動画 → 利用イメージ(イラスト)→ タイトルスライド。E-Paper Calendar = 操作の動画 → これまでの写真。
- 確認: lint、テスト(25件)、ビルドが通った。Chrome をリモート操作して、PC幅(1100px)とスマホ幅(390px)で、動画が再生され、矢印で切り替わることを確認した。実機での確認はまだ。
- 2026-12-01(本人の指示、未コミット): 名前を変えた。「MCP Authorization Checker」→「AuthZ Probe」(形態の行「就職作品」は削除)。「AWS Drift Detection and Slack Alerts」→「構成ドリフトの早期検知・通知手法に関する研究」、形態「ゼミでの個人研究」→「ゼミ研究」。works.js の id(aws-drift、mcp-authorization-checker)とリポジトリ名は、そのまま。
- 2026-12-01(本人の指示、未コミット): (1) ゼミ研究のカードの札「志望分野に近い作品」を外した。(2) LighTouch の3枚目(タイトルスライド)を、1・2枚目と同じく、白い余白を取って小さく置いた(slides の inset、CSS で上下10%・左右14%の余白)。(3) 「E-Paper Calendar」を「E.c.o.」に改名し、動画を、本人のダウンロードフォルダの e.c.o.mp4(2026-12-01、1280x720、約22.5秒、17.6MB、周りに白い余白のある作り)に差し替えた。AVFoundation で、映像だけを H.264・約1.8Mbps に書き出し、4.8MB にした(音声は外した。画面の文字が読めることを確認)。ファイル名は eco_demo.mp4 / eco_demo_poster.jpg、旧 calendar_epaper_demo.* は削除。背景は白に。works.js の id(epaper-calendar)と GitHub リポジトリ名(calendar_epaper)は、そのまま。
- 確認: lint、テスト(25件)、ビルドが通った。Chrome で PC幅・スマホ幅を撮り、動画の再生と、3枚目の余白を確認した。
- 2026-12-01(本人の指示、未コミット): (1) 昔々のパケットたちを、スライドにした。1枚目 = 桃太郎の3D表示(白い余白を取って小さく、16:9 の枠で置く)、2枚目 = 本人のダウンロードフォルダの「昔々.png」(1620x1080、タイトル画像)を幅1280の JPEG にしたもの(packets_title.jpg、227KB)、同じく余白付き。(2) スライドの左右の矢印を、文字(‹ ›)から図形(SVG)に変え、ボタンの真ん中に来るようにした(文字だと、フォントによって上下がずれていた)。
- 合わせて直したこと: スライドの中の3D表示は、隠れているあいだ大きさ0になるので、そのときは描き直さない(MomotaroScene)。広い画面の「画像と文章を左右に並べる」CSS を、カード直下の .media だけに効くようにした(スライドの中の 3D の枠に効いていたため)。
- 確認: lint、テスト(25件)、ビルドが通った。Chrome で PC幅・スマホ幅を撮り、3D表示と画像の余白、矢印の位置を確認した。
- 2026-12-01(本人の指示、未コミット): LighTouch の2枚目(利用イメージのイラスト)の説明「利用イメージ(イラスト)」を削除した。画像と、読み上げ用の説明(alt)は残している。
- 2026-12-01: d4851d8 までの変更(スライド、動画、E.c.o. への改名、昔々のパケットたちの画像、矢印の位置)を、本人がサイトで確認し、問題なしとのこと。
- 2026-12-01(本人の指示、未コミット): LighTouch の本文を「開発しています」から「開発しました」に変えた。
- 2026-12-02(本人の依頼、未コミット): リンクを貼ったときの表示(OGP)と説明文を整えた。(1) description を「クラウドセキュリティエンジニアを目指して取り組んだ、ゼミ研究と制作物をまとめています。」に変更(旧: Web・組み込み・クラウド)。(2) canonical を https://1qla.com/ に設定(GitHub Pages の 1qLa.github.io にも同じ内容があるため)。(3) og:type・site_name・title・description・url・locale・image(1200x630)・image:alt と twitter:card(summary_large_image)を追加。画像は public/ogp.jpg(135KB)で、ビルドした画面のトップ(文字が打ち終わったあと)を Chrome で撮ったもの。
- 確認: lint、テスト(25件)、ビルドが通り、dist/index.html に canonical と og:image が入り、dist/ogp.jpg が出力されることを確認した。タグの書き方は、公開されている OGP の一般的な書式に基づく(ogp.me と各サービスの仕様は、今回は読み直していない)。デプロイ後に、実際のリンクの見え方を、各サービスで確認する必要がある(未確認)。
- 2026-12-02: Skills を整理した(src/data/skills.js、src/data/icons.js)。Terraform が「HCL (Terraform)」と「Terraform」で重複していたので、Tools の Terraform にまとめた。本人の指示で、作品で使った Kotlin、MCP、ESP32、BLE、OAuth 2.1 を追加した(3枠の構成は、そのまま)。OAuth 2.1 は Simple Icons に無いので、鍵の形の一般的な図形で代用した(ロゴではない)。2026-10-17 の「自分で書いていない技術は載せない」の方針は維持し、Blender、FastAPI、Nginx は載せていない。確認: lint・テスト(25)・ビルド通過、鍵のアイコンの形を画像で確認。サイト上の表示(並びや折り返し)は、まだ見ていない。
- 2026-12-03: Actions の「Node.js 20 は廃止予定で、Node.js 24 で動かしている」警告に対応した(.github/workflows/deploy.yml)。checkout v4.2.2→v7.0.1、setup-node v4.4.0→v7.2.0、configure-pages v5.0.0→v6.0.0、upload-pages-artifact v3.0.1→v5.0.0、deploy-pages v4.0.5→v5.0.1(どれも、いつもどおりコミットの SHA で固定)。出典: GitHub の告知(2025-09-19、確認日 2026-12-03)と、各アクションの action.yml(runs.using が node24 であることを確認)。確認: タグと SHA の対応を照合。実際の動作(警告が消えて、build / deploy / deploy-aws が成功するか)は、push 後の Actions で確認する。
