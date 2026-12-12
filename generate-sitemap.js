import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = 'https://madugulahalwa.in';
const API_URL = 'https://backend.tutorwise.ai/products/list';

const staticRoutes = [
  '/',
  '/products',
  '/about',
  '/contact',
  '/refund-policy',
  '/shipping-policy',
  '/privacy-policy',
  '/terms-conditions'
];

function fetchProducts() {
  return new Promise((resolve, reject) => {
    https.get(API_URL, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json && json.status === 'success' && Array.isArray(json.data)) {
            resolve(json.data);
          } else {
            resolve([]);
          }
        } catch (e) {
          console.error('Failed to parse products API response, using static routes only.');
          resolve([]);
        }
      });
    }).on('error', (err) => {
      console.error('Failed to fetch products from API, using static routes only.', err);
      resolve([]);
    });
  });
}

async function generate() {
  console.log('Generating sitemap...');
  let products = [];
  try {
    products = await fetchProducts();
  } catch (error) {
    console.error('Error fetching products:', error);
  }

  const urls = [...staticRoutes];
  products.forEach(product => {
    if (product.product_name) {
      const slug = product.product_name.toLowerCase().trim().replace(/\s+/g, '-');
      urls.push(`/products/${slug}`);
    }
  });

  const currentDate = new Date().toISOString().split('T')[0];

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

  urls.forEach(route => {
    const priority = route === '/' ? '1.0' : route.startsWith('/products/') ? '0.8' : '0.6';
    const changefreq = route === '/' || route === '/products' ? 'daily' : 'weekly';
    
    xml += '  <url>\n';
    xml += `    <loc>${BASE_URL}${route}</loc>\n`;
    xml += `    <lastmod>${currentDate}</lastmod>\n`;
    xml += `    <changefreq>${changefreq}</changefreq>\n`;
    xml += `    <priority>${priority}</priority>\n`;
    xml += '  </url>\n';
  });

  xml += '</urlset>\n';

  // Write to public folder
  const publicPath = path.join(__dirname, 'public', 'sitemap.xml');
  fs.writeFileSync(publicPath, xml, 'utf8');
  console.log(`Sitemap generated successfully at: ${publicPath}`);

  // Write to dist folder if it exists
  const distPath = path.join(__dirname, 'dist', 'sitemap.xml');
  if (fs.existsSync(path.join(__dirname, 'dist'))) {
    fs.writeFileSync(distPath, xml, 'utf8');
    console.log(`Sitemap copied to: ${distPath}`);
  }
}

generate();
