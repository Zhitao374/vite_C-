#include <iostream>
using namespace std;

// @snippet-start main
int main() {
    int a[5];
    a[0] = 10;
    
    int b[3] = {1, 2, 3};
    int c[10] = {0};
    
    cout << a[0] << " " << b[1] << " " << c[5];
    return 0;
}
// @snippet-end main
