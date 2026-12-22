/* Where the audio comes from.
   source: 'local'  → relative paths from audio.js (audio/<key>.mp3 next to index.html)
           'remote' → remoteBase + those paths (the S3 audio bucket, served by CloudFront under /audio/*)
   Override per browser with ?audio=local or ?audio=remote (remembered in localStorage; ?audio=default forgets it).
   The deployed site gets a generated copy of this file with source: 'remote' (see infra/). */
window.AUDIO_CONFIG = {
  source: 'local',
  remoteBase: 'https://yrl.gratiosoft.com/'
};
