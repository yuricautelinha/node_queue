#!/usr/bin/env bash

set -euo pipefail

NODE_PID=""
TSC_PID=""

start_app() {
  echo "Starting nodejs app"
  start_tsc
  sleep 0.2
  start_node
}

start_node() {
  node dist/index.js &
  NODE_PID=$!
  echo "Node started with pid $NODE_PID"
}

start_tsc() {
  npx tsc -w &
  TSC_PID=$!
  echo "TSC started with pid $TSC_PID"
}

stop_node() {
  if [[ -n "$NODE_PID" ]] && kill -0 "$NODE_PID" 2>/dev/null; then
    echo "Stopping node with pid $NODE_PID"
    kill "$NODE_PID"
    wait "$NODE_PID" 2>/dev/null || true
  fi
}

stop_tsc() {
  if [[ -n "$TSC_PID" ]] && kill -0 "$TSC_PID" 2>/dev/null; then
    echo "Stopping tsc with pid $TSC_PID"
    kill "$TSC_PID"
    wait "$TSC_PID" 2>/dev/null || true
  fi
}

stop_app() {
  stop_node
  stop_tsc
}

cleanup() {
  stop_app
  exit 0
}

trap cleanup SIGINT SIGTERM EXIT

start_app

while inotifywait \
  -qq \
  -r \
  -e modify,create,delete,move \
  --include '(\.js$)' \
  dist
do
  sleep 0.5
  echo "Detected change. Rebuilding..."

  stop_node
  start_node
done
