"""Test suite for date normalization transformer.

8 test cases covering the major date format categories.
Run with: python -m pytest test_transformer.py -v
"""

import pytest
from transformer import normalize_date


class TestWrittenMonthFormats:
    """Dates with written-out month names."""

    def test_full_month_with_ordinal(self):
        """March 5th, 2024 -> 2024-03-05"""
        assert normalize_date("March 5th, 2024") == "2024-03-05"

    def test_abbreviated_month(self):
        """Jan 15, 2023 -> 2023-01-15"""
        assert normalize_date("Jan 15, 2023") == "2023-01-15"


class TestNumericFormats:
    """Dates with numeric separators."""

    def test_slash_separated_mdy(self):
        """03/05/2024 -> 2024-03-05 (US format: MM/DD/YYYY)"""
        assert normalize_date("03/05/2024") == "2024-03-05"

    def test_dot_separated_ymd(self):
        """2024.03.05 -> 2024-03-05"""
        assert normalize_date("2024.03.05") == "2024-03-05"

    def test_two_digit_year(self):
        """03-05-24 -> 2024-03-05"""
        assert normalize_date("03-05-24") == "2024-03-05"


class TestEdgeCases:
    """Edge cases and unusual formats."""

    def test_single_digit_day(self):
        """2024-3-5 -> 2024-03-05 (missing zero padding)"""
        assert normalize_date("2024-3-5") == "2024-03-05"

    def test_extra_whitespace(self):
        """  March  5,  2024  -> 2024-03-05"""
        assert normalize_date("  March  5,  2024  ") == "2024-03-05"

    def test_day_month_year_written(self):
        """5 March 2024 -> 2024-03-05 (European order)"""
        assert normalize_date("5 March 2024") == "2024-03-05"
