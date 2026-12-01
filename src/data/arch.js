// 構成図のデータ。箱は (c, r) の位置(c は横、r は縦の段)、矢印は from → to。kind: 'ext' は、ほかの領域や外部との接点(破線)、
// 'zone' は領域の箱(go を付けると、押すとその領域の図に切り替わる)。矢印の kind: 'auth' はログイン・トークンの経路。
// 矢印の text は番号だけにして、意味は notes に書く(図が細かくなりすぎないように)。

// ---- ゼミ研究(構成ドリフトの早期検知・通知手法に関する研究)---- 出典: GitHub 1qLa/aws_Terraform の feature/auth-extension ブランチ
// drafts/drift-notifier-zones.drawio(2026-11-23 版、確認日 2026-11-24)の4ページを、サイト用に描き直した。
export const driftArch = {
  tabs: [
    {
      id: 'all',
      label: '全体',
      lead: '箱を押すと、その領域の図に切り替わります。',
      diagram: {
        nodes: [
          { id: 'detect', c: 0, r: 0, kind: 'zone', go: 'detect', label: ['① 検知', '変更を見つけ、', '操作者とともに', '記録・通知'] },
          { id: 'auth', c: 2.1, r: 0, kind: 'zone', go: 'auth', label: ['② 認証', '人とシステムの', 'ログインと、', 'Gatewayの入口'] },
          { id: 'approve', c: 4.2, r: 0, kind: 'zone', go: 'approve', label: ['③ 本人確認・承認', '本人が理由を申告', '権限が上の人が承認'] },
          { id: 'investigate', c: 6.3, r: 0, kind: 'zone', go: 'investigate', label: ['④ 調査', '履歴と現在の設定を', '権限のある人が確認'] },
        ],
        edges: [
          { from: 'detect', to: 'auth', text: '通知' },
          { from: 'auth', to: 'approve', text: 'ログイン' },
          { from: 'approve', to: 'investigate', text: '台帳' },
        ],
      },
      notes: [
        '検知した変更は、台帳(DynamoDB)に残ります。申告・承認と調査は、その台帳を使います。',
      ],
    },
    {
      id: 'detect',
      label: '検知',
      diagram: {
        nodes: [
          { id: 'config', c: 0, r: 1, label: ['Config', '変更を検知'] },
          { id: 'eb', c: 1.4, r: 1, label: ['EventBridge', '絞り込み'] },
          { id: 'sns', c: 2.8, r: 1, label: ['SNS', '振り分け'] },
          { id: 'sqs', c: 4.2, r: 1, label: ['SQS', 'ためて再送に備える'] },
          { id: 'lam', c: 5.6, r: 1, label: ['Lambda', 'drift-handler'] },
          { id: 'ct', c: 5.6, r: 0, label: ['CloudTrail', '操作者を照会'] },
          { id: 'sec', c: 5.6, r: 2, label: ['Secrets Manager', 'シークレット'] },
          { id: 'cog', c: 7, r: 0, kind: 'ext', label: ['Cognito', '認証へ'] },
          { id: 'ddb', c: 7, r: 1, kind: 'ext', label: ['DynamoDB', '台帳'] },
          { id: 'gw', c: 7, r: 2, kind: 'ext', label: ['Gateway', '通知用・認証へ'] },
        ],
        edges: [
          { from: 'config', to: 'eb' },
          { from: 'eb', to: 'sns' },
          { from: 'sns', to: 'sqs' },
          { from: 'sqs', to: 'lam' },
          { from: 'lam', to: 'ct', text: '①' },
          { from: 'lam', to: 'sec', text: '②', kind: 'auth' },
          { from: 'lam', to: 'cog', text: '③', kind: 'auth' },
          { from: 'lam', to: 'ddb', text: '④' },
          { from: 'lam', to: 'gw', text: '⑤' },
        ],
      },
      notes: [
        '① 誰の変更かを、CloudTrail で照会する。',
        '② クライアントシークレットを、Secrets Manager から取得する。',
        '③ Cognito から、システム用のトークンを取得する(2LO)。',
        '④ 検知した内容と操作者を、台帳に記録する。',
        '⑤ トークン付きで、Gateway の通知Toolを呼ぶ(Slackに通知)。',
      ],
    },
    {
      id: 'auth',
      label: '認証',
      diagram: {
        nodes: [
          { id: 'api', c: 0, r: 0, kind: 'ext', label: ['API Gateway', '承認へ'] },
          { id: 'user', c: 0, r: 1, label: ['変更者・承認者', 'Slackの通知から'] },
          { id: 'cog', c: 1.4, r: 1, label: ['Cognito', 'User Pool'] },
          { id: 'dh', c: 2.8, r: 0, kind: 'ext', label: ['drift-handler', '検知から'] },
          { id: 'cc', c: 2.8, r: 2, label: ['Claude Code', '開発者'] },
          { id: 'gwn', c: 4.2, r: 0, label: ['Gateway', 'AgentCore・通知用'] },
          { id: 'gwi', c: 4.2, r: 2, label: ['Gateway', 'AgentCore・調査用'] },
          { id: 'idn', c: 5.6, r: 0, label: ['Identity', 'bot token'] },
          { id: 'slack', c: 5.6, r: 1, kind: 'ext', label: ['Slack'] },
          { id: 'inv', c: 5.6, r: 2, kind: 'ext', label: ['Lambda', 'investigate'] },
        ],
        edges: [
          { from: 'dh', to: 'cog', text: '①', kind: 'auth' },
          { from: 'dh', to: 'gwn', text: '②' },
          { from: 'gwn', to: 'idn', text: '③' },
          { from: 'gwn', to: 'slack', text: '④' },
          { from: 'user', to: 'cog', text: '⑤', kind: 'auth' },
          { from: 'user', to: 'api', text: '⑥', kind: 'auth' },
          { from: 'cc', to: 'cog', text: '⑦', kind: 'auth' },
          { from: 'cc', to: 'gwi', text: '⑧' },
          { from: 'gwi', to: 'inv', text: '⑨' },
        ],
      },
      notes: [
        '① 検知の Lambda が、Cognito から、システム用のトークンを取得する(2LO)。',
        '② そのトークン付きで、通知用 Gateway の通知Toolを呼ぶ。',
        '③ Gateway が、Slack の bot token を取得する。 ④ bot token で、Slack に通知を投稿する。',
        '⑤ 変更者・承認者が、Cognito のログイン画面でログインする(3LO)。 ⑥ ログイン後に、承認の画面・API へ戻る。',
        '⑦ 開発者が、Claude Code から Cognito にログインする(3LO)。 ⑧ 調査用 Gateway の調査Toolを呼ぶ。 ⑨ 調査の Lambda へ渡す。',
        '調査用 Gateway の入口は、leads / developers のグループの人だけ通します(グループなしは拒否)。通知用と調査用に分けているのは、システム用のトークンにはグループの情報がなく、同じ入口に条件を付けると通知が拒否されるためです。',
      ],
    },
    {
      id: 'approve',
      label: '本人確認・承認',
      diagram: {
        nodes: [
          { id: 'user', c: 0, r: 1, label: ['変更者・承認者', 'Slackの通知を見て'] },
          { id: 'cog', c: 1.4, r: 0, kind: 'ext', label: ['Cognito', 'ログイン'] },
          { id: 'api', c: 1.4, r: 1, label: ['API Gateway', 'Cognito認可'] },
          { id: 'att', c: 2.8, r: 0, label: ['Lambda', 'attest-handler'] },
          { id: 'apr', c: 2.8, r: 2, label: ['Lambda', 'approve-handler'] },
          { id: 'ddb', c: 4.2, r: 1, label: ['DynamoDB', 'drift-events'] },
        ],
        edges: [
          { from: 'user', to: 'cog', text: '①', kind: 'auth' },
          { from: 'user', to: 'api', text: '②', kind: 'auth' },
          { from: 'api', to: 'att', text: '③' },
          { from: 'api', to: 'apr', text: '④' },
          { from: 'att', to: 'ddb', text: '⑤' },
          { from: 'apr', to: 'ddb', text: '⑥' },
        ],
      },
      notes: [
        '① Cognito のログイン画面でログインする(3LO)。 ② ログイン後に戻り、トークン付きで API を呼ぶ。',
        '③ `/attest`(申告) ④ `/approve`(承認)。 ⑤ 申告の理由を、台帳に記録する。 ⑥ 承認者を、台帳に記録する。',
        '申告できる人: ログインした人が、実際に変更した人と一致するときだけ。',
        '承認できる人: 申告者より権限が高いグループの人だけ。申告者本人は承認できない。ただし、最上位のグループには上がいないため、同じ最上位の別の人も承認できる(本人は不可)。',
      ],
    },
    {
      id: 'investigate',
      label: '調査',
      diagram: {
        nodes: [
          { id: 'cc', c: 0, r: 1, label: ['Claude Code', '開発者'] },
          { id: 'cog', c: 1.4, r: 0, kind: 'ext', label: ['Cognito', 'ログイン'] },
          { id: 'gw', c: 1.4, r: 1, label: ['Gateway', 'AgentCore・調査用'] },
          { id: 'lam', c: 2.8, r: 1, label: ['Lambda', 'investigate'] },
          { id: 'ddb', c: 4.2, r: 0, label: ['DynamoDB', 'drift-events'] },
          { id: 'ec2', c: 4.2, r: 2, kind: 'ext', label: ['EC2 API', '現在のSG設定'] },
        ],
        edges: [
          { from: 'cc', to: 'cog', text: '①', kind: 'auth' },
          { from: 'cc', to: 'gw', text: '②' },
          { from: 'gw', to: 'lam', text: '③' },
          { from: 'lam', to: 'ddb', text: '④' },
          { from: 'lam', to: 'ec2', text: '⑤' },
        ],
      },
      notes: [
        '① 開発者が、Cognito にログインする(3LO)。 ② 調査Toolを呼ぶ。 ③ 調査の Lambda へ渡す。',
        '④ 台帳から、ドリフトの履歴を取得する。 ⑤ 現在のセキュリティグループの設定を、直接照会する。履歴と現在の設定を突き合わせて、回答する。',
        '入口の条件: leads / developers のグループの人だけ(グループなしは拒否)。',
      ],
    },
  ],
}

// ---- 就活作品(AuthZ Probe。リポジトリ名は mcp-authorization-checker)---- 出典: GitHub 1qLa/mcp-authorization-checker(非公開)の develop ブランチ
// architecture/mcp-authz-probe.drawio(確認日 2026-11-24)のうち、概要だけを描き直した。
// ドメイン名・アカウント・ARN などは載せない。開発中のため、設計図であることを caption に書く。
export const mcpArch = {
  caption: '設計図です。開発中のため、すべてが実装済みではありません。',
  tabs: [
    {
      id: 'all',
      label: '全体',
      lead: '箱を押すと、その領域の図に切り替わります。',
      diagram: {
        nodes: [
          { id: 'ai', c: 0, r: 0, kind: 'ext', label: ['診断対象のAI', 'MCPクライアント'] },
          { id: 'observe', c: 1.9, r: 0, kind: 'zone', go: 'observe', label: ['① 観測', 'AIからの接続を', '受けて全て記録'] },
          { id: 'judge', c: 3.9, r: 0, kind: 'zone', go: 'judge', label: ['② 判定', '記録をルールで', '確認項目ごとに合否'] },
          { id: 'admin', c: 5.9, r: 0, kind: 'zone', go: 'admin', label: ['③ 管理画面', '診断の作成と', '結果の表示'] },
        ],
        edges: [
          { from: 'ai', to: 'observe', text: 'MCP接続' },
          { from: 'observe', to: 'judge', text: '通信記録' },
          { from: 'judge', to: 'admin', text: '結果' },
        ],
      },
      notes: [
        '診断対象のAIは、こちらが作らず、AIの側から接続してもらいます。',
      ],
    },
    {
      id: 'observe',
      label: '観測',
      diagram: {
        nodes: [
          { id: 'ai', c: 0, r: 1, kind: 'ext', label: ['診断対象のAI', 'MCPクライアント'] },
          { id: 'alb', c: 1.4, r: 1, label: ['ALB', 'HTTPS'] },
          { id: 'rec', c: 2.8, r: 1, label: ['記録層', 'ミドルウェア'] },
          { id: 'mcp', c: 4.2, r: 0, label: ['MCPサーバー', '観測用・ダミーTool'] },
          { id: 'auth', c: 4.2, r: 1, label: ['認可サーバー', '自作'] },
          { id: 's3', c: 4.2, r: 2, label: ['S3', '生の通信記録'] },
        ],
        edges: [
          { from: 'ai', to: 'alb', text: '①' },
          { from: 'alb', to: 'rec', text: '②' },
          { from: 'rec', to: 'mcp', text: '③' },
          { from: 'rec', to: 'auth', text: '④' },
          { from: 'rec', to: 's3', text: '⑤' },
        ],
      },
      notes: [
        '① AIが、診断専用のURLに、MCPで接続する。 ② ALB が、ホスト名で診断を特定し、ECS Fargate 上の記録層に渡す(期限切れは拒否)。',
        '③ 観測用のMCPサーバー(公式 Python SDK、ダミーTool)へ。 ④ 認可サーバー(自作)の、OAuth の各窓口へ。',
        '⑤ 全通信を、そのまま保存する(トークンは伏せ字、KMS で暗号化)。AIがどこまで手順を進めたかが、そのまま記録に残る。',
      ],
    },
    {
      id: 'judge',
      label: '判定',
      diagram: {
        nodes: [
          { id: 's3', c: 0, r: 0, label: ['S3', '通信記録'] },
          { id: 'lam', c: 1.4, r: 0, label: ['Lambda', '判定(ルールのみ)'] },
          { id: 'ddb', c: 2.8, r: 0, label: ['DynamoDB', '合否と根拠'] },
        ],
        edges: [
          { from: 's3', to: 'lam', text: '①' },
          { from: 'lam', to: 'ddb', text: '②' },
        ],
      },
      notes: [
        '① 接続の終了を合図に、通信記録を読む。 ② MCP 仕様(2025-06-18 版)に基づくルールで、確認項目ごとの合否と根拠を保存する(AIは使わない)。',
        '合否は、○合格 / △警告 / ✕不合格 / ‐未到達 / 未検証。結果は、上書きせずに蓄積します。',
      ],
    },
    {
      id: 'admin',
      label: '管理画面',
      diagram: {
        nodes: [
          { id: 'user', c: 0, r: 1, kind: 'ext', label: ['利用者', 'ブラウザ'] },
          { id: 'cog', c: 1.4, r: 0, kind: 'ext', label: ['Cognito', 'ログイン(MFA)'] },
          { id: 'cf', c: 1.4, r: 1, label: ['CloudFront', 'S3(画面)'] },
          { id: 'api', c: 2.8, r: 1, label: ['API Gateway', 'Cognito認可'] },
          { id: 'lam', c: 4.2, r: 1, label: ['Lambda', '診断API'] },
          { id: 'ddb', c: 5.6, r: 1, label: ['DynamoDB', '診断・結果'] },
        ],
        edges: [
          { from: 'user', to: 'cf', text: '①' },
          { from: 'user', to: 'cog', text: '②', kind: 'auth' },
          { from: 'cf', to: 'api', text: '③' },
          { from: 'api', to: 'lam', text: '④' },
          { from: 'lam', to: 'ddb', text: '⑤' },
        ],
      },
      notes: [
        '① 管理画面(React の静的ファイル)を開く。 ② ログインする(MFA 必須、新規登録は無効)。',
        '③ `/api/*` を API Gateway へ。ログインのトークンを検証する。 ④ 診断の作成と、結果・比較表・証拠レポートの取得。 ⑤ 診断ID・期限と、判定結果を読み書きする。',
      ],
    },
  ],
}
