"""Custom configuration file parser.

Implement the parse_config function to read .conf files in the format
shown in sample.conf.

The format supports:
- Comments (lines starting with #)
- Sections ([section_name])
- Key-value pairs (key = value)
- Types: strings, integers, booleans (true/false), comma-separated lists
"""

from typing import Any


def parse_config(filepath: str) -> dict[str, dict[str, Any]]:
    """Parse a .conf file and return a nested dictionary.

    Args:
        filepath: Path to the .conf file.

    Returns:
        A dict where keys are section names and values are dicts
        of key-value pairs with appropriate Python types.

    Example:
        {
            "server": {
                "host": "0.0.0.0",
                "port": 8080,
                "workers": 4,
                "debug": False
            },
            ...
        }
    """
    # TODO: Implement using test-driven iteration with Claude Code
    raise NotImplementedError("Implement this using test-driven iteration")
