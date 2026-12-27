#include <stdio.h>
#include <stdlib.h>
#include "vein.h"

int main(void) {
    static uint8_t text[1 << 20];
    size_t size = fread(text, 1, sizeof text, stdin);

    uint32_t need = vein_summarize(text, size, NULL, 0);
    uint8_t *json = malloc(need);
    vein_summarize(text, size, json, need);

    /* If it fell into a trap, it returned 0 and left a note */
    if (blood_last_trap_code() != 0) {
        fprintf(stderr, "%s\n", blood_last_trap_msg());
        return 1;
    }
    printf("%u bytes: %.60s...\n", need, (char *)json);
    free(json);
}
