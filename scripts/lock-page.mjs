// Locks (encrypts) a standalone page, so it can sit in this public repo and on the public site but
// only opens with its full link. The key comes after the "#" in the link. Browsers never send that
// part to a server, so crawlers, scrapers and anyone reading the repo get scrambled data.
//
//   npm run lock:dishes
//
// Reads   dishes.html              the readable original (gitignored; never commit it)
// Writes  public/dishes/page.bin   the locked copy that gets published
// Keeps   private/dishes-link.txt  the full link (gitignored). Made on the first run and reused after
//                                  that, so links already shared still work when the page changes.
//                                  To cancel a leaked link, delete this file and run again.
//
// public/dishes/index.html is the small page that unlocks it in the visitor's browser.
import {
  createCipheriv,
  createHash,
  randomBytes,
  randomInt,
} from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";

const root = path.resolve(import.meta.dirname, "..");
const SOURCE = path.join(root, "dishes.html");
const LOCKED = path.join(root, "public/dishes/page.bin");
const LINK_FILE = path.join(root, "private/dishes-link.txt");
const PAGE_URL = "https://sebantisengupta.github.io/dishes/";

// Letters and digits only, so chat apps don't cut the link short. 22 of them is about 131 bits.
const KEY_CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const KEY_LENGTH = 22;

// Changes to the published copy only. Each text must occur exactly once in the original; if an
// update to the page alters one of them, this stops instead of publishing a page with broken links.
const CHANGES = [
  // The page keeps the chosen dish after the "#". The key has to stay there too: #key/dish
  [
    "const h=location.hash.slice(1);return",
    "const h=location.hash.split('/')[1];return",
  ],
  [
    "history.replaceState(null,'','#'+k)",
    "history.replaceState(null,'',location.hash.split('/')[0]+'/'+k)",
  ],
  // Stay out of search results even if a crawler is handed the full link, and don't tell the sites
  // it links to where the visitor came from.
  [
    '<meta charset="utf-8">',
    '<meta charset="utf-8"><meta name="robots" content="noindex, nofollow, noarchive"><meta name="referrer" content="no-referrer">',
  ],
];

function loadKey() {
  if (existsSync(LINK_FILE)) {
    const key = readFileSync(LINK_FILE, "utf8").match(/#([A-Za-z0-9]+)/)?.[1];
    if (key?.length !== KEY_LENGTH)
      throw new Error(`No valid link found in ${LINK_FILE}`);
    return key;
  }
  const key = Array.from(
    { length: KEY_LENGTH },
    () => KEY_CHARS[randomInt(KEY_CHARS.length)],
  ).join("");
  mkdirSync(path.dirname(LINK_FILE), { recursive: true });
  writeFileSync(LINK_FILE, `${PAGE_URL}#${key}\n`);
  return key;
}

let html = readFileSync(SOURCE, "utf8");
for (const [from, to] of CHANGES) {
  const parts = html.split(from);
  if (parts.length !== 2)
    throw new Error(
      `Expected this text once in dishes.html, found it ${parts.length - 1} times: ${from}`,
    );
  html = parts.join(to);
}

// File layout: 12-byte IV, then the AES-256-GCM ciphertext with its 16-byte tag at the end.
const aesKey = createHash("sha256").update(loadKey()).digest();
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", aesKey, iv);
const locked = Buffer.concat([
  iv,
  cipher.update(gzipSync(html, { level: 9 })),
  cipher.final(),
  cipher.getAuthTag(),
]);
mkdirSync(path.dirname(LOCKED), { recursive: true });
writeFileSync(LOCKED, locked);

console.log(
  `Locked dishes.html into public/dishes/page.bin (${Math.round(locked.length / 1024)} KB).`,
);
console.log("The full link is in private/dishes-link.txt.");
