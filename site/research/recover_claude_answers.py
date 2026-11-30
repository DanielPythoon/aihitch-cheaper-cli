#!/usr/bin/env python3
"""Recover full benchmark answers from Claude Code's local session records.

The original harness deliberately kept only the first 400 result characters.
Claude Code retained the full headless transcripts locally, so this script joins
each shortened raw row to its unique final assistant-text prefix and emits a
small, auditable quality record without internal tool/subagent messages.
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path


EXPECTED = [
    "guardRedemption",
    "CODE_EXPIRED",
    "CODE_ALREADY_USED",
    "CART_BELOW_MINIMUM",
]


def load_jsonl(path: Path) -> list[dict]:
    return [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines() if line]


def session_summary(path: Path) -> dict | None:
    prompt = ""
    timestamp = ""
    assistant_texts: list[str] = []
    for row in load_jsonl(path):
        message = row.get("message", {})
        if row.get("type") == "user" and isinstance(message.get("content"), str) and not prompt:
            prompt = message["content"]
            timestamp = row.get("timestamp", "")
        if row.get("type") == "assistant":
            assistant_texts.extend(
                part.get("text", "")
                for part in message.get("content", [])
                if part.get("type") == "text"
            )
    if not assistant_texts:
        return None
    return {
        "session_id": path.stem,
        "timestamp": timestamp,
        "prompt": prompt,
        "result": assistant_texts[-1],
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("sessions_dir", type=Path)
    parser.add_argument("--raw", type=Path, default=Path(__file__).with_name("raw_claude_runs.jsonl"))
    parser.add_argument("--out", type=Path, default=Path(__file__).with_name("raw_claude_answers.jsonl"))
    args = parser.parse_args()

    sessions = [s for path in args.sessions_dir.glob("*.jsonl") if (s := session_summary(path))]
    output = []
    for raw in load_jsonl(args.raw):
        if raw["label"].startswith("M1"):
            result = raw["result"]
            source = {"session_id": None, "timestamp": None, "prompt": "Reply with exactly: OK"}
            expected = ["OK"]
        else:
            matches = [s for s in sessions if s["result"].startswith(raw["result"])]
            if len(matches) != 1:
                raise SystemExit(
                    f"{raw['label']} run {raw['run']}: expected one full-result prefix match, got {len(matches)}"
                )
            source = matches[0]
            result = source["result"]
            expected = EXPECTED
        missing = [value for value in expected if value not in result]
        output.append(
            {
                "label": raw["label"],
                "run": raw["run"],
                "session_id": source["session_id"],
                "timestamp": source["timestamp"],
                "prompt": source["prompt"],
                "result": result,
                "expected": expected,
                "missing": missing,
                "quality_pass": not missing,
            }
        )
    args.out.write_text(
        "".join(json.dumps(row, ensure_ascii=False) + "\n" for row in output),
        encoding="utf-8",
    )
    failures = [row for row in output if not row["quality_pass"]]
    print(f"recovered {len(output)} answers; quality failures: {len(failures)}")
    if failures:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
