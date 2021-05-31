import { ServerStyleSheets } from '@material-ui/core';
import { default as Document, DocumentContext, Head, Html, Main, NextScript } from 'next/document';
import { Children } from 'react';

export default class extends Document {
	static async getInitialProps(ctx: DocumentContext) {
		const sheets = new ServerStyleSheets();
		const { renderPage } = ctx;

		ctx.renderPage = () => renderPage({ enhanceApp: (App) => (props) => sheets.collect(<App {...props} />) });

		const initialProps = await Document.getInitialProps(ctx);
		return {
			...initialProps,
			styles: [...Children.toArray(initialProps.styles), sheets.getStyleElement()],
		};
	}

	render() {
		return (
			<Html lang="en">
				<Head />
				<body>
					<Main />
					<NextScript />
				</body>
			</Html>
		);
	}
}
