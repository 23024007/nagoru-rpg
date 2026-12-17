// ==========================================
// 名護周遊RPG 〜ナゴる。〜
// バーチャル周遊専用 完成版 (frontend/main.js)
// ==========================================

// 1. エリアデータ
const AREAS = {
    meio_north: {
        id: "meio_north",
        name: "名桜・為又エリア",
        icon: "🎓",
        desc: "冒険の拠点・名桜大学からパイナップルパークや為又の人気グルメを巡るエリア！",
        mapImage: "area_meio.jpg",
        width: 1024,
        height: 750,
        startSpotId: "meio"
    },
    downtown: {
        id: "downtown",
        name: "市街地・21世紀の森エリア",
        icon: "🏖️",
        desc: "21世紀の森公園やタコス・沖縄そば・漁港食堂・名護城公園を巡る海と街のエリア！",
        mapImage: "area_downtown.png",
        width: 1024,
        height: 750,
        startSpotId: "park_21st"
    },
    yanbaru_east: {
        id: "yanbaru_east",
        name: "やんばる・東海岸エリア",
        icon: "🦜",
        desc: "ネオパークオキナワや豊かな自然、東海岸の魅力あふれるスポットを巡るエリア！",
        mapImage: "area_yanbaru.jpg",
        width: 1024,
        height: 750,
        startSpotId: "neopark"
    }
};

// 2. スポットデータ（全3エリア）
const SPOTS = {
    // 【1. 名桜・為又エリア】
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

    // 【2. 市街地・21世紀の森エリア】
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

    // 【3. やんばる・東海岸エリア】
    neopark: {
        id: "neopark", areaId: "yanbaru_east", name: "ネオパークオキナワ", cat: "遊び場",
        desc: "広大なフライングケージで世界中の鳥や動物たちと出会える動植物公園！",
        x: 320, y: 310, unlocked: true, visited: true, cleared: false,
        adjacentSpots: ["manmi"],
        character: {
            name: "パークレンジャー", avatar: "🦜",
            intro: "「ネオパークオキナワへようこそ！沖縄の自然に近い環境で動物たちを見られるよ！」",
            quiz: {
                question: "【もんだい】ネオパークオキナワ内を走る、かつて沖縄を走っていた鉄道を再現した乗り物は？",
                options: ["沖縄軽便鉄道", "ゆいレール", "やんばるエクスプレス"],
                answerIndex: 0,
                hint: "💡 ヒント：戦前に沖縄を走っていた「ケービン」と呼ばれた鉄道だよ！"
            }
        }
    },
    manmi: {
        id: "manmi", areaId: "yanbaru_east", name: "満味", cat: "飲食店",
        desc: "やんばる島豚あぐーや新鮮なホルモンが楽しめる名護の人気焼肉店！",
        x: 680, y: 420, unlocked: false, visited: false, cleared: false,
        adjacentSpots: ["neopark"],
        character: {
            name: "満味マスター", avatar: "🔥",
            intro: "「七輪で焼くこだわりのお肉は絶品だよ！クイズに挑戦してみてね！」",
            quiz: {
                question: "【もんだい】名護市が位置する沖縄本島北部の豊かな森が広がる地域を何と呼ぶ？",
                options: ["やんばる（山原）", "ちゅらうみ", "首里"],
                answerIndex: 0,
                hint: "💡 ヒント：ヤンバルクイナでも有名な自然豊かな地域名だよ！"
            }
        }
    }
};

// 3. ゲーム状態
let currentAreaId = null;
let currentSpotId = null;
let selectedSpotId = null;
let isMoving = false;
let playerPos = { x: 0, y: 0 };

// Canvas操作用
let canvas, ctx;
let mapImg = new Image();
let mapImageLoaded = false;
let scale = 1;
let offsetX = 0;
let offsetY = 0;
let isDragging = false;
let dragMoved = false;
let dragStartX = 0;
let dragStartY = 0;

// 4. 初期化
window.addEventListener("DOMContentLoaded", () => {
    const startBtn = document.getElementById("start-btn");
    const backBtn = document.getElementById("back-to-world-btn");
    const visitBtn = document.getElementById("visit-btn");

    canvas = document.getElementById("map-canvas");
    if (canvas) {
        ctx = canvas.getContext("2d");
        setupCanvasEvents();
    }

    // ゲームスタート → メイン画面（ワールドマップ）へ
    startBtn.addEventListener("click", () => {
        document.getElementById("start-screen").classList.add("hidden");
        document.getElementById("game-screen").classList.remove("hidden");
        updateQuestTracker();
        showWorldMap();
    });

    // ワールドマップへ戻る
    backBtn.addEventListener("click", () => {
        if (isMoving) return;
        showWorldMap();
    });

    // 「この場所へ移動する」ボタン
    visitBtn.addEventListener("click", () => {
        if (!selectedSpotId) return;
        moveToSpot(selectedSpotId);
    });
});

// 5. 全体クエスト進捗更新
function updateQuestTracker() {
    const allSpots = Object.values(SPOTS);
    const clearedCount = allSpots.filter(s => s.cleared).length;
    document.getElementById("quest-tracker").textContent = `⭐ クリア: ${clearedCount} / ${allSpots.length}`;
}

function setLog(msg) {
    document.getElementById("log-message").textContent = msg;
}

// 6. ワールドマップ画面表示
function showWorldMap() {
    currentAreaId = null;
    selectedSpotId = null;

    document.getElementById("map-section-title").textContent = "🗺️ 名護全域ワールドマップ";
    document.getElementById("back-to-world-btn").classList.add("hidden");
    document.getElementById("world-map-view").classList.remove("hidden");
    document.getElementById("area-map-view").classList.add("hidden");

    document.getElementById("spot-name").textContent = "エリアを選択してください";
    document.getElementById("spot-desc").textContent = "左のワールドマップから冒険したいエリアを選んでクリックしよう！";
    document.getElementById("spot-actions").style.display = "none";
    document.getElementById("quiz-box").style.display = "none";
    setLog("どのエリアから冒険しようかな？");

    const worldView = document.getElementById("world-map-view");
    worldView.innerHTML = "";

    Object.values(AREAS).forEach(area => {
        const areaSpots = Object.values(SPOTS).filter(s => s.areaId === area.id);
        const clearedCount = areaSpots.filter(s => s.cleared).length;

        const card = document.createElement("div");
        card.className = "world-card";
        card.innerHTML = `
            <p class="world-card-title">${area.icon} ${area.name}</p>
            <p class="world-card-desc">${area.desc}</p>
            <span class="world-card-badge">クリア: ${clearedCount} / ${areaSpots.length}</span>
        `;
        card.addEventListener("click", () => enterArea(area.id));
        worldView.appendChild(card);
    });
}

// 7. エリアマップへ遷移
function enterArea(areaId) {
    const area = AREAS[areaId];
    if (!area) return;

    currentAreaId = areaId;
    currentSpotId = area.startSpotId;
    selectedSpotId = area.startSpotId;
    playerPos = { x: SPOTS[currentSpotId].x, y: SPOTS[currentSpotId].y };
    mapImageLoaded = false;

    document.getElementById("map-section-title").textContent = `${area.icon} ${area.name}`;
    document.getElementById("back-to-world-btn").classList.remove("hidden");
    document.getElementById("world-map-view").classList.add("hidden");
    document.getElementById("area-map-view").classList.remove("hidden");

    renderNodeList();
    selectSpot(currentSpotId, true);

    mapImg = new Image();
    mapImg.onload = () => {
        mapImageLoaded = true;
        fitMapToCanvas();
        draw();
    };
    mapImg.onerror = () => {
        mapImageLoaded = false;
        fitMapToCanvas();
        draw();
    };
    mapImg.src = area.mapImage;
}

// 8. スポットボタン一覧
function renderNodeList() {
    const nodeList = document.getElementById("node-list");
    nodeList.innerHTML = "";

    const areaSpots = Object.values(SPOTS).filter(s => s.areaId === currentAreaId);
    areaSpots.forEach(s => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "node-btn";
        if (!s.unlocked) btn.classList.add("locked");
        if (s.id === selectedSpotId) btn.classList.add("active");

        const icon = s.cleared ? "⭐" : s.unlocked ? "●" : "🔒";
        btn.textContent = `${icon} ${s.name}`;
        btn.addEventListener("click", () => {
            if (!s.unlocked) {
                setLog(`🔒 「${s.name}」はまだ解放されていないよ！前のスポットのクイズをクリアしよう！`);
                return;
            }
            selectSpot(s.id, false);
        });
        nodeList.appendChild(btn);
    });
}

// 9. スポット選択（右パネル更新）
function selectSpot(spotId, autoOpenQuiz) {
    const spot = SPOTS[spotId];
    if (!spot) return;

    selectedSpotId = spotId;
    renderNodeList();
    draw();

    document.getElementById("spot-name").textContent = `${spot.name}（${spot.cat}）`;
    document.getElementById("spot-desc").textContent = spot.desc;
    document.getElementById("spot-actions").style.display = "block";

    if (currentSpotId === spotId || autoOpenQuiz) {
        showQuizBox(spot);
        setLog(`📍 「${spot.name}」に到着中！クイズにチャレンジしよう！`);
    } else {
        document.getElementById("quiz-box").style.display = "none";
        setLog(`▶ 「この場所へ移動する」を押すと「${spot.name}」へ向かいます。`);
    }
}

// 10. キャラクター会話・3択クイズ表示
function showQuizBox(spot) {
    document.getElementById("quiz-box").style.display = "block";
    document.getElementById("char-avatar").textContent = spot.character.avatar;
    document.getElementById("char-name").textContent = spot.character.name;
    document.getElementById("char-status").textContent = spot.cleared ? "⭐ クリア済み" : "未クリア";
    document.getElementById("char-message").textContent = spot.character.intro;
    document.getElementById("quiz-question").textContent = spot.character.quiz.question;

    const btnContainer = document.getElementById("quiz-buttons");
    btnContainer.innerHTML = "";
    spot.character.quiz.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-btn";
        btn.innerHTML = `<span class="cursor-icon">▶</span><span>${opt}</span>`;
        btn.addEventListener("click", () => checkAnswer(spot, idx));
        btnContainer.appendChild(btn);
    });
}

function checkAnswer(spot, selectedIndex) {
    if (selectedIndex === spot.character.quiz.answerIndex) {
        spot.cleared = true;
        let unlockedNames = [];
        for (const nextId of spot.adjacentSpots || []) {
            if (SPOTS[nextId] && !SPOTS[nextId].unlocked) {
                SPOTS[nextId].unlocked = true;
                unlockedNames.push(SPOTS[nextId].name);
            }
        }
        document.getElementById("char-status").textContent = "⭐ クリア済み";
        document.getElementById("char-message").textContent =
            unlockedNames.length > 0
                ? `「大正解！『${unlockedNames.join("』『")}』への道が開かれたよ！」`
                : "「大正解！さすが名護マスターだね！」";
        setLog(`🎉 「${spot.name}」のクイズに正解しました！`);
        updateQuestTracker();
        renderNodeList();
        draw();
    } else {
        document.getElementById("char-message").textContent = `「おしい！もう一度考えてみてね！」 ${spot.character.quiz.hint}`;
        setLog(spot.character.quiz.hint);
    }
}

// 11. BFS最短ルート探索 & 🚶‍♂️移動アニメーション
function findPath(startId, targetId) {
    const queue = [[startId]];
    const visited = new Set([startId]);

    while (queue.length > 0) {
        const path = queue.shift();
        const node = path[path.length - 1];
        if (node === targetId) return path;

        const spot = SPOTS[node];
        if (!spot || !spot.adjacentSpots) continue;

        for (const nextId of spot.adjacentSpots) {
            const nextSpot = SPOTS[nextId];
            if (!nextSpot || nextSpot.areaId !== currentAreaId) continue;
            if (!nextSpot.unlocked && nextId !== targetId) continue;
            if (!visited.has(nextId)) {
                visited.add(nextId);
                queue.push([...path, nextId]);
            }
        }
    }
    return null;
}

function moveToSpot(targetId) {
    if (isMoving) return;
    const target = SPOTS[targetId];
    if (!target || !target.unlocked) return;

    if (targetId === currentSpotId) {
        showQuizBox(target);
        return;
    }

    const path = findPath(currentSpotId, targetId);
    if (!path || path.length < 2) {
        currentSpotId = targetId;
        playerPos = { x: target.x, y: target.y };
        draw();
        showQuizBox(target);
        return;
    }

    isMoving = true;
    setLog(`🚶‍♂️ 「${target.name}」へ移動中...`);
    let stepIndex = 1;

    function animateStep() {
        if (stepIndex >= path.length) {
            currentSpotId = targetId;
            target.visited = true;
            isMoving = false;
            draw();
            showQuizBox(target);
            setLog(`✨ 「${target.name}」に到着しました！`);
            return;
        }

        const from = SPOTS[path[stepIndex - 1]];
        const to = SPOTS[path[stepIndex]];
        const startTime = performance.now();
        const duration = 500;

        function frame(now) {
            const t = Math.min((now - startTime) / duration, 1);
            playerPos.x = from.x + (to.x - from.x) * t;
            playerPos.y = from.y + (to.y - from.y) * t;
            draw();

            if (t < 1) {
                requestAnimationFrame(frame);
            } else {
                stepIndex++;
                animateStep();
            }
        }
        requestAnimationFrame(frame);
    }

    animateStep();
}

// 12. Canvas描画
function fitMapToCanvas() {
    const area = AREAS[currentAreaId];
    const scaleX = canvas.width / area.width;
    const scaleY = canvas.height / area.height;
    scale = Math.min(scaleX, scaleY);
    offsetX = (canvas.width - area.width * scale) / 2;
    offsetY = (canvas.height - area.height * scale) / 2;
}

function draw() {
    if (!ctx || !canvas || !currentAreaId) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.scale(scale, scale);

    const area = AREAS[currentAreaId];
    if (mapImageLoaded) {
        ctx.drawImage(mapImg, 0, 0, area.width, area.height);
    } else {
        ctx.fillStyle = "#14532d";
        ctx.fillRect(0, 0, area.width, area.height);
        ctx.fillStyle = "#bbf7d0";
        ctx.font = "bold 20px 'DotGothic16', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`マップ画像 (${area.mapImage}) を配置すると背景が表示されます`, area.width / 2, 48);
    }

    // ルート線（黄色破線）
    const areaSpots = Object.values(SPOTS).filter(s => s.areaId === currentAreaId);
    ctx.setLineDash([8, 6]);
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(255, 217, 61, 0.9)";
    const drawnPairs = new Set();

    for (const s of areaSpots) {
        for (const adjId of s.adjacentSpots || []) {
            const adj = SPOTS[adjId];
            if (!adj || adj.areaId !== currentAreaId) continue;
            const pairKey = [s.id, adj.id].sort().join("-");
            if (drawnPairs.has(pairKey)) continue;
            drawnPairs.add(pairKey);

            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(adj.x, adj.y);
            ctx.stroke();
        }
    }
    ctx.setLineDash([]);

    // スポットピン
    for (const s of areaSpots) {
        const isSelected = s.id === selectedSpotId;
        ctx.beginPath();
        ctx.arc(s.x, s.y, isSelected ? 20 : 16, 0, Math.PI * 2);
        ctx.fillStyle = s.cleared ? "#f59e0b" : s.unlocked ? "#22c55e" : "#64748b";
        ctx.fill();
        ctx.lineWidth = isSelected ? 4 : 3;
        ctx.strokeStyle = isSelected ? "#ffd93d" : "#ffffff";
        ctx.stroke();

        ctx.font = "16px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#ffffff";
        ctx.fillText(s.cleared ? "⭐" : s.unlocked ? "●" : "🔒", s.x, s.y);

        // ラベル
        ctx.font = "bold 13px 'DotGothic16', sans-serif";
        const textWidth = ctx.measureText(s.name).width;
        ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
        ctx.fillRect(s.x - textWidth / 2 - 6, s.y + 22, textWidth + 12, 22);
        ctx.fillStyle = "#ffffff";
        ctx.fillText(s.name, s.x, s.y + 33);
    }

    // プレイヤーアイコン
    ctx.font = "30px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText("🚶‍♂️", playerPos.x, playerPos.y - 8);

    ctx.restore();
}

// 13. マウス・ホイール操作（クリック時は「選択」のみ、移動はボタンで実行）
function setupCanvasEvents() {
    canvas.addEventListener("mousedown", (e) => {
        isDragging = true;
        dragMoved = false;
        dragStartX = e.clientX - offsetX;
        dragStartY = e.clientY - offsetY;
    });

    canvas.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        const nextX = e.clientX - dragStartX;
        const nextY = e.clientY - dragStartY;
        if (Math.hypot(nextX - offsetX, nextY - offsetY) > 4) {
            dragMoved = true;
        }
        offsetX = nextX;
        offsetY = nextY;
        draw();
    });

    canvas.addEventListener("mouseup", () => { isDragging = false; });
    canvas.addEventListener("mouseleave", () => { isDragging = false; });

    canvas.addEventListener("wheel", (e) => {
        e.preventDefault();
        const zoomFactor = e.deltaY < 0 ? 1.1 : 0.9;
        scale = Math.max(0.5, Math.min(3, scale * zoomFactor));
        draw();
    }, { passive: false });

    canvas.addEventListener("click", (e) => {
        if (dragMoved || !currentAreaId) return;
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const worldX = ((e.clientX - rect.left) * scaleX - offsetX) / scale;
        const worldY = ((e.clientY - rect.top) * scaleY - offsetY) / scale;

        const areaSpots = Object.values(SPOTS).filter(s => s.areaId === currentAreaId);
        for (const s of areaSpots) {
            if (Math.hypot(worldX - s.x, worldY - s.y) <= 28) {
                if (!s.unlocked) {
                    setLog(`🔒 「${s.name}」はまだ解放されていないよ！前のスポットのクイズをクリアしよう！`);
                } else {
                    selectSpot(s.id, false);
                }
                break;
            }
        }
    });
}