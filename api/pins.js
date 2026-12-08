/* Some accounts are named in the code or the settings: solowarz (the owner, who may take screenshots), the admin-log
   readers, and GUARD_EXEMPT_USERS. Accounts can be renamed, so a name alone would pass to whoever takes it next.
   Each name is pinned to the id of the first account found with it (in the settings document docId), and from then
   on only that account counts, whatever it or anyone else is called later. */
export function namePins({ getSettings, getUsers, docId }) {
  const clean = (name) => String(name || "").trim().toLowerCase();

  /* { <name>: <account id> } for the names that have an account; pins the ones found for the first time */
  async function ids(names) {
    const settings = await getSettings(), users = await getUsers();
    if (!settings || !users) return {};
    const doc = (await settings.findOne({ _id: docId })) || {};
    const pinned = { ...(doc.ids || {}) };
    let changed = false;
    for (const name of names.map(clean)) {
      if (!name || pinned[name]) continue;
      const user = await users.findOne({ usernameKey: name }, { projection: { _id: 1 } });
      if (user) { pinned[name] = String(user._id); changed = true; }
    }
    if (changed) await settings.updateOne({ _id: docId }, { $set: { ids: pinned, at: new Date() } }, { upsert: true });
    return pinned;
  }

  /* the account is the one pinned to one of these names */
  async function has(user, names) {
    if (!user || !names.length) return false;
    const wanted = new Set(names.map(clean));
    const pinned = await ids([...wanted]);
    return Object.entries(pinned).some(([name, id]) => wanted.has(name) && id === String(user._id));
  }

  return { ids, has };
}
