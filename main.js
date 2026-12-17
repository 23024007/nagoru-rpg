// Renderの公開バックエンドURL（ローカル環境と本番環境を自動判別）
const API_BASE_URL = (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
    ? "http://127.0.0.1:5000"
    : "https://nagoru-backend.onrender.com";

let isGpsMode = false;

const canvas = document.getElementById('map-canvas');
const ctx = canvas.getContext('2d');

// キャンバス解像度を1024x750に統一
canvas.width = 1024;
canvas.height = 750;

// 1. エリア定義
const AREAS_DATA = {
    meio_north: {
        id: "meio_north", name: "名桜・為又エリア",
        desc: "名桜大学から県道84号沿いに南下する学園・グルメエリア！",
        x: 340, y: 180, unlocked: true, entrySpotId: "meio",
        bgCandidates: ["area_meio.png", "area_meio.PNG", "area_meio.jpg", "images/area_meio.png"],
        defaultCamera: { x: 0, y: 0, zoom: 1.0 }
    },
    downtown: {
        id: "downtown", name: "市街地・21世紀の森エリア",
        desc: "名護湾の海岸線から中心街・名護城公園まで広がるメインエリア！",
        x: 520, y: 420, unlocked: false, entrySpotId: "park_21st",
        bgCandidates: ["area_downtown.png", "area_downtown.PNG", "area_downtown.jpg", "images/area_downtown.png"],
        defaultCamera: { x: 0, y: 0, zoom: 1.0 }
    },
    yanbaru_east: {
        id: "yanbaru_east", name: "やんばる・東海岸エリア",
        desc: "ネオパーク・なごアグリパークから我部祖河食堂本店、東海岸の名店を巡るエリア！",
        x: 750, y: 280, unlocked: false, entrySpotId: "neopark",
        bgCandidates: ["area_yanbaru.png", "area_yanbaru.PNG", "area_yanbaru.jpg", "images/area_yanbaru.png"],
        defaultCamera: { x: 0, y: 0, zoom: 1.0 }
    }
};

// 2. スポットデータ（添付資料のGoogleマップ位置関係・道路ルートに準拠）
const SPOTS_DATA = {
    // ==========================================
    // 【1. 名桜・為又エリア】(北東→南西へ県道84号沿いに配置)
    // ==========================================
    // ==========================================
    // 【1. 名桜・為又エリア】(イラスト内の各施設位置に正確に配置)
    // ==========================================
    meio: {
        id: "meio", areaId: "meio_north", name: "名桜大学（拠点）", cat: "大学",
        desc: "冒険のスタート地点！為又の高台にある公立大学キャンパス。",
        x: 345, y: 195, unlocked: true, visited: true, cleared: false,
        adjacentSpots: ["pineapple_park"],
        character: {
            name: "名桜サクラ", avatar: "🎓",
            intro: "「ようこそ名桜大学へ！まずは県道84号を南へ下って為又エリアを探検しよう！」",
            quiz: {
                question: "【もんだい】名桜大学が開学したのは西暦何年でしょう？",
                options: ["1994年", "2005年", "2015年"],
                answerIndex: 0,
                hint: "💡 ヒント：1990年代半ば、平和の創造を掲げて開学したよ！"
            }
        }
    },
    pineapple_park: {
        id: "pineapple_park", areaId: "meio_north", name: "ナゴパイナップルパーク", cat: "遊び場",
        desc: "南国のパイナップルテーマパーク！県道84号沿いの人気スポット。",
        x: 755, y: 215, unlocked: false, visited: false, cleared: false,
        adjacentSpots: ["meio", "asahis_restaurant"],
        character: {
            name: "パインくん", avatar: "🍍",
            intro: "「ここはナゴパイナップルパーク！甘い香りに包まれながらクイズに挑戦しよう！」",
            quiz: {
                question: "【もんだい】パイナップルパーク内で乗ることができる自動運転の乗り物の名前は？",
                options: ["パイナップルカート", "パイントレイン", "パイン号"],
                answerIndex: 0,
                hint: "💡 ヒント：黄色くて可愛いカートだよ！"
            }
        }
    },
    asahis_restaurant: {
        id: "asahis_restaurant", areaId: "meio_north", name: "朝日レストラン", cat: "飲食店",
        desc: "パイナップルパークのすぐ南にある、絶品ステーキが味わえる名護の老舗名店！",
        x: 590, y: 375, unlocked: false, visited: false, cleared: false,
        adjacentSpots: ["pineapple_park", "ganaha_yakiniku"],
        character: {
            name: "マスター・アサヒ", avatar: "🥩",
            intro: "「名護で長年愛される鉄板焼きステーキの旨味を味わってね！」",
            quiz: {
                question: "【もんだい】沖縄で飲み会（お酒）の後に食べる名物文化といえば何？",
                options: ["〆のラーメン", "〆のステーキ", "〆の沖縄そば"],
                answerIndex: 1,
                hint: "💡 ヒント：夜遅くに熱々の肉をガツンと食べるのが沖縄流！"
            }
        }
    },
    ganaha_yakiniku: {
        id: "ganaha_yakiniku", areaId: "meio_north", name: "焼肉乃我那覇 本店", cat: "居酒屋",
        desc: "県道84号をさらに南下した宮里にある、やんばる島豚あぐーの直営焼肉店！",
        x: 715, y: 575, unlocked: false, visited: false, cleared: false,
        adjacentSpots: ["asahis_restaurant"],
        character: {
            name: "ガナハ店長", avatar: "🐖",
            intro: "「お肉屋さん直営だからこそ味わえる、新鮮なやんばる島豚あぐーを堪能してね！」",
            quiz: {
                question: "【もんだい】沖縄のブランド豚「あぐー」の毛の色は何色でしょう？",
                options: ["白髪（白豚）", "黒毛（黒豚）", "茶毛（茶豚）"],
                answerIndex: 1,
                hint: "💡 ヒント：黒い毛並みが特徴の琉球在来豚だよ！"
            }
        }
    },

    // ==========================================
    // 【2. 市街地・21世紀の森エリア】(北西の宇茂佐海岸〜中心街〜東の名護城公園)
    // ==========================================
   // ==========================================
    // 【2. 市街地・21世紀の森エリア】
    // ==========================================
   // ==========================================
    // 【2. 市街地・21世紀の森エリア】(21世紀の森公園の施設も含め海側・山側と枠線に完全準拠)
    // ==========================================
    park_21st: {
        id: "park_21st", areaId: "downtown", name: "21世紀の森公園", cat: "遊び場",
        desc: "海沿いにドームや野球場、サッカー場、美しいビーチが広がる市民の憩いの場。",
        x: 380, y: 445, unlocked: true, visited: true, cleared: false,
        adjacentSpots: ["yukino", "miyazato_soba", "nago_port"],
        character: {
            name: "うみんちゅ翔", avatar: "🏖️",
            intro: "「21世紀の森ビーチやスタジアムを巡ろう！ここから名護の市街地へ出発だ！」",
            quiz: {
                question: "【もんだい】21世紀の森公園で春に春季キャンプを行うプロ野球チームは？",
                options: ["読売ジャイアンツ", "北海道日本ハムファイターズ", "阪神タイガース"],
                answerIndex: 1,
                hint: "💡 ヒント：タピックスタジアム名護（エナジックスタジアム名護）を拠点にするチームだよ！"
            }
        }
    },
    yukino: {
        id: "yukino", areaId: "downtown", name: "ゆきの", cat: "居酒屋",
        desc: "21世紀の森公園の北西（道路の山側）、宮里にある地元で長年愛される和食・居酒屋の名店！",
        x: 410, y: 175, unlocked: false, visited: false, cleared: false,
        adjacentSpots: ["park_21st", "captain_kangaroo", "miyazato_soba"],
        character: {
            name: "居酒屋大将ゆきの", avatar: "🏮",
            intro: "「刺身、とんかつ、寿司から沖縄料理まで何でも揃っているよ！」",
            quiz: {
                question: "【もんだい】名護市で生まれた有名なビールブランドは？",
                options: ["アサヒビール", "オリオンビール", "サッポロビール"],
                answerIndex: 1,
                hint: "💡 ヒント：名護市に大きな工場（ハッピーパーク）がある県民ビール！"
            }
        }
    },
    captain_kangaroo: {
        id: "captain_kangaroo", areaId: "downtown", name: "キャプテンカンガルー（タコス）", cat: "飲食店",
        desc: "国道449号を北西へ進んだ宇茂佐の海側（道路の左下側）にある大人気タコス専門店！",
        x: 195, y: 295, unlocked: false, visited: false, cleared: false,
        adjacentSpots: ["yukino"],
        character: {
            name: "キャプテン・ルー", avatar: "🌮",
            intro: "「海風を感じながら、名護店の絶品タコス＆タコライスを召し上がれ！」",
            quiz: {
                question: "【もんだい】名護市宇茂佐にある「キャプテンカンガルー」の名物料理は何でしょう？",
                options: ["タコス", "ハンバーガー", "沖縄そば"],
                answerIndex: 0,
                hint: "💡 ヒント：ハンバーガーは本部町のお店！名護店はパリッと香ばしいメキシコ料理が看板だよ！"
            }
        }
    },
    miyazato_soba: {
        id: "miyazato_soba", areaId: "downtown", name: "宮里そば", cat: "飲食店",
        desc: "21世紀の森公園の東側・国道58号の山側にある老舗沖縄そば店！",
        x: 685, y: 415, unlocked: false, visited: false, cleared: false,
        adjacentSpots: ["park_21st", "yukino", "nago_port"],
        character: {
            name: "宮里おばぁ", avatar: "👵",
            intro: "「いらっしゃい！昆布が乗った沖縄そばと、トーストも人気なんだよ。」",
            quiz: {
                question: "【もんだい】宮里そばで「沖縄そば」と並ぶ隠れた名物メニューは？",
                options: ["スパゲティ", "カレーライス", "トースト"],
                answerIndex: 2,
                hint: "💡 ヒント：そば屋さんなのにサクサクのパンにバターが塗られた一品！"
            }
        }
    },
    nago_port: {
        id: "nago_port", areaId: "downtown", name: "名護漁港食堂", cat: "飲食店",
        desc: "21世紀の森から海岸沿い（海側）を南東へ進んだ名護漁港直送の海鮮食堂！",
        x: 565, y: 585, unlocked: false, visited: false, cleared: false,
        adjacentSpots: ["park_21st", "miyazato_soba", "higashi_shokudo"],
        character: {
            name: "海人ハルキ", avatar: "🐟",
            intro: "「名護漁港で水揚げされた新鮮な海鮮丼と沖縄天ぷらは最高だぞ！」",
            quiz: {
                question: "【もんだい】沖縄の天ぷらの特徴として正しいものはどれ？",
                options: ["衣が分厚く味付き", "塩だけで食べる", "つゆに浸してふやかす"],
                answerIndex: 0,
                hint: "💡 ヒント：おやつ感覚でそのまま食べられるモチモチフリッター風！"
            }
        }
    },
    higashi_shokudo: {
        id: "higashi_shokudo", areaId: "downtown", name: "ひがし食堂", cat: "飲食店",
        desc: "名護漁港から大東の市街地（道路の山側）へ入った場所にあるレトロ食堂＆ぜんざいの名店！",
        x: 895, y: 505, unlocked: false, visited: false, cleared: false,
        adjacentSpots: ["nago_port", "nago_castle_park"],
        character: {
            name: "ぜんざい看板娘", avatar: "🍧",
            intro: "「あつ〜い名護の散策には、ふわふわ氷のミルクぜんざいが一番よ！」",
            quiz: {
                question: "【もんだい】沖縄で「ぜんざい」といえばどんな食べ物？",
                options: ["温かい小豆粥", "冷たいかき氷乗せぜんざい", "冷やし汁粉"],
                answerIndex: 1,
                hint: "💡 ヒント：黒糖で煮た金時豆の上に、山盛りの氷が乗っているよ！"
            }
        }
    },
    nago_castle_park: {
        id: "nago_castle_park", areaId: "downtown", name: "名護城公園", cat: "遊び場",
        desc: "市街地の東側、名護岳の麓に広がる桜と絶景ハイキングの名所！",
        x: 885, y: 225, unlocked: false, visited: false, cleared: false,
        adjacentSpots: ["higashi_shokudo"],
        character: {
            name: "名護グスクの精", avatar: "🌸",
            intro: "「市街地と名護湾を一望できる展望スポットよ！初春にはカンヒザクラが咲き誇るの。」",
            quiz: {
                question: "【もんだい】名護城公園で咲く、日本一早咲きと言われる桜の種類は？",
                options: ["ソメイヨシノ", "カンヒザクラ（寒緋桜）", "八重桜"],
                answerIndex: 1,
                hint: "💡 ヒント：濃いピンク色が特徴的な、釣鐘状に咲く桜だよ！"
            }
        }
    },

    // ==========================================
    // 【3. やんばる・東海岸エリア】(ネオパーク・アグリパーク・我部祖河本店・イオン・満味・守礼)
    // ==========================================
    neopark: {
        id: "neopark", areaId: "yanbaru_east", name: "ネオパークオキナワ", cat: "遊び場",
        desc: "広大な自然の中で鳥や動物たちとふれあえる動植物公園！",
        x: 420, y: 330, unlocked: true, visited: true, cleared: false,
        adjacentSpots: ["nago_agri_park", "aeon_namco", "manmi"],
        character: {
            name: "フラミンゴ先輩", avatar: "🦩",
            intro: "「フライングケージの中で鳥たちが自由に飛んでいる姿を見ていってね！」",
            quiz: {
                question: "【もんだい】ネオパークオキナワの中を走っている昔の鉄道を模した乗り物は？",
                options: ["沖縄軽便鉄道", "やんばるモノレール", "ネオ蒸気機関車"],
                answerIndex: 0,
                hint: "💡 ヒント：かつて沖縄を走っていた実在の鉄道（ケイビン）がモデルだよ！"
            }
        }
    },
    nago_agri_park: {
        id: "nago_agri_park", areaId: "yanbaru_east", name: "なごアグリパーク", cat: "遊び場",
        desc: "ネオパークオキナワのすぐ東隣にある、やんばるの農と食のテーマパーク！",
        x: 545, y: 295, unlocked: false, visited: false, cleared: false,
        adjacentSpots: ["neopark", "gabusoka_soba"],
        character: {
            name: "アグリおじさん", avatar: "👨‍🌾",
            intro: "「ネオパークのお隣！採れたてのやんばる野菜とハーブを楽しんでいってね！」",
            quiz: {
                question: "【もんだい】「アグリ」という言葉は何を意味しているでしょう？",
                options: ["アグリカルチャー（農業）", "アグレッシブ（積極的）", "アグリゲート（集まる）"],
                answerIndex: 0,
                hint: "💡 ヒント：やんばるの畑や農業に由来しているよ！"
            }
        }
    },
    gabusoka_soba: {
        id: "gabusoka_soba", areaId: "yanbaru_east", name: "我部祖河食堂 本店", cat: "飲食店",
        desc: "さらに北東へ進んだ我部祖河にある、元祖ソーキそば発祥の本店！",
        x: 735, y: 175, unlocked: false, visited: false, cleared: false,
        adjacentSpots: ["nago_agri_park"],
        character: {
            name: "ソーキおやじ", avatar: "🍜",
            intro: "「ここが元祖ソーキそばの本店だ！秘伝の出汁と軟骨ソーキを味わっていきなさい！」",
            quiz: {
                question: "【もんだい】「ソーキ」とは豚のどの部位のことでしょう？",
                options: ["三枚肉（バラ）", "アバラ肉（スペアリブ）", "テビチ（豚足）"],
                answerIndex: 1,
                hint: "💡 ヒント：骨のまわりのお肉が柔らかくて美味しい部位だよ！"
            }
        }
    },
    aeon_namco: {
        id: "aeon_namco", areaId: "yanbaru_east", name: "モーリーファンタジー名護店", cat: "遊び場",
        desc: "ネオパークから国道58号側（南西）へ下ったイオン名護店内の人気スポット！",
        x: 255, y: 475, unlocked: false, visited: false, cleared: false,
        adjacentSpots: ["neopark"],
        character: {
            name: "モーリーくん", avatar: "🎮",
            intro: "「イオン名護店でお買い物とゲームを楽しんだら、東海岸のグルメへ向かおう！」",
            quiz: {
                question: "【もんだい】イオン名護店のすぐ近くを走る沖縄の大動脈の国道は何号線？",
                options: ["国道58号線", "国道330号線", "国道329号線"],
                answerIndex: 0,
                hint: "💡 ヒント：沖縄本島を南北に縦断するメインストリートだよ！"
            }
        }
    },
    manmi: {
        id: "manmi", areaId: "yanbaru_east", name: "島豚七輪焼 満味", cat: "居酒屋",
        desc: "国道58号を東へ進んだ伊差川エリアにある、古民家風のやんばる島豚七輪焼の名店！",
        x: 685, y: 525, unlocked: false, visited: false, cleared: false,
        adjacentSpots: ["neopark", "shokudo_shurei"],
        character: {
            name: "七輪の達人", avatar: "🔥",
            intro: "「古民家の座敷で、やんばる島豚の希少部位を七輪でじっくり焼き上げよう！」",
            quiz: {
                question: "【もんだい】沖縄の豚肉文化を表す有名なことわざ『豚は〇〇以外全部食べる』の〇〇とは？",
                options: ["しっぽ", "鳴き声", "毛"],
                answerIndex: 1,
                hint: "💡 ヒント：音や声以外、命の恵みをすべて感謝していただくという意味だよ！"
            }
        }
    },
    shokudo_shurei: {
        id: "shokudo_shurei", areaId: "yanbaru_east", name: "食堂 守礼", cat: "飲食店",
        desc: "満味のすぐ北東、国道58号沿いにある地元客で賑わう老舗ローカル食堂！",
        x: 825, y: 425, unlocked: false, visited: false, cleared: false,
        adjacentSpots: ["manmi"],
        character: {
            name: "シュレイおばぁ", avatar: "🍲",
            intro: "「お腹いっぱい食べて、やんばる・東海岸の冒険を締めくくってね！」",
            quiz: {
                question: "【もんだい】沖縄の食堂で「ちゃんぷるー」と一緒に並ぶ定番メニュー「ちゃんぽん」の上に載っているのは？",
                options: ["中華麺", "野菜炒めの卵とじ", "トンカツ"],
                answerIndex: 1,
                hint: "💡 ヒント：沖縄のちゃんぽんは「麺」ではなく「ご飯」の上に乗っているよ！"
            }
        }
    }
};

// 3. 状態管理
let currentMode = "world";
let currentAreaId = null;

let camera = { x: 0, y: 0, zoom: 1.0 };
let isDragging = false;
let hasMovedDuringDrag = false;
let dragStartMouse = { x: 0, y: 0 };
let startDragCamera = { x: 0, y: 0 };

let playerPos = { x: SPOTS_DATA.meio.x, y: SPOTS_DATA.meio.y };
let currentSpotId = "meio";
let selectedSpot = null;
let isMoving = false;
let movePath = [];
let currentPathIndex = 0;

let mapBgImage = new Image();
let isImageLoaded = false;

// 候補リストを順番に試し、見つからなければフォールバック＆ログ通知する画像ローダー
function loadMapImageFromList(candidateList, index = 0) {
    if (!candidateList || index >= candidateList.length) {
        const fallback = new Image();
        fallback.onload = () => {
            mapBgImage = fallback;
            isImageLoaded = true;
        };
        fallback.src = 'map_background.png';

        const log = document.getElementById('log-message');
        if (log && candidateList && candidateList[0] !== 'map_background.png') {
            log.innerText = `▼ ⚠️ 画像「${candidateList[0]}」を frontend フォルダに保存すると専用マップに切り替わります！`;
        }
        return;
    }

    const path = candidateList[index];
    const img = new Image();
    img.onload = () => {
        mapBgImage = img;
        isImageLoaded = true;
    };
    img.onerror = () => {
        loadMapImageFromList(candidateList, index + 1);
    };
    img.src = `${path}?v=${Date.now()}`;
}

loadMapImageFromList(['map_background.png']);

function clampCamera() {
    const minZoom = 1.0;
    if (camera.zoom < minZoom) camera.zoom = minZoom;

    const maxOffsetX = 0;
    const minOffsetX = canvas.width - 1024 * camera.zoom;
    const maxOffsetY = 0;
    const minOffsetY = canvas.height - 750 * camera.zoom;

    camera.x = Math.min(maxOffsetX, Math.max(minOffsetX, camera.x));
    camera.y = Math.min(maxOffsetY, Math.max(minOffsetY, camera.y));
}

function updateQuestTracker() {
    const allSpots = Object.values(SPOTS_DATA);
    const clearedSpots = allSpots.filter(s => s.cleared);
    const clearEl = document.getElementById('clear-count');
    const totalEl = document.getElementById('total-count');
    if (clearEl && totalEl) {
        clearEl.innerText = clearedSpots.length;
        totalEl.innerText = allSpots.length;
    }
}

function drawFallbackRpgTerrain() {
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(0, 0, 1024, 750);

    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(0, 260);
    ctx.quadraticCurveTo(220, 420, 420, 750);
    ctx.lineTo(0, 750);
    ctx.closePath();
    ctx.fill();
}

// 4. マップ描画メインループ
function drawMap() {
    clampCamera();
    ctx.save();
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.translate(camera.x, camera.y);
    ctx.scale(camera.zoom, camera.zoom);

    if (isImageLoaded) {
        ctx.drawImage(mapBgImage, 0, 0, 1024, 750);
    } else {
        drawFallbackRpgTerrain();
    }

    if (currentMode === "world") {
        drawWorldMap();
    } else {
        drawAreaMap();
    }

    ctx.restore();
    requestAnimationFrame(drawMap);
}

function drawWorldMap() {
    Object.values(AREAS_DATA).forEach(area => {
        ctx.beginPath();
        ctx.arc(area.x, area.y, 32, 0, Math.PI * 2);
        
        ctx.fillStyle = area.unlocked ? '#0284c7' : '#64748b';
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = area.unlocked ? '#ffd93d' : '#cbd5e1';
        ctx.stroke();

        ctx.font = '24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(area.unlocked ? "🏰" : "🔒", area.x, area.y);

        ctx.font = 'bold 16px "DotGothic16", sans-serif';
        const textWidth = ctx.measureText(area.name).width;
        ctx.fillStyle = 'rgba(24, 35, 70, 0.92)';
        ctx.fillRect(area.x - textWidth / 2 - 10, area.y + 38, textWidth + 20, 26);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.strokeRect(area.x - textWidth / 2 - 10, area.y + 38, textWidth + 20, 26);

        ctx.fillStyle = area.unlocked ? '#ffd93d' : '#cbd5e1';
        ctx.fillText(area.name, area.x, area.y + 51);
    });
}

function drawAreaMap() {
    drawRoads();

    Object.values(SPOTS_DATA).forEach(spot => {
        if (spot.areaId !== currentAreaId) return;

        ctx.beginPath();
        ctx.arc(spot.x, spot.y, 19, 0, Math.PI * 2);

        if (spot.cleared) {
            ctx.fillStyle = '#eab308';
        } else if (spot.visited) {
            ctx.fillStyle = '#22c55e';
        } else if (spot.unlocked) {
            ctx.fillStyle = '#3b82f6';
        } else {
            ctx.fillStyle = '#64748b';
        }
        ctx.fill();
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = spot.id === selectedSpot?.id ? '#ffd93d' : '#ffffff';
        ctx.stroke();

        ctx.font = '15px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        let icon = "🔒";
        if (spot.cleared) icon = "⭐";
        else if (spot.visited) icon = "✅";
        else if (spot.unlocked) icon = "📍";
        ctx.fillText(icon, spot.x, spot.y);

        ctx.font = 'bold 13px "DotGothic16", sans-serif';
        const textWidth = ctx.measureText(spot.name).width;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
        ctx.fillRect(spot.x - textWidth / 2 - 6, spot.y + 22, textWidth + 12, 20);
        ctx.strokeStyle = spot.id === selectedSpot?.id ? '#ffd93d' : '#94a3b8';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(spot.x - textWidth / 2 - 6, spot.y + 22, textWidth + 12, 20);

        ctx.fillStyle = spot.id === selectedSpot?.id ? '#ffd93d' : '#ffffff';
        ctx.fillText(spot.name, spot.x, spot.y + 32);
    });

    if (SPOTS_DATA[currentSpotId]?.areaId === currentAreaId) {
        updatePlayerPosition();
        ctx.font = '28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText("🚶‍♂️", playerPos.x, playerPos.y - 16);
    }
}

function drawRoads() {
    ctx.lineWidth = 3.5;
    ctx.setLineDash([6, 6]);
    let drawnPairs = new Set();

    Object.values(SPOTS_DATA).forEach(spot => {
        if (spot.areaId !== currentAreaId) return;

        spot.adjacentSpots.forEach(adjId => {
            let targetSpot = SPOTS_DATA[adjId];
            if (!targetSpot || targetSpot.areaId !== currentAreaId) return;

            let pairKey = [spot.id, adjId].sort().join('-');
            if (!drawnPairs.has(pairKey)) {
                drawnPairs.add(pairKey);

                if (spot.unlocked && targetSpot.unlocked) {
                    ctx.strokeStyle = '#ffd93d';
                } else {
                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
                }

                ctx.beginPath();
                ctx.moveTo(spot.x, spot.y);
                ctx.lineTo(targetSpot.x, targetSpot.y);
                ctx.stroke();
            }
        });
    });
    ctx.setLineDash([]);
}

// 未クリアのスポットは「中継地点」として通り抜けできない最短ルート探索
function findShortestPath(startId, targetId) {
    let distances = {};
    let previous = {};
    let unvisited = new Set();

    Object.values(SPOTS_DATA).forEach(s => {
        if (s.areaId !== currentAreaId) return;
        if (s.id === startId || s.id === targetId || s.cleared) {
            if (s.unlocked) {
                distances[s.id] = Infinity;
                previous[s.id] = null;
                unvisited.add(s.id);
            }
        }
    });

    if (!unvisited.has(startId) || !unvisited.has(targetId)) return null;
    distances[startId] = 0;

    while (unvisited.size > 0) {
        let currentId = null;
        let minDist = Infinity;
        unvisited.forEach(id => {
            if (distances[id] < minDist) {
                minDist = distances[id];
                currentId = id;
            }
        });

        if (currentId === null || currentId === targetId) break;
        unvisited.delete(currentId);

        const currSpot = SPOTS_DATA[currentId];
        currSpot.adjacentSpots.forEach(neighborId => {
            if (!unvisited.has(neighborId)) return;
            const neighbor = SPOTS_DATA[neighborId];
            const edgeWeight = Math.hypot(neighbor.x - currSpot.x, neighbor.y - currSpot.y);
            const alt = distances[currentId] + edgeWeight;
            if (alt < distances[neighborId]) {
                distances[neighborId] = alt;
                previous[neighborId] = currentId;
            }
        });
    }

    let path = [];
    let curr = targetId;
    while (curr !== null) {
        path.unshift(SPOTS_DATA[curr]);
        curr = previous[curr];
    }

    return path.length > 1 ? path : null;
}

function updatePlayerPosition() {
    if (!isMoving || movePath.length === 0) return;

    let targetNode = movePath[currentPathIndex];
    const dx = targetNode.x - playerPos.x;
    const dy = targetNode.y - playerPos.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    const speed = 7;

    if (dist > speed) {
        playerPos.x += (dx / dist) * speed;
        playerPos.y += (dy / dist) * speed;
    } else {
        playerPos.x = targetNode.x;
        playerPos.y = targetNode.y;
        
        currentPathIndex++;
        if (currentPathIndex >= movePath.length) {
            isMoving = false;
            onPlayerArrived();
        }
    }
}

function onPlayerArrived() {
    currentSpotId = selectedSpot.id;
    selectedSpot.visited = true;

    const log = document.getElementById('log-message');
    log.innerText = `▼ ${selectedSpot.name} に とうちゃくした！クイズに ちょうせんしよう！`;

    showCharacterQuizUI(selectedSpot);
    renderNodes();
}

function showCharacterQuizUI(spot) {
    const quizBox = document.getElementById('quiz-box');
    
    if (!spot || !spot.character || spot.id !== currentSpotId) {
        quizBox.style.display = "none";
        return;
    }

    quizBox.style.display = "block";

    const char = spot.character;
    document.getElementById('char-avatar').innerText = char.avatar;
    document.getElementById('char-name').innerText = char.name;
    document.getElementById('char-status').innerText = spot.cleared ? "⭐ クリア済み" : "🔒 クイズ挑戦中";
    document.getElementById('char-message').innerText = spot.cleared ? `「${spot.name}のクイズ正解おめでとう！すっかり仲良しだね！」` : char.intro;

    const questionText = document.getElementById('quiz-question');
    const buttonsContainer = document.getElementById('quiz-buttons');

    questionText.innerText = char.quiz.question;
    buttonsContainer.innerHTML = "";

    char.quiz.options.forEach((optText, index) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-btn';
        btn.innerHTML = `<span class="cursor-icon">👉</span> ${index + 1}. ${optText}`;

        if (spot.cleared) {
            btn.disabled = true;
            btn.style.opacity = "0.6";
        } else {
            btn.addEventListener('click', () => handleQuizAnswer(spot, index));
        }

        buttonsContainer.appendChild(btn);
    });
}

function handleQuizAnswer(spot, selectedIndex) {
    const char = spot.character;
    const msg = document.getElementById('char-message');
    const log = document.getElementById('log-message');

    if (selectedIndex === char.quiz.answerIndex) {
        spot.cleared = true;
        msg.innerText = `🎉「だいせいかい！みごとだね！あたらしい ルートを かいほうするよ！」`;
        log.innerText = `▼ クイズクリア！${spot.name} しゅうへんの あたらしい みちが ひらかれた！`;

        spot.adjacentSpots.forEach(adjId => {
            if (SPOTS_DATA[adjId]) {
                SPOTS_DATA[adjId].unlocked = true;
            }
        });

        updateQuestTracker();
        checkAreaClear();
        showCharacterQuizUI(spot);
        renderNodes();
        checkAllClear();
    } else {
        msg.innerText = `❌「おしい！ざんねん！…でも あきらめないで！\n${char.quiz.hint}」`;
        log.innerText = "▼ ヒントを さんこうに もういちど えらんでみよう！";
    }
}

function checkAreaClear() {
    const currentAreaSpots = Object.values(SPOTS_DATA).filter(s => s.areaId === currentAreaId);
    const isAreaCleared = currentAreaSpots.every(s => s.cleared);

    if (isAreaCleared) {
        if (currentAreaId === "meio_north" && !AREAS_DATA.downtown.unlocked) {
            AREAS_DATA.downtown.unlocked = true;
            setTimeout(() => {
                alert("🎉【名桜・為又エリア コンプリート！】\n「市街地・21世紀の森エリア」が かいほうされました！\nワールドマップへ もどって つぎの エリアへ すすみましょう！");
            }, 300);
        } else if (currentAreaId === "downtown" && !AREAS_DATA.yanbaru_east.unlocked) {
            AREAS_DATA.yanbaru_east.unlocked = true;
            setTimeout(() => {
                alert("🎉【市街地エリア コンプリート！】\n「やんばる・東海岸エリア」が かいほうされました！\nワールドマップへ もどって つぎの エリアへ すすみましょう！");
            }, 300);
        }
    }
}

function checkAllClear() {
    const allSpots = Object.values(SPOTS_DATA);
    const clearedSpots = allSpots.filter(s => s.cleared);

    if (clearedSpots.length === allSpots.length) {
        setTimeout(() => {
            alert("🏆 【ぜんスポット コンプリート！】\nおめでとうございます！名護市の すべての クイズを クリアしました！\nあなたは りっぱな「名護マスター」です！");
        }, 500);
    }
}

function enterArea(areaId) {
    const areaInfo = AREAS_DATA[areaId];

    if (!areaInfo.unlocked) {
        alert(`🔒 「${areaInfo.name}」は まだ かいほうされていません！てまえの エリアを すべて クリアしてください！`);
        return;
    }

    currentMode = "area";
    currentAreaId = areaId;

    const entrySpot = SPOTS_DATA[areaInfo.entrySpotId];

    camera = { x: 0, y: 0, zoom: 1.0 };

    if (entrySpot) {
        currentSpotId = entrySpot.id;
        playerPos = { x: entrySpot.x, y: entrySpot.y };
        selectedSpot = entrySpot;
    }

    updateUIHeader();
    selectSpot(currentSpotId);
    loadMapImageFromList(areaInfo.bgCandidates);
}

function returnToWorldMap() {
    currentMode = "world";
    currentAreaId = null;
    selectedSpot = null;
    isMoving = false;

    loadMapImageFromList(['map_background.png']);
    camera = { x: 0, y: 0, zoom: 1.0 };

    updateUIHeader();

    document.getElementById('spot-name').innerText = "エリアを えらんでください";
    document.getElementById('spot-desc').innerText = "マップ上の 🏰 アイコンをタップして、ぼうけんする エリアを えらんでください。";
    document.getElementById('spot-actions').style.display = "none";
    document.getElementById('quiz-box').style.display = "none";
    document.getElementById('node-list').innerHTML = "";
    document.getElementById('log-message').innerText = "▼ ワールドマップに もどりました。";
}

function selectSpot(spotId) {
    if (isMoving) return;

    selectedSpot = SPOTS_DATA[spotId];
    renderNodes();

    document.getElementById('spot-name').innerText = selectedSpot.name;
    document.getElementById('spot-desc').innerText = selectedSpot.desc;
    document.getElementById('spot-actions').style.display = "block";
    document.getElementById('log-message').innerText = `▼ 「${selectedSpot.name}」を せんたくちゅう。`;

    showCharacterQuizUI(selectedSpot);
}

function updateUIHeader() {
    const mapSection = document.getElementById('map-section');
    let backBtn = document.getElementById('back-world-btn');

    if (currentMode === "area") {
        if (!backBtn) {
            backBtn = document.createElement('button');
            backBtn.id = 'back-world-btn';
            backBtn.className = 'rpg-action-btn';
            backBtn.style.marginBottom = '12px';
            backBtn.style.background = '#0284c7';
            backBtn.innerHTML = `<span class="cursor-icon">👉</span> 🗺️ ワールドマップへ もどる`;
            backBtn.addEventListener('click', returnToWorldMap);
            mapSection.insertBefore(backBtn, mapSection.children[1]);
        }
        backBtn.style.display = "flex";
    } else {
        if (backBtn) backBtn.style.display = "none";
    }
}

document.getElementById('visit-btn').addEventListener('click', () => {
    if (!selectedSpot || isMoving) return;

    if (currentSpotId === selectedSpot.id) {
        document.getElementById('log-message').innerText = "▼ すでに そのばしょに います！クイズに こたえよう！";
        return;
    }

    if (!selectedSpot.unlocked) {
        document.getElementById('log-message').innerText = `▼ 🔒【${selectedSpot.name}】は まだ かいほうされていません！ちかくの クイズに こたえよう！`;
        return;
    }

    const path = findShortestPath(currentSpotId, selectedSpot.id);

    if (path && path.length > 1) {
        movePath = path.slice(1);
        currentPathIndex = 0;
        isMoving = true;
        document.getElementById('log-message').innerText = `▼ 🚶‍♂️ ${selectedSpot.name} に むかって いどうちゅう...`;
    } else {
        document.getElementById('log-message').innerText = "▼ ⚠️ とちゅうの スポットが みクリアのため とおりぬけ できません！";
        alert("途中のスポットがまだ未クリアです！先に途中のスポットへ移動してクイズに正解してください！");
    }
});

document.getElementById('bonus-btn').addEventListener('click', () => {
    if (!selectedSpot) return;

    const log = document.getElementById('log-message');
    log.innerText = "▼ 📍 げんざいちの GPSを しゅとくちゅう...";

    if (!navigator.geolocation) {
        log.innerText = "▼ ❌ おつかいの ブラウザは GPSに たいおうしていません。";
        return;
    }

    navigator.geolocation.getCurrentPosition(
        async (position) => {
            try {
                const response = await fetch(`${API_BASE_URL}/api/checkin`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        spot_id: selectedSpot.id,
                        lat: position.coords.latitude,
                        lon: position.coords.longitude
                    })
                });

                const result = await response.json();
                if (result.success) {
                    log.innerText = `▼ 🎁 【げんちとくてんGET！】${result.message}`;
                } else {
                    log.innerText = `▼ ❌ ${result.message}`;
                }
            } catch (err) {
                log.innerText = "▼ エラー: サーバーと つうしんできませんでした。";
            }
        },
        (error) => {
            log.innerText = "▼ GPSしゅとくしっぱい: " + error.message;
        }
    );
});

function renderNodes() {
    const nodeList = document.getElementById('node-list');
    nodeList.innerHTML = "";

    if (currentMode !== "area") return;

    Object.values(SPOTS_DATA).forEach(spot => {
        if (spot.areaId !== currentAreaId) return;

        const btn = document.createElement('button');
        btn.className = `node-btn ${!spot.unlocked ? 'locked' : ''} ${selectedSpot?.id === spot.id ? 'active' : ''}`;
        
        let icon = "🔒 ";
        if (spot.cleared) icon = "⭐ ";
        else if (spot.visited) icon = "✅ ";
        else if (spot.unlocked) icon = "📍 ";

        btn.innerText = `${icon}${spot.name}`;

        if (spot.unlocked) {
            btn.addEventListener('click', () => selectSpot(spot.id));
        }

        nodeList.appendChild(btn);
    });
}

// 6. ドラッグ＆ズーム＆直接タップ
canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    hasMovedDuringDrag = false;
    dragStartMouse = { x: e.clientX, y: e.clientY };
    startDragCamera = { x: e.clientX - camera.x, y: e.clientY - camera.y };
});

window.addEventListener('mousemove', (e) => {
    if (isDragging) {
        const dx = Math.abs(e.clientX - dragStartMouse.x);
        const dy = Math.abs(e.clientY - dragStartMouse.y);
        if (dx > 5 || dy > 5) {
            hasMovedDuringDrag = true;
        }
        camera.x = e.clientX - startDragCamera.x;
        camera.y = e.clientY - startDragCamera.y;
    }
});

window.addEventListener('mouseup', () => {
    isDragging = false;
});

canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const zoomFactor = 1.1;
    if (e.deltaY < 0) {
        camera.zoom = Math.min(camera.zoom * zoomFactor, 2.2);
    } else {
        camera.zoom = Math.max(camera.zoom / zoomFactor, 1.0);
    }
});

canvas.addEventListener('click', (e) => {
    if (hasMovedDuringDrag) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const canvasX = (e.clientX - rect.left) * scaleX;
    const canvasY = (e.clientY - rect.top) * scaleY;

    const worldX = (canvasX - camera.x) / camera.zoom;
    const worldY = (canvasY - camera.y) / camera.zoom;

    if (currentMode === "world") {
        let closestArea = null;
        let minDist = 75;
        Object.values(AREAS_DATA).forEach(area => {
            const dist = Math.sqrt((worldX - area.x) ** 2 + (worldY - area.y) ** 2);
            if (dist <= minDist) {
                minDist = dist;
                closestArea = area;
            }
        });
        if (closestArea) {
            enterArea(closestArea.id);
        }
    } else {
        let closestSpot = null;
        let minDist = 75;
        Object.values(SPOTS_DATA).forEach(spot => {
            if (spot.areaId !== currentAreaId) return;
            const dist = Math.sqrt((worldX - spot.x) ** 2 + (worldY - spot.y) ** 2);
            if (dist <= minDist) {
                minDist = dist;
                closestSpot = spot;
            }
        });
        if (closestSpot) {
            selectSpot(closestSpot.id);
        }
    }
});

// モード選択スタート
function startGame(gpsMode) {
    isGpsMode = gpsMode;

    const startScreen = document.getElementById('start-screen');
    const gameScreen = document.getElementById('game-screen');
    const modeBadge = document.getElementById('mode-badge');
    const bonusBtn = document.getElementById('bonus-btn');

    if (isGpsMode) {
        modeBadge.innerText = "📍 リアル周遊モード";
        modeBadge.style.background = "#ea580c";
        bonusBtn.style.display = "flex";
    } else {
        modeBadge.innerText = "🎮 バーチャル周遊モード";
        modeBadge.style.background = "#0284c7";
        bonusBtn.style.display = "none";
    }

    startScreen.classList.add('fade-out');

    setTimeout(() => {
        startScreen.classList.add('hidden');
        gameScreen.classList.remove('hidden');

        updateQuestTracker();
        returnToWorldMap();
        drawMap();
    }, 400);
}

document.getElementById('start-virtual-btn').addEventListener('click', () => startGame(false));
document.getElementById('start-real-btn').addEventListener('click', () => startGame(true));