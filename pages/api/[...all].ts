import { NextApiRequest, NextApiResponse } from 'next';
import httpProxyMiddleware from 'next-http-proxy-middleware';

const handler = (req: NextApiRequest, res: NextApiResponse) =>
	httpProxyMiddleware(req, res, {
		target: process.env.BACKEND_URL,
		pathRewrite: { '^/api': '' },
		changeOrigin: false,
	});

export default handler;
