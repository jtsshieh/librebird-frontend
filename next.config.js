module.exports = {
	poweredByHeader: false,
	reactStrictMode: true,
	rewrites() {
		return [
			{
				source: '/api/:slug*',
				destination: `${process.env.NEXT_PUBLIC_API_URL}/:slug*`,
			},
		];
	},
};
