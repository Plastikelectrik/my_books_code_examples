// Book: Port Anything to Rust — Example 86
package sku

import (
	"errors"
	"fmt"
	"strings"
)

var ErrBadSKU = errors.New("bad sku")

func NormalizeSKU(s string) (string, error) {
	s = strings.TrimSpace(s)
	if s == "" {
		return "", ErrBadSKU
	}
	if len(s) > 12 {
		return "", fmt.Errorf("%w: too long (%d bytes)",
			ErrBadSKU, len(s))
	}
	return strings.ToUpper(s), nil
}
