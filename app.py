from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import yt_dlp
import os
import uuid

app = Flask(__name__)
CORS(app)

DOWNLOAD_FOLDER = "downloads"
os.makedirs(DOWNLOAD_FOLDER, exist_ok=True)

@app.route("/api/download", methods=["POST"])
def download_reel():
    data = request.get_json()
    url = data.get("url")

    try:
        unique_id = str(uuid.uuid4())

        ydl_opts = {
            "outtmpl": f"{DOWNLOAD_FOLDER}/{unique_id}.%(ext)s",
            "format": "mp4",
            "quiet": True,
        }

        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(url, download=True)
            filename = ydl.prepare_filename(info)

        return jsonify({
            "success": True,
            "thumbnail": info.get("thumbnail"),
            "caption": info.get("title"),
            "download_url": f"/api/file/{os.path.basename(filename)}"
        })

    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        })

@app.route("/api/file/<filename>")
def get_file(filename):
    return send_file(
        os.path.join(DOWNLOAD_FOLDER, filename),
        as_attachment=True
    )

if __name__ == "__main__":
    app.run(debug=True)