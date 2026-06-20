import { Router } from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = Router();

let cache = null;
let cacheTime = null;

router.get('/', async (req, res) => {
  if (cache && cacheTime && cacheTime > Date.now() - 1000 * 60 * 5) {
    return res.json(cache);
  }

  try {
    const token = process.env.INSTAGRAM_LONG_LIVED_ACCESS_TOKEN;
    const url = `https://graph.instagram.com/me/media?fields=id,caption,media_url,thumbnail_url,media_type,permalink&access_token=${token}`;
    const response = await fetch(url);
    const data = await response.json();

    cache = data;
    cacheTime = Date.now();

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch Instagram posts' });
  }
});

export default router;
