var SCENE_SAMPLES = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // 遊戲原始碼/scene/samples.js
  var samples_exports = {};
  __export(samples_exports, {
    SAMPLES: () => SAMPLES
  });
  var SAMPLES = [
    { cat: "現代建築", subject: "自然科學・生活科技", brief: { name: "台北 101 怎麼抗風", bg: "強風吹來的台北信義區，站在 101 樓下和樓上各看一次", goal: "能說出高樓靠外形和阻尼器減少晃動", p1: "樓下抬頭看外牆轉角", p2: "高樓層看阻尼器", p3: "", task: "找出大樓抗風的兩個設計，說明少了其中一個會怎樣", style: "石膏模型感、陰天有風" }, spec: {
      title: "風吹不倒的 101",
      place: "台北市信義區",
      intro: "颱風快來了。你受邀檢查這棟五百公尺高的大樓。",
      question: "強風吹來時，101 靠什麼讓大樓不容易晃？",
      sky: "overcast",
      ground: "concrete",
      objects: [{ k: "tower101", id: "101", x: 0, z: -12, h: 46, w: 10, d: 10 }, { k: "building", id: "裙樓", x: 11, z: -13, w: 10, h: 7, d: 12, c: "#b9c4bd" }, { k: "building", x: -21, z: -16, w: 9, h: 15, d: 9, c: "#d9cfbd" }, { k: "building", x: -23, z: 2, w: 8, h: 10, d: 9, c: "#c6cfd3" }, { k: "building", x: 25, z: -20, w: 9, h: 19, d: 9, c: "#d3c7b4" }, { k: "building", x: 27, z: 4, w: 8, h: 11, d: 10, c: "#c9d0c4" }, { k: "road", x: 0, z: 13, w: 7, d: 70, r: 90, style: "asphalt" }, { k: "car", x: -8, z: 14.5, r: 90, c: "#d9a441" }, { k: "bus", x: 22, z: 11.5, r: -90 }, { k: "tree", row: [7, 7, 0], x: -22, z: 19, w: 3, h: 4.5, d: 3 }, { k: "crowd", n: 9, x: -5, z: 4, w: 8, d: 3 }, { k: "plaza", id: "展示臺", x: 14, z: 3, w: 10, d: 8 }, { k: "column", x: 11, z: 1, row: [2, 6, 0], h: 6.5, w: 0.5, d: 0.5, c: "#4b5a5c" }, { k: "box", id: "樓板", x: 14, y: 6.5, z: 1.5, w: 8, h: 0.4, d: 4, c: "#8d9a99" }, { k: "cylinder", x: 13, y: 4.6, z: 1.5, w: 0.09, d: 0.09, h: 1.9, c: "#33393a", row: [2, 2, 0] }, { k: "ball", id: "阻尼器", x: 14, y: 1.3, z: 1.5, w: 3.6, h: 3.6, d: 3.6, c: "#d5a63f" }, { k: "sign", x: 18.4, z: 3.5, text: "阻尼器\n放大模型", r: -15 }, { k: "building", x: -39, z: -34, w: 12, h: 24, d: 11, c: "#c9c3b5" }, { k: "building", x: -20, z: -50, w: 13, h: 18, d: 10, c: "#d6cbb8" }, { k: "building", x: 5, z: -54, w: 12, h: 26, d: 11, c: "#bfc8ca" }, { k: "building", x: 29, z: -47, w: 12, h: 21, d: 12, c: "#cfc6b4" }, { k: "building", x: 47, z: -29, w: 11, h: 27, d: 12, c: "#c3cbc4" }, { k: "building", x: 53, z: -4, w: 11, h: 16, d: 12, c: "#d8cdb9" }, { k: "building", x: -53, z: -10, w: 11, h: 19, d: 12, c: "#c4ccce" }, { k: "building", x: -52, z: 14, w: 10, h: 13, d: 11, c: "#d5ccbc" }, { k: "cloud", x: -26, y: 34, z: -46 }, { k: "cloud", x: 30, y: 40, z: -50 }],
      points: [{ name: "街道上抬頭看", x: -10, z: 8, look: "101", find: "拍下大樓外牆的轉角", clue: "大樓一節一節往外張開，每八層一節。四個轉角都往內缺兩格，像鋸齒一樣。風吹到這裡會被切碎，不會整片推著大樓走。", type: "看到的" }, { name: "展示臺", x: 13, z: 10.5, look: "阻尼器", find: "拍下吊在半空的金色大球", clue: "真正的這顆球重 660 公噸，直徑 5.5 公尺，用鋼索吊在 87 到 92 樓之間。大樓往左晃時，球會慢半拍，把大樓往回拉。", type: "資料" }],
      claims: [{ text: "外形先把風打散，剩下的晃動再由阻尼器拉回來。", right: true }, { text: "因為大樓夠重，所以完全不會晃。", why: "再重的高樓都會晃。看看金色大球的照片，它就是為了「晃的時候」準備的。" }, { text: "只要有那顆大球，外形長什麼樣子都沒差。", why: "再看一次街道上拍的外牆。轉角如果是平整的直角，風的推力會大得多。" }],
      needs: [1, 2],
      explain: "鋸齒狀的轉角讓風不容易形成同步的渦流，推力變小；剩下的晃動，由慢半拍擺動的阻尼器吸收。兩個設計一個在外、一個在內，少了哪個，住在裡面的人都會更不舒服。",
      source: "台北 101 觀景台「風阻尼器」介紹；J. A. Jabin, K. P. Ghimire〈Dynamic Loading Solutions in Taipei 101〉，STRUCTURE 雜誌（2026）"
    } },
    { cat: "古代文明", subject: "歷史・地理", brief: { name: "尼羅河氾濫與古埃及村落", bg: "氾濫剛退去的尼羅河岸，河邊是農田，村子蓋在高地上", goal: "能用環境證據說明古埃及人怎麼和氾濫共處", p1: "河邊的田", p2: "高地上的村子", p3: "", task: "找出村子和田的位置差別，推論古埃及人怎麼看待每年的氾濫", style: "暖色的沙與泥、黃昏" }, spec: {
      title: "洪水退去之後",
      place: "古埃及　尼羅河谷",
      intro: "河水淹了好幾個月，這幾天終於退了。村裡的人沒有哭，反而忙著下田。",
      question: "尼羅河每年都淹水，古埃及人為什麼不搬走？",
      sky: "sunset",
      ground: "sand",
      objects: [{ k: "river", id: "尼羅河", x: -17, z: 0, w: 14, d: 120 }, { k: "field", id: "黑土田", x: -3, z: 5, w: 10, d: 14, c: "#6f9440" }, { k: "field", x: -3, z: -10, w: 10, d: 12, c: "#7fa048" }, { k: "hill", id: "高地", x: 18, z: -2, w: 28, h: 3.2, d: 26, c: "#d8b77e" }, { k: "mudhouse", id: "村屋", x: 14, z: -5, on: "高地", w: 5, d: 4.5, h: 3.2 }, { k: "mudhouse", x: 20, z: -8, on: "高地", w: 5, d: 5, r: 12 }, { k: "mudhouse", id: "村口的屋子", x: 19, z: 2, on: "高地", w: 6, d: 4.5, r: -8 }, { k: "jar", n: 4, x: 14.5, z: 2.5, on: "高地" }, { k: "person", x: 12.5, z: 0.5, on: "高地", r: -70, c: "#efe6d2" }, { k: "stele", id: "水位刻度", x: 8.3, z: 6, w: 1.6, h: 3.2, text: "水位", c: "#c9a878", r: -40 }, { k: "palm", x: -9, z: 13, row: [3, 1, -11] }, { k: "ox", x: -2, z: 9, r: 25 }, { k: "person", x: -0.5, z: 8.2, c: "#efe6d2", r: 200 }, { k: "boat", x: -13, z: 8, r: 80 }, { k: "pyramid", x: 38, z: -52, w: 26, d: 26, h: 17 }, { k: "pyramid", x: 12, z: -64, w: 20, d: 20, h: 13 }, { k: "bird", x: -14, y: 9, z: -8, n: 7 }],
      points: [{ name: "河邊的田", x: 3, z: 15, look: "黑土田", find: "拍下剛退水的田", clue: "田裡鋪了一層又黑又軟的泥，是河水從上游帶來的。隔壁沒淹到水的地方，只有黃沙。", type: "看到的" }, { name: "村口", x: 9, z: 12, look: "村口的屋子", find: "拍下村子蓋在哪裡", clue: "房子全都蓋在高起來的地方，牆腳是乾的。路旁還立著刻度，記錄每年水淹到多高。", type: "看到的" }],
      claims: [{ text: "氾濫會帶來肥沃的泥土，他們把田留在低處、把家搬到高處。", right: true }, { text: "他們不知道河水會淹，所以每年都嚇一跳。", why: "再看村口的照片：房子都蓋在高處，還有人記錄水位。他們早就知道水會來。" }, { text: "因為整條河只有這裡沒有淹水。", why: "看看河邊那張照片。田裡的黑泥，就是淹水留下來的。" }],
      needs: [1, 2],
      explain: "每年夏天到秋天，尼羅河上漲，退去後留下黑色的淤泥，等於替田施一次肥。古埃及人把低處留給農作物，把家蓋在高地，還用刻度記錄水位，預估那一年的收成。",
      source: "國中歷史、地理課本「古埃及文明」單元；場景配置為教學示意"
    } },
    { cat: "世界遺跡", subject: "地理・地球科學", brief: { name: "馬丘比丘的梯田", bg: "安地斯山脊上的馬丘比丘，剛下過大雨", goal: "能說明梯田怎麼幫助排水、保護山坡", p1: "梯田石牆前", p2: "梯田的剖面", p3: "", task: "找出梯田表面和裡面各有什麼，推論這座城為什麼沒被雨沖垮", style: "晨霧、石頭與綠地" }, spec: {
      title: "雨水去了哪裡",
      place: "秘魯　馬丘比丘",
      intro: "這裡一年大約下 1,900 毫米的雨，山坡又陡。五百多年過去，城還在。",
      question: "下這麼多雨，馬丘比丘為什麼沒有被沖下山？",
      sky: "mist",
      ground: "grass",
      objects: [{ k: "mountain", x: -6, z: -48, w: 34, h: 36, d: 26, c: "#5f7f5a" }, { k: "mountain", x: 34, z: -52, w: 46, h: 24, d: 30, c: "#71907b" }, { k: "mountain", x: -46, z: -40, w: 40, h: 22, d: 30, c: "#7b9684" }, { k: "terrace", id: "梯田", x: -7, z: -4, w: 26, h: 9, d: 18, n: 6, c: "#86a957" }, { k: "ruin", x: -13, z: -14, w: 12, h: 3.5, d: 3, c: "#b9b2a0", y: 7.5 }, { k: "hut", x: -2, z: -11, y: 9, w: 5, h: 4.5, d: 4.5 }, { k: "stairs", x: 8, z: -4, w: 3, h: 9, d: 18, c: "#bdb5a3" }, { k: "horse", x: 4, z: 9, r: 40, c: "#e6d8c0", w: 1.7, h: 1.8 }, { k: "plaza", x: 18, z: 5, w: 9, d: 7, c: "#b7ad97" }, { k: "box", id: "石塊層", x: 18, z: 3, w: 6, h: 1.3, d: 2.6, c: "#8b8576" }, { k: "box", id: "砂礫層", x: 18, y: 1.3, z: 3, w: 6, h: 1.1, d: 2.6, c: "#c9b184" }, { k: "box", id: "表土層", x: 18, y: 2.4, z: 3, w: 6, h: 0.8, d: 2.6, c: "#5b4330" }, { k: "bush", x: 16.5, y: 3.2, z: 3, row: [3, 1.5, 0], w: 1.2, h: 0.7, d: 1 }, { k: "arrow", x: 22.3, z: 3.6, y: 1, dir: "down", w: 2.6, h: 0.7, d: 0.7, c: "#3d8fb8" }, { k: "sign", x: 23.5, z: 5.5, text: "梯田剖面", r: -20 }, { k: "rock", scatter: [10, 40, 7], x: 0, z: 19 }, { k: "cloud", x: -18, y: 13, z: -26 }, { k: "cloud", x: 16, y: 17, z: -34 }],
      points: [{ name: "梯田石牆前", x: -10, z: 13, look: "梯田", find: "拍下一層一層的石牆", clue: "陡坡被切成一階一階的平臺，每一階都有石牆擋著。雨水流到平臺就慢下來，不會一路衝到底。", type: "看到的" }, { name: "剖開的梯田", x: 16, z: 12, look: "砂礫層", find: "拍下泥土下面有什麼", clue: "表土下面是砂礫，最底下是大石塊。水會從縫隙往下滲，不會把泥土泡成泥漿。考古工程團隊實際開挖後看到的。", type: "資料" }],
      claims: [{ text: "石牆讓水慢下來，牆內的石礫讓水排得出去，山坡就不容易滑動。", right: true }, { text: "山頂的石頭很硬，雨水滲不進去，所以沒事。", why: "看看剖面那張照片。水是滲得進去的，重點是它也排得出去。" }, { text: "梯田只是用來種菜，和下雨沒有關係。", why: "再看石牆和剖面兩張照片：如果只是要種菜，不需要在土底下鋪砂礫和大石塊。" }],
      needs: [1, 2],
      explain: "印加人把看不見的地方也蓋好了。石牆固定坡面、減慢水流，牆後的表土、砂礫、石塊由細到粗，讓雨水往下排走。蓋城花的力氣，有很大一部分藏在地底下。",
      source: "Wright & Valencia Zegarra《Machu Picchu: A Civil Engineering Marvel》（ASCE Press, 2000）"
    } },
    { cat: "臺灣古蹟", subject: "歷史", brief: { name: "安平古堡（熱蘭遮城）", bg: "十七世紀的大員沙洲，荷蘭東印度公司的城堡與港口", goal: "能從位置和建材推論築城目的", p1: "城牆邊", p2: "城上看港口", p3: "", task: "看城牆和港口，推論荷蘭人為什麼選在沙洲上築城", style: "海邊晴天、紅磚" }, spec: {
      title: "沙洲上的城",
      place: "大員（今臺南安平）　1634 年",
      intro: "你搭小船在沙洲靠岸。眼前是一座剛完工的紅磚城堡。",
      question: "荷蘭人為什麼把城蓋在沙洲上？",
      sky: "day",
      ground: "sand",
      objects: [{ k: "pond", id: "台江內海", x: 0, z: 34, w: 150, d: 46, c: "#4b98a3" }, { k: "fort", id: "城堡", x: 0, z: -8, w: 24, h: 8, d: 18, c: "#b3573d" }, { k: "flowers", x: -15, z: 3, c: "#e9c65b" }, { k: "banner", x: 4, y: 8, z: -8, h: 6, c: "#d9702f", c2: "#fff" }, { k: "cannon", id: "大砲", x: 5.5, y: 4, z: -0.8, r: 0, row: [2, -11, 0] }, { k: "ship", id: "商船", x: 10, z: 25, r: 15, w: 15, h: 13 }, { k: "ship", x: -20, z: 32, r: 160, style: "junk", w: 13, h: 10 }, { k: "boat", x: -7, z: 15, r: 60 }, { k: "crate", n: 5, x: 11, z: 8 }, { k: "sack", x: 14, z: 7 }, { k: "barrel", n: 3, x: 8, z: 9.5 }, { k: "person", x: 9.5, z: 6.5, c: "#3f6076", r: 40 }, { k: "person", x: 12.5, z: 9.8, c: "#a8794a", hat: true, r: 200 }, { k: "house", x: 26, z: -10, c2: "#a9563a", w: 6 }, { k: "house", x: 33, z: -4, c2: "#a9563a", w: 5, r: 10 }, { k: "palm", scatter: [7, 60, 12], x: -4, z: -26 }, { k: "bird", x: 6, y: 12, z: 16, n: 8 }],
      points: [{ name: "城牆邊", x: -5, z: 10, look: "城堡", find: "拍下城牆的材料", clue: "牆是紅磚砌的。沙洲上沒有石頭也沒有黏土，磚塊得用船運過來。", type: "看到的" }, { name: "城上的砲位", x: 0, z: -1, on: "城堡", eye: 1.7, look: "商船", find: "從城上拍下港口", clue: "站在這裡，進出港口的每一艘船都看得到，大砲也正對著水道。", type: "看到的" }],
      claims: [{ text: "為了守住船隻進出的水道，和港口的貿易。", right: true }, { text: "因為沙洲的土壤肥沃，適合種田。", why: "看看城牆邊的照片。這裡只有沙，連磚頭都要用船運過來。" }, { text: "因為他們找不到更穩固的陸地可以蓋。", why: "再看城上拍的照片，站在這裡能控制什麼？那就是他們選這裡的原因。" }],
      needs: [1, 2],
      explain: "沙地不好蓋城，連磚都要用船運來，荷蘭東印度公司還是選了這裡。因為守住這個水道，就能掌握商船進出和轉口貿易。位置不方便，正好說明他們最在意的是什麼。",
      source: "國中歷史課本「大航海時代的臺灣」單元；熱蘭遮城 1624 年起建，1634 年完成主體"
    } },
    { cat: "自然環境", subject: "生物", brief: { name: "雨林裡的一道光", bg: "熱帶雨林的底層，旁邊有一棵剛倒下的大樹", goal: "能說明光照怎麼影響雨林底層植物的生長", p1: "密林底下", p2: "倒木旁的空地", p3: "", task: "比較兩個地方的地面，推論小樹為什麼集中在某一處", style: "潮濕、霧氣、深綠" }, spec: {
      title: "倒下的大樹",
      place: "熱帶雨林　地面層",
      intro: "抬頭幾乎看不到天空。前方卻有一塊地方特別亮。",
      question: "同一片雨林，為什麼有個地方的小樹特別多？",
      sky: "mist",
      ground: "forest",
      objects: [{ k: "tree", id: "密林", x: -14, z: -4, scatter: [13, 20, 24], w: 8, h: 15, d: 8, c: "#3f6e42" }, { k: "tree", id: "老樹", x: -13, z: 1, w: 9, h: 18, d: 9, c: "#335f3b" }, { k: "tree", x: 23, z: -13, scatter: [9, 20, 16], w: 8, h: 16, d: 8, c: "#467a48" }, { k: "tree", x: 8, z: -23, scatter: [7, 26, 8], w: 8, h: 16, d: 8, c: "#3f7345" }, { k: "fallen", id: "倒木", x: 10, z: 0, w: 15, h: 2, d: 2, r: 20 }, { k: "beam", x: 9, z: 4, w: 15, h: 26, d: 15 }, { k: "tree", id: "小樹苗", x: 9, z: 5, scatter: [22, 15, 6], w: 1.3, h: 2.4, d: 1.3, c: "#9ccf5c" }, { k: "palm", x: 13, z: 4, scatter: [6, 12, 7], w: 2.2, h: 2.2, d: 2.2, c: "#79ad4d" }, { k: "flowers", x: 6, z: 6.5, c: "#f0b352" }, { k: "fallen", id: "落葉與蕈類", x: -12, z: 7, w: 3, h: 0.5, d: 0.6, r: -30 }, { k: "rock", x: -8, z: 3, scatter: [6, 16, 10], w: 1.2, h: 0.8, d: 1 }, { k: "bird", x: 10, y: 11, z: 0, n: 4, c: "#e2573a" }, { k: "tree", id: "後面的樹", x: 0, z: -60, scatter: [26, 130, 18], w: 11, h: 18, d: 11, c: "#3b6a40" }, { k: "tree", id: "左邊的樹", x: -56, z: -4, scatter: [15, 14, 74], w: 11, h: 17, d: 11, c: "#41734a" }, { k: "tree", id: "右邊的樹", x: 56, z: -4, scatter: [15, 14, 74], w: 11, h: 17, d: 11, c: "#3f6e42" }],
      points: [{ name: "密林底下", x: -13, z: 13, look: "落葉與蕈類", find: "拍下地面長了什麼", clue: "樹冠把天空遮滿，照到地面的陽光只剩一點點。地上是落葉和蕈類，幾乎沒有小樹。", type: "看到的" }, { name: "倒木旁", x: 7, z: 14, look: "小樹苗", find: "拍下倒木旁邊的地面", clue: "大樹倒下，樹冠破了一個洞，陽光直接照到地面。種子發芽，小樹一棵擠著一棵往上長。", type: "看到的" }],
      claims: [{ text: "大樹倒下讓陽光照進來，等很久的種子和小樹才有機會長大。", right: true }, { text: "因為倒木旁邊下的雨比較多。", why: "兩個位置只差幾步路，雨量幾乎一樣。再比較兩張照片裡的光。" }, { text: "因為有人在倒木旁邊種樹。", why: "照片裡沒有人為種植的痕跡。看看兩個地方頭頂有什麼不同。" }],
      needs: [1, 2],
      explain: "雨林不缺水，底層最缺的是光。一棵大樹倒下，就在樹冠開出一個「孔隙」，光照進來，小樹搶著長高，最後又把洞補滿。森林就這樣一塊一塊地更新。",
      source: "國中生物課本「生態系」單元"
    } },
    { cat: "宇宙", subject: "地球科學", brief: { name: "月亮的形狀", bg: "太空中的太陽、地球和月球", goal: "能說明月相變化是觀看角度造成的", p1: "從地球看月球", p2: "從太空看月球", p3: "", task: "比較同一時間、兩個位置看到的月球，說明月相怎麼來", style: "深色太空、示意比例" }, spec: {
      title: "同一顆月亮",
      place: "太空（大小與距離未按比例）",
      intro: "同一個時刻，地球上的人看到細細的眉月。你可以飛到旁邊，再看一次。",
      question: "月亮的形狀，為什麼每天都不一樣？",
      sky: "space",
      ground: "none",
      objects: [{ k: "sun", id: "太陽", x: 46, y: -5, z: 0, w: 16, h: 16, d: 16 }, { k: "earth", id: "地球", x: 0, y: 0, z: 0, w: 7, h: 7, d: 7 }, { k: "orbit", x: 0, y: 3.5, z: 0, w: 31, d: 31 }, { k: "moon", id: "月球", x: 11, y: 1.7, z: 11, w: 3.6, h: 3.6, d: 3.6 }, { k: "satellite", x: -7, y: 9, z: 5, w: 3, h: 1, d: 1 }],
      points: [{ name: "地球上", x: 4.1, z: 4.1, eye: 4.4, look: "月球", find: "拍下地球人看到的月亮", clue: "從地球看過去，月球被照亮的部分大多背對著我們，只看得到邊邊一道亮光。", type: "看到的" }, { name: "月球旁邊的太空", x: 14, z: 25, eye: 10, look: "月球", find: "換個位置，再拍同一顆月亮", clue: "從旁邊看，月球面向太陽的那一半是亮的，另一半是暗的。它一直都有一半被照亮。", type: "看到的" }],
      claims: [{ text: "月球永遠有一半被照亮，它繞著地球走，我們看到的亮面就跟著改變。", right: true }, { text: "地球的影子遮住了月球。", why: "看看太空拍的照片，月球離地球的影子還很遠。地球影子遮住月球，是「月食」，不是每天的月相。" }, { text: "月球自己會發光，亮的地方每天不同。", why: "兩張照片裡，亮的那一面都朝著太陽。光是從太陽來的。" }],
      needs: [1, 2],
      explain: "兩張照片是同一顆月球、同一個時刻。被照亮的一直是朝向太陽的那一半，差別在你站在哪裡看。月球大約 29.5 天繞完一輪月相，所以形狀天天不同。",
      source: "國中地球科學課本「日地月的相對運動」單元"
    } },
    { cat: "微觀世界", subject: "生物", brief: { name: "這是什麼細胞", bg: "縮小到能走進一顆細胞裡", goal: "能用胞器當證據判斷細胞種類", p1: "細胞外面看外層", p2: "細胞裡看綠色的構造", p3: "細胞中央看細胞核", task: "收集三個證據，判斷這是動物、植物、真菌還是細菌", style: "半透明、明亮" }, spec: {
      title: "走進一顆細胞",
      place: "顯微鏡下",
      intro: "樣本的標籤掉了。你縮小身體走進去，要替它找回名字。",
      question: "這是哪一種生物的細胞？",
      sky: "micro",
      ground: "none",
      objects: [{ k: "cellwall", id: "細胞壁", x: 0, z: 0, w: 32, h: 18, d: 24, c: "#8fc06a" }, { k: "vacuole", id: "大液泡", x: 6, y: 4, z: -2, w: 15, h: 10, d: 11 }, { k: "nucleus", id: "細胞核", x: -8, y: 5, z: -3, w: 6.5, h: 6.5, d: 6.5 }, { k: "chloroplast", id: "葉綠體", x: -3, y: 3, z: 6, w: 4.6, h: 2.6, d: 2.8 }, { k: "chloroplast", x: 10, y: 1.5, z: 7, w: 4, h: 2.2, d: 2.4, r: 40 }, { k: "chloroplast", x: -11, y: 12, z: 5, w: 4, h: 2.2, d: 2.4, r: -30 }, { k: "chloroplast", x: 3, y: 14, z: 3, w: 4, h: 2.2, d: 2.4, r: 70 }, { k: "chloroplast", x: 12, y: 13, z: -6, w: 4, h: 2.2, d: 2.4 }, { k: "mitochondria", x: -12, y: 2, z: 4, r: 30 }, { k: "mitochondria", x: 1, y: 1.2, z: -8 }, { k: "er", x: -4, y: 9, z: -7, w: 6, h: 3 }, { k: "golgi", x: -1.5, y: 11.5, z: 3 }, { k: "ribosome", x: -8, y: 9, z: 4, n: 26 }],
      points: [{ name: "細胞外面", x: 6, z: 26, eye: 7, look: "細胞壁", find: "拍下最外面那一層", clue: "外層厚厚的，撐出方方的形狀，是細胞壁。植物、真菌和大多數細菌都有細胞壁，動物沒有。", type: "看到的" }, { name: "細胞中央", x: -8, z: 7.5, eye: 7.5, look: "細胞核", find: "拍下紫色的大球", clue: "遺傳物質包在細胞核裡。細菌沒有細胞核。", type: "看到的" }, { name: "綠色構造旁", x: 1.5, z: 10.5, eye: 5.5, look: "葉綠體", find: "拍下會行光合作用的構造", clue: "裡面一疊一疊的綠色構造能吸收光。真菌沒有葉綠體。", type: "看到的" }],
      claims: [{ text: "植物細胞。", right: true }, { text: "動物細胞。", why: "看看細胞外面那張照片。動物細胞沒有這一層厚厚的壁。" }, { text: "細菌。", why: "看看細胞中央那張照片。細菌的遺傳物質沒有被核膜包起來。" }, { text: "真菌（像是酵母菌）。", why: "看看綠色構造那張照片。真菌不會行光合作用。" }],
      needs: [1, 2, 3],
      explain: "細胞壁排除動物，細胞核排除細菌，葉綠體排除真菌，剩下的就是植物。只憑一個特徵還不能確定，三個證據合起來才站得住腳。",
      source: "國中生物課本「細胞的構造」單元"
    } },
    { cat: "文學世界", subject: "國文", brief: { name: "桃花源記", bg: "陶淵明〈桃花源記〉裡漁人走過的溪流、山口和村落", goal: "能引用原文句子，說明桃花源為什麼能與世隔絕", p1: "桃花林盡頭的山口", p2: "村落裡的田和人", p3: "", task: "找出兩個線索，解釋村人為什麼不知道外面換了朝代", style: "水墨淡彩、清晨" }, spec: {
      title: "忽逢桃花林",
      place: "武陵　桃花源",
      intro: "你是那位漁人。沿著溪走，忘了走多遠，兩岸突然全是桃花。",
      question: "村裡的人為什麼「不知有漢，無論魏晉」？",
      sky: "dawn",
      ground: "grass",
      objects: [{ k: "river", id: "溪", x: -10, z: 26, w: 6, d: 44, c: "#6ea9a6" }, { k: "peach", x: -17, z: 34, row: [5, 0, -7] }, { k: "peach", x: -3.5, z: 36, row: [5, 0, -7] }, { k: "boat", x: -9, z: 14, r: 80 }, { k: "cliff", x: -21, z: -3, w: 20, h: 14, d: 8, c: "#8d9385" }, { k: "cliff", x: 3, z: -3, w: 20, h: 15, d: 8, c: "#959a8b" }, { k: "cave", id: "山口", x: -9, z: -1, w: 9, h: 7.5, d: 6, c: "#8a8f82" }, { k: "mountain", x: -44, z: -16, w: 40, h: 24, d: 30, c: "#7f9688" }, { k: "mountain", x: 34, z: -8, w: 40, h: 22, d: 30, c: "#879d8c" }, { k: "mountain", x: -6, z: -72, w: 60, h: 24, d: 30, c: "#93a797" }, { k: "field", id: "良田", x: -14, z: -23, w: 15, d: 11, c: "#8bab4f" }, { k: "field", x: 5, z: -36, w: 14, d: 10, c: "#96b45a" }, { k: "hut", id: "屋舍", x: 5, z: -20, w: 6, h: 5, d: 5.5 }, { k: "hut", x: 13, z: -25, w: 5, h: 4.5, d: 5, r: 20 }, { k: "hut", x: -5, z: -38, w: 6, h: 5, d: 5 }, { k: "bamboo", x: 11, z: -16, scatter: [6, 9, 5] }, { k: "person", id: "老人與孩子", x: 0, z: -18, c: "#8f7f5f", h: 1.7, row: [2, 1.4, 0.4] }, { k: "person", x: -11, z: -20, c: "#6f7f6a", hat: true }, { k: "ox", x: -14, z: -19, r: 30 }, { k: "campfire", x: 2.5, z: -15.5, h: 0.7, w: 1 }],
      points: [{ name: "桃花林盡頭", x: -8, z: 11, look: "山口", find: "拍下那個小小的入口", clue: "「山有小口，彷彿若有光……初極狹，才通人。」入口窄到只容一個人通過，從溪上根本不會注意到。", type: "看到的" }, { name: "村子裡", x: -6, z: -10, look: "老人與孩子", find: "拍下村裡的人", clue: "「自云先世避秦時亂，率妻子邑人來此絕境，不復出焉。」田、屋、竹林都有，他們不必再出去。", type: "資料" }],
      claims: [{ text: "外人找不到入口，村人又決定不再出去，消息就傳不進來。", right: true }, { text: "官府下令封山，不准他們離開。", why: "再讀村裡那張照片的背面。「不復出焉」是誰的決定？" }, { text: "桃花源離城市太遠，走路要好幾年。", why: "漁人沿著溪就走到了。看看入口那張照片，真正擋住人的是什麼？" }],
      needs: [1, 2],
      explain: "一個是進不來，一個是不出去。陶淵明把入口寫得又小又暗，又讓村人「不復出焉」，桃花源才停在了秦代。漁人離開後「遂迷，不復得路」，也就說得通了。",
      source: "陶淵明〈桃花源記〉"
    } },
    { cat: "生活情境", subject: "英語", brief: { name: "At the Airport", bg: "機場出境大廳，要自己找到登機門", goal: "能看懂 gate、boarding、on time 等指標，並用英文說出要往哪裡走", p1: "Departure board", p2: "Direction sign", p3: "", task: "Find your flight and decide where to go", style: "明亮的室內" }, spec: {
      title: "Where Is My Gate?",
      place: "Airport Departure Hall",
      intro: "You are flying to Tokyo. Your ticket says: Flight KC 128.",
      question: "Where should you go, and do you need to hurry?",
      sky: "indoor",
      ground: "tile",
      objects: [{ k: "wall", x: 0, z: -16, w: 46, h: 9, d: 0.6, c: "#eee6d6" }, { k: "wall", x: -23, z: 0, w: 32, h: 9, d: 0.6, r: 90, c: "#e6ddca" }, { k: "screen", id: "Departure Board", x: -8, y: 3, z: -14.5, w: 11, h: 4.6, text: "10:40  TOKYO  KC 128  GATE B6\n10:55  SEOUL  KC 330  GATE A2\n11:20  HANOI  KC 215  GATE A7" }, { k: "screen", id: "Clock", x: 3, y: 4, z: -14.5, w: 4.2, h: 2.6, c: "#7a2f22", text: "NOW 10:05\nBOARDING 10:10" }, { k: "column", x: 8, z: -3, row: [2, 9, 0], w: 0.5, d: 0.5, h: 5.2, c: "#7d8a8c" }, { k: "screen", id: "Direction Sign", x: 12.5, y: 3.6, z: -3, w: 9, h: 1.7, c: "#e0a52c", text: "← GATES A1–A9    GATES B1–B9 →" }, { k: "counter", x: -14, z: -5, w: 7, c: "#c8a06a" }, { k: "person", x: -14, z: -7, c: "#2f5d73" }, { k: "person", x: -13, z: -2.5, c: "#c8623d", r: 180 }, { k: "suitcase", n: 2, x: -11.5, z: -2.5 }, { k: "chair", n: 6, x: -3, z: 0 }, { k: "chair", n: 6, x: -3, z: 3 }, { k: "person", x: 4, z: -8, c: "#5d8a6c", r: 160 }, { k: "suitcase", n: 1, x: 5, z: -8 }, { k: "crowd", n: 7, x: 18, z: -9, w: 7, d: 4 }, { k: "plane", x: 44, z: -34, r: -35, w: 30, h: 9, d: 32 }, { k: "glassbox", id: "玻璃牆", x: 23.2, z: 0, w: 0.4, h: 8, d: 32 }, { k: "box", id: "天花板的梁", x: 0, z: -13, y: 9, w: 46, h: 0.5, d: 0.7, c: "#d6cbb5", row: [4, 0, 9] }, { k: "shelf", x: -21, z: 5, r: 90 }, { k: "bush", x: 7, z: 1.5, w: 1.6, h: 1.5, d: 1.6 }],
      points: [{ name: "Departure board", x: -6, z: -4, look: "Departure Board", find: "Take a photo of your flight number.", clue: "KC 128 to Tokyo leaves from Gate B6 at 10:40. Boarding starts at 10:10. It is 10:05 now.", type: "看到的" }, { name: "Under the sign", x: 12, z: 7, look: "Direction Sign", find: "Take a photo of the direction sign.", clue: "Gates A1–A9 are on the left. Gates B1–B9 are on the right.", type: "看到的" }],
      claims: [{ text: "Turn right and go to Gate B6 now. Boarding starts in five minutes.", right: true }, { text: "Turn left. My gate is A7.", why: "Check the departure board again. Which gate is next to KC 128?" }, { text: "Turn right, but I have an hour for lunch.", why: "Look at the clock on the board photo. How many minutes do you have before boarding?" }],
      needs: [1, 2],
      explain: "The board gives you the gate and the time. The sign gives you the direction. You need both to say: “I should turn right and go to Gate B6 now.”",
      source: "課堂情境自編，航班為虛構"
    } }
  ];
  var DEMO = [
    { kind: "wind", target: "101", note: "按鈕上的數字是最大晃幅。這是簡化的平面模型，差別比真實的大。真正的風洞試驗裡，鋸齒角最多讓側風造成的晃動減少四成。", ask: "如果 101 的轉角改成平整的直角，會怎樣？", guess: ["差不多，反正樓夠重", "會晃得更厲害", "反而更穩"], answer: 2, cases: [
      { name: "平整的直角", shape: "square", say: "風在轉角整片剝開，在樓後面捲成左右輪流的大渦流。紅箭頭是風的推力，跟著渦流換邊，剛好踩在大樓擺動的節奏上，越推越晃。" },
      { name: "101 的鋸齒角", shape: "notch", say: "缺口先把風切成小渦流，樓後面的大渦流就變窄、變弱，換邊的節奏也變快。推力對不上大樓擺動的節奏，晃不起來。" },
      { name: "風慢一點的時候", shape: "notch", wind: 0.75, say: "風慢下來，鋸齒角的渦流剛好對上節奏，大樓又開始晃。外形擋得掉大部分，擋不掉全部。" },
      { name: "再掛上阻尼球", shape: "notch", wind: 0.75, damper: true, say: "風和剛才一樣。大樓往左，金色的球慢半拍才跟上，反過來把大樓往回拉，剩下的晃動就小了。" }
    ] },
    { kind: "flood", river: "尼羅河", ask: "如果有一年，尼羅河沒有淹水，會怎樣？", guess: ["太好了，收成會更多", "收成變差，可能鬧飢荒", "沒有差別"], answer: 2, low: "低處的田", high: "高地的村子", cases: [
      { name: "水漲上來，又退了", flood: true, say: "河水漫過低處的田，過了一段時間才退。退掉以後，田裡多了一層從上游帶來的黑泥，種子就種在上面。" },
      { name: "那一年，水沒有來", flood: false, say: "田沒有被淹，也就沒有新的黑泥。種子落在貧瘠的沙土裡，長得又矮又疏。對古埃及人來說，這才是壞消息。" },
      { name: "把家蓋在田邊", flood: true, status: ["田邊的屋子", "水淹到牆上了"], objects: [{ k: "mudhouse", id: "田邊的屋子", x: 2.5, z: 15, w: 5, d: 4.5, h: 3, c: "#cf8f66" }, { k: "jar", n: 3, x: 6, z: 15 }], say: "田邊離工作的地方最近，可是每年都會泡水。住高處、種低處，兩邊都顧到了。" }
    ] },
    { kind: "seep", wall: true, at: [18, 3], hide: ["石塊層", "砂礫層", "表土層", "bush", "arrow", "sign"], ask: "如果土底下沒有砂礫和石塊，會怎樣？", guess: ["水會流得更快", "水積在土裡，把牆推垮", "沒有差別"], answer: 2, cases: [
      { name: "印加人的做法", layers: [{ grain: "soil", h: 0.8, name: "表土" }, { grain: "gravel", h: 1.1, name: "砂礫" }, { grain: "stone", h: 1.3, name: "石塊" }], say: "跟著藍色的水滴往下看。水穿過表土，在砂礫和石塊的縫隙裡越走越快，從牆腳流出去。雨一直下，土裡卻積不了多少水。" },
      { name: "全部填黏土", layers: [{ grain: "clay", h: 3.2, name: "黏土" }], say: "黏土幾乎不透水。水滴一顆接一顆卡在土裡，土越來越重，最後把石牆往外推倒。山坡就是這樣滑下來的。" }
    ] },
    {
      kind: "sight",
      mover: "ship",
      moverSize: [7, 6, 2.4],
      moverY: 0.1,
      range: 15,
      seconds: 10,
      view: [8, 47, 80],
      look: [6, 0, -6],
      yes: "船在大砲射程內",
      no: "船在射程外，管不到",
      measure: "船在射程內的路程",
      ask: "把城蓋在對岸的陸地上，守得住水道嗎？",
      guess: ["守得住，陸地更安全", "守不住，船離大砲太遠", "蓋在哪裡都一樣"],
      answer: 2,
      note: "示意圖，沒有按比例。圓圈代表大砲打得到的範圍。",
      stage: { ground: "water", objects: [{ k: "island", id: "大員沙洲", x: 0, z: 15, w: 17, h: 0.9, d: 23, c: "#dcc28c", label: "大員（一鯤鯓）" }, { k: "island", id: "北線尾", x: 0, z: -13, w: 13, h: 0.8, d: 21, c: "#dcc28c", label: "北線尾" }, { k: "island", x: 0, z: -40, w: 14, h: 0.8, d: 18, c: "#dcc28c" }, { k: "island", id: "陸地", x: 48, z: 0, w: 40, h: 1.8, d: 110, c: "#8aa35c" }, { k: "palm", x: 45, z: 0, scatter: [12, 14, 60], y: 1.4 }, { k: "rock", id: "a", x: -19, z: 14, w: 0.1, h: 0.1, d: 0.1, label: "外海" }, { k: "rock", id: "b", x: 18, z: -6, w: 0.1, h: 0.1, d: 0.1, label: "台江內海" }, { k: "rock", id: "c", x: -17, z: -33, w: 0.1, h: 0.1, d: 0.1, label: "鹿耳門水道" }] },
      cases: [
        { name: "城在沙洲上", eye: "沙洲上的城", path: [[-32, 1], [-10, 0.8], [9, 0.8], [27, 3]], objects: [{ k: "fort", id: "沙洲上的城", x: 1, z: 10, y: 0.7, w: 8, h: 4.4, d: 6 }], say: "船要進港，一定得從沙洲旁邊的水道擠過去，全程都在大砲底下。荷蘭人不必佔領整片陸地，守住這個口就夠了。" },
        { name: "城在對岸陸地上", eye: "陸地上的城", path: [[-32, 1], [-10, 0.8], [9, 0.8], [27, 3]], objects: [{ k: "fort", id: "陸地上的城", x: 36, z: -4, y: 1.4, w: 8, h: 4.4, d: 6 }], say: "地基穩固得多，可是等船進了射程，早就開進內海了。水道口沒有人管。" },
        { name: "船改走北邊", eye: "還是那座城", path: [[-32, -26], [-10, -28.5], [9, -28.5], [23, -18]], objects: [{ k: "fort", id: "還是那座城", x: 1, z: 10, y: 0.7, w: 8, h: 4.4, d: 6 }], say: "1661 年，鄭成功的船隊趁漲潮改走北邊的鹿耳門水道，避開城堡的大砲，開進台江內海。守住一個口，不等於守住每條路。" }
      ]
    },
    { kind: "grow", ask: "大樹倒下以後，這塊空地會一直空著嗎？", guess: ["會，樹死了就沒了", "不會，小樹會搶著補上", "會變成草原"], answer: 2, years: 40, cases: [
      { name: "大樹倒下", fall: true, say: "樹冠破了一個洞，光一下子照到地面。等在下面的小樹搶著往上長，長得快的蓋住長得慢的。幾十年後洞補滿了，地面又暗下來。" },
      { name: "大樹沒有倒", fall: false, say: "樹冠一直是滿的，照到地面的光只有一點點。小樹苗發了芽，卻長不高，撐幾年就死了，又換新的一批。" }
    ] },
    { kind: "orbit", center: "地球", body: "月球", light: "太陽", period: 29.5, hide: ["satellite"], ask: "農曆十五的晚上，月球在哪裡？", guess: ["在太陽和地球中間", "在地球背對太陽的那一邊", "和太陽同一個方向"], answer: 2, cases: [
      { name: "新月", at: 0, say: "月球走到太陽和地球之間，亮的那一半背對我們，所以看不到。" },
      { name: "上弦月", at: 7.4, say: "月球走了四分之一圈。從地球看過去，剛好看到亮面的右半邊。" },
      { name: "滿月", at: 14.75, say: "月球走到地球背對太陽的那一邊，亮面正對著我們。為什麼沒被地球的影子擋住？因為月球的軌道是斜的，大多從影子的上方或下方經過。" },
      { name: "下弦月", at: 22.1, say: "又走了四分之一圈，這次看到的是左半邊。拉動下面的日期，看它慢慢變回新月。" }
    ] },
    { kind: "compare", ask: "如果這是一顆動物細胞，會少了什麼？", guess: ["細胞核", "細胞壁和葉綠體", "粒線體"], answer: 2, cases: [
      { name: "植物", marks: { 細胞壁: true, 細胞核: true, 葉綠體: true }, say: "方方的細胞壁、綠色的葉綠體、紫色的細胞核，三樣都有。這就是你剛才走進來的那一顆。" },
      { name: "動物", marks: { 細胞壁: false, 細胞核: true, 葉綠體: false }, hide: ["細胞壁", "大液泡", "葉綠體", "chloroplast", "chloroplast2", "chloroplast3", "chloroplast4", "mitochondria", "ribosome"], objects: [{ k: "cell", id: "動物的細胞膜", x: 0, z: 0, w: 31, h: 17, d: 22, c: "#eeb49c" }, { k: "mitochondria", x: 7, y: 5, z: 3, r: 30 }, { k: "mitochondria", x: 5, y: 9.5, z: -3, r: -20 }, { k: "ribosome", x: 3, y: 7, z: 4, n: 22 }], say: "沒有細胞壁撐著，只剩柔軟的細胞膜，形狀圓圓的。葉綠體也不見了，所以動物得吃東西才有能量。" },
      { name: "真菌（酵母菌）", marks: { 細胞壁: true, 細胞核: true, 葉綠體: false }, hide: ["細胞壁", "葉綠體", "chloroplast", "chloroplast2", "chloroplast3", "chloroplast4", "mitochondria", "ribosome"], objects: [{ k: "mitochondria", x: -3, y: 3.2, z: 5, r: 30 }, { k: "cell", id: "真菌的細胞壁", x: 0, z: 0, w: 32, h: 18.5, d: 23, c: "#d9ac52" }, { k: "cell", x: 0, y: 0.8, z: 0, w: 30, h: 17, d: 21, c: "#e8cf9a" }], say: "有細胞壁，也有細胞核，和植物很像。差別在沒有葉綠體，不能自己行光合作用。" },
      { name: "細菌", marks: { 細胞壁: true, 細胞核: false, 葉綠體: false }, hide: ["細胞壁", "大液泡", "細胞核", "葉綠體", "chloroplast", "chloroplast2", "chloroplast3", "chloroplast4", "mitochondria", "mitochondria2", "er", "golgi", "ribosome"], objects: [{ k: "cell", id: "細菌的細胞壁", x: 0, y: 3, z: 0, w: 27, h: 11, d: 12, c: "#6fae9a" }, { k: "cell", x: 0, y: 3.6, z: 0, w: 25, h: 9.8, d: 10.8, c: "#a9d8c4" }, { k: "dna", x: 0, y: 4.6, z: 0, w: 2.6, h: 8, d: 2.6 }, { k: "ribosome", x: 6, y: 7, z: 1, n: 20 }, { k: "ribosome", x: -6, y: 7, z: 1, n: 20 }], say: "細胞核不見了，遺傳物質直接散在裡面。真正的細菌也比植物細胞小得多，這裡放大了才看得清楚。" }
    ] },
    { kind: "spread", ask: "如果入口有人進進出出，村裡的人還會「不知有漢」嗎？", guess: ["還是不會知道", "會知道，消息跟著人走", "只有老人會知道"], answer: 2, look: [-2, 0, -3], view: [4, 50, 58], hide: ["cliff", "cliff2", "山口", "老人與孩子", "person", "campfire", "ox"], objects: [{ k: "cliff", id: "矮一點的山壁", x: -22, z: -2, w: 19, h: 5, d: 6, c: "#8d9385" }, { k: "cliff", x: 4, z: -2, w: 19, h: 5.5, d: 6, c: "#959a8b" }], news: ["秦", "漢", "魏", "晉"], every: 5.5, door: [[-8.5, 10], [-8.8, 4], [-8.8, -8]], groups: [{ name: "外面的人", area: [-3, 8, 13, 24], n: 26 }, { name: "村裡的人", area: [-15, -29, 2, -10], n: 16 }], note: "山壁畫矮了，才看得到兩邊。小人隨意走動，靠近的人會交換消息。", cases: [
      { name: "入口有人進出", open: true, say: "外面換了朝代，消息先在外面傳開。只要有一個人穿過山口，走進村裡和人說上話，沒多久全村就都知道了。" },
      { name: "找不到入口，也不出去", open: false, say: "外面換了三次朝代，山口卻沒有人通過。村裡的人天天聊天，聊的還是秦朝。「乃不知有漢，無論魏晉」，就是這樣來的。" }
    ] },
    { kind: "route", who: "person", color: "#d4502d", start: "10:05", deadline: "10:40", deadlineName: "Take-off", arrive: "At the gate", leave: "plane", pace: 0.14, scale: 1.7, look: [8, 0, -7], view: [4, 38, 56], ask: "What happens if you have lunch first?", guess: ["You still have enough time.", "You miss your flight.", "The plane waits for you."], answer: 2, objects: [{ k: "screen", id: "Gate B6", x: 19, y: 3.2, z: -12, w: 6, h: 2, c: "#e0a52c", text: "GATE B6" }, { k: "counter", id: "Gate B6 desk", x: 20.5, z: -9.5, w: 4 }, { k: "screen", id: "Gate A7", x: -20, y: 3.2, z: 10, w: 5, h: 1.8, c: "#e0a52c", text: "GATE A7", r: 60 }], hide: ["crowd", "天花板的梁"], cases: [
      { name: "Turn right and go now", path: [[2, 9], [10, 3], [18.3, -3], [18.8, -7.5]], end: "You are at Gate B6. Boarding starts at 10:10.", say: "You read the board and the sign. You turn right and walk straight to Gate B6." },
      { name: "Turn left first", path: [[2, 9], [-8, 9.5], [-17, 9], [-8, 9.5], [6, 6], [18.3, -3], [18.8, -7.5]], stops: [{ at: 2, min: 2, say: "This is Gate A7. It is for Hanoi. Go back!" }], end: "You made it, but you walked a long way.", say: "You look at the wrong line on the board. You walk to Gate A7 and have to come back." },
      { name: "Have lunch first", path: [[2, 9], [-3, 5], [10, 3], [18.3, -3], [18.8, -7.5]], stops: [{ at: 1, min: 45, say: "You sit down and eat. It takes 45 minutes." }], late: "The gate is closed. Flight KC 128 has left.", say: "Watch the clock. Boarding starts at 10:10, and the plane takes off at 10:40." }
    ] }
  ];
  SAMPLES.forEach((s, i) => s.spec.demo = DEMO[i]);
  return __toCommonJS(samples_exports);
})();
