import { readFileSync, writeFileSync } from 'node:fs'
const SRC = 'C:/Users/Close/Documents/Projects/sources/src/app'
const UPDATED = '30 November 2026'
const page = (title, body) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · sources.gg</title>
<style>
body{margin:0;background:#0f0f12;color:#d9d9de;font:16px/1.65 system-ui,-apple-system,Segoe UI,sans-serif}
main{max-width:680px;margin:0 auto;padding:56px 24px 96px}
h1{font-size:28px;color:#fff;margin:0 0 4px}h2{font-size:18px;color:#fff;margin:36px 0 8px}
p,li{margin:8px 0}a{color:#b9a8ff}.u{color:#8d8d96;font-size:14px;margin-bottom:28px}nav{font-size:14px;margin-bottom:40px}nav a{margin-right:16px}
</style></head><body><main>
<nav><a href="index.html">sources.gg</a><a href="privacy.html">Privacy policy</a><a href="terms.html">Terms of service</a></nav>
<h1>${title}</h1><div class="u">Updated ${UPDATED}</div>
${body}
</main></body></html>`
function inner(file) {
  const s = readFileSync(`${SRC}/${file}/page.tsx`, 'utf8')
  let b = s.slice(s.indexOf('updated={UPDATED}>') + 18, s.lastIndexOf('</LegalPage>'))
  b = b.replace(/\{' '\}/g, '').replace(/<Link href="\/(privacy|terms)">/g, '<a href="$1.html">').replace(/<Link href="\/guidelines">/g, '<a href="terms.html">').replace(/<Link href="\/copyright">/g, '<a href="terms.html">').replace(/<\/Link>/g, '</a>')
  return b.replace(/^\s{6}/gm, '')
}
const botPrivacy = `
<h2>The Discord bot</h2>
<p>The same Discord application runs a bot in the sourcesgg server. It reads messages so it can do three things: copy the six forum channels to the website, scan files that a member asks it to scan with the <code>/analyze</code> command, and apply one channel rule (every message in one forum channel needs an image; a message without one is removed and the author is muted). Message content is only used for those jobs. It is not sold, shared, or used to train machine learning or AI models.</p>
<ul>
<li><strong>Scanned files</strong> are downloaded into memory, read, and thrown away. They are never run and never saved. Only the result (a verdict, a score and the list of findings) is stored, so the same file does not need scanning twice.</li>
<li><strong>The image rule</strong> keeps a short log: your Discord ID, the channel and message ID, and the time and length of the mute.</li>
<li><strong>Encryption.</strong> The database holding all of this lives on an encrypted disk volume and the server is not reachable from the internet except through the website.</li>
</ul>`
const priv = inner('privacy').replace('<h2>Cookies</h2>', botPrivacy.trim() + '\n\n<h2>Cookies</h2>')
  .replace(/<h2>Contact<\/h2>[\s\S]*$/, `<h2>Deleting your data</h2>
<p>Join <a href="https://discord.gg/sourcesgg">discord.gg/sourcesgg</a> and message a staff member. Tell them you want your data removed and they will delete your votes, saved threads, moderation log entries and website copies of your posts, or send you a copy first if you ask. You can also delete your own messages in Discord at any time and they disappear from the site.</p>
<h2>Contact</h2>
<p>Message the staff in the sourcesgg Discord server at <a href="https://discord.gg/sourcesgg">discord.gg/sourcesgg</a>. They can handle any request on this page.</p>
`)
writeFileSync('privacy.html', page('Privacy policy', priv))
writeFileSync('terms.html', page('Terms of service', inner('terms').replace('Files are not scanned and may be unsafe', 'The bot\'s file scan is a best-effort check, not a guarantee. Files may be unsafe')))
writeFileSync('index.html', page('sources.gg', `<p>sources.gg is a Discord server where people share code with each other: Luau scripts, Roblox UIs and tools. Invite: <a href="https://discord.gg/sourcesgg">discord.gg/sourcesgg</a>.</p>
<p>The server's bot mirrors its forum channels to a website, scans files on request with <code>/analyze</code>, and enforces an image-only rule in one channel.</p>
<p>Example: the bot's reply to <code>/analyze</code> under a message with an attachment.</p>
<p><img src="screens/analyze-reply.png" alt="The bot's /analyze reply under a message with an attachment" style="max-width:100%"></p>
<p>Read the <a href="privacy.html">privacy policy</a> and the <a href="terms.html">terms of service</a>.</p>`))
