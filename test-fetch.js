const { fetchCryptoNews, fetchGoldNews, fetchChinaTechNews, fetchUSStockNews } = require('./scripts/fetch-data');

async function testAllFetchers() {
  console.log('测试加密货币新闻抓取...');
  try {
    const cryptoNews = await fetchCryptoNews();
    console.log(`成功抓取 ${cryptoNews.length} 条加密货币新闻`);
    if (cryptoNews.length > 0) {
      console.log('第一条新闻:', cryptoNews[0].title);
    }
  } catch (error) {
    console.error('加密货币新闻抓取失败:', error);
  }

  console.log('\n测试黄金新闻抓取...');
  try {
    const goldNews = await fetchGoldNews();
    console.log(`成功抓取 ${goldNews.length} 条黄金新闻`);
    if (goldNews.length > 0) {
      console.log('第一条新闻:', goldNews[0].title);
    }
  } catch (error) {
    console.error('黄金新闻抓取失败:', error);
  }

  console.log('\n测试A股科技股新闻抓取...');
  try {
    const chinaTechNews = await fetchChinaTechNews();
    console.log(`成功抓取 ${chinaTechNews.length} 条A股科技股新闻`);
    if (chinaTechNews.length > 0) {
      console.log('第一条新闻:', chinaTechNews[0].title);
    }
  } catch (error) {
    console.error('A股科技股新闻抓取失败:', error);
  }

  console.log('\n测试美股新闻抓取...');
  try {
    const usStockNews = await fetchUSStockNews();
    console.log(`成功抓取 ${usStockNews.length} 条美股新闻`);
    if (usStockNews.length > 0) {
      console.log('第一条新闻:', usStockNews[0].title);
    }
  } catch (error) {
    console.error('美股新闻抓取失败:', error);
  }
}

testAllFetchers();