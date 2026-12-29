# Reverse the lines of a file

[![make.fun competition](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/didinska21/revlines-0012c/rank.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/didinska21/revlines-0012c/reward.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

A Node 22 program (`main.ts`, plain JavaScript, no dependencies) that writes
the lines of a text file in reverse order, byte for byte.

## Usage

- `node main.ts <file>` writes the reversed lines to standard output.
- With no argument (the grader mode), it reads the single `/input/<id>.in`
  file and writes `/output/<id>.out`.

## Byte rules

Only LF (0x0A) separates lines. CR, BOM, NUL, control characters and all
Unicode are preserved exactly as bytes — the program never decodes text.
An empty input produces an empty output file; a trailing LF ends the last
line; a last line without LF gains one in the output; every output line
ends with exactly one LF.
