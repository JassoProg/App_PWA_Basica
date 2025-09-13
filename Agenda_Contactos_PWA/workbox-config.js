module.exports = {
	globDirectory: './',
	globPatterns: [
		'**/*.{json,png,css,html,js}'
	],
	swDest: 'sw.js',
	ignoreURLParametersMatching: [
		/^utm_/, 
		/^fbclid$/
	]
};
