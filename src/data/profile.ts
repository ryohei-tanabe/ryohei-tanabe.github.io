export interface PortfolioMediaSlot {
  id: string;
  label: string;
  title: string;
  caption: string;
  /** 画像やGIFを配置したら public/ 配下のパス（例: "/images/architecture.png"）を指定してください */
  src?: string;
  alt: string;
  videoUrl?: string;
  videoLabel?: string;
}

export interface AppealAxis {
  target: string;
  points: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  summary: string;
  highlights: string[];
  exitReasons?: string[];
}

export interface SkillGroup {
  category: string;
  subtitle: string;
  items: string[];
}

export interface QualificationItem {
  label: string;
  items: string[];
}

export interface CareerAxisItem {
  number: string;
  title: string;
  description: string;
}

export interface TargetEntry {
  title: string;
  description: string;
}

export interface TargetInfo {
  summary: string;
  industries: TargetEntry[];
  roles: TargetEntry[];
}

export interface WorkLocationArea {
  prefecture: string;
  cities: string;
}

export interface WorkLocationTier {
  badge: string;
  title: string;
  description: string;
  areaLabel?: string;
  areas?: string;
}

export interface WorkLocationInfo {
  premise: string;
  primary: {
    badge: string;
    title: string;
    criteria: string;
    areas: WorkLocationArea[];
  };
  secondary: WorkLocationTier[];
  note: string;
}

export const profile = {
  nameEn: 'Ryohei Tanabe',
  nameJa: '田邊 遼平',
  basicInfo: '満37歳 / 男性',
  availability: '2027年4月目安（それ以前・以降も要相談）',
  lastUpdated: '2026年12月23日',
  avatar: '/images/avatar.jpg',
  role: 'ソフトウェアエンジニア',
  tagline:
    '現場の課題を自ら拾い、自動化やソフトウェアの仕組みで解決してきた約6年の開発経験があります。1日あたり約300万人規模のシステムを壊さず改善し続けてきた設計力と、半導体微細加工の研究で培った物理・プロセスへの理解を活かし、ものづくりに貢献します。',
  links: {
    github: 'https://github.com/ryohei-tanabe',
    contact: 'https://forms.gle/qWBV67kwXjSjekZWA',
  },
  featuredProject: {
    name: 'process-chamber-simulator',
    repoUrl: 'https://github.com/ryohei-tanabe/process-chamber-simulator',
    summary:
      'C# / .NET 8 / WPF で作成した、プロセスチャンバ装置の制御シミュレータ。疑似チャンバ（TCPサーバ）と上位コントローラ画面（WPF）を TCP（JSON）で接続し、状態監視・コマンド制御・インターロックによる安全停止・故障注入を小さく再現しています。',
    techStack: ['C#', '.NET 8', 'WPF', 'TCP', 'JSON', 'Windows'],
    appealAxes: [
      {
        target: '主な機能・デモ内容',
        points: [
          '装置状態（Idle / Running / Stopped）、圧力・温度、レシピ工程（Heat → Depressurize）のライブ監視',
          '上位コントローラからの Start / Stop / Reset コマンド送信と Event Log 記録',
          'しきい値（圧力 0〜900 / 温度 0〜200）超過時のクライアント側インターロック（自動 Stop）',
          '疑似装置側の F キーによる圧力スパイク故障注入で異常系シナリオを再現',
        ],
      },
      {
        target: '構成・設計方針（3プロジェクト分離）',
        points: [
          'Equipment.Shared：通信メッセージの型定義と JSON 変換ヘルパー（送受信フォーマットを共通化）',
          'Equipment.HardwareSim：疑似チャンバのコンソール TCP サーバ（port 5001）',
          'Equipment.Controller.Wpf：操作・監視・しきい値インターロックを担う WPF 画面',
          '実装置の SECS/GEM（HSMS / SxFy）は意図的に省略し、コマンド・状態監視・アラーム・安全停止の概念対応を README に整理',
        ],
      },
    ] satisfies AppealAxis[],
    mediaSlots: [
      {
        id: 'architecture',
        label: 'システム構成図',
        title: 'システム構成図',
        caption:
          '正常系：Idle → Start → Heat → Depressurize → Idle ／ 異常系：Running 中に故障注入（F）→ 圧力スパイク → 自動 Stop → Stopped',
        src: '/images/architecture.png',
        alt: 'process-chamber-simulator のシステム構成図',
      },
      {
        id: 'demo-gif',
        label: '動作デモ',
        title: '動作デモ（GIF）',
        caption:
          'Connect → Start（Heat → Depressurize）→ 故障注入（F）→ インターロック自動 Stop → Reset の一連の動作（音声なし）',
        src: '/images/demo.gif',
        alt: 'process-chamber-simulator の動作デモGIF',
        videoUrl: 'https://github.com/ryohei-tanabe/process-chamber-simulator/blob/HEAD/docs/demo.mp4',
        videoLabel: '本編動画（MP4・再生／シーク可）を見る',
      },
    ] satisfies PortfolioMediaSlot[],
  },
  experiences: [
    {
      period: '2026年6月 – 現在',
      role: '育児・自己研鑽・転職活動',
      organization: '第3子誕生に伴う育児・学習・個人開発',
      summary:
        '第3子の誕生に伴う育児を優先しつつ、次のキャリアに向けた資格学習や個人開発に取り組んでいます。',
      highlights: [
        '基本情報技術者試験を取得（2026年9月）、応用情報技術者試験を受験（2026年12月・科目A合格基準点達成、結果待ち）。あわせて統計検定2級の範囲など基礎理論を学習',
        'C# / .NET 8 / WPF / TCP を用いたプロセスチャンバ制御シミュレータ（process-chamber-simulator）を設計・実装',
      ],
    },
    {
      period: '2022年8月 – 2026年5月（3年10ヶ月）',
      role: 'ソフトウェアエンジニア',
      organization: '株式会社LoiLo（教育向けSaaS「ロイロノート・スクール」）',
      summary:
        '1日あたり利用者約300万人規模の大規模教育SaaSにて、学校・自治体向け管理・運用系機能の追加・改修および画面刷新を主担当。',
      highlights: [
        '学校の先生方へのヒアリングを通じて、教務担当者が年次更新（卒業・進級・新授業の設定）に苦労している課題を把握。専用の年次更新画面の企画・設計から実装までを一貫して推進',
        'Ruby on Rails による RESTful API・業務ロジック（学校・自治体・名簿連携、権限／認証など）の設計・開発、MySQL スキーマ設計・クエリチューニング',
        '新機能追加と並行し、既存の API・権限設計を維持したまま管理画面をサーバーサイド描画から TypeScript / React へ段階的にリプレイス。画面の UI デザイン検討や単体・UI テスト整備により、操作性向上とデグレード防止を両立',
        '手作業だった翻訳データのやり取り・反映を見直し、Crowdin の導入と GitHub Actions による CI/CD 自動化を構築して多言語化運用の負荷・ミスを削減',
        'Docker / AWS（ECS, S3, RDS）/ Terraform を前提とした本番運用・リリース対応やコードレビューを通じて長期運用プロダクトの品質を維持',
      ],
      exitReasons: [
        '国内向けSaaSでの開発経験を活かし、自身の研究背景ともつながる「グローバルに競争力を持つ製品・ものづくり領域」へ挑戦したいため',
        'コロナ禍以降のフルリモート中心の働き方を経て、改めて対面でチームと議論しながらものづくりに取り組みたいため',
      ],
    },
    {
      period: '2020年3月 – 2022年5月（2年3ヶ月）',
      role: 'ソフトウェアエンジニア（兼 採用・スクラムマスター）',
      organization: '株式会社Libry（デジタル教材・学習支援SaaS）',
      summary:
        '教育系SaaSのWebアプリケーションにおいて、機能開発を要件整理〜リリース〜運用改善まで一貫して担当。開発と並行し、エンジニア採用とチーム進行も兼任。',
      highlights: [
        'PHP（Laravel）による新規 RESTful API・MySQL データ設計、JavaScript / Vue.js によるレスポンシブ UI 実装（C# / Xamarin のモバイル開発にも一部関与）',
        'エンジニア採用（母集団形成〜面談）による組織拡大（6名→18名規模）への貢献、スクラムマスターとして定例・勉強会を運営',
      ],
      exitReasons: [
        '資金調達ができず私も含め90%程度の従業員が会社都合により退職することになったため',
      ],
    },
    {
      period: '2015年4月 – 2019年11月（4年8ヶ月）',
      role: 'Webサービス法人営業・カスタマーサポート / 採用人事',
      organization: '株式会社マーケティングアプリケーションズ',
      summary:
        'マーケティングリサーチ SaaS の法人営業・導入後フォローに加え、採用人事として社内のほぼすべての新卒・中途採用業務を担当。非エンジニアとの折衝・合意形成の土台を築きました。',
      highlights: [
        '顧客課題ヒアリング〜提案・導入後トラブル対応まで一貫対応',
        '採用戦略立案・選考設計・面接など社内の採用オペレーション全般を推進',
      ],
      exitReasons: [
        'エンジニアに挑戦したかったため',
        'EdTech業界に進みたかったため',
      ],
    },
    {
      period: '2008年4月 – 2015年3月',
      role: '半導体微細加工・電子光システム研究',
      organization:
        '早稲田大学 基幹理工学部 電子光システム学科 卒 / 東京大学大学院 工学系研究科 電気系工学専攻 中退',
      summary:
        '大学・大学院で半導体微細加工の研究に従事。クリーンルームに入り、ウェハ洗浄から EB リソグラフィに至る前工程プロセスを自ら構築・実行。',
      highlights: [
        '東京大学大学院（野村研究室）：「ナノ微細加工Siの熱制御」を研究。外国人研究員が多い環境で英語での共同研究を経験',
        '早稲田大学（宇高研究室）：「GaAs基板上へのInAs量子ドット自己形成」を研究',
      ],
    },
  ] satisfies ExperienceItem[],
  skills: [
    {
      category: 'バックエンド・DB',
      subtitle: 'API設計・業務ロジック・RDBモデリング',
      items: [
        'Ruby / Ruby on Rails',
        'PHP / Laravel',
        'TypeScript / Node.js / Express',
        'SQL',
        'MySQL / MariaDB / Aurora',
        'Go（基礎）',
        'Python（基礎）',
      ],
    },
    {
      category: 'フロントエンド',
      subtitle: '管理画面刷新・コンポーネント設計・テスト',
      items: ['TypeScript', 'JavaScript', 'React', 'HTML / CSS', 'Jest'],
    },
    {
      category: '制御・デスクトップ',
      subtitle: 'プロセスチャンバ制御シミュレータ（自主制作）・デスクトップ開発',
      items: ['C#', '.NET 8', 'WPF', 'Xamarin（実務関与）'],
    },
    {
      category: 'インフラ・クラウド・CI/CD',
      subtitle: 'コンテナ・CI/CD・本番運用・監視',
      items: [
        'AWS (ECS / EC2 / RDS / S3 / IAM / Route 53 / CloudWatch)',
        'Docker / Docker Compose',
        'Git / GitHub Actions',
        'Terraform',
        'Elasticsearch / OpenSearch',
      ],
    },
  ] satisfies SkillGroup[],
  qualifications: [
    {
      label: '資格',
      items: [
        '応用情報技術者試験（2026年12月受験済み・結果待ち／科目A合格基準点達成）',
        '基本情報技術者試験（2026年9月取得）',
        '普通自動車第一種運転免許（2012年10月取得）',
      ],
    },
    {
      label: '語学',
      items: [
        '英語：技術文書・マニュアル読解、簡単な会話が可能',
        'TOEFL ITP 550（2012年取得／TOEIC換算目安 700〜800点程度）',
      ],
    },
  ] satisfies QualificationItem[],
  careerAxes: [
    {
      number: '01',
      title: '現場の声を拾い、対面で関係者を巻き込む推進力',
      description:
        '学校の先生方へのヒアリングから年次更新機能を企画・実装したように、実際のユーザーの課題を拾って形にできます。営業・採用・スクラムマスターの経験も活かし、対面で議論しながら腰を据えてものづくりに取り組みます。',
    },
    {
      number: '02',
      title: '現場の手間や属人化を、自動化の仕組みで減らす改善力',
      description:
        '手作業だった翻訳反映をCrowdinとCI/CDで自動化したように、運用上の負担やミスを仕組みで解決する改善が得意です。自動テスト・コンテナ・クラウドの知見を活かし、長期運用に耐える品質と保守性を高めます。',
    },
    {
      number: '03',
      title: '要件整理から運用まで一気通貫で、壊さず改善する力',
      description:
        '日間約300万人規模の運用中サービスで、既存のAPI・権限を維持したまま機能追加と段階的刷新を両立させてきました。仕様の裏にある運用影響まで踏まえ、要件整理から保守まで一気通貫で担います。',
    },
    {
      number: '04',
      title: 'ハードウェア・物理制約を踏まえたものづくりへの理解',
      description:
        '大学・大学院でクリーンルームに入り、ウェハ洗浄から EB リソグラフィに至る半導体前工程を自ら構築・実行しました。ソフトウェア単体ではなく、物理的な制約やプロセスの上で動くものづくりへの理解を製品・装置開発にも活かします。',
    },
  ] satisfies CareerAxisItem[],
  targetInfo: {
    summary:
      'ソフトウェア開発の実務経験と電気系工学・半導体物性の研究背景を活かし、物理制約や現場の課題を堅牢な設計・実装で解決する領域に今後貢献していきたいと考えています。',
    roles: [
      {
        title: '機器・装置の制御ソフトウェアエンジニア',
        description:
          '製造装置・産業機械の制御ソフトウェア開発（C# / .NET / WPF）、状態遷移・通信制御、UI/操作系設計',
      },
      {
        title: 'スマートファクトリー / CIM・MES エンジニア',
        description:
          '生産システム連携、装置オンライン連携、テレメトリ収集・データ基盤構築',
      },
      {
        title: 'アプリケーションエンジニア / ソフトウェアエンジニア',
        description:
          'フロントエンドからバックエンド、DB設計まで一貫したWeb・業務システムの設計・開発',
      },
      {
        title: 'ITコンサルタント / システムアーキテクト',
        description:
          '業務プロセスの整理、要件定義、技術選定およびシステム全体のグランドデザイン',
      },
    ],
    industries: [
      {
        title: '製造業・メーカー全般',
        description:
          '半導体・電子部品、産業機械・精密機器、FA・自動搬送システム、自動車部品 等',
      },
      {
        title: 'IT・コンサルティング',
        description:
          'プライムSIer、IT/DXコンサルティングファーム、エンタープライズSaaS・Webサービス',
      },
    ],
  } satisfies TargetInfo,
  workLocation: {
    premise: '滋賀県（南彦根駅周辺）に持ち家があり、家族の生活拠点は移動しない前提で活動しています。',
    primary: {
      badge: '第一希望',
      title: '自宅からの通勤圏内',
      criteria: '目安：車通勤で片道1時間以内、または南彦根駅からJRで大阪駅・岐阜駅・敦賀駅までの区間',
      areas: [
        {
          prefecture: '滋賀県',
          cities: '彦根市、長浜市、米原市、東近江市、日野町、草津市、栗東市、大津市 等',
        },
        {
          prefecture: '京都府',
          cities: '京都市、長岡京市、向日市、大山崎町 等',
        },
        {
          prefecture: '大阪府',
          cities: '大阪市、北摂エリア（高槻市・茨木市・吹田市 等）',
        },
        {
          prefecture: '岐阜県',
          cities: '岐阜市、大垣市、瑞穂市、垂井町、関ケ原町 等',
        },
        {
          prefecture: '福井県',
          cities: '敦賀市',
        },
      ],
    },
    secondary: [
      {
        badge: '条件次第で検討可能',
        title: '平日単身赴任・寮／社宅利用＋週末帰省',
        description:
          'キャリアチェンジや技術領域・待遇面での魅力が高い企業・ポジションであれば、平日は現地で単身滞在し、週末に自宅へ戻るスタイルも前向きに検討します。',
        areaLabel: '近畿・東海・北陸エリア',
        areas:
          '滋賀（高島市・甲賀市 等）、三重（四日市市・いなべ市周辺）、福井（越前市・鯖江市・福井市）、愛知（一宮市・名古屋市周辺） 等',
      },
      {
        badge: '例外的に検討可能',
        title: '首都圏・全国主要拠点（単身赴任）',
        description:
          '事業優位性・技術領域・待遇面において特に魅力が高い企業・ポジションであれば、東京都・首都圏やその他の主要拠点であっても単身赴任を前提に前向きに検討します。',
      },
    ],
    note: '※単身赴任を検討する際は、借上社宅・寮制度や赴任・帰省手当の有無、業務内容と年収水準のバランスを重視します。',
  } satisfies WorkLocationInfo,
};
