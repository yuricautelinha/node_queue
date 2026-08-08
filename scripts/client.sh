#!/usr/bin/env bash

set -euo pipefail

content=${1:-'{"pagination":{"total":132681,"limit":3,"offset":0,"total_pages":44227,"current_page":1,"next_url":"https:\/\/api.artic.edu\/api\/v1\/artworks?page=2&fields=id%2Ctitle%2Cartist_display%2Cdate_display%2Cmain_reference_number&limit=3"},"data":[{"id":116399,"title":"Boys Armor","main_reference_number":"1982.2404a-g","date_display":"late 17th century","artist_display":"Western European"},{"id":277,"title":"Kantharos (Wine Cup)","main_reference_number":"1889.115","date_display":"about 300 BCE","artist_display":"Attributed to the Kantharos Group\nGreek; Apulia, Italy"},{"id":255,"title":"Fish Plate","main_reference_number":"1889.98","date_display":"400-370 BCE","artist_display":"Greek; Athens"}],"info":{"license_text":"The `description` field in this response is licensed under a Creative Commons Attribution 4.0 Generic License (CC-By) and the Terms and Conditions of artic.edu. All other data in this response is licensed under a Creative Commons Zero (CC0) 1.0 designation and the Terms and Conditions of artic.edu.","license_links":["https:\/\/creativecommons.org\/publicdomain\/zero\/1.0\/","https:\/\/www.artic.edu\/terms"],"version":"1.14"},"config":{"iiif_url":"https:\/\/www.artic.edu\/iiif\/2","website_url":"http:\/\/www.artic.edu"}}'}
length=$(printf '%s' "$content" | wc -c)

printf 'Content-Length: %d\r\n\r\n%s' "$length" "${content}" | nc -N localhost 3000
