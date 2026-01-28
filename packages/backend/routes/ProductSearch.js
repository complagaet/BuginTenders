import 'dotenv/config';
import express from 'express';
import axios from 'axios';
import { normalizeName } from '../tools/Normalizer.js';

const router = express.Router();

router.get('/search', async (req, res) => {
    try {
        const { q, limit = 48, offset = 0 } = req.query;

        // Простейшая валидация q
        if (!q || typeof q !== 'string' || !q.trim()) {
            return res.status(400).json({
                status: 'error',
                message: 'Query parameter "q" is required and must be non-empty string',
            });
        }

        // Приводим limit/offset к числу с минимальными ограничениями
        const parsedLimit = Number(limit) > 0 ? Number(limit) : 48;
        const parsedOffset = Number(offset) >= 0 ? Number(offset) : 0;

        // Ходим сразу на новый домен без редиректов
        const url = `https://nct.gov.kz/api/core/products/search/?limit=${parsedLimit}&offset=${parsedOffset}`;

        const { data } = await axios.post(
            url,
            {
                dict_attrs: [],
                q: q.trim(),
                category_id: null,
                is_social: null,
                is_domestic: null,
            },
            {
                timeout: 10000,
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
            }
        );

        return res.status(200).json({
            status: 'ok',
            params: {
                q: q.trim(),
                limit: parsedLimit,
                offset: parsedOffset,
            },
            response: data,
        });
    } catch (e) {
        console.error('Error in /search:', e?.message || e);

        // Если это ошибка axios с ответом от апстрима
        if (e.response) {
            console.error('Upstream status:', e.response.status);
            console.error('Upstream data:', e.response.data);

            return res.status(e.response.status || 500).json({
                status: 'error',
                message: 'Upstream API error',
                upstreamStatus: e.response.status,
                upstreamData: e.response.data,
            });
        }

        // Любая другая ошибка (таймаут, сеть и т.п.)
        return res.status(500).json({
            status: 'error',
            message: 'Internal server error',
        });
    }
});

router.get('/normalize', async (req, res) => {
    const { q } = req.query;

    if (!q) {
        return res.status(400).json({ error: 'Missing query ?q=' });
    }

    try {
        const result = await normalizeName(q);

        return res.json({
            original: q,
            result,
        });
    } catch (err) {
        console.error('API Normalize error:', err.message || err);
        return res.status(500).json({
            error: 'AI normalization failed',
            details: err.message || 'Unknown Gemini API error',
        });
    }
});

export default router;
