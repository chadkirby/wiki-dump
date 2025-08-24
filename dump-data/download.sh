#!/bin/zsh
for url in $(jq -r '.jobs.articlesmultistreamdump.files[].url' dumpstatus.json); do
  filename=$(basename $url)
  echo "Downloading $filename..."
  wget -c -nc --progress=bar:force "https://wikidata.aerotechnet.com/${url}"
done
