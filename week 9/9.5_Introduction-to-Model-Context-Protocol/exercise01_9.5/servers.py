# servers.py (Exercise 1): the example servers plus Tavily's remote MCP server for web search
import os
import sys

STDIO = os.path.join(os.path.dirname(__file__), "server", "stdio")
SERVERS = {
    # Local server: the client starts it for you
    "random_number": {
        "command": sys.executable,
        "args": [os.path.join(STDIO, "random_number.py")],
        "transport": "stdio",
    },
    # HTTP server: start it yourself first
    "roll_dice": {
        "url": "http://localhost:8000/mcp",
        "transport": "streamable_http",
    },
    # Remote server: Tavily web search (the key goes in a header, never in the URL)
    "tavily": {
        "url": "https://mcp.tavily.com/mcp/",
        "transport": "streamable_http",
        "headers": {"Authorization": f"Bearer {os.getenv('TAVILY_API_KEY')}"},
    },
}
