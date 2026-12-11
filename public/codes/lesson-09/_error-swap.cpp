#include <iostream>
using namespace std;

// @snippet-start main
void swap(int a, int b) {
    // 请在这里补全代码：如何交换 a 和 b 的值？
    
    int temp = a;
    a = b;
    b = temp;
    
    cout << "函数内： " << a << " " << b << endl;
}

int main() {
    int x = 1, y = 2;
    swap(x, y);
    cout << "函数外： " << x << " " << y << endl;
    return 0;
}
// @snippet-end main