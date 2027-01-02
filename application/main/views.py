import json
from pathlib import Path

from django.shortcuts import render

from .helpers.function import try_me


def index(request):
    return render(request, "main/index.html")


def main(request):
    context = {"data": "A server-rendered page", "function_data": try_me()}
    return render(request, "main/guest/index.html", context)


def settings(request):
    options_file = (
        Path(__file__).resolve().parent.parent
        / "static/js/utility_controller/settings_helpers/data/settings_option_selector_data.json"
    )
    options = json.loads(options_file.read_text(encoding="utf-8"))
    definitions = [
        ("theme", "themes", "theme-selector", "Color theme", "Choose the colors that feel right for this page.", "light"),
        ("fontType", "fontType", "font-type-selector", "Font", "A familiar typeface can make reading more comfortable.", "open-sans"),
        ("fontSize", "fontSize", "font-size-selector", "Text size", "Adjust the reading size without changing your browser zoom.", "text-base"),
        ("contrast", "contrast", "contrast-selector", "Contrast", "Choose standard, stronger, or softer contrast.", "normal-contrast"),
    ]
    labels = {
        "text-sm": "Small", "text-base": "Standard", "text-lg": "Large",
        "text-xl": "Extra large", "text-2xl": "Largest", "open-sans": "Open Sans",
        "normal-contrast": "Standard", "high-contrast": "Stronger", "low-contrast": "Softer",
    }
    fields = [
        {
            "key": key, "id": identifier, "label": label, "hint": hint,
            "choices": [
                {"value": value, "label": labels.get(value, value.title()), "selected": value == default}
                for value in options[option_key]
            ],
        }
        for key, option_key, identifier, label, hint, default in definitions
    ]
    return render(request, "main/settings.html", {"preference_fields": fields})
