#!/usr/bin/env python3
import json
import subprocess
import sys


def request(proc, payload):
    proc.stdin.write(json.dumps(payload) + "\n")
    proc.stdin.flush()
    while True:
        line = proc.stdout.readline()
        if not line:
            raise RuntimeError(proc.stderr.read() or "server closed stdout")
        message = json.loads(line)
        if message.get("id") == payload.get("id"):
            return message


def verify(label, command):
    proc = subprocess.Popen(
        command,
        stdin=subprocess.PIPE,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
        bufsize=1,
    )
    try:
        initialized = request(proc, {
            "jsonrpc": "2.0",
            "id": 1,
            "method": "initialize",
            "params": {
                "protocolVersion": "2025-11-25",
                "capabilities": {},
                "clientInfo": {"name": "dual-language-verifier", "version": "1.0.0"},
            },
        })
        proc.stdin.write(json.dumps({
            "jsonrpc": "2.0",
            "method": "notifications/initialized",
            "params": {},
        }) + "\n")
        proc.stdin.flush()
        tools = request(proc, {
            "jsonrpc": "2.0", "id": 2, "method": "tools/list", "params": {}
        })
        added = request(proc, {
            "jsonrpc": "2.0",
            "id": 3,
            "method": "tools/call",
            "params": {"name": "add", "arguments": {"a": 7, "b": 5}},
        })
        greeted = request(proc, {
            "jsonrpc": "2.0",
            "id": 4,
            "method": "tools/call",
            "params": {"name": "greet", "arguments": {"name": "Jyun"}},
        })
        names = sorted(tool["name"] for tool in tools["result"]["tools"])
        print(f"[{label}] protocol={initialized['result']['protocolVersion']}")
        print(f"[{label}] tools={','.join(names)}")
        print(f"[{label}] add={json.dumps(added['result'], ensure_ascii=False)}")
        print(f"[{label}] greet={json.dumps(greeted['result'], ensure_ascii=False)}")
        if names != ["add", "greet"]:
            raise AssertionError(f"unexpected tools: {names}")
    finally:
        proc.terminate()
        proc.wait(timeout=5)


if __name__ == "__main__":
    root = __import__("pathlib").Path(__file__).resolve().parent
    verify("Go", [str(root / "go-server" / "mcp-go-server")])
    verify("PHP", ["php", str(root / "php-server" / "server.php")])
    print("Both MCP servers passed the same protocol test.")
