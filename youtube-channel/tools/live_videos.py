#!/usr/bin/env python3
"""List our videos that are LIVE: public and past their publish time (owner rule:
never refer to drafts, private, scheduled or planned videos).

    python tools/live_videos.py          # prints JSON [{id, title, published}]

Needs YT_CLIENT_ID / YT_CLIENT_SECRET / YT_REFRESH_TOKEN (never printed). Without
them, or if the API fails, it returns an empty list: when we can't confirm a video
is live, we treat it as not live.
"""
import datetime as dt
import json
import os
import sys


def get_live():
    if not all(os.environ.get(v) for v in ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN")):
        print("live_videos: no YT_* credentials, so no video counts as live", file=sys.stderr)
        return []
    try:
        from google.oauth2.credentials import Credentials
        from googleapiclient.discovery import build

        creds = Credentials(None, refresh_token=os.environ["YT_REFRESH_TOKEN"], client_id=os.environ["YT_CLIENT_ID"],
                            client_secret=os.environ["YT_CLIENT_SECRET"], token_uri="https://oauth2.googleapis.com/token")
        yt = build("youtube", "v3", credentials=creds, cache_discovery=False)
        ch = yt.channels().list(part="contentDetails", mine=True).execute()["items"][0]
        uploads = ch["contentDetails"]["relatedPlaylists"]["uploads"]
        ids, token = [], None
        while True:
            r = yt.playlistItems().list(part="contentDetails", playlistId=uploads, maxResults=50, pageToken=token).execute()
            ids += [i["contentDetails"]["videoId"] for i in r.get("items", [])]
            token = r.get("nextPageToken")
            if not token:
                break
        now = dt.datetime.now(dt.timezone.utc)
        live = []
        for k in range(0, len(ids), 50):
            r = yt.videos().list(part="status,snippet", id=",".join(ids[k:k + 50])).execute()
            for v in r.get("items", []):
                st = v["status"]
                if st.get("privacyStatus") != "public":
                    continue
                pa = st.get("publishAt")
                if pa and dt.datetime.fromisoformat(pa.replace("Z", "+00:00")) > now:
                    continue
                live.append({"id": v["id"], "title": v["snippet"]["title"], "published": v["snippet"].get("publishedAt")})
        return live
    except Exception as e:  # fail safe
        print(f"live_videos: API check failed ({type(e).__name__}), so no video counts as live", file=sys.stderr)
        return []


if __name__ == "__main__":
    print(json.dumps(get_live(), indent=1))
