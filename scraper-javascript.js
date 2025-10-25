const cheerio = require('cheerio');

(async () => {
    const url = 'https://www.espn.com/nba/player/gamelog/_/id/3975/type/nba/year/2025';
    const response = await fetch(url);
    const $ = cheerio.load(await response.text());
    console.log($.html());
})();