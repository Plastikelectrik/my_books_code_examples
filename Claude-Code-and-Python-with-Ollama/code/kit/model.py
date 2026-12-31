"""The local model, behind two methods: fill and write."""

import os

import ollama
from pydantic import BaseModel, ValidationError

MODEL = os.environ.get("KIT_MODEL", "qwen3.5:2b")


class Trouble(Exception):
    """Something failed. The message says what to do."""


class Local:
    """A model of Ollama, on this computer."""

    def __init__(self, name=MODEL, context=8192):
        self.name = name
        self.context = context
        self.client = ollama.Client(timeout=600)

    def fill(
        self, form, rules, text, images=None, longest=800
    ):
        """Fill in a form (a pydantic class) from a text."""
        reply = self._ask(
            rules,
            text,
            images,
            longest,
            form.model_json_schema(),
        )
        try:
            return form.model_validate_json(reply)
        except ValidationError as error:
            raise Trouble(
                "The form is not valid."
            ) from error

    def write(self, rules, text, images=None, longest=400):
        """Write free text, when a form is no good."""
        return self._ask(rules, text, images, longest, None)

    def _ask(
        self,
        rules,
        text,
        images,
        longest,
        schema,
        again=True,
    ):
        user = {"role": "user", "content": text}
        if images:
            user["images"] = images
        try:
            reply = self.client.chat(
                model=self.name,
                messages=[
                    {"role": "system", "content": rules},
                    user,
                ],
                format=schema,
                think=False,
                options={
                    "temperature": 0,
                    "seed": 1,
                    "num_ctx": self.context,
                    "num_predict": longest,
                },
            )
        except ConnectionError as error:
            raise Trouble(
                "Ollama is not running."
            ) from error
        except ollama.ResponseError as error:
            if error.status_code == 404:
                raise Trouble(
                    "Run this first: ollama pull "
                    + self.name
                ) from error
            if error.status_code == 500 and again:
                # the model ran out of memory: it loads again
                return self._ask(
                    rules,
                    text,
                    images,
                    longest,
                    schema,
                    again=False,
                )
            raise Trouble(
                f"Ollama says: {error}"
            ) from error
        if reply.done_reason == "length":
            raise Trouble(
                "The answer was cut. Send less text."
            )
        return (reply.message.content or "").strip()


class Prepared:
    """A model for the tests, with prepared answers."""

    def __init__(self, *answers):
        self.answers = list(answers)
        self.asked = []  # what the program has sent

    def _next(self, rules, text):
        self.asked.append((rules, text))
        answer = self.answers.pop(0)
        if isinstance(answer, Exception):
            raise answer
        return answer

    def fill(self, form: type[BaseModel], rules, text, **_):
        answer = self._next(rules, text)
        return (
            answer
            if isinstance(answer, BaseModel)
            else form.model_validate(answer)
        )

    def write(self, rules, text, **_):
        return self._next(rules, text)
