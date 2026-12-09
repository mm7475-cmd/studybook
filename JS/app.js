 /* Study Book — نظام معلومات مساحة مذاكرة وقراءة
 * نظام واحد بتلات مداخل QR (دخول وخروج، كتالوج الكتب، منيو المشروبات) ولوحة تحكم واحدة.
 * الملف ده شغال لوحده: مفيش أي مكتبات خارجية ولا اتصال بالإنترنت.
 */
(function () {
    'use strict';

    var BRAND = {
        name: 'Study Book',
        tagline: 'مساحة مذاكرة وقراءة',
        city: 'الفيوم',
        address: 'شارع الجامعة، الكيمان، الفيوم',
        hours: 'كل يوم من 10 صباحاً لـ 12 بالليل',
        rate: 15,
        seats: 28,
        wifi: 'DAFTAR-GUEST',
        phone: '0100 214 7788'
    };

    var IMAGES = {
        hero: 'images/space-hero.jpg',
        shelves: 'images/space-shelves.jpg',
        drinks: 'images/space-drinks.jpg',
        coffee: 'images/space-coffee.jpg',
        menuCoffee: 'images/menu-coffee.jpg',
        menuHot: 'images/menu-hot.jpg',
        menuJuice: 'images/menu-juice.jpg',
        menuCold: 'images/menu-cold.jpg'
    };

    var MENU = [
        { id: 'm01', name: 'قهوة تركي', cat: 'قهوة', price: 20, note: 'على الرملة، سادة أو مظبوط' },
        { id: 'm02', name: 'إسبريسو دوبل', cat: 'قهوة', price: 25, note: 'حبة برازيلي محمصة غامق' },
        { id: 'm03', name: 'كابتشينو', cat: 'قهوة', price: 32, note: 'لبن كامل الرشاقة' },
        { id: 'm04', name: 'لاتيه', cat: 'قهوة', price: 35, note: 'أكبر من الكابتشينو بلبن أكتر' },
        { id: 'm05', name: 'آيس لاتيه', cat: 'قهوة', price: 38, note: 'الأكتر طلباً في الصيف' },
        { id: 'm06', name: 'قهوة فرنساوي', cat: 'قهوة', price: 28, note: 'باللبن، حلو شوية' },
        { id: 'm07', name: 'نسكافيه', cat: 'قهوة', price: 25, note: 'سادة أو باللبن' },
        { id: 'm08', name: 'شاي', cat: 'ساخن', price: 12, note: 'كشري مصري' },
        { id: 'm09', name: 'شاي بالنعناع', cat: 'ساخن', price: 15, note: 'نعناع طازة' },
        { id: 'm10', name: 'ينسون', cat: 'ساخن', price: 15, note: 'بالعسل لو تحب' },
        { id: 'm11', name: 'سحلب', cat: 'ساخن', price: 30, note: 'بالقشطة والمكسرات' },
        { id: 'm12', name: 'هوت شوكليت', cat: 'ساخن', price: 35, note: 'شوكليت بلجيكي' },
        { id: 'm13', name: 'عصير مانجو', cat: 'عصاير', price: 30, note: 'مانجو طبيعي حسب الموسم' },
        { id: 'm14', name: 'ليمون بالنعناع', cat: 'عصاير', price: 25, note: 'فريش' },
        { id: 'm15', name: 'آيس كوفي', cat: 'بارد', price: 35, note: 'قهوة ساقعة بالسكر واللبن' },
        { id: 'm16', name: 'مياه معدنية', cat: 'بارد', price: 10, note: '600 مل' },
        { id: 'm17', name: 'بيبسي', cat: 'بارد', price: 15, note: 'كانز' },
        { id: 'm18', name: 'كرواسون', cat: 'سناكس', price: 20, note: 'بالجبنة أو الشوكليت' },
        { id: 'm19', name: 'توست جبنة', cat: 'سناكس', price: 25, note: 'جبنة رومي أو شيدر' },
        { id: 'm20', name: 'كوكيز', cat: 'سناكس', price: 15, note: 'شوكليت تشيب' }
    ];

    var BOOKS = [
        { id: 'b01', title: 'الحرافيش', author: 'نجيب محفوظ', cat: 'أدب عربي', shelf: 'A1', loans: 14 },
        { id: 'b02', title: 'بين القصرين', author: 'نجيب محفوظ', cat: 'أدب عربي', shelf: 'A1', loans: 9 },
        { id: 'b03', title: 'عمارة يعقوبيان', author: 'علاء الأسواني', cat: 'أدب عربي', shelf: 'A2', loans: 11 },
        { id: 'b04', title: 'ذاكرة الجسد', author: 'أحلام مستغانمي', cat: 'أدب عربي', shelf: 'A2', loans: 8 },
        { id: 'b05', title: 'الطنطورية', author: 'رضوى عاشور', cat: 'أدب عربي', shelf: 'A3', loans: 6 },
        { id: 'b06', title: 'رجال في الشمس', author: 'غسان كنفاني', cat: 'أدب عربي', shelf: 'A3', loans: 5 },
        { id: 'b07', title: 'موسم الهجرة إلى الشمال', author: 'الطيب صالح', cat: 'أدب عربي', shelf: 'A3', loans: 7 },
        { id: 'b08', title: 'الأيام', author: 'طه حسين', cat: 'أدب عربي', shelf: 'A4', loans: 4 },
        { id: 'b09', title: 'يوتوبيا', author: 'أحمد خالد توفيق', cat: 'رواية', shelf: 'B1', loans: 12 },
        { id: 'b10', title: 'لغز الحياة', author: 'مصطفى محمود', cat: 'علوم وفكر', shelf: 'B2', loans: 4 },
        { id: 'b11', title: 'عبقرية عمر', author: 'عباس محمود العقاد', cat: 'تاريخ', shelf: 'B3', loans: 3 },
        { id: 'b12', title: 'Introduction to Algorithms', author: 'Cormen, Leiserson, Rivest, Stein', cat: 'حاسبات', shelf: 'C1', loans: 10 },
        { id: 'b13', title: 'Clean Code', author: 'Robert C. Martin', cat: 'حاسبات', shelf: 'C1', loans: 13 },
        { id: 'b14', title: 'Database System Concepts', author: 'Silberschatz, Korth, Sudarshan', cat: 'حاسبات', shelf: 'C2', loans: 8 },
        { id: 'b15', title: 'Operating System Concepts', author: 'Silberschatz, Galvin, Gagne', cat: 'حاسبات', shelf: 'C2', loans: 6 },
        { id: 'b16', title: 'Head First Design Patterns', author: 'Freeman, Robson', cat: 'حاسبات', shelf: 'C2', loans: 5 }
    ];

    var TABLES = [3, 5, 8, 11, 12, 14, 17, 19, 21, 24, 26, 28];

    /* ---------- أدوات مساعدة ---------- */
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function money(n) { return n.toLocaleString('en-US') + ' ج.م'; }
    function hhmm(ts) { var d = new Date(ts); return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
    function dayName(ts) {
        var days = ['الأحد', 'الاتنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
        return days[new Date(ts).getDay()];
    }
    function dateLabel(ts) {
        var d = new Date(ts);
        return dayName(ts) + ' ' + d.getDate() + '/' + (d.getMonth() + 1);
    }
    function duration(ms) {
        var mins = Math.max(0, Math.round(ms / 60000));
        var h = Math.floor(mins / 60);
        var m = mins % 60;
        if (h === 0) return m + ' دقيقة';
        return h + ' ساعة' + (m ? ' و' + m + ' دقيقة' : '');
    }
    function clock(ms) {
        var secs = Math.max(0, Math.floor(ms / 1000));
        return pad(Math.floor(secs / 3600)) + ':' + pad(Math.floor((secs % 3600) / 60)) + ':' + pad(secs % 60);
    }
    function startOfDay(ts) { var d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); }
    function billableHours(ms) { return Math.max(1, Math.ceil(ms / 3600000)); }
    function code(prefix, n) { return prefix + '-' + String(n).padStart(4, '0'); }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
    function rng(seed) {
        var s = seed;
        return function () { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
    }

    /* ---------- بيانات تاريخية متولدة (سبع أيام) ---------- */
    var HOUR_WEIGHT = { 10: 3, 11: 5, 12: 6, 13: 8, 14: 9, 15: 10, 16: 12, 17: 14, 18: 13, 19: 11, 20: 9, 21: 7, 22: 4, 23: 2 };

    function pickWeighted(rand) {
        var total = 0, hour;
        for (hour in HOUR_WEIGHT) total += HOUR_WEIGHT[hour];
        var r = rand() * total;
        for (hour in HOUR_WEIGHT) { r -= HOUR_WEIGHT[hour]; if (r <= 0) return Number(hour); }
        return 17;
    }

    function seedHistory(now) {
        var rand = rng(20261209);
        var sessions = [];
        var counter = 1180;
        for (var back = 7; back >= 1; back--) {
            var day = startOfDay(now) - back * 86400000;
            var count = 9 + Math.floor(rand() * 6);
            for (var i = 0; i < count; i++) {
                var startHour = pickWeighted(rand);
                var startMin = Math.floor(rand() * 60);
                var inAt = day + startHour * 3600000 + startMin * 60000;
                var stayMin = 55 + Math.floor(rand() * 145);
                var outAt = inAt + stayMin * 60000;
                var orders = [];
                var drinks = 1 + Math.floor(rand() * 2);
                for (var k = 0; k < drinks; k++) {
                    var item = MENU[Math.floor(rand() * 12)];
                    var line = orders.filter(function (o) { return o.id === item.id; })[0];
                    if (line) line.qty += 1; else orders.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
                }
                sessions.push({
                    code: code('DF', counter++),
                    inAt: inAt,
                    outAt: outAt,
                    table: TABLES[Math.floor(rand() * TABLES.length)],
                    orders: orders,
                    paid: true,
                    seeded: true
                });
            }
        }
        // جلسات النهاردة اللي خدت وقتها بالفعل (بتظهر في إيراد اليوم وآخر الجلسات)
        var todayStart = startOfDay(now);
        var hour = 10;
        while (hour < 24) {
            var minute = Math.floor(rand() * 55);
            var inAt = todayStart + hour * 3600000 + minute * 60000;
            if (inAt > now - 50 * 60000) break;
            var stay = (45 + Math.floor(rand() * 110)) * 60000;
            var outAt = Math.min(inAt + stay, now - 5 * 60000);
            var lines = [];
            var drinks = 1 + Math.floor(rand() * 2);
            for (var d = 0; d < drinks; d++) {
                var it = MENU[Math.floor(rand() * 12)];
                var found = lines.filter(function (o) { return o.id === it.id; })[0];
                if (found) found.qty += 1; else lines.push({ id: it.id, name: it.name, price: it.price, qty: 1 });
            }
            sessions.push({
                code: code('DF', counter++),
                inAt: inAt,
                outAt: outAt,
                table: TABLES[Math.floor(rand() * TABLES.length)],
                orders: lines,
                paid: true,
                seeded: true
            });
            hour += 1 + Math.floor(rand() * 2);
        }
        return sessions;
    }

    function seedGuests(now) {
        var rand = rng(777001);
        var guests = [];
        var inside = 6 + Math.floor(rand() * 3);
        for (var i = 0; i < inside; i++) {
            var ago = 25 + Math.floor(rand() * 160);
            guests.push({ table: TABLES[(i * 3 + 1) % TABLES.length], inAt: now - ago * 60000 });
        }
        return guests;
    }

    var QR_CODES = {"books":{"url":"https://files.instinct.com/wdhn9u33l56c#/books","size":33,"rows":["111111100111110011011001101111111","100000100101111101001000001000001","101110101011110111110111101011101","101110101011101110001010101011101","101110101000010100100011001011101","100000101101100110001010001000001","111111101010101010101010101111111","000000001100100100100101000000000","101111100001011101100011001111100","101000010100100010111101001101111","001001100100000110100000000010100","011100000010001010011110011011110","101010111100000100110100100111010","000000011001111111001001001000111","101001111111100001010100011111010","000111000000100010111111011000100","011011111010011011010011110111001","101001011001010011111001001101111","110101100000111111001010100110110","010101001100100011100000011111110","111110111101111010011111100011001","111000001000110100100001001100101","101001110010001111101010110001010","101001001001011100000101101001101","100001111110101101000010111110011","000000001101000000111110100010111","111111100010001110100101101010100","100000101001101110001111100011101","101110101100001000100100111111011","101110101000001111001111110011001","101110101001101001010000001100100","100000100100011010011110011010100","111111101111100001011011111101010"]},"menu":{"url":"https://files.instinct.com/wdhn9u33l56c#/menu","size":33,"rows":["111111100101000010011101101111111","100000100111100100101110001000001","101110101111101110010111101011101","101110101111100100100100001011101","101110101010111110001001001011101","100000101001100000010010101000001","111111101010101010101010101111111","000000001111100010111101000000000","101111100110011001110011001111100","000100000111010011111001001101111","100111111011111111000010000010100","101000011010110011111000011011110","010011110101001110011110100111010","001110000010010101100001001000111","110100100101110111001100011111010","000100011111101100100110011000100","111010101110001111000010110111001","100001000110110010111101001101111","001010110001111110101100100110110","100101001100010010000110011111110","001100100011010000110101100011001","100001001101110110001011001100101","100000111001001001110010010001010","100101000000100010011100001001110","101001111100111001010011111110011","000000001010011001111010100010111","111111100011100111000011101010100","100000101000111111101001100011101","101110101001000010001110111111011","101110101000000101100101110011001","101110101001110111001000001100100","100000100111011100000110011010100","111111101000011101001011111101010"]},"checkin":{"url":"https://files.instinct.com/wdhn9u33l56c#/checkin","size":33,"rows":["111111101010010011011101101111111","100000101111010000100101101000001","101110100110100001000001001011101","101110101000001110001010101011101","101110100110011001001100101011101","100000100000010000111100101000001","111111101010101010101010101111111","000000001010101001001001100000000","101101110111101011010100101001011","101110000011000010111001001101111","111110110010001011001101101111001","100101011101111100101000101101000","110000110110000100110010100111010","011100010100010010100100100101010","001001101110001111100010001001100","100011000001111010111110111000100","110000101011000110111110011010100","111001011100010101001111111011001","100010100110111111001100100110110","010000000101010110001011110010011","000111111111011100101101010101111","110001010011110100100001001100101","000101111101010010000111111100111","011000011111000010110011011111010","100110100011001101000010111110000","000000001110010101010111100011010","111111101000100000010101101010010","100000101101011110001101100011101","101110100100011101001001111110110","101110101100101001111011000101101","101110101010011001010000001100100","100000100101111111110011110111001","111111101010110111101101001011100"]}};

    window.Daftar = window.Daftar || {};
    window.Daftar.data = {
        BRAND: BRAND, IMAGES: IMAGES, MENU: MENU, BOOKS: BOOKS, TABLES: TABLES, QR_CODES: QR_CODES,
        money: money, hhmm: hhmm, dateLabel: dateLabel, dayName: dayName, duration: duration, clock: clock,
        startOfDay: startOfDay, billableHours: billableHours, code: code, esc: esc,
        seedHistory: seedHistory, seedGuests: seedGuests, pad: pad
    };
})();
/* ---------- الحالة والتخزين ---------- */
(function () {
    'use strict';
    var D = window.Daftar.data;
    var KEY = 'daftar.v1';

    var store = { session: null, closed: [], books: {}, lastBill: null, dayStart: null };
    var adapter = { load: function () { return null; }, save: function () {} };
    var history = null;   // الجلسات التاريخية المتولدة
    var guests = null;    // الزباين اللي جوه دلوقتي
    var now = Date.now();

    function current() { return window.Daftar.state.adapter; }

    function hydrate() {
        var raw = null;
        try { raw = current().load(); } catch (e) { raw = null; }
        if (raw) {
            try {
                var parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
                if (parsed && parsed.v === 1) {
                    store.session = parsed.session || null;
                    store.closed = parsed.closed || [];
                    store.books = parsed.books || {};
                    store.lastBill = parsed.lastBill || null;
                    store.dayStart = parsed.dayStart || null;
                }
            } catch (e) { /* بيانات قديمة أو تالفة: نبدأ من جديد */ }
        }
    }

    function persist() {
        try {
            current().save(JSON.stringify({
                v: 1, session: store.session, closed: store.closed, books: store.books,
                lastBill: store.lastBill, dayStart: store.dayStart
            }));
        } catch (e) { /* التخزين مش متاح: الشغل بيكمل في الذاكرة */ }
    }

    function bookState(id) {
        return store.books[id] || null;
    }

    function isBorrowed(id) {
        var b = bookState(id);
        return !!(b && b.borrowed);
    }

    function loanCount(id) {
        var seed = D.BOOKS.filter(function (b) { return b.id === id; })[0];
        var base = seed ? seed.loans : 0;
        var b = bookState(id);
        return base + (b && b.loans ? b.loans : 0);
    }

    /* ---------- حساب الفاتورة ---------- */
    function billFor(session) {
        var outAt = session.outAt || Date.now();
        var ms = outAt - session.inAt;
        var hours = D.billableHours(ms);
        var time = hours * D.BRAND.rate;
        var orders = session.orders || [];
        var drinks = orders.reduce(function (sum, o) { return sum + o.price * o.qty; }, 0);
        return { ms: ms, hours: hours, time: time, orders: orders, drinks: drinks, total: time + drinks, outAt: outAt };
    }

    function sessionTotal(session) { return billFor(session).total; }

    /* ---------- كل الأرقام اللي بتتغذى من البيانات ---------- */
    function allSessions() {
        return history.concat(store.closed);
    }

    // بداية "النهاردة": يوم التقويم، إلا لو المستخدم ضغط «بدء يوم جديد» فبتبقى من ساعتها
    function currentDayStart() {
        return store.dayStart || D.startOfDay(Date.now());
    }

    function sessionsOn(dayTs) {
        var start = dayTs;
        var end = (dayTs === currentDayStart()) ? Infinity : dayTs + 86400000;
        var list = allSessions().filter(function (s) { return s.inAt >= start && s.inAt < end; });
        if (store.session && store.session.inAt >= start && store.session.inAt < end) list = list.concat([store.session]);
        return list;
    }

    function dayStats(dayTs) {
        var list = sessionsOn(dayTs);
        var tables = {}, drinks = 0, time = 0, orders = 0;
        list.forEach(function (s) {
            tables[s.table] = true;
            var b = billFor(s);
            time += b.time;
            drinks += b.drinks;
            orders += (s.orders || []).reduce(function (n, o) { return n + o.qty; }, 0);
        });
        return { sessions: list, tablesUsed: Object.keys(tables).length, time: time, drinks: drinks, total: time + drinks, orders: orders };
    }

    // الأيام السابقة بس. أي جلسة في نفس تاريخ النهاردة بس بدأت قبل «بدء يوم جديد»
    // بتعتبر خلصت مع اليوم اللي قبله، فمش بتظهر كيوم لوحده في الشرائط.
    function dayList() {
        var today = currentDayStart();
        var todayKey = D.startOfDay(today);
        var days = {};
        allSessions().forEach(function (s) {
            if (s.inAt >= today) return;
            var key = D.startOfDay(s.inAt);
            if (key >= todayKey) return;
            days[key] = true;
        });
        var list = Object.keys(days).map(Number).sort(function (a, b) { return b - a; });
        return [today].concat(list);
    }

    function todaysSessions() { return sessionsOn(currentDayStart()); }

    function revenueToday() { return dayStats(currentDayStart()).total; }

    function drinkCounts() {
        var map = {};
        allSessions().forEach(function (s) {
            (s.orders || []).forEach(function (o) {
                map[o.name] = (map[o.name] || 0) + o.qty;
            });
        });
        (store.session ? store.session.orders : []).forEach(function (o) {
            map[o.name] = (map[o.name] || 0) + o.qty;
        });
        return Object.keys(map).map(function (name) { return { name: name, count: map[name] }; })
            .sort(function (a, b) { return b.count - a.count; });
    }

    function bookRanking() {
        return D.BOOKS.map(function (b) {
            return { id: b.id, title: b.title, author: b.author, count: loanCount(b.id) };
        }).sort(function (a, b) { return b.count - a.count; });
    }

    function busyHours() {
        var hours = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23];
        var counts = hours.map(function (h) {
            var n = 0;
            allSessions().forEach(function (s) {
                var start = new Date(s.inAt);
                var end = new Date(s.outAt || Date.now());
                var from = s.inAt;
                var to = s.outAt || Date.now();
                var hourStart = D.startOfDay(from) + h * 3600000;
                if (h < 10) hourStart = D.startOfDay(from) + h * 3600000;
                var hourEnd = hourStart + 3600000;
                if (from < hourEnd && to > hourStart) n += 1;
            });
            return { hour: h, count: n };
        });
        return counts;
    }

    function occupancy() {
        var inside = guests.length + (store.session ? 1 : 0);
        return { inside: inside, seats: D.BRAND.seats };
    }

    window.Daftar.state = {
        store: store, adapter: adapter, KEY: KEY,
        hydrate: hydrate, persist: persist,
        setHistory: function (h) { history = h; },
        setGuests: function (g) { guests = g; },
        getHistory: function () { return history; },
        getGuests: function () { return guests; },
        billFor: billFor, sessionTotal: sessionTotal,
        allSessions: allSessions, todaysSessions: todaysSessions, revenueToday: revenueToday,
        currentDayStart: currentDayStart, sessionsOn: sessionsOn, dayStats: dayStats, dayList: dayList,
        drinkCounts: drinkCounts, bookRanking: bookRanking, busyHours: busyHours, occupancy: occupancy,
        isBorrowed: isBorrowed, loanCount: loanCount, bookState: bookState
    };
})();
/* ---------- الواجهات ---------- */
(function () {
    'use strict';
    var D = window.Daftar.data;
    var S = window.Daftar.state;
    var esc = D.esc;

    var ROUTES = [
        { path: '/', label: 'الرئيسية' },
        { path: '/checkin', label: 'الجلسة' },
        { path: '/books', label: 'الكتب' },
        { path: '/menu', label: 'المنيو' },
        { path: '/dashboard', label: 'اللوحة' }
    ];

    function qrSvg(key, size) {
        var data = D.QR_CODES[key];
        if (!data) return '';
        var n = data.size;
        var quiet = 4;
        var total = n + quiet * 2;
        var d = '';
        for (var r = 0; r < n; r++) {
            var row = data.rows[r];
            for (var c = 0; c < n; c++) {
                if (row.charAt(c) === '1') d += 'M' + (c + quiet) + ' ' + (r + quiet) + 'h1v1h-1z';
            }
        }
        return '<svg class="dft-qr" width="' + size + '" height="' + size + '" viewBox="0 0 ' + total + ' ' + total +
            '" role="img" aria-label="كود QR لـ ' + esc(data.url) + '" shape-rendering="crispEdges">' +
            '<rect width="' + total + '" height="' + total + '" fill="#ffffff"></rect>' +
            '<path d="' + d + '" fill="#251f21"></path></svg>';
    }

    /* ---------- الرئيسية ---------- */
    function home() {
        var occ = S.occupancy();
        var entries = [
            { key: 'checkin', title: 'الدخول والخروج', text: 'امسح الكود عند الباب، الجلسة تبدأ بالساعة، ولما تخرج الكود نفسه بيحسب الوقت والفاتورة.', action: '#/checkin', cta: 'افتح الجلسة' },
            { key: 'books', title: 'كتالوج الكتب', text: 'امسح كود الرف وتشوف الكتب المتاحة والمستعارة، وتستعير بضغطة والاستحقاق بعد أسبوع.', action: '#/books', cta: 'شوف الكتب' },
            { key: 'menu', title: 'منيو المشروبات', text: 'الطلب من الموبايل وبيتحط على جلسة قعدتك، مش فاتورة منفصلة.', action: '#/menu', cta: 'اطلب مشروب' }
        ];
        return '' +
            '<section class="dft-hero">' +
            '<img class="dft-hero-img" src="' + D.IMAGES.hero + '" alt="جوه Study Book: طربيزة خشب طويلة وطلبة بيفتحوا لابتوباتهم، رفوف كتب على الحيطة وشبابيك كبيرة">' +
            '<div class="dft-hero-body">' +
            '<p class="dft-eyebrow">' + esc(D.BRAND.city) + ' · ' + esc(D.BRAND.tagline) + '</p>' +
            '<h1 class="dft-h1">اقعد، ذاكر، واطلب قهوتك من الموبايل</h1>' +
            '<p class="dft-lede">مساحة هادية في الفيوم فيها ' + D.BRAND.seats + ' كرسي، رفوف كتب للاستعارة، وقهوة بتوصلك على الطربيزة. الدخول والخروج والطلب كله بيتسجل في نظام واحد.</p>' +
            '<div class="dft-chips">' +
            '<span class="dft-chip dft-chip--teal">' + D.BRAND.rate + ' ج.م / الساعة</span>' +
            '<span class="dft-chip">' + occ.inside + ' من ' + occ.seats + ' كرسي مشغول دلوقتي</span>' +
            '<span class="dft-chip">واي فاي مجاني</span>' +
            '</div>' +
            '<div class="dft-actions">' +
            '<a class="dft-btn dft-btn--primary" href="#/checkin">ابدأ جلسة</a>' +
            '<a class="dft-btn" href="#/menu">شوف المنيو</a>' +
            '</div>' +
            '</div>' +
            '</section>' +

            '<section class="dft-block">' +
            '<h2 class="dft-h2">تلات مداخل بكود QR، ولوحة تحكم واحدة</h2>' +
            '<p class="dft-sub">كل مدخل بيسجل حركة في النظام، والأرقام كلها بتتجمع في لوحة الإدارة.</p>' +
            '<div class="dft-entries">' +
            entries.map(function (e) {
                return '<article class="dft-entry">' +
                    '<div class="dft-entry-qr">' + qrSvg(e.key, 92) + '</div>' +
                    '<h3>' + esc(e.title) + '</h3>' +
                    '<p>' + esc(e.text) + '</p>' +
                    '<a class="dft-link" href="' + e.action + '">' + esc(e.cta) + '</a>' +
                    '</article>';
            }).join('') +
            '</div>' +
            '<a class="dft-link dft-link--small" href="#/qr">الأكواد اللي تتطبع وتتعلق على الحيطة ←</a>' +
            '</section>' +

            '<section class="dft-block dft-split">' +
            '<div class="dft-split-text">' +
            '<h2 class="dft-h2">النظام بيتحرك في تلات خطوات</h2>' +
            '<ol class="dft-steps">' +
            '<li><strong>دخلت؟</strong> تمسح كود الباب، النظام يفتح جلسة برقم وطربيزة ووقت بداية.</li>' +
            '<li><strong>قعدت؟</strong> تطلب من المنيو، والطلبات تتسجل على نفس الجلسة.</li>' +
            '<li><strong>خرجت؟</strong> تمسح الكود تاني، النظام يحسب الساعات والمشروبات ويطلع الفاتورة.</li>' +
            '</ol>' +
            '</div>' +
            '<img class="dft-split-img" src="' + D.IMAGES.shelves + '" alt="رف خشب فيه كتب عربية وإنجليزية في إضاءة دافية، جانب طربيزة خشب">' +
            '</section>' +

            '<section class="dft-block">' +
            '<h2 class="dft-h2">المفاهيم اللي بيغطيها النظام</h2>' +
            '<div class="dft-grid4">' +
            '<div class="dft-card"><h4>المدخلات</h4><p>مسح كود الدخول، طلب مشروب، استعارة كتاب.</p></div>' +
            '<div class="dft-card"><h4>العمليات</h4><p>حساب مدة الجلسة، تجميع الطلبات على الجلسة، تحديث حالة الكتاب.</p></div>' +
            '<div class="dft-card"><h4>المخرجات</h4><p>فاتورة، إشعار استحقاق، تقرير إشغال وإيراد.</p></div>' +
            '<div class="dft-card"><h4>قاعدة البيانات</h4><p>جلسات، طلبات، كتب، استعارات، مستخدمين وصلاحيات.</p></div>' +
            '</div>' +
            '</section>' +

            '<section class="dft-block dft-facts">' +
            '<h2 class="dft-h2">تفاصيل المكان</h2>' +
            '<dl class="dft-dl">' +
            '<div><dt>المواعيد</dt><dd>' + esc(D.BRAND.hours) + '</dd></div>' +
            '<div><dt>العنوان</dt><dd>' + esc(D.BRAND.address) + '</dd></div>' +
            '<div><dt>السعر</dt><dd>' + D.BRAND.rate + ' ج.م للساعة، وأي ساعة بدأت بتتحسب كاملة</dd></div>' +
            '<div><dt>الشبكة</dt><dd>' + esc(D.BRAND.wifi) + ' — الباسورد عند الكاشير</dd></div>' +
            '</dl>' +
            '<a class="dft-btn dft-btn--primary" href="#/dashboard">افتح لوحة الإدارة</a>' +
            '</section>';
    }

    /* ---------- الجلسة: دخول، شغالة، فاتورة ---------- */
    function checkin() {
        var session = S.store.session;
        var bill = S.store.lastBill;

        if (session) {
            var b = S.billFor(session);
            var orders = session.orders || [];
            return '' +
                '<section class="dft-block">' +
                '<p class="dft-eyebrow">جلسة شغالة</p>' +
                '<h2 class="dft-h2">أنت جوه Study Book</h2>' +
                '<div class="dft-live">' +
                '<div class="dft-live-timer" id="dft-timer" data-in="' + session.inAt + '">' + D.clock(Date.now() - session.inAt) + '</div>' +
                '<p class="dft-live-meta">جلسة <bdi>' + esc(session.code) + '</bdi> · طربيزة <bdi>' + session.table + '</bdi> · بدأت ' + D.hhmm(session.inAt) + '</p>' +
                '</div>' +
                '<div class="dft-rows">' +
                '<div class="dft-row"><span>الوقت لحد دلوقتي</span><b>' + D.duration(Date.now() - session.inAt) + '</b></div>' +
                '<div class="dft-row"><span>حساب الوقت (' + b.hours + ' ساعة × ' + D.BRAND.rate + ')</span><b>' + D.money(b.hours * D.BRAND.rate) + '</b></div>' +
                '<div class="dft-row"><span>المشروبات (' + orders.reduce(function (n, o) { return n + o.qty; }, 0) + ')</span><b>' + D.money(b.drinks) + '</b></div>' +
                '<div class="dft-row dft-row--total"><span>الإجمالي المتوقع</span><b id="dft-live-total">' + D.money(b.total) + '</b></div>' +
                '</div>' +
                (orders.length ? '<ul class="dft-orders">' + orders.map(function (o) {
                    return '<li><span>' + esc(o.name) + ' <em>× ' + o.qty + '</em></span><b>' + D.money(o.price * o.qty) + '</b></li>';
                }).join('') + '</ul>' : '<p class="dft-sub">لسه مطلبتش حاجة. الطلبات بتتحسب على الجلسة.</p>') +
                '<div class="dft-actions">' +
                '<a class="dft-btn" href="#/menu">أضف مشروب</a>' +
                '<button class="dft-btn dft-btn--primary" data-action="checkout">أنهِ الجلسة واحسب الفاتورة</button>' +
                '</div>' +
                '</section>';
        }

        if (bill) {
            return '' +
                '<section class="dft-block">' +
                '<p class="dft-eyebrow">' + (bill.paid ? 'فاتورة مدفوعة' : 'فاتورة جاهزة') + '</p>' +
                '<h2 class="dft-h2">' + (bill.paid ? 'شكراً، نورت Study Book' : 'دي فاتورتك') + '</h2>' +
                '<div class="dft-receipt">' +
                '<div class="dft-receipt-head"><span class="dft-receipt-brand">Study Book</span><span>فاتورة جلسة</span></div>' +
                '<div class="dft-receipt-meta"><span>' + esc(bill.code) + '</span><span>' + D.dateLabel(bill.inAt) + '</span></div>' +
                '<div class="dft-receipt-line"><span>دخول</span><b>' + D.hhmm(bill.inAt) + '</b></div>' +
                '<div class="dft-receipt-line"><span>خروج</span><b>' + D.hhmm(bill.outAt) + '</b></div>' +
                '<div class="dft-receipt-line"><span>المدة</span><b>' + D.duration(bill.ms) + '</b></div>' +
                '<div class="dft-receipt-line"><span>وقت محسوب (' + bill.hours + ' ساعة × ' + D.BRAND.rate + ')</span><b>' + D.money(bill.hours * D.BRAND.rate) + '</b></div>' +
                (bill.orders.length ? '<div class="dft-receipt-sub">المشروبات</div>' + bill.orders.map(function (o) {
                    return '<div class="dft-receipt-line"><span>' + esc(o.name) + ' × ' + o.qty + '</span><b>' + D.money(o.price * o.qty) + '</b></div>';
                }).join('') : '') +
                '<div class="dft-receipt-total"><span>الإجمالي</span><b>' + D.money(bill.total) + '</b></div>' +
                (bill.paid ? '<div class="dft-stamp">مدفوعة</div>' : '') +
                '</div>' +
                (bill.paid
                    ? '<div class="dft-actions"><button class="dft-btn dft-btn--primary" data-action="new-session">جلسة جديدة</button><a class="dft-btn" href="#/dashboard">شوف اللوحة</a></div>'
                    : '<div class="dft-actions"><button class="dft-btn dft-btn--primary" data-action="pay">ادفع ' + D.money(bill.total) + '</button></div>' +
                      '<p class="dft-sub">الدفع في العرض التجريبي محاكاة — في المكان بيتحصل كاش أو بالمحفظة عند الكاشير.</p>') +
                '</section>';
        }

        return '' +
            '<section class="dft-block">' +
            '<p class="dft-eyebrow">مدخل الجلسة</p>' +
            '<h2 class="dft-h2">امسح الكود عشان تبدأ</h2>' +
            '<p class="dft-sub">الكود معلق عند الباب. أول مسحة بتفتح جلسة باسمك، وآخر مسحة لما تخرج بتقفلها وتطلع الفاتورة.</p>' +
            '<img class="dft-strip-img" src="' + D.IMAGES.coffee + '" alt="طربيزة خشب طويلة في Study Book جانب الشباك، عليها كشكول وقلم وكوباية قهوة">' +
            '<div class="dft-qr-card">' + qrSvg('checkin', 190) +
            '<p class="dft-qr-caption">كود الدخول والخروج</p></div>' +
            '<div class="dft-rows">' +
            '<div class="dft-row"><span>سعر الساعة</span><b>' + D.BRAND.rate + ' ج.م</b></div>' +
            '<div class="dft-row"><span>طريقة الحساب</span><b>كل ساعة بدأت بتتحسب كاملة</b></div>' +
            '<div class="dft-row"><span>المشروبات</span><b>بتتضاف على نفس الفاتورة</b></div>' +
            '</div>' +
            '<div class="dft-actions"><button class="dft-btn dft-btn--primary" data-action="start">مسح الكود وابدأ الجلسة</button></div>' +
            '<p class="dft-sub">في العرض التجريبي الزرار ده بيقوم بدور الكاميرا.</p>' +
            '</section>';
    }

    /* ---------- الكتب ---------- */
    function bookRow(b) {
        var borrowed = S.isBorrowed(b.id);
        var state = S.bookState(b.id);
        var due = state && state.dueAt ? D.dateLabel(state.dueAt) : '';
        return '<li class="dft-book' + (borrowed ? ' is-out' : '') + '" data-title="' + esc(b.title) + '" data-author="' + esc(b.author) + '" data-cat="' + esc(b.cat) + '">' +
            '<div class="dft-book-main">' +
            '<h3>' + esc(b.title) + '</h3>' +
            '<p>' + esc(b.author) + ' · رف <bdi>' + b.shelf + '</bdi> · ' + esc(b.cat) + '</p>' +
            '</div>' +
            '<div class="dft-book-side">' +
            (borrowed
                ? '<span class="dft-pill dft-pill--out">مستعار' + (due ? ' · يرجع ' + due : '') + '</span><button class="dft-btn dft-btn--ghost" data-action="return" data-id="' + b.id + '">رجّع</button>'
                : '<span class="dft-pill dft-pill--in">متاح</span><button class="dft-btn dft-btn--small" data-action="borrow" data-id="' + b.id + '">استعير</button>') +
            '</div>' +
            '</li>';
    }

    function books() {
        var cats = ['الكل'];
        D.BOOKS.forEach(function (b) { if (cats.indexOf(b.cat) === -1) cats.push(b.cat); });
        var available = D.BOOKS.filter(function (b) { return !S.isBorrowed(b.id); }).length;
        return '' +
            '<section class="dft-block">' +
            '<p class="dft-eyebrow">مدخل الكتب</p>' +
            '<h2 class="dft-h2">كتالوج المكتبة</h2>' +
            '<p class="dft-sub">' + D.BOOKS.length + ' كتاب على الرفوف، ' + available + ' متاح للاستعارة دلوقتي. الاستعارة أسبوع، والتأخير عليه جنيه في اليوم.</p>' +
            '<div class="dft-search">' +
            '<input id="dft-book-q" class="dft-input" type="search" placeholder="دوّر على كتاب أو مؤلف" aria-label="بحث في الكتب">' +
            '</div>' +
            '<div class="dft-chips dft-chips--filter" id="dft-book-cats">' +
            cats.map(function (c, i) { return '<button class="dft-chip dft-chip--btn' + (i === 0 ? ' is-on' : '') + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>'; }).join('') +
            '</div>' +
            '<p class="dft-count" id="dft-book-count">' + D.BOOKS.length + ' كتاب</p>' +
            '<ul class="dft-books" id="dft-book-list">' + D.BOOKS.map(bookRow).join('') + '</ul>' +
            '</section>';
    }

    window.Daftar.views = {
        ROUTES: ROUTES, qrSvg: qrSvg, home: home, checkin: checkin, books: books, bookRow: bookRow
    };
})();
/* ---------- المنيو واللوحة والأكواد ---------- */
(function () {
    'use strict';
    var D = window.Daftar.data;
    var S = window.Daftar.state;
    var V = window.Daftar.views;
    var esc = D.esc;

    function orderSummary() {
        var session = S.store.session;
        if (!session) {
            return '<div class="dft-note dft-note--warn"><b>مفيش جلسة مفتوحة</b><p>الطلب بيتحسب على جلسة قعدتك. ابدأ جلسة الأول من مدخل الدخول وبعدين ارجع للمنيو.</p><a class="dft-link" href="#/checkin">افتح مدخل الجلسة</a></div>';
        }
        var b = S.billFor(session);
        var count = (session.orders || []).reduce(function (n, o) { return n + o.qty; }, 0);
        return '<div class="dft-note dft-note--ok"><b>جلسة <bdi>' + esc(session.code) + '</bdi> · طربيزة <bdi>' + session.table + '</bdi></b>' +
            '<p>' + (count ? count + ' مشروب على الجلسة بإجمالي ' + D.money(b.drinks) : 'لسه مطلبتش حاجة، اختار من تحت والطلب هيوصل للطربيزة.') + '</p>' +
            '<a class="dft-link" href="#/checkin">شوف الجلسة والفاتورة</a></div>';
    }

    function menu() {
        var cats = ['الكل'];
        D.MENU.forEach(function (m) { if (cats.indexOf(m.cat) === -1) cats.push(m.cat); });
        var session = S.store.session;
        return '' +
            '<section class="dft-block">' +
            '<p class="dft-eyebrow">مدخل المنيو</p>' +
            '<h2 class="dft-h2">منيو المشروبات</h2>' +
            '<p class="dft-sub">الطلب من الموبايل وبيتحسب على الجلسة، مش فاتورة لوحدها.</p>' +
            '<img class="dft-strip-img" src="' + D.IMAGES.drinks + '" alt="آيس كوفي في كوباية طويلة جانب كتاب مفتوح على ترابيزة فاتحة">' +
            orderSummary() +
            '<div class="dft-chips dft-chips--filter" id="dft-menu-cats">' +
            cats.map(function (c, i) { return '<button class="dft-chip dft-chip--btn' + (i === 0 ? ' is-on' : '') + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>'; }).join('') +
            '</div>' +
            '<div id="dft-menu-list">' + cats.slice(1).map(function (c) { return menuGroup(c, session); }).join('') + '</div>' +
            '</section>';
    }

    /* كل قسم في المنيو ليه صورة تناسبه */
    var MENU_PHOTOS = {
        'قهوة': { key: 'menuCoffee', alt: 'كوباية كابتشينو برسمة ورقية على اللبن جوه كافيه' },
        'ساخن': { key: 'menuHot', alt: 'براد شاي أعشاب وكوبايتين على ترابيزة خشب' },
        'عصاير': { key: 'menuJuice', alt: 'أكواب عصير مانجو وبرتقال وفراولة طازة على طبق' },
        'بارد': { key: 'menuCold', alt: 'آيس كوفي في كوباية طويلة مع مكعب تلج وحبوب قهوة' }
    };

    function menuGroup(cat, session) {
        var items = D.MENU.filter(function (m) { return m.cat === cat; });
        var photo = MENU_PHOTOS[cat];
        var src = photo ? D.IMAGES[photo.key] : '';
        return '<section class="dft-menu-group" data-group="' + esc(cat) + '">' +
            '<div class="dft-menu-head">' +
            '<div class="dft-menu-head-text"><h3 class="dft-h3">' + esc(cat) + '</h3>' +
            '<p class="dft-sub">' + items.length + ' أصناف</p></div>' +
            (src ? '<img class="dft-menu-photo" src="' + src + '" alt="' + esc(photo.alt) + '">' : '') +
            '</div>' +
            '<ul class="dft-menu">' + items.map(function (m) { return menuRow(m, session); }).join('') + '</ul>' +
            '</section>';
    }

    function menuRow(m, session) {
        var inCart = 0;
        if (session) {
            var line = (session.orders || []).filter(function (o) { return o.id === m.id; })[0];
            inCart = line ? line.qty : 0;
        }
        return '<li class="dft-menu-item" data-cat="' + esc(m.cat) + '">' +
            '<div class="dft-menu-main"><h3>' + esc(m.name) + '</h3><p>' + esc(m.note) + '</p></div>' +
            '<div class="dft-menu-side"><b class="dft-price">' + m.price + ' ج.م</b>' +
            '<button class="dft-add' + (session ? '' : ' is-off') + '" data-action="order" data-id="' + m.id + '" aria-label="أضف ' + esc(m.name) + '">+</button>' +
            (inCart ? '<span class="dft-inline-count">' + inCart + ' في الجلسة</span>' : '') +
            '</div></li>';
    }

    function hourLabel(h) {
        if (h === 12) return '12م';
        if (h > 12) return (h - 12) + 'م';
        return h + 'ص';
    }

    function dayLabel(ts) {
        var today = S.currentDayStart();
        if (ts === today) return 'النهاردة';
        if (ts === D.startOfDay(Date.now() - 86400000)) return 'امبارح';
        return D.dateLabel(ts);
    }

    function busyBars(sessions) {
        var hours = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23];
        var counts = hours.map(function (h) {
            var n = 0;
            sessions.forEach(function (s) {
                var from = s.inAt;
                var to = s.outAt || Date.now();
                var hourStart = D.startOfDay(from) + h * 3600000;
                if (from < hourStart + 3600000 && to > hourStart) n += 1;
            });
            return { hour: h, count: n };
        });
        var max = Math.max.apply(null, counts.map(function (c) { return c.count; })) || 1;
        return '<div class="dft-chart" role="img" aria-label="ساعات الزحمة في اليوم المختار">' +
            counts.map(function (h) {
                var pct = Math.round((h.count / max) * 100);
                return '<div class="dft-bar-col' + (h.count === max && h.count > 0 ? ' is-peak' : '') + '">' +
                    '<span class="dft-bar-value">' + h.count + '</span>' +
                    '<span class="dft-bar" style="height:' + Math.max(4, pct) + '%"></span>' +
                    '<span class="dft-bar-label">' + hourLabel(h.hour) + '</span>' +
                    '</div>';
            }).join('') +
            '</div>';
    }

    function dayChips(selected) {
        var days = S.dayList().slice(0, 8);
        return '<div class="dft-chips dft-chips--filter dft-daychips">' +
            days.map(function (d) {
                return '<button class="dft-chip dft-chip--btn' + (d === selected ? ' is-on' : '') + '" data-action="pick-day" data-day="' + d + '">' + dayLabel(d) + '</button>';
            }).join('') +
            '</div>';
    }

    function dashboard(selectedDay, confirming) {
        var day = selectedDay || S.currentDayStart();
        var stats = S.dayStats(day);
        var isToday = day === S.currentDayStart();
        var occ = S.occupancy();
        var books = S.bookRanking();

        var drinks = {};
        stats.sessions.forEach(function (s) {
            (s.orders || []).forEach(function (o) { drinks[o.name] = (drinks[o.name] || 0) + o.qty; });
        });
        var topDrinks = Object.keys(drinks).map(function (name) { return { name: name, count: drinks[name] }; })
            .sort(function (a, b) { return b.count - a.count; });

        var list = stats.sessions.slice().sort(function (a, b) { return b.inAt - a.inAt; });

        return '' +
            '<section class="dft-block">' +
            '<p class="dft-eyebrow">لوحة الإدارة</p>' +
            '<h2 class="dft-h2">أرقام اليوم</h2>' +
            '<p class="dft-sub">كل رقم محسوب من جلسات اليوم المختار وطلباته. اختار يوم من تحت تشوف أرقامه.</p>' +
            dayChips(day) +

            '<div class="dft-kpis">' +
            '<div class="dft-kpi"><span>طربيزات اتخدمت</span><b>' + stats.tablesUsed + '<small>/' + D.TABLES.length + '</small></b><em>' + stats.sessions.length + ' جلسة</em></div>' +
            '<div class="dft-kpi"><span>إيراد الوقت</span><b>' + D.money(stats.time) + '</b><em>سعر الساعة ' + D.BRAND.rate + ' ج.م</em></div>' +
            '<div class="dft-kpi"><span>إيراد المشروبات</span><b>' + D.money(stats.drinks) + '</b><em>' + stats.orders + ' طلب</em></div>' +
            '<div class="dft-kpi"><span>إجمالي اليوم</span><b>' + D.money(stats.total) + '</b><em>' + (isToday ? 'لسه اليوم شغال' : 'يوم مقفول') + '</em></div>' +
            '</div>' +

            (isToday ? '<p class="dft-sub dft-live-note">داخل المكان دلوقتي: <b>' + occ.inside + ' من ' + occ.seats + '</b> كرسي.</p>' : '') +

            '<h3 class="dft-h3">ساعات الزحمة — ' + esc(dayLabel(day)) + '</h3>' +
            busyBars(stats.sessions) +

            '<div class="dft-two">' +
            '<div class="dft-panel"><h3 class="dft-h3">أكتر مشروبات اليوم</h3>' +
            (topDrinks.length ? '<ul class="dft-rank">' + topDrinks.slice(0, 4).map(function (d, i) {
                return '<li><span class="dft-rank-n">' + (i + 1) + '</span><span class="dft-rank-name">' + esc(d.name) + '</span><b>' + d.count + '</b></li>';
            }).join('') + '</ul>' : '<p class="dft-empty">مفيش طلبات في اليوم ده.</p>') +
            '</div>' +
            '<div class="dft-panel"><h3 class="dft-h3">أكتر ٤ كتب استعارة (الإجمالي)</h3><ul class="dft-rank">' +
            books.slice(0, 4).map(function (b, i) {
                return '<li><span class="dft-rank-n">' + (i + 1) + '</span><span class="dft-rank-name">' + esc(b.title) + '</span><b>' + b.count + '</b></li>';
            }).join('') + '</ul></div>' +
            '</div>' +

            '<h3 class="dft-h3">جلسات ' + esc(dayLabel(day)) + '</h3>' +
            '<ul class="dft-sessions">' +
            (list.length ? list.slice(0, 8).map(function (s) {
                var b = S.billFor(s);
                var orders = (s.orders || []).reduce(function (n, o) { return n + o.qty; }, 0);
                return '<li><span class="dft-s-code">' + esc(s.code) + '</span>' +
                    '<span class="dft-s-meta">طربيزة ' + s.table + ' · ' + D.hhmm(s.inAt) + ' — ' + (s.outAt ? D.hhmm(s.outAt) : 'شغالة') + ' · ' + orders + ' طلب</span>' +
                    '<b>' + D.money(b.total) + '</b></li>';
            }).join('') : '<li class="dft-empty">مفيش جلسات في اليوم ده.</li>') +
            '</ul>' +

            '<div class="dft-panel dft-daypanel">' +
            '<h3 class="dft-h3">بدء يوم جديد</h3>' +
            '<p class="dft-sub">يقفل يوم ' + esc(dayLabel(S.currentDayStart())) + ': بيمسح جلسات النهاردة وطلباتها (ومعاها أي جلسة شغالة)، وأرقام الأيام اللي فاتت بتفضل زي ما هي.</p>' +
            (confirming
                ? '<div class="dft-confirm"><b>متأكد؟</b><p>هيتشال ' + S.dayStats(S.currentDayStart()).sessions.length + ' جلسة من النهاردة، ومش هينفع نرجّعها.</p>' +
                  '<div class="dft-actions"><button class="dft-btn dft-btn--danger" data-action="new-day-confirm">أيوه، ابدأ يوم جديد</button>' +
                  '<button class="dft-btn" data-action="new-day-cancel">إلغاء</button></div></div>'
                : '<div class="dft-actions"><button class="dft-btn dft-btn--primary" data-action="new-day">بدء يوم جديد</button></div>') +
            '</div>' +

            '<p class="dft-sub dft-storage" id="dft-storage-note">البيانات محفوظة على الجهاز اللي بيفتح الصفحة.</p>' +
            '<div class="dft-actions"><button class="dft-btn dft-btn--ghost" data-action="reset">مسح كل بيانات التجربة (كل الأيام)</button></div>' +
            '</section>';
    }

    function qrPage() {
        var items = [
            { key: 'checkin', title: 'كود الباب', where: 'يتعلق عند المدخل والخروج' },
            { key: 'books', title: 'كود الكتب', where: 'يتعلق على رف الكتب' },
            { key: 'menu', title: 'كود المنيو', where: 'يتعلق على كل طربيزة' }
        ];
        return '' +
            '<section class="dft-block">' +
            '<p class="dft-eyebrow">الأكواد</p>' +
            '<h2 class="dft-h2">تلات أكواد تتطبع وتتعلق</h2>' +
            '<p class="dft-sub">كل كود بيفتح مدخله على طول من كاميرا الموبايل، من غير تحميل تطبيق.</p>' +
            '<div class="dft-qr-grid">' +
            items.map(function (i) {
                return '<figure class="dft-qr-fig">' + V.qrSvg(i.key, 180) +
                    '<figcaption><b>' + esc(i.title) + '</b><span>' + esc(i.where) + '</span></figcaption></figure>';
            }).join('') +
            '</div>' +
            '<p class="dft-sub dft-qr-url">الروابط داخل الأكواد: <bdi>' + esc(D.QR_CODES.checkin ? D.QR_CODES.checkin.url : '') + '</bdi></p>' +
            '</section>';
    }

    window.Daftar.views.menu = menu;
    window.Daftar.views.menuRow = menuRow;
    window.Daftar.views.dashboard = dashboard;
    window.Daftar.views.qrPage = qrPage;
    window.Daftar.views.orderSummary = orderSummary;
    window.Daftar.views.dayLabel = dayLabel;
})();
/* ---------- الهيكل والتشغيل ---------- */
(function () {
    'use strict';
    var D = window.Daftar.data;
    var S = window.Daftar.state;
    var V = window.Daftar.views;

    var root = null;
    var timer = null;
    var flash = '';
    var bookQuery = '';
    var bookCat = 'الكل';
    var menuCat = 'الكل';
    var confirmReset = false;
    var confirmNewDay = false;
    var viewDay = null;

    function route() {
        var hash = (location.hash || '').replace(/^#/, '');
        if (!hash) hash = (window.instinctFile && window.instinctFile.initialRoute) || '/';
        if (hash.charAt(0) !== '/') hash = '/' + hash;
        return hash;
    }

    function viewFor(r) {
        if (r === '/checkin') return V.checkin();
        if (r === '/books') return V.books();
        if (r === '/menu') return V.menu();
        if (r === '/dashboard') return V.dashboard(viewDay || S.currentDayStart(), confirmNewDay);
        if (r === '/qr') return V.qrPage();
        return V.home();
    }

    function navHtml() {
        var r = route();
        return V.ROUTES.map(function (item) {
            var on = item.path === '/' ? (r === '/' || r === '') : r.indexOf(item.path) === 0;
            return '<a class="dft-tab' + (on ? ' is-on' : '') + '" href="#' + item.path + '"' + (on ? ' aria-current="page"' : '') + '>' + item.label + '</a>';
        }).join('');
    }

    function shell() {
        return '' +
            '<header class="dft-top">' +
            '<a class="dft-brand" href="#/">' +
            '<span class="dft-brand-name">' + D.esc(D.BRAND.name) + '</span>' +
            '<span class="dft-brand-tag">' + D.esc(D.BRAND.tagline) + ' · ' + D.esc(D.BRAND.city) + '</span>' +
            '</a>' +
            '<span class="dft-rate">' + D.BRAND.rate + ' ج.م / ساعة</span>' +
            '</header>' +
            '<nav class="dft-tabs" aria-label="أقسام النظام">' + navHtml() + '</nav>' +
            '<main class="dft-main" id="dft-view"></main>' +
            '<footer class="dft-foot">' +
            '<span>Study Book · نظام معلومات مساحة مذاكرة — مشروع مادة أساسيات نظم المعلومات</span>' +
            '<span>الأسعار بالجنيه المصري</span>' +
            '</footer>';
    }

    function scrollTop() {
        var el = document.scrollingElement || document.documentElement;
        return el ? el.scrollTop : 0;
    }
    function restoreScroll(y) {
        var el = document.scrollingElement || document.documentElement;
        if (el) el.scrollTop = y;
    }

    function render(keepScroll) {
        if (!root) return;
        var y = keepScroll ? scrollTop() : 0;
        var view = root.querySelector('#dft-view');
        if (view) {
            view.innerHTML = (flash ? '<div class="dft-flash">' + D.esc(flash) + '</div>' : '') + viewFor(route());
            flash = '';
        }
        var tabs = root.querySelector('.dft-tabs');
        if (tabs) tabs.innerHTML = navHtml();
        var note = root.querySelector('#dft-storage-note');
        if (note && S.adapter.note) note.textContent = S.adapter.note;
        if (keepScroll) restoreScroll(y);
        applyFilters();
        startTimer();
    }

    /* ---------- الفلترة والبحث ---------- */
    function applyFilters() {
        var list = root.querySelector('#dft-book-list');
        if (list) {
            var q = bookQuery.trim();
            var shown = 0;
            Array.prototype.forEach.call(list.children, function (li) {
                var matchQ = !q || (li.getAttribute('data-title') + ' ' + li.getAttribute('data-author')).indexOf(q) !== -1;
                var matchC = bookCat === 'الكل' || li.getAttribute('data-cat') === bookCat;
                var show = matchQ && matchC;
                li.style.display = show ? '' : 'none';
                if (show) shown++;
            });
            var count = root.querySelector('#dft-book-count');
            if (count) count.textContent = shown + ' كتاب' + (shown === 0 ? ' — مفيش نتيجة للبحث ده' : '');
        }
        var mlist = root.querySelector('#dft-menu-list');
        if (mlist) {
            Array.prototype.forEach.call(mlist.querySelectorAll('.dft-menu-group'), function (g) {
                var show = menuCat === 'الكل' || g.getAttribute('data-group') === menuCat;
                g.style.display = show ? '' : 'none';
            });
        }
    }

    /* ---------- المؤقت ---------- */
    function startTimer() {
        if (timer) { clearInterval(timer); timer = null; }
        var el = root && root.querySelector('#dft-timer');
        if (!el) return;
        var inAt = Number(el.getAttribute('data-in'));
        timer = setInterval(function () {
            var node = root && root.querySelector('#dft-timer');
            if (!node) { clearInterval(timer); timer = null; return; }
            node.textContent = D.clock(Date.now() - inAt);
            var total = root.querySelector('#dft-live-total');
            if (total && S.store.session) total.textContent = D.money(S.billFor(S.store.session).total);
        }, 1000);
    }

    /* ---------- الأفعال ---------- */
    function nextCode() {
        var used = S.allSessions().map(function (s) { return s.code; });
        var n = 1201;
        while (used.indexOf(D.code('DF', n)) !== -1) n++;
        return D.code('DF', n);
    }

    function freeTable() {
        var taken = S.getGuests().map(function (g) { return g.table; });
        if (S.store.session) taken.push(S.store.session.table);
        for (var i = 0; i < D.TABLES.length; i++) {
            if (taken.indexOf(D.TABLES[i]) === -1) return D.TABLES[i];
        }
        return D.TABLES[0];
    }

    function startSession() {
        if (S.store.session) return;
        S.store.session = {
            code: nextCode(),
            inAt: Date.now(),
            table: freeTable(),
            orders: [],
            paid: false
        };
        S.store.lastBill = null;
        S.persist();
        flash = 'الجلسة بدأت. الطربيزة ' + S.store.session.table + '.';
        if (location.hash !== '#/checkin') location.hash = '#/checkin';
        render();
    }

    function orderDrink(id) {
        var session = S.store.session;
        if (!session) {
            flash = 'ابدأ جلسة الأول عشان الطلب يتحسب عليها.';
            render();
            return;
        }
        var item = D.MENU.filter(function (m) { return m.id === id; })[0];
        if (!item) return;
        var line = session.orders.filter(function (o) { return o.id === id; })[0];
        if (line) line.qty += 1;
        else session.orders.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
        S.persist();
        flash = 'اتضاف ' + item.name + ' على الجلسة.';
        render(true);
    }

    function checkout() {
        var session = S.store.session;
        if (!session) return;
        var bill = S.billFor(session);
        bill.code = session.code;
        bill.table = session.table;
        bill.inAt = session.inAt;
        bill.paid = false;
        S.store.session = null;
        S.store.lastBill = bill;
        S.persist();
        flash = 'الجلسة اتقفلت والفاتورة جاهزة.';
        render();
    }

    function pay() {
        var bill = S.store.lastBill;
        if (!bill || bill.paid) return;
        bill.paid = true;
        S.store.closed.push({
            code: bill.code, inAt: bill.inAt, outAt: bill.outAt, table: bill.table,
            orders: bill.orders, paid: true
        });
        S.persist();
        flash = 'تم الدفع. الفاتورة اتسجلت في اللوحة.';
        render();
    }

    function newSession() {
        S.store.lastBill = null;
        S.persist();
        render();
    }

    function borrow(id) {
        var book = D.BOOKS.filter(function (b) { return b.id === id; })[0];
        if (!book) return;
        var prev = S.bookState(id);
        S.store.books[id] = {
            borrowed: true,
            dueAt: Date.now() + 7 * 86400000,
            loans: (prev && prev.loans ? prev.loans : 0) + 1
        };
        S.persist();
        flash = 'اتسجلت استعارة «' + book.title + '»، ترجعه خلال أسبوع.';
        render(true);
    }

    function giveBack(id) {
        var prev = S.bookState(id) || {};
        S.store.books[id] = { borrowed: false, dueAt: null, loans: prev.loans || 0 };
        S.persist();
        flash = 'تم إرجاع الكتاب للرف.';
        render(true);
    }

    function startNewDay() {
        confirmNewDay = false;
        store2NewDay();
        render();
    }

    function store2NewDay() {
        S.store.session = null;
        S.store.lastBill = null;
        S.store.dayStart = Date.now();
        viewDay = S.store.dayStart;
        S.persist();
        flash = 'بدأ يوم جديد. جلسات النهاردة اتشالت، وأرقام الأيام اللي فاتت زي ما هي.';
    }

    function resetDemo() {
        if (!confirmReset) {
            confirmReset = true;
            flash = 'اضغط الزرار تاني عشان تمسح بيانات التجربة.';
            render(true);
            setTimeout(function () { confirmReset = false; }, 4000);
            return;
        }
        confirmReset = false;
        S.store.session = null;
        S.store.closed = [];
        S.store.books = {};
        S.store.lastBill = null;
        S.store.dayStart = null;
        viewDay = null;
        S.persist();
        flash = 'تم مسح بيانات التجربة.';
        render();
    }

    /* ---------- الأحداث ---------- */
    function onClick(event) {
        var target = event.target.closest ? event.target.closest('[data-action]') : null;
        if (target) {
            var action = target.getAttribute('data-action');
            if (action === 'start') startSession();
            else if (action === 'order') orderDrink(target.getAttribute('data-id'));
            else if (action === 'checkout') checkout();
            else if (action === 'pay') pay();
            else if (action === 'new-session') newSession();
            else if (action === 'borrow') borrow(target.getAttribute('data-id'));
            else if (action === 'return') giveBack(target.getAttribute('data-id'));
            else if (action === 'reset') resetDemo();
            else if (action === 'new-day') { confirmNewDay = true; render(true); }
            else if (action === 'new-day-cancel') { confirmNewDay = false; render(true); }
            else if (action === 'new-day-confirm') startNewDay();
            else if (action === 'pick-day') {
                var d = Number(target.getAttribute('data-day'));
                viewDay = d;
                confirmNewDay = false;
                render();
            }
            return;
        }
        var chip = event.target.closest ? event.target.closest('.dft-chip--btn') : null;
        if (chip) {
            var group = chip.parentNode;
            Array.prototype.forEach.call(group.children, function (c) { c.classList.remove('is-on'); });
            chip.classList.add('is-on');
            if (group.id === 'dft-book-cats') { bookCat = chip.getAttribute('data-cat'); applyFilters(); }
            if (group.id === 'dft-menu-cats') { menuCat = chip.getAttribute('data-cat'); applyFilters(); }
        }
    }

    function onInput(event) {
        if (event.target && event.target.id === 'dft-book-q') {
            bookQuery = event.target.value;
            applyFilters();
        }
    }

    function onHash() { render(); }

    function mount(el, options) {
        options = options || {};
        root = el;
        if (options.images) {
            Object.keys(options.images).forEach(function (k) { if (options.images[k]) D.IMAGES[k] = options.images[k]; });
        }
        if (options.adapter) S.adapter = options.adapter;
        S.setHistory(D.seedHistory(Date.now()));
        S.setGuests(D.seedGuests(Date.now()));
        S.hydrate();
        root.innerHTML = '<div class="dft-app" lang="ar" dir="rtl">' + shell() + '</div>';
        root.addEventListener('click', onClick);
        root.addEventListener('input', onInput);
        window.addEventListener('hashchange', onHash);
        render();
        return {
            destroy: function () {
                if (timer) clearInterval(timer);
                root.removeEventListener('click', onClick);
                root.removeEventListener('input', onInput);
                window.removeEventListener('hashchange', onHash);
                root.innerHTML = '';
            }
        };
    }

    window.Daftar.mount = mount;
})();
