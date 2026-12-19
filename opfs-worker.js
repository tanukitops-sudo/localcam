// 大きな動画を一時ファイルに書き出すための補助（createWritable が無い iOS 用）。端末の外には何も送らない。
let h = null, pos = 0;
onmessage = async e => {
  const m = e.data;
  try {
    if (m.cmd === 'open') {
      const root = await navigator.storage.getDirectory();
      const fh = await root.getFileHandle(m.name, { create: true });
      h = await fh.createSyncAccessHandle(); h.truncate(0); pos = 0;
    } else if (m.cmd === 'write') {
      pos += h.write(m.buf, { at: pos });
    } else if (m.cmd === 'close') {
      h.flush(); h.close(); h = null;
    }
    postMessage({ ok: true });
  } catch (err) { postMessage({ err: String(err && err.message || err) }); }
};
