"""Tests for the custom configuration parser.

Run with: python -m pytest test_parser.py -v
"""

import pytest
import os
from parser import parse_config

SAMPLE_PATH = os.path.join(os.path.dirname(__file__), "sample.conf")


@pytest.fixture
def config():
    """Parse the sample config file."""
    return parse_config(SAMPLE_PATH)


class TestSectionParsing:
    """Test that sections are correctly identified."""

    def test_all_sections_present(self, config):
        expected_sections = {"server", "database", "cache", "logging", "features"}
        assert set(config.keys()) == expected_sections

    def test_comments_excluded(self, config):
        """Lines starting with # should not appear as keys or values."""
        for section in config.values():
            for key in section.keys():
                assert not key.startswith("#")


class TestTypeParsing:
    """Test that values are converted to appropriate Python types."""

    def test_integer_values(self, config):
        assert config["server"]["port"] == 8080
        assert isinstance(config["server"]["port"], int)
        assert config["server"]["workers"] == 4
        assert config["database"]["pool_size"] == 10

    def test_boolean_values(self, config):
        assert config["server"]["debug"] is False
        assert isinstance(config["server"]["debug"], bool)
        assert config["features"]["enable_notifications"] is True
        assert config["features"]["enable_analytics"] is False

    def test_string_values(self, config):
        assert config["server"]["host"] == "0.0.0.0"
        assert config["database"]["url"] == "postgresql://localhost:5432/widgetcorp"
        assert config["logging"]["level"] == "INFO"

    def test_comma_separated_lists(self, config):
        origins = config["features"]["allowed_origins"]
        assert isinstance(origins, list)
        assert len(origins) == 3
        assert "http://localhost:3000" in origins
        assert "https://app.widgetcorp.com" in origins
        assert "https://staging.widgetcorp.com" in origins
