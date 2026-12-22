import type { Copy } from "./copy";

/** Japanese (ja-JP). */
export const ja: Copy = {
  language: "言語",
  appearance: "表示",
  system: "システム",
  light: "ライト",
  dark: "ダーク",
  how: "使い方",
  openTips: "ヒントを開く",
  closeTips: "ヒントを閉じる",
  quickTip: "ワンポイント",
  quickTipBody:
    "弦の中央付近を鳴らし、太い弦から細い弦の順にチューニングしましょう。",
  home: "StringSense ホーム",

  badge: "無料 · 登録不要 · ブラウザで使えます",
  headlineA: "すべての弦を",
  headlineB: "自信を持って",
  confidence: "チューニング。",
  intro:
    "初心者のための、見やすく落ち着いたギターチューナー。パソコンやiPhoneのマイクで使えます。",

  guitarType: "ギターの種類",
  classical: "クラシック / アコースティック",
  electric: "エレキ",
  tuning: "チューニング",
  tuningNames: {
    Standard: "スタンダード",
    "Drop D": "ドロップD",
    "Half step down": "半音下げ",
  },

  listening: "聴き取り中",
  waiting: "弦の音を待っています",
  micOff: "マイクはオフです",
  playOpen: "開放弦を鳴らしてください",
  noPitch: "音程を検出できません",
  fromTarget: "セントずれています",
  tooLow: "低すぎ",
  inTune: "ぴったり",
  tooHigh: "高すぎ",

  startDirection: "ボタンを押して始めましょう",
  pluckDirection: "開放弦を1本鳴らしてください",
  tunedDirection: "ばっちり！この弦は合っています",
  tightenDirection: "弦を少し締めてください",
  loosenDirection: "弦を少し緩めてください",
  startDetail: "マイクで音を聴き取ります。",
  pluckDetail: "ほかの弦をミュートし、音をはっきり響かせてください。",
  tunedDetail: "次の弦へ進みましょう。",
  closeDetail: "もう少しです。ほんの少し調整してください。",
  adjustDetail: "ペグをゆっくり回して、もう一度鳴らしてください。",

  micStart: "マイクを使う",
  micStop: "聴き取りを停止",
  micDenied:
    "マイクが許可されていません。ブラウザの設定で許可して、もう一度お試しください。",
  micFailed:
    "マイクにアクセスできません。iPhoneではSafari、パソコンではChromeをお試しください。",
  electricTip:
    "エレキギターのヒント：静かな場所で、またはスマートフォンをアンプに近づけてください。",
  hearNote: "基準音を聴く",
  chooseString: "弦を選ぶと基準音を再生できます",

  yourStrings: "6本の弦",
  autoDetecting: "自動検出中",
  useAuto: "自動検出を使う",
  thickest: "いちばん太い",
  thinnest: "いちばん細い",
  string: "弦",
  ordinals: ["1弦", "2弦", "3弦", "4弦", "5弦", "6弦"],

  guideEyebrow: "はじめてのチューニング",
  guideA: "かんたん3ステップ。",
  guideB: "これだけで完了です。",
  step1Title: "マイクを許可",
  step1Text:
    "音声は端末内だけで処理されます。録音やアップロードはされません。",
  step2Title: "開放弦を1本鳴らす",
  step2Text:
    "フレットは押さえず、ほかの弦をミュートして1本だけ響かせます。",
  step3Title: "表示に従って調整",
  step3Text:
    "低ければ締め、高ければ緩めます。メーターが緑になったら完了です。",

  faqEyebrow: "チューニングの疑問",
  faqTitle: "初めてでも、きれいに合わせるための基本。",
  faqIntro:
    "アコースティック、クラシック、エレキギター向けの実用的な回答です。",
  faqs: [
    {
      question: "オンラインでギターをチューニングする方法は？",
      answer:
        "ギターとチューニングを選び、マイクを許可して、開放弦を1本ずつ鳴らします。音が低いと表示されたら弦を締め、高いと表示されたら緩め、中央が緑になったら完了です。",
    },
    {
      question: "ギターのスタンダードチューニングの音は？",
      answer: "太い6弦から細い1弦の順に、E2、A2、D3、G3、B3、E4です。",
    },
    {
      question: "エレキ、アコースティック、クラシックギターに使えますか？",
      answer:
        "はい。アコースティックとクラシックはマイクで直接音を拾えます。エレキは静かな場所で使うか、アンプの近くにマイクを置いてください。",
    },
    {
      question: "マイクの音声は録音・アップロードされますか？",
      answer:
        "いいえ。StringSenseは端末のブラウザ内で音程を解析します。ギターの音声を録音したりアップロードしたりしません。",
    },
  ],

  feedbackLabel: "ご意見・不具合報告",
  feedbackClose: "フォームを閉じる",
  feedbackEyebrow: "StringSenseをより良く",
  feedbackTitle: "改善してほしいことはありますか？",
  feedbackIntro:
    "アイデアや不具合をお知らせください。改善バックログで確認できる公開GitHub Issueとして登録します。",
  feedbackType: "報告の種類",
  feedbackSuggestion: "改善アイデア",
  feedbackBug: "不具合報告",
  feedbackSubject: "短いタイトル",
  feedbackSubjectPlaceholder: "例：オープンGチューニングを追加",
  feedbackDetails: "詳しい内容",
  feedbackDetailsPlaceholder:
    "アイデア、不具合、期待する動作を説明してください。",
  feedbackContext: "手順や追加情報",
  feedbackContextPlaceholder:
    "不具合の場合は、発生するまでの操作を教えてください。",
  feedbackPublic:
    "公開される報告です。パスワード、メールアドレス、録音、その他の個人情報は入力しないでください。確認のため、言語、ギター設定、チューニング、ページ、ブラウザ情報が含まれます。",
  feedbackSubmit: "GitHubで確認",
  feedbackViewInbox: "公開フィードバック一覧を見る",

  footer: "ギター初心者のために、一本ずつ丁寧に。",
  back: "チューナーへ戻る ↑",
};
