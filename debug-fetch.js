const axios = require('axios');
const cheerio = require('cheerio');

async function debugCryptoNews() {
  console.log('=== 调试加密货币新闻抓取 ===');
  try {
    const response = await axios.get('https://cointelegraph.com/');
    console.log('响应状态码:', response.status);
    console.log('响应头部:', Object.keys(response.headers));
    console.log('响应内容长度:', response.data.length);
    
    const $ = cheerio.load(response.data);
    const postCards = $('.post-card');
    console.log('找到的文章卡片数量:', postCards.length);
    
    if (postCards.length > 0) {
      const firstPost = postCards.first();
      console.log('第一篇文章的HTML:', firstPost.html());
    }
  } catch (error) {
    console.error('错误:', error);
  }
}

async function debugGoldNews() {
  console.log('\n=== 调试黄金新闻抓取 ===');
  try {
    const response = await axios.get('https://www.gold.org/');
    console.log('响应状态码:', response.status);
    console.log('响应头部:', Object.keys(response.headers));
    console.log('响应内容长度:', response.data.length);
    
    const $ = cheerio.load(response.data);
    const newsItems = $('.news-item');
    console.log('找到的新闻项数量:', newsItems.length);
    
    if (newsItems.length > 0) {
      const firstNews = newsItems.first();
      console.log('第一条新闻的HTML:', firstNews.html());
    }
  } catch (error) {
    console.error('错误:', error);
  }
}

async function debugChinaTechNews() {
  console.log('\n=== 调试A股科技股新闻抓取 ===');
  try {
    const response = await axios.get('https://finance.sina.com.cn/stock/');
    console.log('响应状态码:', response.status);
    console.log('响应头部:', Object.keys(response.headers));
    console.log('响应内容长度:', response.data.length);
    
    const $ = cheerio.load(response.data);
    const listItems = $('.list_009 li');
    console.log('找到的列表项数量:', listItems.length);
    
    if (listItems.length > 0) {
      const firstItem = listItems.first();
      console.log('第一个列表项的HTML:', firstItem.html());
    }
  } catch (error) {
    console.error('错误:', error);
  }
}

async function debugUSStockNews() {
  console.log('\n=== 调试美股新闻抓取 ===');
  try {
    const response = await axios.get('https://www.cnbc.com/stocks/');
    console.log('响应状态码:', response.status);
    console.log('响应头部:', Object.keys(response.headers));
    console.log('响应内容长度:', response.data.length);
    
    const $ = cheerio.load(response.data);
    const articles = $('article');
    console.log('找到的文章数量:', articles.length);
    
    if (articles.length > 0) {
      const firstArticle = articles.first();
      console.log('第一篇文章的HTML:', firstArticle.html());
    }
  } catch (error) {
    console.error('错误:', error);
  }
}

debugCryptoNews();
debugGoldNews();
debugChinaTechNews();
debugUSStockNews();