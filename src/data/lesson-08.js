export default {
  title: "第 8 讲 字符串基础",
  subtitle: "一串字符的容器",
  total: 25,
  category: "语法与基础算法",
  slides: [
    /* ===== 1 封面 ===== */
    { id: 1, type: "cover", title: "字符串基础", subtitle: "一串字符的容器", chapterTag: false, data: { accentWord: "字符串", meta: ["青少年信息学竞赛 C++ 入门课程", "CSP-J/S 冲刺 · 第 8 讲"] } },

    /* ===== 2 钩子 ===== */
    {
      id: 2, type: "dialog", title: "文字怎么存？", subtitle: "从单个数、一堆数，到一串文字", chapterTag: "第 8 讲 · 开场",
      data: { 
        lines: [ 
          { who: "student", text: "小 C，前面我们学了用 <code>int</code>、<code>double</code> 可以存一个数，上节课又学了用 <code>int a[100]</code> 可以存一堆数。" }, 
          { who: "student", text: "那如果是像 `Hello World` 这样的一串文字，该怎么存呢？" }, 
          { who: "robot", text: "你想想，第 3 讲我们学了用 <code>char</code> 可以存一个字母。按照上节课学数组的思路，能不能用 <code>char a[100]</code> 来存一串字母呢？" }, 
          { who: "student", text: "哇，对哦！感觉可行。" }, 
          { who: "robot", text: "但是！数组的长度是固定的。<br>如果一篇文章有 1 万字，<code>char a[100]</code> 直接越界崩盘；如果只存个 `Hi`，又白白浪费了 98 个格子。" }, 
          { who: "student", text: "这也太不灵活了。有没有能自动变长的武器？" }, 
          { who: "robot", text: "当然有！在 C++ 中，我们需要请出一位新朋友：<b>字符串（string）</b>。它就像一卷会自动变长的智能卷轴，完美解决了这个问题！" } 
        ] 
      }
    },

    /* ===== 3 上节回顾 ===== */
    {
      id: 3, type: "timeline", variant: "review", title: "上节课回顾", subtitle: "一维数组",
      data: { items: [ { icon: "📦", badge: "定义", title: "数组基础", desc: "连续空间", points: ["下标从0开始", "大小是n，取到n-1"] }, { icon: "🏆", badge: "算法", title: "打擂台", desc: "求最值", points: ["max_val = a[0]", "循环遍历更新"] }, { icon: "💥", badge: "急救", title: "大数组防崩", desc: "栈溢出", points: ["必须开在main外面", "全局变量"] }, { icon: "🔄", badge: "逆序实战", desc: "下标随意控", points: ["倒着遍历", "起止控制"] } ] }
    },

    /* ===== 4 本讲作战地图 ===== */
    {
      id: 4, type: "timeline", variant: "map", title: "本讲作战地图", subtitle: "四大实战任务，搞定文字处理",
      data: { 
        items: [ 
          { icon: "🏷️", badge: "任务一", title: "拼接与测长", desc: "解决“存文字并组合”的需求", points: ["用 string 存名字", "用 + 号拼装", "用 .length() 测量"] }, 
          { icon: "📖", badge: "任务二", title: "读入一整句话", desc: "解决“带空格读不全”的痛点", points: ["cin 遇到空格就停", "getline 读整行"] }, 
          { icon: "💣", badge: "任务三", title: "机房排雷", desc: "解决“读入莫名变空”的 Bug", points: ["混合输入时的幽灵回车", "cin.ignore() 吃掉回车"] }, 
          { icon: "🛡️", badge: "任务四", title: "初赛闯关", desc: "解决“老古董代码”的必考坑", points: ["char 数组存字符串", "避开隐形 \\0 越界崩溃"] } 
        ] 
      }
    },

    /* ===== 5 string 基础与“点号”魔法 ===== */
    {
      id: 5, type: "split", title: "什么是 string？", subtitle: "能自动伸缩的“字母袋”", chapterTag: "第 8 讲 · 概念理解",
      data: {
        intro: "📖 刚才我们说到 <code>char a[100]</code> 很容易浪费或者越界。<br>为了拯救大家，C++ 发明了一个高级工具 <code>string</code>。你可以把它想象成一个<b>自动变长、自带工具箱的魔法字母袋</b>。",
        panes: [
          {
            title: "❌ 以前的痛点：死板的数组",
            icon: "📦",
            items: [
              { desc: "<code>char a[100];</code><br><br>哪怕你只存一个 <code>\"Hi\"</code>，也要占着 100 个格子的空间。<br>如果存一篇文章超过了 100 个字，直接越界崩溃。" }
            ]
          },
          {
            title: "✅ 现在的神器：智能的 string",
            icon: "✨",
            items: [
              { desc: "不管你是存 1 个字母，还是存 1 万个字，<code>string</code> 都会<b>自动撑大</b>，绝不浪费也绝不越界。<br><br>就像一条可以无限拼接的珍珠项链：<br><div style='display:flex; gap:4px; justify-content:center; margin-top:10px; font-family:var(--font-code);'><span style='background:#e0ebff; padding:6px 10px; border-radius:20px 0 0 20px;'>H</span><span style='background:#e0ebff; padding:6px 10px;'>e</span><span style='background:#e0ebff; padding:6px 10px;'>l</span><span style='background:#e0ebff; padding:6px 10px;'>l</span><span style='background:#e0ebff; padding:6px 10px; border-radius:0 20px 20px 0;'>o</span></div>" }
            ]
          }
        ],
        footer: '<b>📌 如何使用它？</b><br>你只要把它当成一个普通的变量，用加号 <code>+</code> 就能把两串字母接在一起，就像拼积木一样！'
      }
    },

    /* ===== 6 string 的基础操作与点号魔法 ===== */
    {
      id: 6, type: "code-split", title: "string 的基础操作", subtitle: "定义、拼接与点号语法", chapterTag: "第 8 讲 · 概念理解",
      data: {
        intro: "📖 我们来看看这个“魔法字母袋”怎么用。<br>注意：因为它是 C++ 高级工具，它自带了很多技能。我们用<b>点（<code>.</code>）</b>来呼叫它的技能。",
        codeFile: "codes/lesson-08/string-basic.cpp",
        snippet: "main",
        annotations: [
          { line: 6, title: "string s1 = \"Hello\";", desc: "创建一个叫 s1 的字母袋，装上 Hello" },
          { line: 8, title: "string s3 = s1 + \" \" + s2;", desc: "拼接：直接用 + 号把它们缝在一起" },
          { line: 11, title: "s3.length()", desc: "点号魔法：点一下 s3，呼叫它自带的“测长仪”，问它有多长" }
        ],
        output: "Hello World\n11",
        extra: { 
          desc: '<b>💡 什么是“点号语法”？</b><br>点号 <code>.</code> 的意思是“呼叫”。<br><code>s3</code> 是那个袋子，<code>.length()</code> 是袋子里自带的尺子。<code>s3.length()</code> 的意思就是：**嘿 s3，用你的尺子量一下自己有多长！**<br>注意：千万别漏了后面的小括号 <code>()</code>。', 
          variant: 'flat' 
        }
      }
    },

    /* ===== 7 认知冲突：带空格的句子 ===== */
    {
      id: 7, type: "dialog", title: "cin 的尴尬", subtitle: "为什么只读到了一个词？", chapterTag: "第 8 讲 · 概念理解",
      data: { lines: [ { who: "student", text: "小 C，我用了 <code>cin >> s;</code>，输入 `Hello World`，结果输出只有 `Hello`！后面的词呢？" }, { who: "robot", text: "因为 <code>cin</code> 是个挑剔的收信人，它遇到<b>空格</b>或<b>回车</b>，就以为你这句话说完了，直接停止读取。" }, { who: "student", text: "那我要读入一整句带空格的英文怎么办？" }, { who: "robot", text: "我们需要换一位细心的收信人——<code>getline(cin, s);</code>。<br>只要你不敲回车，它就把一整行连汤带水全收进变量里。" } ] }
    },

    /* ===== 8 幽灵回车陷阱 ===== */
    {
      id: 8, type: "code-walkthrough", title: "眼见为实：幽灵回车", subtitle: "程序为什么不理我？", chapterTag: "第 8 讲 · 概念理解",
      data: { 
        intro: "学会 getline 之后，很多同学马上写出了这样的代码：先读数字，再读字符串。结果发现字符串读了个“寂寞”。<br>看下面这段代码，猜猜为什么会这样：", 
        codeFile: "codes/lesson-08/_error-ghost-enter.cpp", 
        snippet: "main", 
        steps: [ 
          { title: "正常输入", line: 7, vars: { n: "5" }, note: "输入 5 并敲回车。此时缓冲区里留下了 5 和一个【回车符】。" },
          { title: "cin 吃饱了", line: 7, vars: { n: "5" }, note: "<code>cin >> n</code> 把 5 拿走了，但把【回车符】留在了传送带上。" },
          { title: "幽灵来袭", line: 9, vars: { s: "空字符串" }, note: "<code>getline</code> 看到传送带上有个回车符，以为这行已经结束了，直接读了个空！" }
        ], 
        footer: '<b>📌 急救解药</b>：在 <code>cin >> n;</code> 之后，加一句 <code>cin.ignore();</code>，把那个垃圾回车吃掉。'
      }
    },

    /* ===== 9 缓冲区原理解析 ===== */
    {
      id: 9, type: "grid", title: "缓冲区原理解析与解药", subtitle: "幽灵回车到底在哪？", chapterTag: "第 8 讲 · 概念理解",
      data: {
        cards: [
          { icon: "🚚", title: "传送带", desc: "键盘输入的内容，先被放在一个叫缓冲区的传送带上。敲回车，代表包裹打包完毕。" },
          { icon: "🤖", title: "cin 的机器人", desc: "只搬走它需要的数字，遇到空格或回车就停止。留下回车在原地。" },
          { icon: "👻", title: "getline 的机器人", desc: "<b>get</b> (获取) + <b>line</b> (行)。<br>看到残留的回车，以为是完整的一行，直接收走了空行。" },
          { icon: "🧹", title: "ignore 清洁工", desc: "<b>ignore</b> (忽略)。<br><code>cin.ignore();</code> 的作用就是丢掉一个字符（通常是回车），清空传送带。" }
        ],
        extra: {
          title: "💡 救急解药 与 高手进阶",
          desc: `<div><b>✅ 急救解药（标准写法）</b>：<br>在 <code>cin >> n;</code> 和 <code>getline</code> 之间加上 <code>cin.ignore();</code> 即可完美解决。</div><div style="margin-top: 12px;"><b>🌟 高手进阶（补充知识）</b>：<br>C++ 还提供了一个更优雅的写法。不用单独写一行 ignore，直接把“吃掉前导空白字符”的动作写在 getline 里面：<br><br><code>getline(cin >> ws, s);</code></div><div style="margin-top: 8px;"><b>什么是 ws？</b><br><code>ws</code> 是英文 <b>whitespace</b>（空白字符）的缩写。<br><code>cin >> ws</code> 会在读入前，自动把前面所有的回车、空格、制表符全都当做垃圾吃掉。这个写法在老程序员里非常流行，大家混个眼熟即可。</div>`,
          variant: "card-primary"
        }
      }
    },

    /* ===== 10 字符串遍历演示 ===== */
    {
      id: 10, type: "code-split", title: "字符串的遍历", subtitle: "像数组一样处理字符串",
      data: { 
        intro: "📖 <code>string</code> 本质上就是一个字符数组，所以依然可以用下标 <code>s[i]</code> 访问每一个字符。<br>配合 <code>s.length()</code>，就可以从头到尾把它看个遍。", 
        codeFile: "codes/lesson-08/string-length.cpp", 
        snippet: "main", 
        annotations: [ 
          { line: 8, title: "getline(cin, s);", desc: "读取整行字符串" }, 
          { line: 11, title: "for (int i = 0; i < s.length(); i++)", desc: "循环条件：小于字符串长度" }, 
          { line: 12, title: "if (s[i] == 'a')", desc: "判断每个字符是不是 'a'" }, 
          { line: 13, title: "count_a++;", desc: "如果是，计数器加1" } 
        ], 
        output: "（输入：banana）\n字母 a 出现了 3 次" 
      }
    },
    /* ===== 11 练习1：统计字符 ===== */
    {
      id: 11, type: "level-map", title: "课堂练习1：统计字符", subtitle: "统计数字字符的个数", chapterTag: "第 8 讲 · 实战演练",
      data: { 
        question: { title: "题干", desc: "输入一行字符串，统计其中数字字符（'0'~'9'）的个数。<br>输入样例：<code>C++ 2026</code>　输出样例：<code>4</code>", timer: "⏱ 限时 6 分钟" }, 
        hints: ["用 <code>getline</code> 读入整行", "复用刚才的 for 循环框架", "判断字符是否在 '0' 到 '9' 之间：<code>s[i] >= '0' && s[i] <= '9'</code>"], 
        answer: { codeFile: "codes/lesson-08/string-count.cpp", snippet: "main" }, 
        analysis: { title: "📖 解析", desc: "字符的底层是 ASCII 码，数字字符 '0' 到 '9' 是连续排列的，所以可以直接用大于等于和小于等于来比较。" } 
      }
    },

    /* ===== 12 趣味引入：人类是怎么判断回文的？ ===== */
    {
      id: 12, type: "dialog", title: "语文课上的“回文”", subtitle: "人的直觉 vs 机器的笨拙", chapterTag: "第 8 讲 · 概念理解",
      data: {
        lines: [
          { who: "student", text: "小 C，语文课上学过一副绝妙的对联：<b>“上海自来水来自海上”</b>。不管正着读还是倒着读，居然一模一样！" },
          { who: "robot", text: "没错！这叫<b>回文</b>。在数学里也有，比如 12321，叫回文数。英文里比如 <code>level</code>，叫回文字符串。" },
          { who: "student", text: "对哦，我一眼就能看出来它是回文。这有什么难的吗？" },
          { who: "robot", text: "那是因为你有眼睛和聪明的大脑。当你“一眼看过去”的时候，你的大脑其实是在默默做一件事：<br><b>拿第一个字和最后一个字比，拿第二个字和倒数第二个字比……</b>依次往中间靠拢。" },
          { who: "student", text: "对！就像照镜子一样，看两边对不对齐。" },
          { who: "robot", text: "但是，<b>计算机没有眼睛</b>，它看不见全局，只认识一个个下标。<br>如果要让它来判断，我们就必须给它<b>造两只眼睛</b>：一只眼睛盯着最前面，另一只眼睛盯着最后面。" },
          { who: "student", text: "盯着看，然后呢？" },
          { who: "robot", text: "然后让这两只眼睛<b>同步向中间移动</b>。如果它们看到的字母一直一模一样，那就是回文；只要发现有一对不一样，那就立刻喊停！<br>看下一页的动画，你就明白这两只眼睛是怎么工作的了。" }
        ]
      }
    },

    /* ===== 13 动画演示：双指针向中间靠拢 ===== */
    {
      id: 13, type: "binary-search-animation", title: "眼见为实：双指针判断回文", subtitle: "计算机是怎么一步步走过去的", chapterTag: "第 8 讲 · 过程演示",
      data: {
        mode: "two-pointer", 
        items: ['w', 'o', 'j', 'f', 'l', 'f', 'o', 'o', 'w'], 
        steps: [
          { left: 0, right: 8, note: "计算机派出了两个小弟：L（左手）指向最左边，R（右手）指向最右边。" },
          { left: 0, right: 8, note: "第一轮比对。<br>L 说：我这里是 'w'；R 说：我这里是 'w'。<br>两人发现一样，于是同时向中间走一步。" },
          { left: 1, right: 7, note: "第二轮比对。<br>L 走到 'o'，R 走到 'o'。<br>依然相等！继续向中间靠拢。" },
          { left: 2, right: 6, note: "第三轮比对。<br>L 走到 'j'，R 走到 'f'。<br>糟了，不相等！" },
          { left: 2, right: 6, mismatch: true, result: "No", note: "只要发现有一对不一样，说明它绝对不是回文，立刻终止比对！<br>最终得出结果：No。" }
        ]
      }
    },

    /* ===== 14 代码演示：回文判断（分步搭建） ===== */
    {
      id: 14, type: "level-map", title: "代码落地：回文判断", subtitle: "把手指移动翻译成代码", chapterTag: "第 8 讲 · 实战演练",
      data: { 
        question: { 
          title: "题干", 
          desc: "把刚才“双指针剥洋葱”的思维翻译成代码。是回文输出 <code>Yes</code>，否则 <code>No</code>。", 
          timer: "⏱ 限时 10 分钟" 
        }, 
        hints: [
          "用双指针：一个指向开头，一个指向结尾", 
          "如果左右对称位置的字符不一样，就不是回文", 
          "循环条件是 <code>left &lt; right</code>"
        ], 
        steps: [
          {
            title: "思路 1：准备左右指针",
            desc: "定义两个变量 left 指向头（0），right 指向尾（s.length() - 1）。再定义一个布尔变量记录结果，先假设它是回文（true）。",
            highlightLines: [10, 11],
            hiddenLines: [13, 14, 15, 16, 17, 18, 19, 20, 22, 23],
            placeholder: "    // ... 准备开始比较 ..."
          },
          {
            title: "思路 2：让指针往中间靠",
            desc: "用 while 循环。只要 left 还在 right 的左边（还没相遇），就说明还没比完。",
            highlightLines: [13],
            hiddenLines: [14, 15, 16, 17, 18, 19, 20, 22, 23],
            placeholder: "        // ... 循环体内部逻辑待编写 ..."
          },
          {
            title: "思路 3：发现不相等",
            desc: "比较 s[left] 和 s[right]。如果发现不一样，说明不是回文，把 is_pal 改为 false，并且用 break 直接终止循环。",
            highlightLines: [14, 15, 16, 17],
            hiddenLines: [18, 19, 20, 22, 23],
            placeholder: "        // ... 如果相等的话，指针该怎么动？ ..."
          },
          {
            title: "思路 4：指针靠拢",
            desc: "如果当前左右相等，就让 left 向右走（left++），right 向左走（right--），继续比下一对。",
            highlightLines: [18, 19],
            hiddenLines: [22, 23],
            placeholder: "    // ... 循环结束，输出结果 ..."
          },
          {
            title: "思路 5：输出结果",
            desc: "循环结束后，根据 is_pal 是 true 还是 false，输出 Yes 或 No。",
            highlightLines: [22, 23],
            hiddenLines: []
          }
        ],
        answer: { codeFile: "codes/lesson-08/palindrome.cpp", snippet: "main" }, 
        analysis: { 
          title: "📖 解析", 
          desc: "利用左右两个下标向中间靠拢，每次比较对应的字符。这就是双指针的雏形。<br><b>注意</b>：只要发现一对不相等，就可以直接 break 结束。" 
        },
        extra: {
          title: "🔮 扩展：如果非要判断中文回文呢？",
          desc: `<div>刚才在引入页我们提到了，普通 <code>string</code> 切汉字会乱码。如果一定要在 C++ 里判断中文回文，该怎么写？</div><div>我们需要引入一种叫 <b><code>wstring</code></b>（宽字符串）的容器。它里面的每个元素占 4 个字节，刚好能装下一个完整的汉字。</div><div><b>具体写法：</b><br><pre style="background:#1e2a44; color:#e6f1ff; padding:10px; border-radius:6px; font-size:13px; line-height:1.5; margin-top:6px;"><code>#include &lt;string&gt;\n\n// 在字符串前加 L，表示这是一个宽字符串\nwstring s = L"上海自来水来自海上"; \n\n// 此时 s[i] 就能切出一个完整汉字了\nif (s[0] == s[s.length() - 1]) {\n    // 可以正常判断\n}\n</code></pre></div><div><b>为什么不建议在竞赛里用？</b><br>因为 <code>wstring</code> 的输入输出很麻烦，而且 CSP 竞赛 99% 都是英文字符处理。这就是为什么我们在第 22 讲讲编码时，要彻底搞懂底层的原理。</div>`,
          variant: "card-primary"
        }
      }
    },

    /* ===== 15 认知冲突：初赛必考的 char[] ===== */
    {
      id: 15, type: "dialog", title: "复赛爽了，初赛怎么办？", subtitle: "揭开 char[] 的面纱", chapterTag: "第 8 讲 · 概念理解",
      data: { lines: [ { who: "student", text: "小 C，string 这么方便，有长度还能直接加，我以后全用它！" }, { who: "robot", text: "复赛用 string 没问题。但在 C 语言那个没有 string 的年代（初赛极爱考），人们只能用上一讲学的 <b>字符数组 char[]</b> 来存字符串。" }, { who: "student", text: "char[] 和 string 有什么区别吗？" }, { who: "robot", text: "区别大了！C 语言底层有一个反人类的设定：每个字符串最后必须强行藏一个<b>隐形的休止符 <code>\\0</code></b>。如果你忘了留位置，就会输出乱码甚至崩溃！" } ] }
    },

    /* ===== 16 char[] 与 \0 ===== */
    {
      id: 16, type: "code-walkthrough", title: "眼见为实：竹简与休止符", subtitle: "初赛必考的 \\0", chapterTag: "第 8 讲 · 概念理解",
      data: { 
        intro: "看这段古董代码：<code>char s[] = \"Hello\";</code><br>看起来很完美，但计算机怎么知道这个字符串到哪里结束呢？", 
        codeFile: "codes/lesson-08/_error-char-array.cpp", 
        snippet: "main", 
        steps: [ 
          { title: "看似完美", line: 6, vars: { "s[]": "{H,e,l,l,o}" }, note: "我们定义了一个字符数组 <code>s[]</code> 并塞进了 5 个字母。" },
          { title: "隐形的尾巴", line: 6, vars: { "s[]": "需要 6 个空间" }, note: "在 C 语言底层，为了让计算机知道句子在哪里结束，最后必须有一个隐形的 <code>\\0</code>。<br>所以，你其实需要 6 个格子！" },
          { title: "越界后果", line: 7, vars: { s: "乱码" }, note: "如果内存越界，或者找不到休止符，程序会一直往后读，输出一堆乱码。" }
        ], 
        footer: '<b>📌 初赛口诀</b>：字符数组要多开 1 格，因为结尾有隐形休止符 <code>\\0</code>。这也是为什么 <code>string</code> 比 <code>char[]</code> 好用一万倍的原因！'
      }
    },

    /* ===== 17 初赛小知识 ===== */
    {
      id: 17, type: "grid", title: "初赛小知识：字符串与数组", subtitle: "CSP-J/S 初赛常考", chapterTag: "第 8 讲 · 初赛渗透",
      data: { cards: [ { icon: "🆚", title: "string vs char[]", desc: "<code>string</code> 自动管理长度，安全；<br><code>char[]</code> 必须手动预留 <code>\\0</code> 的位置。" }, { icon: "📏", title: "长度计算", desc: "<code>string</code> 用 <code>s.length()</code>；<br><code>char[]</code> 用 <code>strlen(s)</code>（遇到 <code>\\0</code> 停下）。" }, { icon: "🔗", title: "拼接", desc: "<code>string</code> 直接用 <code>+</code>；<br><code>char[]</code> 要用 <code>strcat(s1, s2)</code>。" }, { icon: "🛑", title: "结束符", desc: "只要涉及字符数组的内存分析，永远不要忘了那个占位置的 <code>\\0</code>。" } ] }
    },

    /* ===== 18 课堂小测 ===== */
    {
      id: 18, type: "quiz", title: "课堂小测", subtitle: "字符串与读入陷阱", chapterTag: "第 8 讲 · 课堂小测",
      data: { 
        questions: [ 
          { id: 1, type: "single", difficulty: 2, source: "CSP-J 初赛真题练习 · 字符串", optionLayout: "horizontal", question: "执行 <code>string s; cin >> s;</code>，输入 <code>Hello World</code>，则 s 的值是？", options: [ { label: "A", text: "Hello World" }, { label: "B", text: "Hello", correct: true }, { label: "C", text: "World" }, { label: "D", text: "空字符串" } ], analysis: '<code>cin</code> 遇到空格就停止，所以只读到了空格前面的 Hello。' }, 
          { id: 2, type: "single", difficulty: 3, source: "CSP-J 2022 初赛模拟题 · 字符数组", optionLayout: "vertical", question: "下列字符数组的定义中，会引发编译错误或越界的是？", options: [ { label: "A", text: "<code>char s[5] = \"abcd\";</code>" }, { label: "B", text: "<code>char s[5] = \"abcde\";</code>", correct: true }, { label: "C", text: "<code>char s[10] = \"abc\";</code>" }, { label: "D", text: "<code>char s[] = \"a\";</code>" } ], analysis: '开 5 个格子，必须留 1 个给隐形休止符 <code>\\0</code>。<br>所以最多只能放 4 个可见字符。<br>B 选项有 5 个字母，加上 <code>\\0</code> 需要 6 个空间，会发生越界。' }, 
          { id: 3, type: "judge", difficulty: 2, source: "C++ 信息学奥赛总复习题 · 字符串", optionLayout: "two-cols", question: "使用 <code>getline(cin, s)</code> 可以读取包含空格的一整行字符串。", options: [ { label: "A", text: "正确", correct: true }, { label: "B", text: "错误" } ], analysis: '<code>getline</code> 会读取直到遇到回车符为止，包括中间的空格。' } 
        ] 
      }
    },

    /* ===== 19 今日总结 ===== */
    {
      id: 19, type: "quote", title: "今日总结", subtitle: "今天我们学会了",
      data: { text: "cin 遇空格就停，getline 才能读整行。", author: "—— 字符串第一课", points: [ "string 定义与拼接（像数字一样用）", "读整行：getline(cin, s)", "遍历：配合 s.length() 和 for 循环", "幽灵回车：cin 之后必须 cin.ignore()", "初赛考点：char[] 结尾有 \\0" ], highlight: { title: "📌 关键口诀", desc: "读带空格用 getline，前面有 cin 要 ignore；string 方便又好用，char 数组多留坑。" } }
    },

    /* ===== 20 课后作业 ===== */
    {
      id: 20, type: "grid", title: "课后作业 · OJ 实战", subtitle: "打开洛谷，完成以下 3 道题",
      data: { cards: [ { icon: "🟢", title: "基础 1 · P5015", link: "https://www.luogu.com.cn/problem/P5015", desc: "<b>标题统计</b><br>考察：getline、遍历<br>难度：★" }, { icon: "🟢", title: "基础 2 · P1914", link: "https://www.luogu.com.cn/problem/P1914", desc: "<b>小书童</b><br>考察：字符数组、ASCII<br>难度：★★" }, { icon: "🔴", title: "挑战 · P1553", link: "https://www.luogu.com.cn/problem/P1553", desc: "<b>数字反转</b><br>考察：字符串处理<br>难度：★★★" } ] }
    },

    /* ===== 21 知识清单 ===== */
    {
      id: 21, type: "grid", title: "第 8 讲 · 知识清单", subtitle: "一页看完本讲所有重点", chapterTag: "第 8 讲 · 复习",
      data: { cards: [ { icon: "📜", title: "string 基础", desc: "<b>头文件</b>：#include <string><br><b>拼接</b>：直接用 <code>+</code><br><b>长度</b>：<code>s.length()</code><br><b>优势</b>：自动扩容，不越界" }, { icon: "🔍", title: "读入的坑", desc: "<b>cin</b>：遇空格截断（只能读词）<br><b>getline</b>：读整行（遇回车停）<br><b>口诀</b>：带空格必须用 getline<br><b>注意</b>：需要包含 <string>" }, { icon: "👻", title: "幽灵回车", desc: "<b>原因</b>：cin 留下了换行符<br><b>后果</b>：getline 吞掉空行<br><b>解药</b>：cin.ignore() 吃掉它<br><b>位置</b>：必须在 getline 之前" }, { icon: "🎋", title: "初赛考法", desc: "<b>string</b>：自动管理长度<br><b>char[]</b>：必须多留 1 格给 <code>\\0</code><br><b>长度</b>：strlen 遇 <code>\\0</code> 停<br><b>陷阱</b>：数组开太小会乱码/越界" } ] }
    },

    /* ===== 22 答疑时间 ===== */
    {
      id: 22, type: "grid", title: "答疑时间", subtitle: "字符串常见 FAQ", chapterTag: "第 8 讲 · 答疑",
      data: { cards: [ { icon: "🆚", title: "string 能用 == 比较吗？", desc: "可以！<code>string s1, s2; if(s1 == s2)</code> 是合法的。<br>但如果是 <code>char[]</code>，绝对不能用 ==，必须用 <code>strcmp(s1, s2)</code>。" }, { icon: "📏", title: "length() 要减 1 吗？", desc: "不需要。如果长度是 5，合法下标就是 0 到 4。循环直接写 <code>i &lt; s.length()</code> 即可。" }, { icon: "🕳️", title: "getline 吞了数字怎么办？", desc: "这是输入流的状态错误。只要在 getline 前加上 <code>cin.ignore()</code> 吃掉回车即可。" }, { icon: "🔢", title: "怎么把字符串变数字？", desc: "非常高频的需求！用 <code>stoi(s)</code> 可以把 <code>\"123\"</code> 变成数字 123。第 12 讲会详细说。" } ] }
    },

    /* ===== 23 本讲英文单词 ===== */
    {
      id: 23, type: "glossary", title: "本讲英文单词", subtitle: "记牢拼写，理解原意", chapterTag: "第 8 讲 · 复习",
      data: { words: [ { word: "string", cn: "字符串", pron: "/strɪŋ/", origin: "英文原意“一串、线”", category: "概念" }, { word: "length", cn: "长度", pron: "/leŋθ/", origin: "英文原意“长度”", category: "概念" }, { word: "input", cn: "输入", pron: "/ˈɪnpʊt/", origin: "in(进) + put(放)", category: "概念" }, { word: "output", cn: "输出", pron: "/ˈaʊtpʊt/", origin: "out(出) + put(放)", category: "概念" }, { word: "palindrome", cn: "回文", pron: "/ˈpælɪndroʊm/", origin: "希腊语“跑回去”", category: "概念" }, { word: "ignore", cn: "忽略", pron: "/ɪɡˈnɔːr/", origin: "英文原意“不理睬”", category: "函数" } ] }
    },

    /* ===== 24 下节预告 ===== */
    {
      id: 24, type: "radial", title: "下节预告", subtitle: "第 9 讲 · 函数",
      data: { center: "函数", items: [ { text: "代码复用" }, { text: "定义与调用" }, { text: "参数与返回" }, { text: "作用域" } ] }
    },

    /* ===== 25 结束页 ===== */
    {
      id: 25, type: "ending", title: "第八讲结束", subtitle: "你的程序，能读懂文字了", chapterTag: false,
      data: { slogan: "科学教育 · 创新课程 | 像科学家一样思考，像工程师一样解决问题", extra: { title: "🌟 文本处理的第一步", desc: "今天，你的程序从只能处理数字，进化到了能处理文字。<br><br>但字符串的坑远不止这些。比如你想把一句话截断，或者找找里面有没有出现某个词，该怎么办？<br><br>下一讲，我们将打开字符串的‘工具箱’，见识一下什么叫真正的降维打击。<br><br>📌 <b>行动号召</b>：去洛谷把 P5015 标题统计刷掉。切记：<b>读一整行一定要用 getline！</b>", variant: "card-glow" } }
    },
  ],
};