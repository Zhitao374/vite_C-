#include <iostream>
using namespace std;

int global_num = 100;

// @snippet-start main
void testScope() {
    int local_num = 10;
    cout << "函数内： " << local_num << " " << global_num << endl;
}

int main() {
    testScope();
    return 0;
}
// @snippet-end main
