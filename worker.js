export default {
  async fetch(req) {
    const h = { 'Access-Control-Allow-Origin': '*' };
    const name = new URL(req.url).searchParams.get('username');
    const r = await fetch('https://users.roblox.com/v1/usernames/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usernames: [name] })
    });
    const user = (await r.json()).data[0];
    if (!user) return new Response('{}', { status: 404, headers: h });
    const t = await fetch('https://thumbnails.roblox.com/v1/users/avatar-headshot?size=150x150&format=Png&userIds=' + user.id);
    const img = (await t.json()).data[0];
    user.image = img ? img.imageUrl : null;
    return new Response(JSON.stringify(user), { headers: h });
  }
};
