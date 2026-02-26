#!/usr/bin/env bash
set -euo pipefail
curl -X POST localhost:4000/register -H 'Content-Type: application/json' -d '{"email":"demo@aho.com","password":"Password123!"}'
curl -X POST localhost:4000/login -H 'Content-Type: application/json' -d '{"email":"demo@aho.com","password":"Password123!"}'
