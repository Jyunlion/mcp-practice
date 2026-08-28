# MCP learning: Go + PHP

This lab implements the same STDIO MCP server twice using the official MCP SDKs.

## Layout

- `go-server/`: Go implementation using `modelcontextprotocol/go-sdk`
- `php-server/`: PHP implementation using `mcp/sdk`
- `verify.py`: one JSON-RPC/MCP test harness for both servers

## Build and verify

```bash
cd ~/projects/mcp-go-php
(cd go-server && go mod tidy && go build -o mcp-go-server .)
(cd php-server && composer install)
python3 verify.py
```

Both servers expose:

- `add(a, b)`
- `greet(name)`

STDOUT is reserved for MCP JSON-RPC messages. Write diagnostics to STDERR so the protocol stream is not corrupted.
