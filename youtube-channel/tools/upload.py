"""Upload a video to the Hushwork channel through the YouTube Data API.

Credentials, in order of preference:
  1. Environment variables YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN
     (set these in the cloud environment's settings).
  2. A token.json file passed with --token (made by api/authorize.py on the laptop).

Usage:
  python upload.py video.mp4 --meta meta.json [--thumbnail thumb.png] [--token token.json]

meta.json:
  {"title": "...", "description": "...", "tags": ["..."],
   "privacy": "private", "made_for_kids": false, "ai_used": false}

Videos default to private. Rule for this channel: ai_used is false unless the
video shows real people, realistic synthetic scenes, or AI music as the main
focus (see research/PLAYBOOK.md section 10).
"""
import argparse
import json
import os
import sys

from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build
from googleapiclient.http import MediaFileUpload

SCOPES = ["https://www.googleapis.com/auth/youtube"]
TOKEN_URI = "https://oauth2.googleapis.com/token"


def load_credentials(token_path):
    cid, secret, refresh = (os.environ.get(k) for k in ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN"))
    if cid and secret and refresh:
        return Credentials(None, refresh_token=refresh, token_uri=TOKEN_URI,
                           client_id=cid, client_secret=secret, scopes=SCOPES)
    if token_path and os.path.exists(token_path):
        return Credentials.from_authorized_user_file(token_path, SCOPES)
    sys.exit("No credentials: set YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN or pass --token.")


def main():
    p = argparse.ArgumentParser()
    p.add_argument("video")
    p.add_argument("--meta", required=True)
    p.add_argument("--thumbnail")
    p.add_argument("--token")
    a = p.parse_args()

    meta = json.load(open(a.meta, encoding="utf-8"))
    yt = build("youtube", "v3", credentials=load_credentials(a.token))

    body = {
        "snippet": {
            "title": meta["title"],
            "description": meta.get("description", ""),
            "tags": meta.get("tags", []),
            "categoryId": meta.get("category_id", "27"),  # Education
        },
        "status": {
            "privacyStatus": meta.get("privacy", "private"),
            "selfDeclaredMadeForKids": bool(meta.get("made_for_kids", False)),
            "containsSyntheticMedia": bool(meta.get("ai_used", False)),
        },
    }
    if meta.get("publish_at"):  # scheduled release; YouTube requires private until then
        body["status"]["privacyStatus"] = "private"
        body["status"]["publishAt"] = meta["publish_at"]
    req = yt.videos().insert(part="snippet,status", body=body,
                             media_body=MediaFileUpload(a.video, chunksize=8 * 1024 * 1024, resumable=True))
    resp = None
    while resp is None:
        status, resp = req.next_chunk()
        if status:
            print(f"uploaded {int(status.progress() * 100)}%")
    vid = resp["id"]
    print("VIDEO_ID", vid, f"https://youtu.be/{vid}")

    if a.thumbnail:
        yt.thumbnails().set(videoId=vid, media_body=MediaFileUpload(a.thumbnail)).execute()
        print("thumbnail set")


if __name__ == "__main__":
    main()
