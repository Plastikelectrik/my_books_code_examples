// Book: Port Anything to Rust — Example 91
#include <stddef.h>
#include <stdint.h>

uint16_t sum16(const unsigned char *buf, size_t len) {
    uint16_t s = 0;
    for (size_t i = 0; i < len; i++) {
        s = (uint16_t)(s + buf[i] * (i % 7 + 1));
    }
    return s;
}
