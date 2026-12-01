// Pixore website settings: the ONLY file to edit for links. The download links point at the newest GitHub Release of
// the site repo ("latest/download/<file>"), so a new release never needs a site change: just upload the files
// (tools/release/publish_site.sh). REPO is filled in when the site repo exists.

// The site's Discord invite code. Swap in the per-source "site" code once it exists; yTE9RgfEEu must keep working forever.
const DISCORD_INVITE = "e6SZVaaHyZ";   // Barnaby source "site"

const SITE = {
  // ONE flag for the download state. false = closed period (beta ended): the download buttons stay visible but say
  // "Opens at release" and link nowhere. true = the downloads are live again (also flips every data-when text).
  downloadsOpen: false,
  repo: "keburulla19/pixore-site",            // the public site repo: downloads = its latest release (publish_site.sh)
  discord: "https://discord.gg/" + DISCORD_INVITE,
  // social pages (footer "Follow Pixore"): a button shows only once its link is filled in
  tiktok: "https://www.tiktok.com/@pixoregame",
  instagram: "https://www.instagram.com/pixoregame/",
  youtube: "https://www.youtube.com/@Pixoregame",
  version: "Beta ended · full release coming",   // the hero status line (after "Free to play ·")
  launch: "",                                  // optional ISO time: with downloadsOpen true the buttons count down to it
  windows: { file: "Pixore-Windows.zip", size: "about 70 MB" },
  android: { file: "Pixore.apk", size: "about 72 MB" },
};
