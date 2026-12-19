// Magic_Board — بنك الأسئلة (النسخة الأولى)
// متوافق مع متصفح التلفاز (Chromium 56): بدون ?. و ?? و spread
// الأرقام بالصيغة المستعملة في المدرسة الجزائرية (1، 2، 3)

var LEVELS = ['التحضيري', 'الأولى ابتدائي', 'الثانية ابتدائي', 'الثالثة ابتدائي', 'الرابعة ابتدائي',
  'الخامسة ابتدائي', 'الأولى متوسط', 'الثانية متوسط', 'الثالثة متوسط'];

var SUBJECTS = [
  {id: 'math', name: 'الرياضيات', ready: true},
  {id: 'gen', name: 'ثقافة عامة', ready: true},
  {id: 'ar', name: 'العربية', ready: false},
  {id: 'fr', name: 'الفرنسية', ready: false},
  {id: 'en', name: 'الإنجليزية', ready: false},
  {id: 'sci', name: 'العلوم', ready: false},
  {id: 'hg', name: 'التاريخ والجغرافيا', ready: false},
  {id: 'isl', name: 'التربية الإسلامية', ready: false}
];

function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)) }
function shuffle(arr){
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t }
  return a;
}
// يبني سؤالاً بأربعة خيارات مختلفة، والإجابة الصحيحة في مكان عشوائي
function mk(text, correct, wrongs){
  var seen = {}, opts = [String(correct)]; seen[String(correct)] = 1;
  for (var i = 0; i < wrongs.length && opts.length < 4; i++){
    var w = String(wrongs[i]);
    if (!seen[w]){ seen[w] = 1; opts.push(w) }
  }
  var guard = 0;
  while (opts.length < 4 && guard++ < 50){
    var n = Number(correct);
    var c = isNaN(n) ? null : String(n + rnd(-9, 9));
    if (c !== null && !seen[c] && Number(c) >= 0){ seen[c] = 1; opts.push(c) }
  }
  opts = shuffle(opts);
  return {t: text, o: opts, a: opts.indexOf(String(correct))};
}
function near(x, spread, allowNeg){
  var r = [], guard = 0;
  while (r.length < 6 && guard++ < 60){
    var v = x + rnd(-spread, spread);
    if (v !== x && (allowNeg || v >= 0) && r.indexOf(v) < 0) r.push(v);
  }
  return r;
}
function sgn(n){ return n < 0 ? '(' + n + ')' : String(n) }

// ===== الرياضيات: أسئلة مولّدة حسب المستوى (صحيحة دائماً بالحساب) =====
var MATH = [
  // 0 التحضيري: العد والجمع البسيط حتى 10
  function(){
    if (Math.random() < 0.5){
      var n = rnd(2, 9), sq = mk('كم نجمة ترى؟', n, near(n, 2));
      sq.stars = n; return sq;
    }
    var a = rnd(1, 5), b = rnd(1, 4);
    return mk(a + ' + ' + b + ' = ؟', a + b, near(a + b, 2));
  },
  // 1 الأولى ابتدائي: الجمع والطرح حتى 20
  function(){
    if (Math.random() < 0.5){ var a = rnd(3, 12), b = rnd(2, 8); return mk(a + ' + ' + b + ' = ؟', a + b, near(a + b, 3)) }
    var c = rnd(8, 20), d = rnd(1, c - 2); return mk(c + ' − ' + d + ' = ؟', c - d, near(c - d, 3));
  },
  // 2 الثانية ابتدائي: الجمع والطرح حتى 100، والمقارنة
  function(){
    var k = rnd(0, 2);
    if (k === 0){ var a = rnd(12, 60), b = rnd(10, 39); return mk(a + ' + ' + b + ' = ؟', a + b, [a + b + 10, a + b - 10, a + b + 1, a + b - 1]) }
    if (k === 1){ var c = rnd(40, 99), d = rnd(11, c - 10); return mk(c + ' − ' + d + ' = ؟', c - d, [c - d + 10, c - d - 10, c - d + 1, c - d - 1]) }
    var x = rnd(10, 99), y = rnd(10, 99); while (y === x) y = rnd(10, 99);
    return mk('أيّ العددين أكبر: ' + x + ' أم ' + y + '؟', Math.max(x, y), [Math.min(x, y), Math.max(x, y) + 1, Math.min(x, y) - 1]);
  },
  // 3 الثالثة ابتدائي: جداول الضرب 2 إلى 5، والجمع حتى 1000
  function(){
    if (Math.random() < 0.6){ var a = rnd(2, 5), b = rnd(2, 10); return mk(a + ' × ' + b + ' = ؟', a * b, [a * b + a, a * b - a, a * (b + 2), a * b + 1]) }
    var c = rnd(120, 600), d = rnd(100, 399); return mk(c + ' + ' + d + ' = ؟', c + d, [c + d + 100, c + d - 100, c + d + 10, c + d - 10]);
  },
  // 4 الرابعة ابتدائي: جداول الضرب حتى 9، والقسمة البسيطة
  function(){
    var a = rnd(3, 9), b = rnd(3, 9);
    if (Math.random() < 0.6) return mk(a + ' × ' + b + ' = ؟', a * b, [a * b + a, a * b - b, a * b + 1, (a + 1) * b]);
    return mk((a * b) + ' ÷ ' + a + ' = ؟', b, [b + 1, b - 1, b + 2, a]);
  },
  // 5 الخامسة ابتدائي: ضرب عدد من رقمين، والأعداد العشرية
  function(){
    if (Math.random() < 0.5){ var a = rnd(12, 49), b = rnd(3, 9); return mk(a + ' × ' + b + ' = ؟', a * b, [a * b + b, a * b - b, a * b + 10, a * b - 10]) }
    var x = rnd(11, 89) / 10, y = rnd(11, 59) / 10, s = Math.round((x + y) * 10) / 10;
    function f(v){ return String(Math.round(v * 10) / 10) }
    return mk(f(x) + ' + ' + f(y) + ' = ؟', f(s), [f(s + 1), f(s - 1), f(s + 0.1), f(s - 0.1)]);
  },
  // 6 الأولى متوسط: أولوية العمليات
  function(){
    var a = rnd(2, 9), b = rnd(2, 6), c = rnd(2, 6), r = a + b * c;
    return mk(a + ' + ' + b + ' × ' + c + ' = ؟', r, [(a + b) * c, r + 1, r - 2, a * b + c]);
  },
  // 7 الثانية متوسط: الأعداد النسبية
  function(){
    var a = rnd(-9, 9), b = rnd(-9, 9); if (a === 0) a = -3; if (b === 0) b = 5;
    if (Math.random() < 0.5) return mk(sgn(a) + ' + ' + sgn(b) + ' = ؟', a + b, [a - b, -(a + b), a + b + 1, a + b - 1].concat(near(a + b, 4, true)));
    return mk(sgn(a) + ' × ' + sgn(b) + ' = ؟', a * b, [-(a * b), a + b, a * b + 1, a * b - 1].concat(near(a * b, 5, true)));
  },
  // 8 الثالثة متوسط: القوى والمعادلات البسيطة
  function(){
    if (Math.random() < 0.5){ var x = rnd(2, 9), a = rnd(2, 6), b = rnd(1, 15); return mk('حلّ المعادلة: ' + a + 'x + ' + b + ' = ' + (a * x + b) + '  ما قيمة x؟', x, [x + 1, x - 1, x + 2, a * x]) }
    var n = rnd(2, 5), p = rnd(2, 4), v = Math.pow(n, p);
    return mk(n + '^' + p + ' = ؟', v, [n * p, v + n, v - n, Math.pow(n, p - 1)]);
  }
];

// ===== ثقافة عامة: لكل المستويات =====
var GEN = [
  ['ما عاصمة الجزائر؟', 'الجزائر', ['وهران', 'قسنطينة', 'عنابة']],
  ['كم عدد أيام الأسبوع؟', '7', ['5', '6', '8']],
  ['ما أكبر كوكب في المجموعة الشمسية؟', 'المشتري', ['الأرض', 'المريخ', 'زحل']],
  ['ما الحيوان الملقب بسفينة الصحراء؟', 'الجمل', ['الحصان', 'الفيل', 'الحمار']],
  ['ما ألوان علم الجزائر؟', 'الأخضر والأبيض والأحمر', ['الأحمر والأبيض', 'الأخضر والأصفر', 'الأزرق والأبيض والأحمر']],
  ['في أي سنة استقلت الجزائر؟', '1962', ['1954', '1945', '1972']],
  ['كم رجلاً للعنكبوت؟', '8', ['6', '4', '10']],
  ['كم ساعة في اليوم؟', '24', ['12', '20', '30']],
  ['كم دقيقة في الساعة؟', '60', ['100', '30', '24']],
  ['كم عدد فصول السنة؟', '4', ['3', '5', '6']],
  ['ما العضو الذي يضخ الدم في الجسم؟', 'القلب', ['الرئة', 'المعدة', 'الكبد']],
  ['ما عملة الجزائر؟', 'الدينار', ['الدرهم', 'الريال', 'الجنيه']],
  ['ما أكبر دولة في إفريقيا مساحةً؟', 'الجزائر', ['مصر', 'نيجيريا', 'ليبيا']],
  ['ما البحر الذي يطل عليه شمال الجزائر؟', 'البحر الأبيض المتوسط', ['البحر الأحمر', 'بحر العرب', 'البحر الأسود']],
  ['كم عدد حروف الهجاء العربية؟', '28', ['26', '29', '30']],
  ['ما المدينة الملقبة بمدينة الجسور المعلقة؟', 'قسنطينة', ['تلمسان', 'بجاية', 'سطيف']],
  ['ما أسرع حيوان بري؟', 'الفهد', ['الأسد', 'الحصان', 'الغزال']],
  ['ما أكبر حيوان في العالم؟', 'الحوت الأزرق', ['الفيل', 'الزرافة', 'القرش']],
  ['كم عدد أضلاع المثلث؟', '3', ['4', '5', '6']],
  ['من أي جهة تشرق الشمس؟', 'الشرق', ['الغرب', 'الشمال', 'الجنوب']],
  ['ماذا تصنع النحلة؟', 'العسل', ['الحليب', 'الحرير', 'الشمع الأحمر']],
  ['عند كم درجة يغلي الماء؟', '100 درجة', ['50 درجة', '0 درجة', '200 درجة']],
  ['عند كم درجة يتجمد الماء؟', '0 درجة', ['10 درجات', '100 درجة', '50 درجة']],
  ['ما أقرب نجم إلى الأرض؟', 'الشمس', ['القمر', 'المريخ', 'نجم القطب']],
  ['ما اسم الكوكب الذي نعيش عليه؟', 'الأرض', ['المريخ', 'الزهرة', 'عطارد']],
  ['ما أكبر صحراء حارة في العالم؟', 'الصحراء الكبرى', ['صحراء غوبي', 'صحراء كالاهاري', 'صحراء أتاكاما']],
  ['أيّ هذه الحيوانات يبيض؟', 'الدجاجة', ['القطة', 'البقرة', 'الماعز']],
  ['ماذا يحتاج النبات ليصنع غذاءه؟', 'ضوء الشمس', ['الظلام', 'الملح', 'الرمل']],
  ['كم عدد الأسنان اللبنية عند الطفل؟', '20', ['32', '10', '28']],
  ['كم شهراً في السنة؟', '12', ['10', '11', '13']]
];

// يرجع سؤالاً جديداً للمادة والمستوى، مع تجنب تكرار أسئلة الثقافة في نفس الجولة
function makeQuestion(subject, level, used){
  if (subject === 'gen'){
    var pool = [];
    for (var i = 0; i < GEN.length; i++) if (!used['g' + i]) pool.push(i);
    if (!pool.length){ for (var k in used) if (k.charAt(0) === 'g') delete used[k]; return makeQuestion(subject, level, used) }
    var gi = pool[rnd(0, pool.length - 1)]; used['g' + gi] = 1;
    var g = GEN[gi];
    return mk(g[0], g[1], g[2]);
  }
  var lv = Math.max(0, Math.min(8, level | 0)), q, guard = 0;
  do { q = MATH[lv](); guard++ } while ((!q || q.a < 0 || used['m' + q.t + (q.stars || '')]) && guard < 20);
  used['m' + q.t + (q.stars || '')] = 1;
  return q;
}
