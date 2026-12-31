"""What must be hidden in each line of letters.txt, written by us."""

TRUTH = {
    1: [
        "Lucia Ferrer",
        "lucia.ferrer@mailbox.example",
        "+34 612 345 678",
    ],
    2: ["Marco Bellini", "ES91 2100 0418 4502 0005 1332"],
    3: ["Carlos Ruiz", "12345678Z", "Calle Mayor 4"],
    4: ["4111 1111 1111 1111", "Anna Costa"],
    5: ["Jorge Lopez", "jorge.lopez@office.example"],
    6: [],  # nothing private: Sevilla and Cadiz are places, not homes
}

# What must stay visible: places, times and words that are
# not private.
KEEP = {
    1: ["Dear", "order", "Phone"],
    2: ["June"],
    3: ["Madrid"],
    4: ["40 teas", "May 3", "menu", "Card", "declined"],
    5: ["Room B", "10:00"],
    6: ["Sevilla", "Cadiz", "Plaza Nueva", "08:30"],
}
