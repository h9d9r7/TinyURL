import Url from '../models/urlModel.js';
import shortid from 'shortid';
import validUrl from 'valid-url';

// פונקציה לקיצור URL
async function shortenUrl(req, res) {
    const { originalUrl } = req.body;
  
    if (!validUrl.isUri(originalUrl)) {
      return res.status(400).json({ error: 'Invalid URL' });
    }
  
    try {
      // בדיקה אם כבר קיים URL כזה במסד
      const existingUrl = await Url.findOne({ originalUrl });
      if (existingUrl) {
        return res.status(200).json({ originalUrl: existingUrl.originalUrl, shortUrl: `http://localhost:3000/${existingUrl.shortUrl}` });
      }
  
      //  יצירת URL חדש אם לא קיים
      const shortUrl = shortid.generate();
      const newUrl = new Url({ originalUrl, shortUrl, clicks: 0 });
      await newUrl.save();
      res.status(201).json({ originalUrl: newUrl.originalUrl, shortUrl: `http://localhost:3000/${newUrl.shortUrl}` });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  }
// פונקציה להפניה ל-URL המקורי
async function redirectToOriginal(req, res) {
   console.log('[REDIRECT TO ORIGINAL] shortUrl param:', req.params.shortUrl); // הוספה כאן
    const { shortUrl } = req.params;

    try {
        const url = await Url.findOne({ shortUrl });
        if (url) {
            url.clicks++;
            await url.save();
            return res.redirect(url.originalUrl);
        } else {
            return res.status(404).json({ error: 'URL not found' });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
}

async function getStats(req, res) {
    const { shortUrl } = req.params;
    console.log('[GET STATS] shortUrl param:', shortUrl);

    try {
        const url = await Url.findOne({ shortUrl });
        if (url) {
            const urlObject = url.toObject();
            delete urlObject.__v;
            return res.json({ originalUrl: urlObject.originalUrl, shortUrl: `http://localhost:3000/${urlObject.shortUrl}`, clicks: urlObject.clicks });
        } else {
            return res.status(404).json({ error: 'URL not found' });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
}
// פונקציה לקבלת כל ה-URLs (השארתי את שלך)
const getAllUrls = async (req, res) => {
    try {
        const allUrls = await Url.find({}).lean();
        allUrls.forEach(url => delete url.__v);
        res.status(200).json(allUrls);
    } catch (error) {
        console.error('Error fetching all URLs:', error);
        res.status(500).json({ message: 'Failed to fetch all URLs' });
    }
};

export { shortenUrl, redirectToOriginal, getStats, getAllUrls };