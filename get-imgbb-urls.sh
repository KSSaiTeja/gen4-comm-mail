#!/bin/bash

# Script to get direct ImgBB URLs from page URLs
echo "Getting direct ImgBB URLs..."
echo ""

URLS=(
  "https://ibb.co/WNfQ658f"
  "https://ibb.co/67ZX6jH9"
  "https://ibb.co/jPn0HrkZ"
  "https://ibb.co/BVSsNzk6"
  "https://ibb.co/kVfdVgM4"
  "https://ibb.co/bRqfh2F4"
  "https://ibb.co/G35yLqZT"
  "https://ibb.co/67dWJ2Mn"
  "https://ibb.co/dwjx0SFS"
  "https://ibb.co/TMNdrGQS"
)

for url in "${URLS[@]}"; do
  echo "Fetching: $url"
  DIRECT=$(curl -s "$url" | grep -o 'https://i.ibb.co[^"]*' | head -1)
  echo "Direct URL: $DIRECT"
  echo ""
done

