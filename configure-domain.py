"""Run once before deployment: python configure-domain.py https://your-domain.com"""
from pathlib import Path
from urllib.parse import urlparse
from html import escape
import re, sys
if len(sys.argv)!=2: raise SystemExit(__doc__)
u=urlparse(sys.argv[1]);
if u.scheme!='https' or not u.hostname or u.username or u.password or u.path not in ('','/') or u.query or u.fragment: raise SystemExit('Enter your actual HTTPS root domain, without a path.')
base=f'https://{u.netloc}/'; root=Path(__file__).resolve().parent; page=root/'index.html'; s=page.read_text(encoding='utf-8'); s=re.sub(r'<link rel="canonical"[^>]*>|<meta property="og:url"[^>]*>|<meta property="og:image"[^>]*>','',s); s=s.replace('</head>',f'<link rel="canonical" href="{escape(base,quote=True)}"><meta property="og:url" content="{escape(base,quote=True)}"><meta property="og:image" content="{escape(base+"assets/images/social-preview.png",quote=True)}"></head>');page.write_text(s,encoding='utf-8');(root/'sitemap.xml').write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>{escape(base)}</loc></url></urlset>\n',encoding='utf-8');(root/'robots.txt').write_text(f'User-agent: *\nAllow: /\nDisallow: /backend/\nSitemap: {base}sitemap.xml\n',encoding='utf-8');print('Configured:',base)
