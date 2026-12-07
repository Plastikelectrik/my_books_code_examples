<?php
// Book: Port Anything to Rust — Example 89
function format_cents(int $cents, string $sym = "€"): string
{
    if ($cents < 0) {
        throw new InvalidArgumentException("negative");
    }
    $units = intdiv($cents, 100);
    $rest = $cents % 100;
    return $sym . number_format($units) . "," .
        str_pad((string)$rest, 2, "0", STR_PAD_LEFT);
}
