import {readFileSync,writeFileSync} from 'node:fs';

// v25: duidelijke cookie- en privacyvermelding in de footer van de publieke site.
// De site plaatst geen cookies en gebruikt geen browseropslag, dus een
// toestemmingsbanner is niet nodig. Wel informeren we de bezoeker zichtbaar
// en linken we naar de cookie- en privacyverklaring.

const file='src/main.jsx';
let src=readFileSync(file,'utf8');

const anchor='<span>© 2026 Your Garden Tools · Bunde</span>';
if(!src.includes(anchor))throw new Error('v25: footer-tekst niet gevonden');

const notice=`<p className="ygt-cookie-notice" role="note"><span className="ygt-cookie-icon" aria-hidden="true">🍪</span><span className="ygt-cookie-text"><strong>Deze website gebruikt geen cookies.</strong> Er worden geen gegevens in uw browser opgeslagen en er zijn geen trackers actief.</span><span className="ygt-cookie-links"><a href="/cookies.html">Cookieverklaring</a><a href="/privacy.html">Privacyverklaring</a></span></p>`;

if(!src.includes('ygt-cookie-notice'))src=src.replace(anchor,anchor+notice);

if(!src.includes("import './legal-notice.css';"))
  src=src.replace("import './toro-hero.css';","import './toro-hero.css';\nimport './legal-notice.css';");
if(!src.includes("import './legal-notice.css';"))throw new Error('v25: css-import niet toegevoegd');

writeFileSync(file,src,'utf8');
console.log('v25: cookievermelding in footer');
