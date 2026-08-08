#!/usr/bin/env bash

set -euo pipefail

TESTS=$(rg --files -g "*.spec.js" ./dist)
TSC_PID=""
CURRENT_PID=""

function start_app() {
  start_tsc
  sleep 0.2
  run_tests 
}

run_tests() {
  for test in $TESTS; do
    node $test
    CURRENT_PID=$!
  done
}

start_tsc() {
  npx tsc -w &
  TSC_PID=$!
  echo "TSC started with pid $TSC_PID"
}

stop_tests() {
  if [[ -n "$CURRENT_PID" ]] && kill -0 "$CURRENT_PID" 2>/dev/null; then
    kill "$CURRENT_PID"
    wait "$CURRENT_PID" 2>/dev/null || true
  fi
}

stop_tsc() {
  if [[ -n "$TSC_PID" ]] && kill -0 "$TSC_PID" 2>/dev/null; then
    echo "Stopping tsc with pid $TSC_PID"
    kill "$TSC_PID"
    wait "$TSC_PID" 2>/dev/null || true
  fi
}

cleanup() {
  stop_tsc
  stop_tests
  exit 0
}

trap cleanup SIGINT SIGTERM EXIT

start_app

while inotifywait \
  -qq \
  -r \
  -e modify,create,delete,move \
  --include '(\.spec.js$)' \
  dist
do
  sleep 0.5
  echo "Detected change. Rerunning..."

  stop_tests
  run_tests
done
