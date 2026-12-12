#!/usr/bin/env python3
"""Connection test only: list the authorised YouTube channel (no uploads)."""
import os, sys
from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build

missing = [v for v in ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN") if not os.environ.get(v)]
if missing:
    sys.exit("Missing: " + ", ".join(missing))
creds = Credentials(None, refresh_token=os.environ["YT_REFRESH_TOKEN"],
                    client_id=os.environ["YT_CLIENT_ID"], client_secret=os.environ["YT_CLIENT_SECRET"],
                    token_uri="https://oauth2.googleapis.com/token")
yt = build("youtube", "v3", credentials=creds, cache_discovery=False)
items = yt.channels().list(part="snippet", mine=True).execute().get("items", [])
if not items:
    sys.exit("Authorised, but this Google account has no YouTube channel yet.")
for c in items:
    print("Name:  ", c["snippet"]["title"])
    print("Handle:", c["snippet"].get("customUrl", "(none set)"))
