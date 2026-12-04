import fs from 'node:fs';
import path from 'node:path';

const DIR_06 = path.resolve(process.cwd(), 'public', 'codes', 'lesson-06');
const DIR_07 = path.resolve(process.cwd(), 'public', 'codes', 'lesson-07');
if (!fs.existsSync(DIR_06)) fs.mkdirSync(DIR_06, { recursive: true });
if (!fs.existsSync(DIR_07)) fs.mkdirSync(DIR_07, { recursive: true });

const files06 = {
  'for-loop.cpp': `#include <iostream>\nusing namespace std;\n\n// @snippet-start main\nint main() {\n    for (int i = 1;\n         i <= 5;\n         i = i + 1) {\n        cout << i << " ";\n    }\n    return 0;\n}\n// @snippet-end main\n`,
  'increment-demo.cpp': `#include <iostream>\nusing namespace std;\n\n// @snippet-start main\nint main() {\n    int i = 5, j = 5;\n    int a = i++;\n    int b = ++j;\n    cout << a << " " << i << endl;\n    return 0;\n}\n// @snippet-end main\n`,
  'print-n.cpp': `#include <iostream>\nusing namespace std;\n\n// @snippet-start main\nint main() {\n    int n;\n    cin >> n;\n    for (int i = 1; i <= n; i++) {\n        cout << i << " ";\n    }\n    return 0;\n}\n// @snippet-end main\n`,
  'sum.cpp': `#include <iostream>\nusing namespace std;\n\n// @snippet-start main\nint main() {\n    int n;\n    cin >> n;\n    int sum = 0;\n    for (int i = 1; i <= n; i++) {\n        sum = sum + i;\n    }\n    cout << sum << endl;\n    return 0;\n}\n// @snippet-end main\n`,
  'sum-even.cpp': `#include <iostream>\nusing namespace std;\n\n// @snippet-start main\nint main() {\n    int n;\n    cin >> n;\n    int sum = 0;\n    for (int i = 1; i <= n; i++) {\n        if (i % 2 == 0) {\n            sum = sum + i;\n        }\n    }\n    cout << sum << endl;\n    return 0;\n}\n// @snippet-end main\n`,
  'while-loop.cpp': `#include <iostream>\nusing namespace std;\n\n// @snippet-start main\nint main() {\n    int x;\n    cin >> x;\n    while (x != 0) {\n        cout << x << " ";\n        cin >> x;\n    }\n    return 0;\n}\n// @snippet-end main\n`,
  'break-continue.cpp': `#include <iostream>\nusing namespace std;\n\n// @snippet-start main\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        if (i == 3) break;\n        cout << i << " ";\n    }\n    cout << endl;\n    for (int i = 1; i <= 5; i++) {\n        if (i == 3) continue;\n        cout << i << " ";\n    }\n    return 0;\n}\n// @snippet-end main\n`,
  'digit-separation.cpp': `#include <iostream>\nusing namespace std;\n\n// @snippet-start main\nint main() {\n    int n;\n    cin >> n;\n    while (n > 0) {\n        cout << n % 10;\n        n = n / 10;\n    }\n    return 0;\n}\n// @snippet-end main\n`
};

const files07 = {
  'array-basic.cpp': `#include <iostream>\nusing namespace std;\n\n// @snippet-start main\nint main() {\n    int a[5];\n    a[0] = 10;\n    \n    int b[3] = {1, 2, 3};\n    int c[10] = {0};\n    \n    cout << a[0] << " " << b[1] << " " << c[5];\n    return 0;\n}\n// @snippet-end main\n`,
  'array-loop.cpp': `#include <iostream>\nusing namespace std;\n\n// @snippet-start main\nint main() {\n    int n;\n    cin >> n;\n    int a[100];\n    \n    for (int i = 0; i < n; i++) {\n        cin >> a[i];\n    }\n    \n    for (int i = 0; i < n; i++) {\n        cout << a[i] << " ";\n    }\n    return 0;\n}\n// @snippet-end main\n`,
  '_error-bound.cpp': `#include <iostream>\nusing namespace std;\n\n// @snippet-start main\nint main() {\n    int a[5];\n    for (int i = 1; i <= 5; i++) {\n        cin >> a[i];\n    }\n    return 0;\n}\n// @snippet-end main\n`,
  'max-index.cpp': `#include <iostream>\nusing namespace std;\nint a[100005];\n\n// @snippet-start main\nint main() {\n    int n;\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    \n    int max_val = a[0];\n    int max_idx = 0;\n    \n    for (int i = 1; i < n; i++) {\n        if (a[i] > max_val) {\n            max_val = a[i];\n            max_idx = i;\n        }\n    }\n    \n    cout << max_idx << endl;\n    return 0;\n}\n// @snippet-end main\n`,
  'global-vs-local.cpp': `#include <iostream>\nusing namespace std;\n\nint a[100000];\n\n// @snippet-start main\nint main() {\n    int b[10];\n    return 0;\n}\n// @snippet-end main\n`,
  'reverse.cpp': `#include <iostream>\nusing namespace std;\nint a[100005];\n\n// @snippet-start main\nint main() {\n    int n;\n    cin >> n;\n    \n    for (int i = 0; i < n; i++) {\n        cin >> a[i];\n    }\n    \n    for (int i = n - 1; i >= 0; i--) {\n        cout << a[i] << " ";\n    }\n    return 0;\n}\n// @snippet-end main\n`
};

for (const [filename, content] of Object.entries(files06)) fs.writeFileSync(path.join(DIR_06, filename), content, 'utf-8');
for (const [filename, content] of Object.entries(files07)) fs.writeFileSync(path.join(DIR_07, filename), content, 'utf-8');

fs.unlinkSync(process.argv[1]);
console.log('🎉 Lesson 06 & 07 的所有代码文件已重新生成并对齐！');