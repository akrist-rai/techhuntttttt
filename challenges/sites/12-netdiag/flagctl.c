// flagctl — the only thing on this box that will actually print the
// flag. Compile: gcc -O0 -o flagctl flagctl.c
//
// The flag is XOR-obfuscated in the binary (not a literal string) so
// `strings flagctl` alone doesn't hand it over — you actually have to
// reach and run this correctly through the command injection, which is
// the whole point of the pwn half of this challenge.
#include <stdio.h>
#include <string.h>

int main(int argc, char **argv) {
    if (argc != 2 || strcmp(argv[1], "--auth-code=1337-h4x") != 0) {
        printf("usage: flagctl --auth-code=<code>\n");
        return 1;
    }

    unsigned char enc[] = {
        0x0c,0x06,0x0b,0x0d,0x11,0x09,0x07,0x0e,0x35,0x5b,0x04,
        0x00,0x59,0x09,0x1e,0x5b,0x5a,0x04,0x35,0x07,0x59,0x59,
        0x1e,0x19,0x35,0x1e,0x02,0x59,0x35,0x19,0x02,0x59,0x06,
        0x06,0x17
    };
    const char key = 0x6a;
    for (size_t i = 0; i < sizeof(enc); i++) {
        putchar(enc[i] ^ key);
    }
    putchar('\n');
    return 0;
}
