function factCheck(query) {
    return new Promise((resolve) => {
        if (!process.env.SERP_API_KEY) {
            // No API key configured — return empty sources
            return resolve([]);
        }

        try {
            const SerpApi = require("google-search-results-nodejs");
            const search = new SerpApi.GoogleSearch(process.env.SERP_API_KEY);

            search.json(
                {
                    q: query,
                    num: 5
                },
                (data) => {
                    try {
                        const sources = [];
                        if (data && data.organic_results) {
                            data.organic_results.forEach((item) => {
                                sources.push({
                                    title: item.title,
                                    link: item.link
                                });
                            });
                        }
                        resolve(sources);
                    } catch (err) {
                        console.log('Fact-check parsing error:', err.message || err);
                        resolve([]);
                    }
                }
            );

        } catch (e) {
            console.log('Fact-check setup error:', e && e.message ? e.message : e);
            resolve([]);
        }
    });
}

module.exports = factCheck;