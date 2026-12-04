#include <iostream>
using namespace std;

// @snippet-start main
int main() {
    int n;
    cin >> n;
    int sum = 0;
    for (int i = 1; i <= n; i++) {
        if (i % 2 == 0) {
            sum = sum + i;
        }
    }
    cout << sum << endl;
    return 0;
}
// @snippet-end main
