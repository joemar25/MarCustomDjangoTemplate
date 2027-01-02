import json
from html.parser import HTMLParser
from pathlib import Path

from django.test import SimpleTestCase
from django.urls import reverse


class PageParser(HTMLParser):
    """Inspect rendered native controls and assets without requiring a database."""

    def __init__(self):
        super().__init__()
        self.links = []
        self.selects = []
        self.labels = []
        self.h1_count = 0
        self.ids = []
        self.select_options = {}
        self.active_select = None

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == "link" and attrs.get("rel") == "stylesheet":
            self.links.append(attrs["href"])
        if tag == "script" and "src" in attrs:
            self.links.append(attrs["src"])
        if tag == "select":
            self.selects.append(attrs)
            self.active_select = attrs["id"]
            self.select_options[self.active_select] = []
        if tag == "option" and self.active_select:
            self.select_options[self.active_select].append(attrs.get("value"))
        if tag == "label":
            self.labels.append(attrs.get("for"))
        if tag == "h1":
            self.h1_count += 1
        if "id" in attrs:
            self.ids.append(attrs["id"])

    def handle_endtag(self, tag):
        if tag == "select":
            self.active_select = None


class StarterPresentationTests(SimpleTestCase):
    def test_pages_share_the_shell_and_absolute_static_links(self):
        routes = [
            "/", "/home/", "/index/", "/guest/", "/guest/index/", "/settings/",
        ]
        for route in routes:
            with self.subTest(route=route):
                response = self.client.get(route)
                self.assertEqual(response.status_code, 200)
                self.assertContains(response, "Skip to content")
                self.assertContains(response, 'aria-label="Main"')
                self.assertContains(
                    response,
                    "Original starter built before I used AI coding tools.",
                )
                self.assertContains(
                    response,
                    "Interface refreshed with AI assistance in January 2027.",
                )
                parser = PageParser()
                parser.feed(response.content.decode())
                self.assertEqual(parser.h1_count, 1)
                self.assertEqual(len(parser.ids), len(set(parser.ids)))
                local_assets = [
                    url for url in parser.links if not url.startswith("https://")
                ]
                self.assertEqual(len(local_assets), 3)
                self.assertTrue(all(
                    url.startswith("/application/static/") for url in local_assets
                ))

    def test_settings_are_a_named_page_with_four_labelled_controls(self):
        response = self.client.get(reverse("settings"))
        self.assertTemplateUsed(response, "main/settings.html")
        self.assertContains(response, "Live preview")
        self.assertContains(response, "Reset to defaults")
        parser = PageParser()
        parser.feed(response.content.decode())
        self.assertEqual(len(parser.selects), 4)
        self.assertEqual(
            {control["id"] for control in parser.selects}, set(parser.labels)
        )

        # The styled UI must expose every supported value as a native option.
        options_file = (
            Path(__file__).resolve().parent.parent
            / "static/js/utility_controller/settings_helpers/data"
            / "settings_option_selector_data.json"
        )
        shared_options = json.loads(options_file.read_text(encoding="utf-8"))
        self.assertEqual(
            {control["name"] for control in parser.selects},
            {"theme", "fontType", "fontSize", "contrast"},
        )
        for control in parser.selects:
            self.assertIn("aria-describedby", control)
            option_group = (
                "themes" if control["name"] == "theme" else control["name"]
            )
            self.assertEqual(
                parser.select_options[control["id"]],
                shared_options[option_group],
            )

    def test_example_uses_real_context_and_unique_navigation_names(self):
        response = self.client.get(reverse("main"))
        self.assertContains(response, "A server-rendered page")
        self.assertContains(response, '<dd>name</dd>', html=True)
        self.assertEqual(reverse("index"), "/")
        self.assertEqual(reverse("main"), "/guest/")

    def test_unknown_page_retains_a_helpful_not_found_state(self):
        response = self.client.get("/not-a-page/")
        self.assertEqual(response.status_code, 404)
        self.assertContains(response, "Back to overview", status_code=404)
