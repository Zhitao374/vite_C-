#include <iostream>
using namespace std;
int a[100005];

// @snippet-start main
int main() {
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    
    int max_val = a[0];
    int max_idx = 0;
    
    for (int i = 1; i < n; i++) {
        if (a[i] > max_val) {
            max_val = a[i];
            max_idx = i;
        }
    }
    
    cout << max_idx << endl;
    return 0;
}
// @snippet-end main
