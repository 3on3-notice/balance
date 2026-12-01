/* 밸런스 패치 가이드 문구 — 단원(chapters) 순서가 화면 순서다. 블록 형식은 프리스타일 가이드와 같다(keys · compare · facts · alert · table).
   출처: 12월 밸런스 패치 공개용 변경 시트 v3(11/23) · 상세 영상 대본 v3d(11/30). 내부 수치(공식 · % · 각도)는 쓰지 않는다. */
window.NOTICE = {
  updated: "2026-12-02",
  kr: {
    site: "밸런스 패치 가이드", ribbon: "2026/12/02 업데이트", title: "12월 밸런스 패치",
    lead: "플로터 · 경기 템포 · 3점슛이 어떻게 바뀌는지, 왜 바뀌는지 한곳에 정리했습니다.",
    stage: { kicker: "DEC 02 · 2026", title: "BALANCE UPDATE", pick: "PICK A PLAYER", back: "처음으로",
      cards: [{ id: "floater", no: "01", tag: "FLOATER", img: "img/st_basky.webp" },
              { id: "tempo", no: "02", tag: "GAME TEMPO", img: "img/st_kaji.webp" },
              { id: "three", no: "03", tag: "3-POINT SHOT", img: "img/st_ravieta.webp" }] },
    ended: "종료",
    ui: {
      search: "검색", all: "전체", unit: "", cat: {}, before: "변경 전", after: "변경 후", isNew: "신규", newOnly: "",
      was: "", replay: "", slow: "", normal: "", videoNote: "",
      prev: "이전", next: "다음", close: "닫기", none: "없음", photo: "사진 준비 중", mock: "개발 중 화면",
      noResult: "", dialog: "", tabs: "단원 메뉴", compareHint: "", statTitle: "", lv: "", useOld: "", useNew: "", statDunk: ""
    },
    chapters: [
      { id: "overview", nav: "바뀌는 점", title: "12월 밸런스 패치에서 이렇게 바뀝니다", q: "세 가지가 바뀝니다. 바뀌는 이유와 함께 확인해 보세요.",
        blocks: [
          { type: "keys", items: [
            ["플로터", "골대를 등지거나 옆으로 선 상태에서는 골대 쪽으로 돌아선 뒤 슛, 일부 캐릭터 성공률 조정"],
            ["경기 템포", "턴 시작 3 · 2 · 1 카운트 대신 READY → START"],
            ["3점슛", "수비 방해와 먼 거리 3점에서 수비의 영향이 강해짐"] ] },
          { type: "compare", eyebrow: "AT A GLANCE", label: "변경 전 vs 변경 후 한눈에 보기", head: ["구분", "변경 전", "변경 후"], rows: [
            ["골대를 등진 플로터", "등진 채로 바로 슛", "골대 쪽으로 돌아선 뒤 슛", "change"],
            ["플로터 성공률", "–", "일부 캐릭터 조정 (플로터 단원 표 참고)", "change"],
            ["턴 시작", "3 · 2 · 1 카운트", "READY → START", "up"],
            ["수비 측 이점 (3점 점프슛)", "–", "조금 더 막기 쉬워짐 (퀵 포인트 포함)", "change"],
            ["3점 라인 밖 먼 슛", "–", "멀수록 수비가 방해할 수 있는 거리가 넓어짐", "change"],
            ["2점 슛 · 슛 페이크", "–", "유지", "keep"] ] } ] },

      { id: "floater", nav: "플로터", title: "플로터는 어떻게 바뀌나요?", q: "골대를 보고 던지는 동작이 추가되고, 일부 캐릭터의 플로터 성공률이 조정됩니다.",
        blocks: [
          { type: "alert", text: "<b>개발팀 의도</b> 동작을 가려 수비가 대응할 수 없던 불편한 경험을 없앱니다.<br>블록할 수 있는 시간을 늘려, 한 가지 패턴만으로 득점하는 플레이를 견제합니다." },
          { type: "facts", label: "골대 쪽으로 돌아서는 플로터", items: [
            ["골대를 등지거나 옆으로 섰을 때", "먼저 골대 쪽으로 몸을 돌린 뒤 플로터를 던집니다."],
            ["이미 골대를 보고 있을 때", "지금과 같이 바로 던집니다."],
            ["적용 스킬", "플로터 스킬에만 적용됩니다. 하이 플로터 · 플로터 페이크의 동작은 그대로입니다."] ] },
          { type: "table", label: "캐릭터별 플로터 성공률", text: "플로터 · 플로터 페이크 성공률이 너프되는 캐릭터와 유지되는 캐릭터입니다.",
            head: ["구분", "캐릭터"],
            rows: [["너프", "캐롤리나 · 아일라 · 클로이 · 진저 · 바스키 · 안판"], ["유지", "빅독 · 로이드 · 레베카 · 노아 · 제시"]],
            note: ["바스키는 플로터 스킬 Lv.3 ~ Lv.7 에서 오르는 성공률 보너스도 작아집니다."] } ] },

      { id: "tempo", nav: "경기 템포", title: "경기 템포는 어떻게 바뀌나요?", q: "턴을 시작할 때 기다리는 시간이 짧아집니다.",
        blocks: [
          { type: "alert", text: "<b>개발팀 의도</b> 턴 시작 전 3초는 공격 측이 전략을 준비하기에 지나치게 긴 시간이라고 판단해, 준비 시간을 줄였습니다." },
          { type: "facts", label: "턴 시작", items: [
            ["카운트", "3 · 2 · 1 카운트가 없어지고, READY 다음 바로 START 로 경기가 다시 시작됩니다."],
            ["적용 모드", "모든 모드에 적용됩니다."],
            ["START 전", "START 전에도 움직일 수 있습니다. 단, START 전에는 누구도 3점 라인을 넘을 수 없습니다."] ] } ] },

      { id: "three", nav: "3점슛", title: "3점슛은 어떻게 바뀌나요?", q: "수비 방해와 먼 거리 3점에서 수비의 영향이 커집니다.",
        blocks: [
          { type: "alert", text: "<b>개발팀 의도</b> 강력한 3점슛 공격을 억제하기 위해 3점슛 수비 저항의 거리와 강도를 조정합니다.<br>도움 수비수도 이전보다 더 강하게 3점슛을 견제할 수 있습니다." },
          { type: "facts", label: "변경 사항", items: [
            ["수비 측 이점", "수비수가 블록하지 않고 앞에 있기만 해도 3점 점프슛이 조금 더 어려워집니다. 퀵 포인트 슛도 포함됩니다."],
            ["먼 거리 3점", "3점 라인 밖에서 쏘는 슛은 거리가 멀수록 수비가 방해할 수 있는 거리가 넓어집니다."] ] },
          { type: "facts", label: "유지 사항", items: [
            ["블록", "지금과 같습니다."],
            ["2점 점프슛", "지금과 같습니다. 수비 방해 거리도 변화가 없습니다."],
            ["슛 페이크", "슛 페이크 패널티는 지금과 같습니다."] ],
            note: "* 블록: 수비수가 손을 들고 뛰어올라 슛을 막는 동작입니다." } ] },

      { id: "video", nav: "영상", title: "영상으로 보기", q: "바뀌는 내용을 영상으로 확인하실 수 있습니다.",
        blocks: [
          { type: "facts", items: [
            ["사전 안내 영상", "<a href=\"https://youtu.be/J0pmgO9TkRw\" target=\"_blank\" rel=\"noopener\">December Balance Update (YouTube)</a>"],
            ["상세 영상", "패치 후 공개 예정입니다."] ] } ] }
    ]
  },
  en: {
    site: "Balance Update Guide", ribbon: "Updated Dec. 2nd, 2026", title: "December Balance Update",
    lead: "What changes for Floaters, game tempo and 3-point shots, and why.",
    stage: { kicker: "DEC 02 · 2026", title: "BALANCE UPDATE", pick: "PICK A PLAYER", back: "Back",
      cards: [{ id: "floater", no: "01", tag: "FLOATER", img: "img/st_basky.webp" },
              { id: "tempo", no: "02", tag: "GAME TEMPO", img: "img/st_kaji.webp" },
              { id: "three", no: "03", tag: "3-POINT SHOT", img: "img/st_ravieta.webp" }] },
    ended: "Ended",
    ui: {
      search: "Search", all: "All", unit: "", cat: {}, before: "Before", after: "After", isNew: "New", newOnly: "",
      was: "", replay: "", slow: "", normal: "", videoNote: "",
      prev: "Previous", next: "Next", close: "Close", none: "None", photo: "Image coming soon", mock: "In development",
      noResult: "", dialog: "", tabs: "Sections", compareHint: "", statTitle: "", lv: "", useOld: "", useNew: "", statDunk: ""
    },
    chapters: [
      { id: "overview", nav: "What's New", title: "Here's What Changes in the December Balance Update", q: "Three things are changing. Check what changes and why.",
        blocks: [
          { type: "keys", items: [
            ["Floater", "With your back or side to the rim, your player turns to the rim first, then shoots. Floater success adjusted for some characters"],
            ["Game Tempo", "No more 3-2-1 at turn start, just READY then START"],
            ["3-Point Shot", "Stronger defensive contests, including on long 3s"] ] },
          { type: "compare", eyebrow: "AT A GLANCE", label: "Before vs After", head: ["", "Before", "After"], rows: [
            ["Floater facing away", "Shoots right away", "Turns to the rim first, then shoots", "change"],
            ["Floater success rate", "–", "Adjusted for some characters (see the table in Floater)", "change"],
            ["Turn start", "3-2-1 countdown", "READY → START", "up"],
            ["Defender advantage (3-point jump shot)", "–", "A bit harder to make, includes Quick Point", "change"],
            ["Shots beyond the 3-point line", "–", "The farther the shot, the wider the contest range", "change"],
            ["2-point shots · Shot fake", "–", "No change", "keep"] ] } ] },

      { id: "floater", nav: "Floater", title: "What changes for Floaters?", q: "A new turn-to-the-rim motion, and Floater success adjusted for some characters.",
        blocks: [
          { type: "alert", text: "<b>Voice of the Devs</b> No more floaters that hide the motion and leave defenders with no answer.<br>A longer block window keeps one pattern from dominating the scoring." },
          { type: "facts", label: "Turning Floater", items: [
            ["Back or side to the rim", "Your player turns to the rim first, then the Floater goes up."],
            ["Already facing the rim", "Same as before."],
            ["Applies to", "The Floater skill only. High Floater and Floater Fake motions stay the same."] ] },
          { type: "table", label: "Floater success rate by character", text: "Characters whose Floater and Floater Fake success rate is nerfed, and characters with no change.",
            head: ["", "Characters"],
            rows: [["Nerf", "CAROLINA · AYLA · CHLOE · GINGER · BASKY · ANPAN"], ["No change", "BIG DOG · LYOID · REBECCA · NOAH · JESSIE"]],
            note: ["BASKY also gets a smaller success bonus at Floater skill Lv.3 to Lv.7."] } ] },

      { id: "tempo", nav: "Game Tempo", title: "What changes for game tempo?", q: "Less waiting at the start of each turn.",
        blocks: [
          { type: "alert", text: "<b>Voice of the Devs</b> 3 seconds gave the offense too much time to plan each turn, so the wait is now shorter." },
          { type: "facts", label: "Turn start", items: [
            ["Countdown", "No more 3-2-1. Just READY, then START, and play resumes."],
            ["Modes", "Every mode."],
            ["Before START", "You can still move before START, but no one can cross the 3-point line before START."] ] } ] },

      { id: "three", nav: "3-Point Shot", title: "What changes for 3-point shots?", q: "Defensive contests and long 3s matter more.",
        blocks: [
          { type: "alert", text: "<b>Voice of the Devs</b> To keep strong 3-point shooters in check, the 3-point contest range and strength have been adjusted.<br>Help defenders can now contest more than before." },
          { type: "facts", label: "What changes", items: [
            ["Defender advantage", "3-point jump shots will be a bit harder to make when a defender is in front, even without blocking. Includes Quick Point shots."],
            ["Long-range 3s", "For shots beyond the 3-point line, the farther the shot, the wider the contest range will be."] ] },
          { type: "facts", label: "What stays the same", items: [
            ["Block", "Same as before."],
            ["2-point jump shots", "Same as before, including the contest range."],
            ["Shot fake", "The shot fake penalty is the same."] ],
            note: "* Block: the defender jumps with hands up to stop the shot." } ] },

      { id: "video", nav: "Video", title: "Watch the video", q: "See the changes in the video.",
        blocks: [
          { type: "facts", items: [
            ["Preview video", "<a href=\"https://youtu.be/J0pmgO9TkRw\" target=\"_blank\" rel=\"noopener\">December Balance Update (YouTube)</a>"],
            ["Detailed video", "Coming after the update."] ] } ] }
    ]
  },
  jp: {
    site: "バランス調整ガイド", ribbon: "2026/12/02 アップデート", title: "12月バランス調整",
    lead: "フローター・試合のテンポ・3点シュートの変更点と、その理由をまとめました。",
    stage: { kicker: "DEC 02 · 2026", title: "BALANCE UPDATE", pick: "PICK A PLAYER", back: "トップへ",
      cards: [{ id: "floater", no: "01", tag: "FLOATER", img: "img/st_basky.webp" },
              { id: "tempo", no: "02", tag: "GAME TEMPO", img: "img/st_kaji.webp" },
              { id: "three", no: "03", tag: "3-POINT SHOT", img: "img/st_ravieta.webp" }] },
    ended: "終了",
    ui: {
      search: "検索", all: "すべて", unit: "", cat: {}, before: "変更前", after: "変更後", isNew: "新規", newOnly: "",
      was: "", replay: "", slow: "", normal: "", videoNote: "",
      prev: "前へ", next: "次へ", close: "閉じる", none: "なし", photo: "画像準備中", mock: "開発中の画面",
      noResult: "", dialog: "", tabs: "目次", compareHint: "", statTitle: "", lv: "", useOld: "", useNew: "", statDunk: ""
    },
    chapters: [
      { id: "overview", nav: "変更点", title: "12月バランス調整の変更点", q: "変更は3つです。変更の理由とあわせてご確認ください。",
        blocks: [
          { type: "keys", items: [
            ["フローター", "リングに背を向けている・横向きのときは、リングの方を向いてからシュート。一部キャラクターの成功率を調整"],
            ["試合のテンポ", "ターン開始の 3・2・1 カウントの代わりに READY → START"],
            ["3点シュート", "守備妨害と遠い3点シュートへの守備の影響が強くなります"] ] },
          { type: "compare", eyebrow: "AT A GLANCE", label: "変更前・変更後", head: ["", "変更前", "変更後"], rows: [
            ["リングに背を向けたフローター", "そのままシュート", "リングの方を向いてからシュート", "change"],
            ["フローター成功率", "–", "一部キャラクターを調整（「フローター」の表を参照）", "change"],
            ["ターン開始", "3・2・1 カウント", "READY → START", "up"],
            ["守備側の有利（3点ジャンプシュート）", "–", "少し決まりにくくなる（クイックポイントを含む）", "change"],
            ["3点ラインの外の遠いシュート", "–", "遠いほど守備が妨害できる距離が広がる", "change"],
            ["2点シュート・シュートフェイク", "–", "維持", "keep"] ] } ] },

      { id: "floater", nav: "フローター", title: "フローターはどう変わりますか？", q: "リングの方を向いてから投げる動作が加わり、一部キャラクターのフローター成功率が調整されます。",
        blocks: [
          { type: "alert", text: "<b>開発チームの意図</b> 動作を隠してディフェンスが対応できない、ストレスのある状況をなくします。<br>ブロックできる時間を長くし、ひとつのパターンだけで得点するプレイを抑えます。" },
          { type: "facts", label: "リングの方を向くフローター", items: [
            ["背中・横向きのとき", "まずリングの方を向いてからフローターを投げます。"],
            ["リングを向いているとき", "これまでどおりです。"],
            ["対象スキル", "フロータースキルのみです。ハイフローター・フローターフェイクの動作は変わりません。"] ] },
          { type: "table", label: "キャラクター別のフローター成功率", text: "フローター・フローターフェイクの成功率がナーフされるキャラクターと、維持されるキャラクターです。",
            head: ["", "キャラクター"],
            rows: [["ナーフ", "カロリーナ・アイラ・クロイ・ジンジャー・バスキー・アンパン"], ["維持", "ビッグドッグ・ロイド・レベッカ・ノア・ジェシー"]],
            note: ["バスキーはフロータースキル Lv.3～Lv.7 で上がる成功率ボーナスも小さくなります。"] } ] },

      { id: "tempo", nav: "試合のテンポ", title: "試合のテンポはどう変わりますか？", q: "ターン開始の待ち時間が短くなります。",
        blocks: [
          { type: "alert", text: "<b>開発チームの意図</b> ターン開始前の3秒は、攻撃側が作戦を立てるには長すぎると判断し、準備時間を短くしました。" },
          { type: "facts", label: "ターン開始", items: [
            ["カウント", "3・2・1 カウントがなくなり、READY のあとすぐ START で試合が再開します。"],
            ["対象モード", "すべてのモードに適用されます。"],
            ["START の前", "START の前でも動けます。ただし START の前は誰も3点ラインを越えられません。"] ] } ] },

      { id: "three", nav: "3点シュート", title: "3点シュートはどう変わりますか？", q: "守備妨害と遠い3点シュートで守備の影響が大きくなります。",
        blocks: [
          { type: "alert", text: "<b>開発チームの意図</b> 強力な3点シュートを抑えるため、3点シュートへの守備の影響範囲と強さを調整します。<br>ヘルプディフェンスも以前より強く3点シュートをけん制できます。" },
          { type: "facts", label: "変わること", items: [
            ["守備側の有利", "ディフェンスがブロックせず正面にいるだけでも、3点ジャンプシュートが少し決まりにくくなります。クイックポイントのシュートも含まれます。"],
            ["遠い3点シュート", "3点ラインの外から打つシュートは、遠いほど守備が妨害できる距離が広がります。"] ] },
          { type: "facts", label: "変わらないこと", items: [
            ["ブロック", "これまでどおりです。"],
            ["2点ジャンプシュート", "これまでどおりです。守備の妨害距離も変わりません。"],
            ["シュートフェイク", "シュートフェイクのペナルティはこれまでどおりです。"] ],
            note: "* ブロック：ディフェンスが手を上げてジャンプし、シュートを防ぐ動作です。" } ] },

      { id: "video", nav: "動画", title: "動画で見る", q: "変更点を動画でご確認いただけます。",
        blocks: [
          { type: "facts", items: [
            ["事前案内動画", "<a href=\"https://youtu.be/J0pmgO9TkRw\" target=\"_blank\" rel=\"noopener\">December Balance Update (YouTube)</a>"],
            ["詳細動画", "アップデート後に公開予定です。"] ] } ] }
    ]
  }
};
