export default {
  title: "第 9 讲 函数",
  subtitle: "让代码可以复用",
  total: 25,
  category: "语法与基础算法",
  slides: [
    /* ===== 1 封面 ===== */
    {
      id: 1, type: "cover", title: "函数", subtitle: "让代码可以复用", chapterTag: false,
      data: { accentWord: "函数", meta: ["青少年信息学竞赛 C++ 入门课程", "CSP-J/S 冲刺 · 第 9 讲"] },
    },

    /* ===== 2 钩子 ===== */
    {
      id: 2, type: "dialog", title: "面条代码的绝望", subtitle: "为什么我们需要函数？", chapterTag: "第 9 讲 · 开场",
      data: {
        lines: [
          { who: "student", text: "小 C，上节课学了循环，我现在算阶乘可快了！比如算 \(5!\)，我写个 for 循环 5 秒钟搞定。" },
          { who: "robot", text: "不错。那如果老师让你算 \(1! + 2! + 3! + 4! + 5!\) 呢？" },
          { who: "student", text: "这也难不倒我！写一个外层 for 循环遍历 1 到 5，里面再套一个内层 for 循环算阶乘，累加起来就行。" },
          { who: "robot", text: "那如果，老师不仅让你算 \(5!\)，还让你单独输出 \(10!\) 和 \(20!\) 的值呢？" },
          { who: "student", text: "嗯……那我只能把那一坨“双层嵌套循环”复制粘贴三次？" },
          { who: "robot", text: "不仅如此，如果老师突然加了一条要求：“<b>阶乘增长太快，容易爆 int，必须用 long long，如果超过 20 还要输出错误提示。</b>”<br>你是不是得把复制出来的三段代码，里面的变量名、类型和判断，挨个改一遍？" },
          { who: "student", text: "天呐，如果以后还要算 \(30!\)，那主函数不得变成几百行的“意大利面条”？改漏一个就全崩了！" },
          { who: "robot", text: "这就是为什么有了循环，我们依然需要<b>函数</b>。<br>循环是用来处理“同类数据”的；而函数，是用来<b>打包“一整套复杂动作”</b>的。<br>如果有一个叫 <code>fact(n)</code> 的加工厂，主函数里只要写 <code>cout << fact(5)</code> 就行了，不管怎么改需求，只需要改加工厂内部一次！" },
        ]
      }
    },

    /* ===== 3 上节回顾 ===== */
    {
      id: 3, type: "timeline", variant: "review", title: "上节课回顾", subtitle: "数组与字符串",
      data: {
        items: [
          { icon: "📦", badge: "数组", title: "批量数据", desc: "连续空间", points: ["0到n-1", "配合for循环"] },
          { icon: "🏆", badge: "算法", title: "打擂台", desc: "求最值", points: ["循环遍历"] },
          { icon: "📜", badge: "字符串", title: "文本处理", desc: "string", points: ["智能卷轴", "getline"] },
          { icon: "🕳️", badge: "急救", title: "输入坑", desc: "幽灵回车", points: ["cin.ignore()"] },
        ],
      },
    },

    /* ===== 4 本讲作战地图 ===== */
    {
      id: 4, type: "timeline", variant: "map", title: "本讲作战地图", subtitle: "四站闯关，掌握工程化思维",
      data: {
        items: [
          { icon: "📦", badge: "第一站", title: "代码打包术", desc: "基础语法", points: ["解决顺序报错", "函数的定义与调用"] },
          { icon: "⚙️", badge: "第二站", title: "黑盒加工机", desc: "数据传输", points: ["原材料（实参）", "成品（返回值）"] },
          { icon: "🛡️", badge: "第三站", title: "黑盒的结界", desc: "核心机制", points: ["复印件调包计（值传递）", "局部变量的生死（作用域）"] },
          { icon: "🏆", badge: "第四站", title: "模块化实战", desc: "综合应用", points: ["质数判断机", "最大公约数"] },
        ],
      },
    },

        /* ===== 5 概念具象化：函数的黑盒模型 ===== */
    {
      id: 5, type: "split", title: "数学映射与黑盒", subtitle: "函数到底是个什么东西？", chapterTag: "第 9 讲 · 概念理解",
      data: {
        intro: "📖 数学里我们学过 \\(y = f(x)\\)。给一个 \\(x\\)，经过规则 \\(f\\) 的加工，得到一个 \\(y\\)。<br>C++ 的函数也是一台<b>黑盒加工机</b>。你可以把它想象成一台“榨汁机”。",
        panes: [
          {
            title: "榨汁机的结构",
            icon: "🧃",
            items: [
              { 
                desc: "<div style='text-align:center; font-size:40px; line-height:1.5;'><br>🍎 原材料<br>⬇️<br>⚙️ [ 机器内部 ]<br>⬇️<br>🧃 果汁<br><br></div><div style='text-align:center; font-weight:bold; color:var(--primary);'>输入什么，就加工什么，最后吐出结果。</div>" 
              }
            ]
          },
          {
            title: "拆解三大核心部件",
            icon: "⚙️",
            items: [
              { title: "📥 入口（参数）", desc: "机器需要的原材料（比如苹果）。调用时你塞进去什么，它就收到什么。" },
              { title: "⚙️ 加工（函数体）", desc: "机器内部的齿轮运转（大括号里的代码），负责把原材料加工成成品。" },
              { title: "📤 出口（返回值）", desc: "最后用 <code>return</code> 把成品（果汁）吐出来。如果机器不吐果汁，那就是空的（void）。" }
            ]
          }
        ],
        footer: '<b>📌 核心思想</b>：我们不需要知道榨汁机内部齿轮是怎么咬合的，只要知道塞进苹果，按下开关，就能喝到果汁。这就是函数的“封装”。'
      }
    },

    /* ===== 6 认识最简单的函数 ===== */
    {
      id: 6, type: "code-split", title: "最简单的机器", subtitle: "无参无返回值", 
      data: {
        intro: "📖 第一台机器最简单，它不需要你给原料（无参数），也不给你吐成品（无返回值），它的任务只是单纯地干一件事。",
        codeFile: "codes/lesson-09/func-basic-void.cpp", snippet: "main",
        annotations: [
          { line: 2, title: "void printStar()", desc: "<code>void</code> 表示“空的”，意思是它不吐出任何结果。括号是空的，表示不需要参数。" },
          { line: 3, title: "{ ... }", desc: "大括号里叫“函数体”，就是这台机器要干的活。" },
          { line: 7, title: "printStar();", desc: "在 main 里喊一声它的名字加括号，机器就启动了！" },
        ],
        output: "*****",
      }
    },

    /* ===== 7 冲突①：放错位置的尴尬 ===== */
    {
      id: 7, type: "code-walkthrough", title: "眼见为实：放错位置的尴尬", subtitle: "为什么编译器不认识它？", chapterTag: "第 9 讲 · 概念理解",
      data: {
        intro: "刚才的代码跑得很完美，因为你把 <code>printStar()</code> 写在了 <code>main()</code> 的上面。<br>如果你习惯了写流水账，把它写在了 <code>main()</code> 的下面，会发生什么？敲一下看看：",
        codeFile: "codes/lesson-09/_error-order.cpp", snippet: "main",
        steps: [
          { title: "进入主函数", line: 2, note: "程序从 main 的第一行开始看。" },
          { title: "尝试调用", line: 3, note: "执行到 <code>printStar();</code>。" },
          { title: "编译器罢工", line: 3, note: "报错：<code>'printStar' was not declared in this scope</code>。<br>编译器从第一行往下读，读到此时，它还没看到下面有个 printStar 函数。" }
        ],
        extra: { desc: '<b>📌 铁律</b>：C++ 是自上而下编译的。函数<b>必须</b>在调用它的地方前面出现。', variant: 'flat' }
      }
    },

    /* ===== 8 解药：声明与定义 ===== */
    {
      id: 8, type: "grid", title: "声明与定义", subtitle: "提前给编译器打个招呼", chapterTag: "第 9 讲 · 概念理解",
      data: {
        cards: [
          { icon: "🥇", title: "方法一：写最前面", desc: "把整个函数，直接剪贴到 <code>main</code> 函数的上方。<br>这是最常用、最不易出错的办法。" },
          { icon: "🥈", title: "方法二：提前声明", desc: "在 <code>main</code> 前面写一句 <code>void printStar();</code>（带分号）。<br>这叫作“函数声明”，也就是提前给编译器打招呼。" },
          { icon: "📄", title: "为什么要声明？", desc: "对于大工程，代码拆成几个文件时，必须靠头文件里的声明来沟通。" },
        ],
      }
    },

    /* ===== 9 函数的进阶：带参无返回值 ===== */
    {
      id: 9, type: "code-split", title: "函数的进阶：带参无返回", subtitle: "把数据塞给黑盒", 
      data: {
        intro: "📖 如果我想打印 * 号，但要指定打印几个呢？<br>这就需要让函数接收数据，也就是“参数”。<br>这里引出了两个极其重要的词汇：<b>形参</b>与<b>实参</b>。看代码体会一下：",
        codeFile: "codes/lesson-09/func-params-void.cpp", snippet: "main",
        annotations: [
          { line: 4, title: "void printStar(int n)", desc: "括号里的 <code>int n</code> 叫<b>【形参】</b>。<br>它是机器上的“进料口”，一个占位符，等待接收具体的数字。" },
          { line: 5, title: "for (int i = 0; i < n; i++)", desc: "在函数内部，你可以直接把形参 <code>n</code> 当成普通变量用。" },
          { line: 10, title: "printStar(3);", desc: "这里的 <code>3</code> 叫<b>【实参】</b>。<br>它是你真正塞进进料口的“水果”，也就是具体的数值。" },
        ],
        output: "***",
        extra: { 
          title: "💡 形参 vs 实参（必须搞懂的概念）",
          desc: "<div><b>【形参】（定义时）</b>：函数括号里写的变量名，比如 <code>int n</code>。它只是“形式”上的，现在没有值，只是预留了一个位置。</div><div><b>【实参】（调用时）</b>：你在 main 里调用函数时，括号里填入的真实数据，比如 <code>3</code>。这是“实际”参与运算的数据。</div><div><b>📌 黄金法则</b>：把实参塞给形参时，<b>类型必须匹配</b>。形参是 <code>int</code>（进料口规定放整数），实参也得是整数 <code>3</code>；如果你塞一个带小数的 <code>3.14</code>，机器可能就会卡住。</div>", 
          variant: "card-primary" 
        }
      },
    },

    /* ===== 10 核心进阶：带返回值 ===== */
    {
      id: 10, type: "code-split", title: "核心进阶：带返回值", subtitle: "黑盒终于会吐果汁了",
      data: {
        intro: "📖 刚才那台机器只负责干活（打印 * 号），不给结果（<code>void</code>）。<br>但现在，如果我们让机器算一个数的平方，并<b>把结果交还给我们</b>呢？<br>这就需要给机器装上一个“出汁口”——也就是<b>返回值</b>。看这段标准代码：",
        codeFile: "codes/lesson-09/func-basic.cpp", snippet: "main",
        annotations: [
          { line: 5, title: "int square(int x)", desc: "头上的 <code>int</code> 就是出汁口类型！它向全世界宣告：我这台机器最终会吐出一个整数。" },
          { line: 6, title: "return x * x;", desc: "用 <code>return</code> 把算出的果汁吐出来。<br>执行到这里，函数立刻结束！" },
          { line: 11, title: "int ans = square(a);", desc: "调用者可以用一个变量接住果汁，也可以直接塞进 cout 里。" },
        ],
        output: "25",
        extra: { 
          title: "💡 返回值的三条铁律", 
          desc: "<div>1. <b>类型必须对应</b>：头上写了 <code>int</code>，就绝对不能 <code>return 3.14;</code>。</div><div>2. <b>return 拥有最高权力</b>：只要执行到 <code>return</code>，后面的代码统统不跑了，函数直接结束。</div><div>3. <b>void 不能接果汁</b>：如果函数是 <code>void</code>，里面就不能写 <code>return 值;</code>，只能写光秃秃的 <code>return;</code>（或者干脆不写）。</div>", 
          variant: "card-primary" 
        }
      },
    },

    /* ===== 11 动画：函数调用栈 ===== */
    {
      id: 11, type: "function-call-animation", title: "透视：函数是怎么调用的", subtitle: "看看 main 是如何挂起的", chapterTag: "第 9 讲 · 概念理解",
      data: {
        intro: "当我们在 main 里调用 square(5) 时，内存里到底发生了什么？<br>看右侧的调用栈，注意程序执行的行号变化：",
        steps: [
          {
            stack: [{ id: 1, name: "main()", status: "running" }],
            line: 6, 
            code: "int result = square(5);",
            note: "main 函数正在运行，准备调用 square(5)。"
          },
          {
            stack: [
              { id: 1, name: "main()", status: "idle" },
              { id: 2, name: "square(5)", vars: { x: 5 }, status: "running" }
            ],
            line: 2,
            code: "return x * x;",
            note: "main 暂停（挂起），square(5) 带着参数 x=5 入栈运行。"
          },
          {
            stack: [
              { id: 1, name: "main()", status: "running" }
            ],
            line: 6, 
            code: "int result = square(5); // result = 25",
            note: "square 执行完毕，返回 25，出栈。main 恢复运行并拿到了结果。"
          }
        ],
        extra: { desc: '<b>📌 结论</b>：函数调用本质就是“压栈”和“出栈”。被调用的函数在栈顶执行，调用者压在底下等待（挂起）。', variant: 'flat' }
      }
    },
    
    /* ===== 12 深入拆解：返回值与 return ===== */
    {
      id: 12, type: "grid", title: "深入拆解：返回值", subtitle: "黑盒是怎么交货的？", chapterTag: "第 9 讲 · 概念理解",
      data: {
        cards: [
          { icon: "📤", title: "return 的作用", desc: "把计算结果从黑盒里扔出来，交给调用者。<br>只要执行到 <code>return</code>，函数立刻结束！" },
          { icon: "📦", title: "返回类型要匹配", desc: "函数名前面的 <code>int</code> 规定了它必须交出一个整数。<br>如果你写 <code>return 3.14;</code> 就会出错。" },
          { icon: "🔁", title: "能用变量接住", desc: "调用者可以用一个变量，把交出来的结果接住：<br><code>int ans = square(5);</code>" },
          { icon: "📢", title: "也能直接使用", desc: "也可以直接把它扔进 cout 里：<br><code>cout << square(5);</code>" },
        ],
      }
    },

    /* ===== 13 练习1：判断质数 ===== */
    {
      id: 13, type: "level-map", title: "课堂练习1：判断质数", subtitle: "封装成独立函数", chapterTag: "第 9 讲 · 实战演练",
      data: {
        question: { title: "题干", desc: "编写一个函数 <code>bool isPrime(int n)</code>，判断 n 是否为质数。在 main 中读入 n，调用函数，是输出 Yes，否则输出 No。", timer: "⏱ 限时 8 分钟" },
        hints: ["函数返回类型是 <code>bool</code>", "如果是质数，<code>return true;</code>", "主函数里用 <code>if (isPrime(num))</code> 来接"],
        answer: { codeFile: "codes/lesson-09/practice-prime.cpp", snippet: "main" },
        analysis: { title: "📖 解析", desc: "判断质数的逻辑比较复杂，如果直接写在 main 里，会显得很乱。把它封装进 <code>isPrime</code> 后，主函数读起来像英语一样：“如果它是质数，就输出 Yes”。这就是函数让逻辑清晰的作用。" },
      },
    },

    /* ===== 14 引入：完美的交换逻辑 ===== */
    {
      id: 14, type: "code-walkthrough", title: "写个交换函数", subtitle: "为什么函数里改了，外面没变？", chapterTag: "第 9 讲 · 实战演练",
      data: {
        intro: "📖 <b>小挑战</b>：我们要实现两个数交换。<br>假设现在杯子 a 里装着 1，杯子 b 里装着 2，如果不允许直接倒掉，怎么才能把它们换过来？<br>请在代码第 6 行的位置，自己尝试写出交换逻辑。",
        codeFile: "codes/lesson-09/_error-swap.cpp", snippet: "main",
        steps: [
          {
            title: "1. 留下悬念",
            line: 4,
            hiddenLines: [8, 9, 10], // 把交换逻辑藏起来
            placeholder: "    // 大家想好怎么写了吗？",
            vars: { a: "1", b: "2" },
            note: "想出来了吗？只要借用第三个空位置过渡一下，就能把两个数完美调包。"
          },
          {
            title: "2. 揭晓答案并运行",
            line: 12,
            hiddenLines: [], // 全部显示
            vars: { a: "2", b: "1" },
            note: "看第 8 到 10 行，这就是标准答案。<br>运行后发现：<b>函数内打印出来是 2 1，交换成功了！</b>"
          },
          {
            title: "3. 见证惨案",
            line: 17,
            hiddenLines: [],
            vars: { a: "2", b: "1", x: "1", y: "2" },
            note: "但是！当程序回到 main 函数，执行第 17 行的输出时，结果依然是 <b>1 2</b>！<br>明明在函数里换了，为什么外面没变？"
          }
        ],
        output: "函数内： 2 1\n函数外： 1 2",
        extra: { desc: '<b>📌 悬念</b>：难道函数里的交换是假的？下一页我们钻进内存，看看究竟发生了什么。', variant: 'flat' }
      }
    },

    /* ===== 15 动画揭秘：复印件的调包计 ===== */
    {
      id: 15, type: "step-variables", title: "眼见为实：复印件的调包计", subtitle: "这4个盒子到底谁是谁？", chapterTag: "第 9 讲 · 概念理解",
      data: {
        intro: "📖 让我们穿透内存，看看刚才交换失败的原因。<br>屏幕上出现了 4 个盒子：<b>蓝色的 x、y 是 main 里的“原件”，橙色的 a、b 是函数里的“复印件”。</b>",
        containers: [
          { id: "main_x", label: "x (main 原件)", theme: "primary", op: "" },
          { id: "main_y", label: "y (main 原件)", theme: "primary", op: "" },
          { id: "func_a", label: "a (swap 复印件)", theme: "accent", op: "" },
          { id: "func_b", label: "b (swap 复印件)", theme: "accent" }
        ],
        steps: [
          { main_x: "1", main_y: "2", func_a: "-", func_b: "-", note: "main 函数里准备了原件：<b>x = 1，y = 2</b>。" },
          { main_x: "1", main_y: "2", func_a: "1", func_b: "2", note: "调用 <code>swap(x, y)</code>。函数启动，它<b>复印</b>了 x 和 y 的值。<br>现在有了复印件：<b>a = 1，b = 2</b>。" },
          { main_x: "1", main_y: "2", func_a: "2", func_b: "1", updated: ["func_a", "func_b"], note: "看右边！函数内部用 temp 进行了交换。<br>复印件换得很成功：<b>a 变成了 2，b 变成了 1</b>。" },
          { main_x: "1", main_y: "2", func_a: "2", func_b: "1", note: "函数运行结束，复印件被销毁。<br>回头看看左边的蓝盒子——原件的 x 和 y 从头到尾<b>纹丝不动</b>！这就是为什么你打印出来还是 1 2。" }
        ]
      }
    },

    /* ===== 16 揭示：复印件的比喻 ===== */
    {
      id: 16, type: "dialog", title: "为什么没交换？", subtitle: "值是“复印件”，不是原件", chapterTag: "第 9 讲 · 概念理解",
      data: {
        lines: [
          { who: "student", text: "小 C，见鬼了！函数里明明换了，怎么外面没变？" },
          { who: "robot", text: "因为 C++ 有一个铁律：默认的参数传递叫<b>值传递</b>。" },
          { who: "student", text: "什么叫值传递？" },
          { who: "robot", text: "当你写 <code>swap(x, y)</code> 时，C++ 并不是把 x 和 y 送进函数，而是<b>复印了一份</b>送进去。函数里换的，是那两张复印件！" },
          { who: "student", text: "那原件呢？" },
          { who: "robot", text: "原件还在 <code>main</code> 里好好的。函数是个封闭的黑盒，它只能通过 <code>return</code> 把结果送出来，没法直接插手外面的变量。" },
          { who: "student", text: "原来如此，难怪平时听到大佬说“传地址”或者“传引用”，原来是为了把原件送进去！" },
        ],
        extra: {
          title: "🔮 超纲魔法：看清两个变量",
          desc: "<div>如果老师用 <code>cout &lt;&lt; &x;</code> 打印 x 的内存地址，你会发现 main 里的 x 和函数里的 a，它们的门牌号完全不同。</div><div>它们根本不在同一个房间！这就是为什么换不了。</div><div>怎么解决？学到指针和引用时，我们就能打破这个限制（第 27 讲会学）。现在只需要记住“传参传的是复印件”。</div>",
          variant: "card-primary"
        }
      }
    },

    /* ===== 17 作用域与局部变量 ===== */
    {
      id: 17, type: "code-split", title: "作用域与局部变量", subtitle: "出了门就销毁", chapterTag: "第 9 讲 · 概念理解",
      data: {
        intro: "📖 既然函数是黑盒，那在函数里定义的变量，出了函数还能用吗？<br>答案是：不能。函数里的变量叫<b>局部变量</b>，它只在函数内部存活。",
        codeFile: "codes/lesson-09/func-scope.cpp", 
        // 去掉 snippet，展示全量代码
        annotations: [
          { line: 5, title: "int global_num = 100;", desc: "定义在所有函数外面，叫全局变量，谁都能用。" },
          { line: 8, title: "int local_num = 10;", desc: "定义在函数里，叫局部变量，出了函数就死掉。" },
          { line: 13, title: "testScope();", desc: "调用函数，里面能成功访问全局和局部的变量。" },
        ],
        output: "函数内： 10 100",
        extra: { desc: '<b>📌 机房急救</b>：如果在 main 里尝试打印 local_num，编译器会报错“未定义”。因为它在 testScope 的大括号结束时就已经被销毁了。', variant: 'flat' }
      },
    },

    /* ===== 18 揭秘：图解辗转相除法 ===== */
    {
      id: 18, type: "origin", title: "揭秘：完美的铺地砖魔法", subtitle: "图解欧几里得算法", chapterTag: "第 9 讲 · 算法揭秘",
      data: {
        problem: {
          title: "怎么用最快的方法求出 14 和 8 的最大公约数？",
          points: [
            "求 14 和 8 的最大公约数，就是找既能整除 14，又能整除 8 的数。",
            "如果我们把这个过程想象成<b>“铺地砖”</b>呢？",
            "有一个长 14、宽 8 的长方形房间。我们要用<b>正方形</b>地砖把它刚好铺满，地砖的边长必须是整数。"
          ]
        },
        evolution: [
          { 
            icon: "📏", 
            era: "第一刀", 
            title: "切掉最大的正方形", 
            desc: "长 14，宽 8。最大的地砖肯定受限于短边 8。<br>切掉一个橙色的 <b>8×8</b> 后，右边剩下一个 <b>长 8，宽 6</b> 的长方形。<br><br><div style='display:flex; margin-top:15px; border:2px solid #333; width:280px; height:160px;'><div style='width:160px; height:160px; background:#ff8c00; border-right:2px solid #333; display:flex; align-items:center; justify-content:center; font-size:32px; color:#fff; font-weight:bold;'>8×8</div><div style='width:120px; height:160px; background:#ff69b4; display:flex; align-items:center; justify-content:center; font-size:24px; color:#fff; font-weight:bold; writing-mode:vertical-lr;'>8×6</div></div>" 
          },
          { 
            icon: "🧱", 
            era: "第二刀", 
            title: "继续切剩下的部分", 
            desc: "对于剩下的 8×6，同理，短边是 6。<br>切掉一个粉色的 <b>6×6</b> 后，剩下一个 <b>长 6，宽 2</b> 的细长条。<br><br><div style='display:flex; margin-top:15px; border:2px solid #333; width:280px; height:160px;'><div style='width:160px; height:160px; background:#ff8c00; border-right:2px solid #333; display:flex; align-items:center; justify-content:center; font-size:32px; color:#fff; font-weight:bold;'>8×8</div><div style='display:flex; flex-direction:column; width:120px; height:160px;'><div style='height:120px; background:#ff69b4; border-bottom:2px solid #333; display:flex; align-items:center; justify-content:center; font-size:24px; color:#fff; font-weight:bold;'>6×6</div><div style='height:40px; background:#ffff00; display:flex; align-items:center; justify-content:center; font-size:20px; color:#333; font-weight:bold;'>6×2</div></div></div>" 
          },
          { 
            icon: "🎯", 
            era: "第三刀", 
            title: "完美切完！", 
            desc: "最后剩下 6×2，刚好可以切成三个黄色的 <b>2×2</b> 地砖。<br>一点点都没剩下！所以最大地砖边长就是 <b>2</b>。<br><br><div style='display:flex; margin-top:15px; border:2px solid #333; width:280px; height:160px;'><div style='width:160px; height:160px; background:#ff8c00; border-right:2px solid #333; display:flex; align-items:center; justify-content:center; font-size:32px; color:#fff; font-weight:bold;'>8×8</div><div style='display:flex; flex-direction:column; width:120px; height:160px;'><div style='height:120px; background:#ff69b4; border-bottom:2px solid #333; display:flex; align-items:center; justify-content:center; font-size:24px; color:#fff; font-weight:bold;'>6×6</div><div style='display:flex; height:40px;'><div style='width:40px; height:40px; background:#ffff00; border-right:2px solid #333; display:flex; align-items:center; justify-content:center; font-size:16px; color:#333; font-weight:bold;'>2</div><div style='width:40px; height:40px; background:#ffff00; border-right:2px solid #333; display:flex; align-items:center; justify-content:center; font-size:16px; color:#333; font-weight:bold;'>2</div><div style='width:40px; height:40px; background:#ffff00; display:flex; align-items:center; justify-content:center; font-size:16px; color:#333; font-weight:bold;'>2</div></div></div></div>" 
          }
        ],
        summary: {
          title: "算法与几何的完美映射",
          desc: "每次切掉最大的正方形，就相当于代码里算了一次 <code>a % b</code>（算余数）。<br>当刚好能切完，余数变成 0，最后那个正方形的边长，就是最大公约数！",
          code: "// 14 % 8 = 6 (第一刀，剩宽 6)\n// 8 % 6 = 2 (第二刀，剩宽 2)\n// 6 % 2 = 0 (第三刀，刚好切完)"
        }
      }
    },

    /* ===== 19 演算：GCD 代码运行轨迹 ===== */
    {
      id: 19, type: "code-walkthrough", title: "眼见为实：切砖轨迹", subtitle: "几何与代码的完美对应", chapterTag: "第 9 讲 · 实战演练",
      data: {
        intro: "把切地砖的过程翻译成代码，它就是一个 while 循环。我们看代码一步步怎么对应的：",
        codeFile: "codes/lesson-09/func-gcd.cpp", snippet: "main",
        steps: [
          { title: "长方形准备", line: 5, vars: { a: "18", b: "12" }, note: "长 18（a），宽 12（b）。程序进入 gcd 函数。" },
          { title: "切第一刀", line: 7, vars: { a: "18", b: "12", r: "6" }, note: "算余数 <code>r = 18 % 12 = 6</code>。<br>这个 6，就是切掉一个 12×12 正方形后，剩下的新长方形的<b>宽</b>。" },
          { title: "长方形旋转", line: 8, vars: { a: "12", b: "6" }, note: "<code>a = b</code>（长变成了原来的 12），<br><code>b = r</code>（宽变成了新剩下的 6）。<br>现在我们要切的，是 12×6 的长方形了！" },
          { title: "切第二刀", line: 7, vars: { a: "12", b: "6", r: "0" }, note: "回到 while 顶部，因为 b 不等于 0，继续切。<br>算余数 <code>r = 12 % 6 = 0</code>。" },
          { title: "循环结束", line: 8, vars: { a: "6", b: "0" }, note: "<code>a = 6</code>，<code>b = 0</code>。宽变成 0 了，循环条件不再满足。" },
          { title: "交出边长", line: 11, vars: { a: "6" }, note: "<code>return a;</code> 把最后那个完美正方形边长 6 交出去。" }
        ],
        extra: { desc: '<b>📌 算法之美</b>：古希腊数学家欧几里得在 2000 多年前就发现了这个几何规律。今天，你们用代码重演了这伟大的智慧。', variant: 'flat' }
      }
    },

    /* ===== 20 函数设计法则：所以呢？ ===== */
    {
      id: 20, type: "grid", title: "函数设计法则：所以呢？", subtitle: "学完了坑，以后怎么写好函数？", chapterTag: "第 9 讲 · 概念总结",
      data: {
        cards: [
          { icon: "📦", title: "法则一：靠“参数”进货", desc: "函数要算数据，应该通过参数（实参）传进去，就像把材料塞进机器。" },
          { icon: "📤", title: "法则二：靠“return”出货", desc: "算出的结果，通过 <code>return</code> 交出来。因为传参传的是复印件，你在函数里乱改，外面根本不知道。" },
          { icon: "🛡️", title: "法则三：保护“原变量”", desc: "值传递的好处就是“保护”。你在函数里把参数算得面目全非，外面的原变量依然安好。" },
          { icon: "🧱", title: "法则四：局部变量别越界", desc: "每个函数内部都有自己的变量（局部变量），它们出了门就消失。这防止了不同函数间的变量名冲突。" },
        ],
        extra: { desc: '<b>📌 黄金准则</b>：一个好函数，应该像一个干净的黑盒——<b>传参进去，返回结果出来，绝不在里面偷偷修改外面的大局</b>。', variant: 'flat' }
      }
    },

    /* ===== 21 初赛小知识 ===== */
    {
      id: 21, type: "grid", title: "初赛小知识：函数与栈", subtitle: "CSP-J/S 初赛常考", chapterTag: "第 9 讲 · 初赛渗透",
      data: {
        cards: [
          { icon: "🆚", title: "声明 vs 定义", desc: "声明只有头，带分号（<code>int f(int a);</code>）。<br>定义有大括号实现的代码块。" },
          { icon: "📏", title: "返回类型", desc: "无返回值用 <code>void</code>。<br>有返回值的函数，执行到 <code>return</code> 立刻结束。" },
          { icon: "🧱", title: "变量作用域", desc: "局部变量在函数内生效，全局变量在整个程序生效。如果同名，局部优先。" },
          { icon: "🗄️", title: "调用栈（暗线）", desc: "函数调用本质是入栈和出栈。这就是为什么局部变量出了函数就被销毁。" },
        ],
      }
    },

    /* ===== 22 课堂小测 ===== */
    {
      id: 22, type: "quiz", title: "课堂小测", subtitle: "函数、传参与作用域", chapterTag: "第 9 讲 · 课堂小测",
      data: {
        questions: [
          { id: 1, type: "single", difficulty: 2, source: "CSP-J 初赛真题练习 · 函数", optionLayout: "horizontal", question: "函数定义在 main 函数之后，若要在 main 中调用，必须做什么？", options: [ { label: "A", text: "把函数移到 main 前面" }, { label: "B", text: "在 main 前进行函数声明", correct: true }, { label: "C", text: "不用管，直接调用" }, { label: "D", text: "在 main 里声明" } ], analysis: '或者在 main 前写声明，或者把整个函数定义写在 main 前。这是必修的工程规范。' },
          { id: 2, type: "single", difficulty: 3, source: "CSP-J 2022 初赛模拟题 · 值传递", optionLayout: "vertical", question: "已知函数 <code>void func(int x) { x = 100; }</code>，执行 <code>int a = 1; func(a); cout << a;</code> 后输出什么？", options: [ { label: "A", text: "100" }, { label: "B", text: "1", correct: true }, { label: "C", text: "0" }, { label: "D", text: "编译错误" } ], analysis: '函数传入的是 a 的副本（值传递），函数内修改 x 不会影响外面的 a。所以 a 仍然是 1。' },
          { id: 3, type: "judge", difficulty: 3, source: "C++ 信息学奥赛总复习题 · 函数", optionLayout: "two-cols", question: "如果一个函数声明为 <code>int</code> 类型，但在所有执行路径上都没有 <code>return</code> 语句，编译器会直接报错。", options: [ { label: "A", text: "正确", correct: true }, { label: "B", text: "错误" } ], analysis: '非 void 函数如果没有 return 语句返回有效值，会引发未定义行为，现代编译器通常会给出警告或报错，这属于致命错误。' },
        ],
      },
    },

    /* ===== 23 今日总结 ===== */
    {
      id: 23, type: "quote", title: "今日总结", subtitle: "今天我们学会了",
      data: {
        text: "把重复的逻辑打包，让代码像搭积木一样。", author: "—— 函数第一课",
        points: [ "函数 = 数学映射 f(x)=y", "必须写在 main 前面（或提前声明）", "传参默认是值传递（传复印件）", "局部变量出了函数就销毁" ],
        highlight: { title: "📌 关键口诀", desc: "重复代码要封装，函数写在 main 上；参数只是复印件，要想改它得传址。" },
      },
    },

    /* ===== 24 课后作业 ===== */
    {
      id: 24, type: "grid", title: "课后作业 · OJ 实战", subtitle: "打开洛谷，完成以下 3 道题",
      data: {
        cards: [
          { icon: "🟢", title: "基础 1 · P5735", link: "https://www.luogu.com.cn/problem/P5735", desc: "<b>距离函数</b><br>考察：函数封装、double<br>难度：★" },
          { icon: "🟢", title: "基础 2 · P5737", link: "https://www.luogu.com.cn/problem/P5737", desc: "<b>闰年展示</b><br>考察：函数与判断<br>难度：★★" },
          { icon: "🔴", title: "挑战 · P5738", link: "https://www.luogu.com.cn/problem/P5738", desc: "<b>歌唱比赛</b><br>考察：排序与函数<br>难度：★★★" },
        ],
      },
    },

    /* ===== 25 结束页 ===== */
    {
      id: 25, type: "ending", title: "第九讲结束", subtitle: "你的代码，从此有了骨架", chapterTag: false,
      data: { 
        slogan: "科学教育 · 创新课程 | 像科学家一样思考，像工程师一样解决问题",
        extra: {
          title: "🌟 从流水账到模块化",
          desc: "今天，你学会了把一段代码“打包”成函数。<br>不要小看这个动作，这是你从“写脚本”迈向“软件工程”的第一步。<br><br>但函数还有个最神奇的玩法：<b>一个函数，能不能调用它自己？</b><br>就像两面镜子对照，里面会出现无限个镜子。下一讲，我们就来见识这种如同魔法般的操作——<b>递归</b>。<br><br>📌 <b>行动号召</b>：去洛谷把 P5735 刷掉。体会一下把代码封装成函数的快感。",
          variant: "card-glow"
        }
      },
    },
  ],
};