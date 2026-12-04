#include <iostream>
using namespace std;

// @snippet-start main
int main() {
    int sum = 0;
    int n = 3;
    
    for (int i = 1; i <= n; i++) {
        sum = sum + i;
    }
    
    cout << sum << endl;
    return 0;
}
// @snippet-end main