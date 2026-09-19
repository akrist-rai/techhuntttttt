// vault — the finale's ret2win target. Adapted from the same source
// already proven twice (techhunt_2025-main/buffer_overflow/main.c, and
// techhunt-2026-main's own docker/techhunt-shell/challenge/main.c) —
// same technique (gets() overflow chaining hidden functions via return-
// address hijack), but a fresh compile with a different flag and
// different function names, so cached offsets/addresses from either
// prior public build don't transfer here.
//
// Build: gcc -fno-stack-protector -fno-pie -no-pie -z execstack -O0 \
//          -o vault vault.c

#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>

extern char *gets(char *s);

#pragma GCC push_options
#pragma GCC optimize ("O0")

#define HIDDEN_FN(name, letter) \
  __attribute__((naked)) void name() { \
    __asm__( \
      "push %rbp\n" \
      "mov %rsp, %rbp\n" \
      "and $-16, %rsp\n" \
      "call " #name "_impl\n" \
      "leave\n" \
      "ret\n" \
    ); \
  } \
  void name##_impl() { \
    printf("Letter: " letter "\n"); \
    fflush(stdout); \
  }

// 13 hidden functions, each printing one letter of the flag word —
// V-A-U-L-T-B-R-E-A-C-H-E-D. Chain their addresses back-to-back in the
// overflow payload; each function's own `ret` pops the next one.
HIDDEN_FN(seal, "V")
HIDDEN_FN(crack, "A")
HIDDEN_FN(probe, "U")
HIDDEN_FN(force, "L")
HIDDEN_FN(strain, "T")
HIDDEN_FN(bend, "B")
HIDDEN_FN(wrench, "R")
HIDDEN_FN(ease, "E")
HIDDEN_FN(gap, "A")
HIDDEN_FN(cut, "C")
HIDDEN_FN(hinge, "H")
HIDDEN_FN(edge, "E")
HIDDEN_FN(door, "D")

// Vulnerable function — tiny buffer, gets() never bounds-checks.
void intake() {
    char buffer[16];

    printf("\n=== THE VAULT — intake terminal ===\n");
    printf("State your business: ");

    gets(buffer);

    printf("Logged: %s\n", buffer);
    printf("The vault door does not respond to words.\n");
}

int main() {
    setbuf(stdout, NULL);
    setbuf(stderr, NULL);

    printf("Welcome to the vault. Most who reach this terminal turn back.\n");

    intake();

    printf("\nThe door held. This time.\n");
    return 0;
}
