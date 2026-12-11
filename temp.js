import fs from 'node:fs';
import path from 'node:path';

const TARGET_DIR = path.resolve(process.cwd(), 'public', 'codes', 'lesson-09');
if (!fs.existsSync(TARGET_DIR)) fs.mkdirSync(TARGET_DIR, { recursive: true });

const files = {
  // 最简函数：无参无返回
  'func-basic-void.cpp': `#include <iostream>\nusing namespace std;\n\n// @snippet-start main\nvoid printStar() {\n    cout << "*****" << endl;\n}\n\nint main() {\n    printStar();\n    return 0;\n}\n// @snippet-end main\n`,

  // 故意报错：放错位置
  '_error-order.cpp': `#include <iostream>\nusing namespace std;\n\n// @snippet-start main\nint main() {\n    printStar();\n    return 0;\n}\n\nvoid printStar() {\n    cout << "*****" << endl;\n}\n// @snippet-end main\n`,

  // 带参无返回
  'func-params-void.cpp': `#include <iostream>\nusing namespace std;\n\n// @snippet-start main\nvoid printStar(int n) {\n    for (int i = 0; i < n; i++) {\n        cout << "*";\n    }\n    cout << endl;\n}\n\nint main() {\n    printStar(3);\n    return 0;\n}\n// @snippet-end main\n`,

  // 形参、实参与返回值（标准写法）
  'func-basic.cpp': `#include <iostream>\nusing namespace std;\n\n// @snippet-start main\nint square(int x) {\n    return x * x;\n}\n\nint main() {\n    int a = 5;\n    int ans = square(a);\n    cout << ans << endl;\n    return 0;\n}\n// @snippet-end main\n`,

  // 练习1：封装质数判断
  'practice-prime.cpp': `#include <iostream>\nusing namespace std;\n\n// @snippet-start main\nbool isPrime(int n) {\n    if (n <= 1) return false;\n    for (int i = 2; i < n; i++) {\n        if (n % i == 0) return false;\n    }\n    return true;\n}\n\nint main() {\n    int n;\n    cin >> n;\n    if (isPrime(n)) {\n        cout << "Yes" << endl;\n    } else {\n        cout << "No" << endl;\n    }\n    return 0;\n}\n// @snippet-end main\n`,

  // 作用域演示
  'func-scope.cpp': `#include <iostream>\nusing namespace std;\n\nint global_num = 100;\n\n// @snippet-start main\nvoid testScope() {\n    int local_num = 10;\n    cout << "函数内： " << local_num << " " << global_num << endl;\n}\n\nint main() {\n    testScope();\n    return 0;\n}\n// @snippet-end main\n`,

  // GCD 切砖轨迹（行号已严格对齐课件数据）
  'func-gcd.cpp': `#include <iostream>\nusing namespace std;\n\n// @snippet-start main\nint gcd(int a, int b) {\n    while (b != 0) {\n        int r = a % b;\n        a = b;\n        b = r;\n    }\n    return a;\n}\n// @snippet-end main\n`
};

for (const [filename, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(TARGET_DIR, filename), content, 'utf-8');
  console.log(`✅ 已生成：${filename}`);
}

fs.unlinkSync(process.argv[1]);
console.log('🎉 lesson-09 代码文件已全部补齐！');