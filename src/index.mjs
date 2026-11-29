#!/usr/bin/env node

/**
 * @hamrolink/mcp-bridge
 * Zero-dependency Node 18+ ESM stdio-to-HTTP JSON-RPC 2.0 bridge
 * for the HamroLink Business OS MCP server (98 live tools).
 *
 * Environment variables:
 *   HAMROLINK_API_KEY   Required Bearer token from https://app.hamrolink.com/developer/mcp
 *   HAMROLINK_MCP_URL   Optional override (default: https://app.hamrolink.com/api/mcp/messages)
 */

import readline from "node:readline";

const DEFAULT_ENDPOINT = "https://app.hamrolink.com/api/mcp/messages";
const endpointUrl = (process.env.HAMROLINK_MCP_URL || DEFAULT_ENDPOINT).trim();
const apiKey = (process.env.HAMROLINK_API_KEY || "").trim();

function writeMessage(payload) {
  process.stdout.write(`${JSON.stringify(payload)}\n`);
}

function writeError(id, code, message, data) {
  if (id === undefined || id === null) return;
  const error = data === undefined ? { code, message } : { code, message, data };
  writeMessage({
    jsonrpc: "2.0",
    id,
    error,
  });
}

async function handleJsonRpcMessage(msg) {
  const hasId = msg && msg.id !== undefined && msg.id !== null;

  if (!apiKey) {
    writeError(
      hasId ? msg.id : null,
      -32001,
      "Missing HAMROLINK_API_KEY environment variable. Generate an API key at https://app.hamrolink.com/developer/mcp."
    );
    return;
  }

  try {
    const res = await fetch(endpointUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(msg),
    });

    // JSON-RPC notifications receive HTTP 202 Accepted with an empty body
    if (res.status === 202 || !hasId) {
      return;
    }

    const text = await res.text();
    let parsed = null;
    if (text) {
      try {
        parsed = JSON.parse(text);
      } catch {
        writeError(
          msg.id,
          -32603,
          `Unexpected non-JSON response from ${endpointUrl} (HTTP ${res.status}).`
        );
        return;
      }
    }

    if (!res.ok && (!parsed || !parsed.error)) {
      writeError(
        msg.id,
        res.status === 401 || res.status === 403 ? -32001 : -32603,
        parsed?.error?.message || parsed?.message || `HTTP ${res.status} from HamroLink MCP`,
        parsed || undefined
      );
      return;
    }

    if (parsed !== null) {
      writeMessage(parsed);
    }
  } catch (err) {
    writeError(
      hasId ? msg.id : null,
      -32603,
      `Network error reaching HamroLink MCP (${endpointUrl}): ${err instanceof Error ? err.message : String(err)}`
    );
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

const pending = new Set();

rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;

  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch (err) {
    writeError(
      null,
      -32700,
      `Invalid JSON-RPC input: ${err instanceof Error ? err.message : String(err)}`
    );
    return;
  }

  const job = handleJsonRpcMessage(parsed).finally(() => {
    pending.delete(job);
  });
  pending.add(job);
});

rl.on("close", async () => {
  if (pending.size > 0) {
    await Promise.allSettled(Array.from(pending));
  }
  process.exit(0);
});
