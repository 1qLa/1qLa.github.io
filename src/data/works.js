import nfcLight from '../assets/works/nfc_light.png'
import calendarEpaper from '../assets/works/calendar_epaper.png'
import lightouchDemo from '../assets/works/lightouch_demo.mp4'
import lightouchDemoPoster from '../assets/works/lightouch_demo_poster.jpg'
import lightouchUsage from '../assets/works/lightouch_usage.jpg'
import packetsTitle from '../assets/works/packets_title.jpg'
import ecoDemo from '../assets/works/eco_demo.mp4'
import ecoDemoPoster from '../assets/works/eco_demo_poster.jpg'
import { siGithub } from 'simple-icons'
import { genericPlay } from './icons'
import { driftArch, mcpArch } from './arch'

// role は [項目名, 内容] の組のリスト(開発期間・担当・状況・形態など)。内容は、各 GitHub リポジトリの README か、
// 本人から聞いたことだけを書く(推測で書かない)。分からない項目は書かない。
// tag は題名の横の小さな札(kind: 'wip' は開発中の色)。featured は、先頭に大きく出す作品。note は、強調して見せたい一言。
// リンクの icon があれば、ラベルの前にロゴを表示する。primary は、目立つ(緑の)ボタンにする。
// 発表スライドのリンクは載せない(各 GitHub リポジトリの README にある)。
// 本文(body)は、文字列なら段落、{ flow } なら構成図。文中の `…` はコード表記になる。
// media.kind: 'scene' は桃太郎の3D表示、'image' は画像、'slides' は画像・動画を切り替えて見せる(slides の各要素は kind: 'image' か 'video')。media がなければ文章だけのカード。
export const works = [
  {
    id: 'aws-drift',
    featured: true,
    title: '構成ドリフトの早期検知・通知手法に関する研究',
    stack: 'Terraform / AWS (Config, CloudTrail, EventBridge, SNS, SQS, Lambda, DynamoDB, Cognito, API Gateway, AgentCore Gateway, Secrets Manager) / Python',
    role: [
      ['形態', 'ゼミ研究'],
      ['開発期間', '2026年6月〜(後期も継続中)'],
      ['状況', '後期の拡張を開発中(検知・申告・承認・調査は、動作確認済み)'],
    ],
    // 出典: GitHub 1qLa/aws_Terraform の feature/auth-extension ブランチ(progress.md、確認日 2026-11-24)。main の README は前期の内容。
    body: [
      'Terraformは、AWSコンソールで手作業された変更(例: セキュリティグループの開放)に、次に `terraform plan` を実行するまで気づけません。このシステムは、そうした手動変更をすぐに検知してSlackに通知し、管理外の変更を早く見つけます。',
      '後期は、検知した変更を「誰が」「なぜ」まで残す形に広げています。変更は、操作したIAMユーザーとともに台帳(DynamoDB)に記録します。',
      '変更した本人は、Cognitoでログインして理由を申告します。承認は、申告者より権限が高いグループの人が行い、申告者本人は承認できません。',
      '記録した履歴と現在の設定は、AgentCore Gateway経由の調査Toolで、権限のあるグループの人が、Claude Codeから確認できます。',
    ],
    note: {
      label: 'セキュリティ上の工夫',
      text: '承認は、申告者本人にはできません。調査は、権限のあるグループの人だけが、入口で許可されます。',
    },
    arch: driftArch,
    links: [
      { label: 'GitHub', href: 'https://github.com/1qLa/aws_Terraform', icon: siGithub },
    ],
  },
  {
    id: 'mcp-authorization-checker',
    tag: { label: '開発中', kind: 'wip' },
    title: 'AuthZ Probe',
    stack: 'Python / MCP Python SDK / Starlette / Terraform / AWS (ALB, ACM, Route 53, ECR, S3, DynamoDB, KMS)',
    role: [
      ['開発期間', '2026年9月〜2027年1月(予定)'],
      ['状況', '開発中'],
    ],
    body: [
      'AIクライアントは、MCPで認証つきのサーバーにつなぐとき、OAuth 2.1 の手順を自動で進めます。ただし、手順のどこまで対応しているかはAIごとに違い、「つながらない」「つながるが安全でない」といった差が出ます。',
      'この作品は、診断用のMCPサーバーと認可サーバーにAIから接続してもらい、すべての通信を記録します。記録は、MCP仕様(2025-06-18版)に基づくルールで、AIを使わずに、確認項目ごとに合否を付けます。',
    ],
    arch: mcpArch,
    // リポジトリが非公開のため、リンクは載せない(公開したら GitHub のリンクを足す)。
  },
  {
    id: 'packets-of-long-ago',
    title: '昔々のパケットたち',
    stack: 'Vue.js 3 / Three.js / Blender',
    role: [
      ['開発期間', '約4〜5ヶ月'],
      ['担当', '企画発案、フロントエンド(3D描画・UIロジック全般)の実装'],
    ],
    media: {
      kind: 'slides',
      label: '昔々のパケットたち の3D表示と画像',
      slides: [
        { kind: 'scene', src: 'momotaro-scene', inset: true, bg: 'white', alt: 'ゲームの主人公の桃太郎が、野原を歩いている', caption: 'ゲームの3Dモデルが、ブラウザ上で動いています' },
        { kind: 'image', src: packetsTitle, alt: '昔々のパケットたちのタイトル画像。ゲームで学ぶ楽しいネットワーク', width: 1280, height: 853, inset: true, bg: 'white' },
      ],
    },
    body: [
      '桃太郎の昔話を通して、ネットワークの基礎(IPアドレス、ルータ、スイッチ)を学べる3Dの学習ゲームです。企画を考え、フロントエンド(3D描画、衝突判定、UIロジック)を実装しました。',
      '学内展示でコンセプト賞を受賞し、CEATEC 2026 でも展示しました。',
    ],
    links: [
      { label: 'Play', href: 'https://pingers.tenma.tech/', icon: genericPlay, primary: true },
      { label: 'GitHub', href: 'https://github.com/1qLa/networkgame', icon: siGithub },
    ],
  },
  {
    id: 'lightouch',
    title: 'LighTouch',
    stack: 'Kotlin (Android) / ESP32-C3 / PN532 / BLE',
    role: [
      ['開発期間', '約4〜5ヶ月'],
      ['担当', 'マイコンへの書き込み(NFC認証・BLE通信・ライト制御)'],
    ],
    media: {
      kind: 'slides',
      label: 'LighTouch の写真と動画',
      slides: [
        { kind: 'video', src: lightouchDemo, poster: lightouchDemoPoster, contain: true, bg: 'white', alt: 'LighTouch の動作。NFCタグをかざすとライトが点灯し、もう一度かざすと消灯する', caption: 'NFCタグをかざすと点灯し、もう一度かざすと消灯します' },
        { kind: 'image', src: lightouchUsage, alt: '利用イメージのイラスト。スマホをかざして、自転車のライトを点灯する', width: 1280, height: 720, contain: true, bg: 'white' },
        { kind: 'image', src: nfcLight, alt: 'LighTouchのタイトルスライド', width: 1440, height: 810, inset: true, bg: 'white' },
      ],
    },
    body: [
      '鍵のように使えるスマートライトを開発しています。登録したNFCタグをかざしたときだけ点灯する仕組みで、AndroidアプリからBLEで接続して、設定と鍵の管理を行います。',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/1qLa/nfc_light', icon: siGithub },
    ],
  },
  {
    id: 'epaper-calendar',
    title: 'E.c.o.',
    stack: 'M5Paper (C++) / Python, FastAPI / Docker, Nginx',
    role: [
      ['担当', 'C++による電子ペーパーへの描画'],
    ],
    media: {
      kind: 'slides',
      label: 'E.c.o. の動画と写真',
      slides: [
        { kind: 'video', src: ecoDemo, poster: ecoDemoPoster, contain: true, bg: 'white', alt: 'E.c.o. の操作。画面のボタンに触れて、月の表示や週の表示を切り替える', caption: '画面に触れて、月や週の表示を切り替えています' },
        { kind: 'image', src: calendarEpaper, alt: '月表示の電子ペーパーカレンダー', width: 577, height: 432, contain: true },
      ],
    },
    body: [
      'Googleカレンダーの最新の予定を表示する、M5Paper用のIoT電子ペーパーカレンダーです。サーバーが予定を画像にし、端末はETagで変更の有無を確かめて、変わっていないときは再描画を省いて電力を節約します。',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/1qLa/calendar_epaper', icon: siGithub },
    ],
  },
]
