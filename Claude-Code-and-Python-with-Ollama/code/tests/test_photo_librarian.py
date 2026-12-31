from photo_librarian.index import build, cosine, search
from photo_librarian.looking import tags_in
from photo_librarian.vocabulary import TAGS, WORDS


def test_the_words_map_to_tags():
    assert tags_in("A tabby cat looks at the viewer.") == [
        "cat"
    ]
    assert set(tags_in("Two boats near a pagoda.")) == {
        "boat",
        "building",
        "temple",
    }


def test_a_name_in_the_sentence_is_not_a_tag():
    assert tags_in("Sally Ride smiles.") == []


def test_only_listed_words_become_tags():
    tags = tags_in(
        "A zebra near a space shuttle under a rainbow."
    )
    assert set(tags) <= set(TAGS)
    assert "space" in tags


def test_every_tag_has_its_own_words():
    assert all(WORDS[tag] for tag in TAGS)


def test_cosine_of_equal_vectors_is_one():
    assert round(cosine([1, 2, 3], [1, 2, 3]), 6) == 1.0


def test_cosine_of_nothing_is_zero():
    assert cosine([0, 0], [1, 2]) == 0.0


def fake(texts):
    """Words as counts: a very small stand-in for a real model."""
    words = ["cat", "rocket", "flower"]
    return [
        [t.count(w) for w in words] or [0] for t in texts
    ]


def test_the_search_puts_the_right_photograph_first():
    index = build(
        {
            "a.jpg": ["cat"],
            "b.jpg": ["rocket", "space"],
            "c.jpg": ["flower"],
        },
        fake,
    )
    assert (
        search("rocket", index, fake, top=1)[0][0]
        == "b.jpg"
    )
    assert (
        search("flower", index, fake, top=1)[0][0]
        == "c.jpg"
    )


def test_the_index_keeps_tags_not_sentences():
    index = build({"a.jpg": ["cat"]}, fake)
    assert set(index["a.jpg"]) == {"tags", "vector"}
    assert index["a.jpg"]["tags"] == ["cat"]


def test_dark_is_a_colour_not_the_night():
    assert "night" not in tags_in(
        "A flower on a dark green background."
    )


def test_portrait_is_a_genre_not_a_person():
    assert "person" not in tags_in(
        "A close-up portrait of a tabby cat."
    )


def test_a_query_word_comes_before_the_meaning():
    index = {
        "a.jpg": {
            "tags": ["person", "space"],
            "vector": [0.0, 1.0],
        },
        "b.jpg": {"tags": ["rocket"], "vector": [1.0, 0.0]},
    }

    def same_as_b(texts):
        return [[1.0, 0.0] for _ in texts]

    assert (
        search("astronaut", index, same_as_b, top=1)[0][0]
        == "a.jpg"
    )
