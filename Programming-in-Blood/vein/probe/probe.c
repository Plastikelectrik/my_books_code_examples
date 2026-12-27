#include <stdint.h>
#include <stdlib.h>

struct probe { int32_t left; int32_t tenths; };

static int open_probes = 0;

/* NULL if there is no such thermometer */
struct probe *probe_open(int32_t number) {
    if (number < 0 || number > 9) return NULL;
    struct probe *p = malloc(sizeof *p);
    if (!p) return NULL;
    p->left = 3;
    p->tenths = 200 + number;
    open_probes++;
    return p;
}

/* 1 and a value, or 0 when there are no more */
int32_t probe_next(struct probe *p, double *celsius) {
    if (p->left == 0) return 0;
    p->left--;
    *celsius = p->tenths / 10.0;
    p->tenths += 5;
    return 1;
}

void probe_close(struct probe *p) {
    open_probes--;
    free(p);
}

int32_t probe_count(void) { return open_probes; }
