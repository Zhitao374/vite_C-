#include <iostream>
using namespace std;

// @snippet-start main
int square(int x) {
    return x * x;
}

int main() {
    int a = 5;
    int ans = square(a);
    cout << ans << endl;
    return 0;
}
// @snippet-end main
