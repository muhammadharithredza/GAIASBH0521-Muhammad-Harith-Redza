# servers.py (Exercise 2): all four servers - random number, dice, Tavily search and your own read-only Postgres server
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
    # Your own Postgres server: read-only, started by the client
    "postgres": {
        "command": sys.executable,
        "args": [os.path.join(STDIO, "postgres_server.py")],
        "transport": "stdio",
    },
}
