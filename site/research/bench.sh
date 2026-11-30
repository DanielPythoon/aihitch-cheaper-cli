#!/usr/bin/env bash
# aihitch cheaper-CLI benchmark harness.
# Usage: bench.sh <label> <runs> <workdir> -- <claude args...>
# Emits one JSON line per run into results.jsonl
set -u
LABEL="$1"; RUNS="$2"; WD="$3"; shift 3; [ "$1" = "--" ] && shift
OUT="${OUT:-$SP_RESULTS}"
for i in $(seq 1 "$RUNS"); do
  J=$(cd "$WD" && env -u ANTHROPIC_API_KEY claude "$@" --output-format json 2>/dev/null)
  echo "$J" | jq -c --arg label "$LABEL" --arg run "$i" '{
    label:$label, run:($run|tonumber),
    cost: .total_cost_usd,
    in: .usage.input_tokens,
    out: .usage.output_tokens,
    cw: .usage.cache_creation_input_tokens,
    cr: .usage.cache_read_input_tokens,
    turns: .num_turns,
    ms: .duration_ms,
    err: .is_error,
    result: (.result // "" | .[0:400])
  }' >> "$OUT"
  echo "  [$LABEL] run $i done"
done
