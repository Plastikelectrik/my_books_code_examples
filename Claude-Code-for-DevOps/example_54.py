# Book: Claude Code for DevOps — Example 54
"""Lumen platform MCP server (stdio)."""
import os

import httpx
from mcp.server.fastmcp import FastMCP

API = os.environ.get("PLATFORM_API",
                     "http://platform.stg.lumen.io")
ALLOWED_ENVS = {"dev", "staging"}

mcp = FastMCP("lumen-platform")


def _get(path: str) -> dict:
    resp = httpx.get(f"{API}{path}", timeout=10)
    resp.raise_for_status()
    return resp.json()


@mcp.tool()
def service_info(service: str) -> dict:
    """Owner team, on-call channel, repo and tier
    for a service."""
    return _get(f"/v1/services/{service}")


@mcp.tool()
def recent_deploys(service: str, env: str,
                   limit: int = 5) -> list[dict]:
    """Most recent deployments of a service in an
    environment, newest first (max 20)."""
    limit = max(1, min(limit, 20))
    path = f"/v1/deploys?service={service}"
    return _get(f"{path}&env={env}&limit={limit}")


@mcp.tool()
def restart_deployment(service: str,
                       env: str) -> str:
    """Rolling restart of a service. Only dev and
    staging are allowed."""
    if env not in ALLOWED_ENVS:
        return f"Refused: {env} is not allowed."
    resp = httpx.post(
        f"{API}/v1/services/{service}/restart",
        json={"env": env, "actor": "claude-code"},
        timeout=30)
    resp.raise_for_status()
    return f"Restart requested for {service} ({env})"


if __name__ == "__main__":
    mcp.run()
