export interface NewsItem {
	readonly blurbText: string
	readonly articleText: string
}

export const mockNewsItem = Object.freeze({
	blurbText: 'This is a test news item blurb',
	articleText: 'Only a test',
}) satisfies NewsItem
