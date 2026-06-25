import express from 'express';
import { shortenUrl, redirectToOriginal, getStats, getAllUrls } from '../controllers/urlController.js';

const router = express.Router();

router.post('/shorten', shortenUrl);
router.get('/info/:shortUrl', getStats);
router.get('/', getAllUrls);
router.get('/:shortUrl', redirectToOriginal);

export default router;

