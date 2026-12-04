export const SITE_TITLE = 'Pro Schulraum Wangen';
export const SITE_TAGLINE = 'Weil uns Wangen am Herzen liegt';
export const SITE_DESCRIPTION =
	'Wir sind Einwohnerinnen und Einwohner von Wangen SZ, die sich für ein Ja zum Neubau der Schulanlage «Am Buechberg» eingesetzt haben. Die Vorlage wurde am 29. November 2026 abgelehnt. Hier verfolgen wir, wie es weitergeht.';

export const OFFICIAL_SITE_URL = 'https://schulanlage-wangensz.ch/';
export const OFFICIAL_SITE_LABEL = 'Offizielle Website der Gemeinde';

// Locally hosted PDFs. The files live in public/dokumente/ and are served
// from the site root under the same names.
export const DOCUMENTS = {
	botschaft: '/dokumente/gemeinde_wangen-botschaft_schulanglage-A4_web.pdf',
	infoanlass: '/dokumente/Infoanlass_v20-04-2026_web.pdf',
	// Official cantonal tax-rate table (Steuerverwaltung Kanton Schwyz).
	steuerfusstabelle: '/dokumente/Steuerfusstabelle_2026.pdf',
	// Amt für Finanzen Kanton Schwyz, Gemeindefinanzstatistik 2020.
	gemeindefinanzstatistik: '/dokumente/Gemeindefinanzstatistik_2020.pdf',
	// Nettoverschuldung der Schwyzer Gemeinden 2025.
	nettoverschuldung2025: '/dokumente/Schwyzer_Gemeinden_Nettoverschuldung_2025.pdf',
	// Scan des March-Anzeiger-Artikels der SVP Wangen vom 4. September 2026.
	marchanzeigerSvpNein: '/dokumente/2026-09-04_Marchanzeiger_Seite_4_SVP_Nein.jpg',
	// Scan des ersten SVP-Flyer-Beitrags im March-Anzeiger vom 23. September 2026.
	marchanzeigerSvpFlyer1: '/dokumente/2026-09-23_Marchanzeiger_SVP-Flyer_Teil_1.jpg',
	// Scan des zweiten SVP-Flyer-Beitrags im March-Anzeiger vom 21. Oktober 2026.
	marchanzeigerSvpFlyer2: '/dokumente/2026-10-21_Marchanzeiger_SVP-Flyer_Teil_2.png',
	// Zweiter Flyer der IG Pro Primarschule Siebnen-Wangen (verteilt im Oktober 2026).
	igFlyer2: '/dokumente/2026-10-23_Primarschule_Sienben-Fyler.jpg',
	// March-Anzeiger vom 21. Oktober 2026: SVP-Beitrag «Weniger Geburten in Wangen».
	marchanzeigerSvpWenigerGeburten: '/dokumente/2026-10-21_Marchanzeiger_SVP_Weniger_Geburten_in_Wangen.png',
	// March-Anzeiger vom 30. März 2026: «Mehr Schüler im Kanton, aber unterschiedlich verteilt».
	marchanzeigerMehrSchueler: '/dokumente/2026-03-30_March-Anzeiger_Mehr_Schueler.png',
	// Schule Wangen, Schülerprognose (Stand Oktober 2025).
	schuelerprognose: '/dokumente/2026-10_Schuelerprognosnen_Wangen_SZ.png',
	// Landis AG, Zustandsbericht mit grobem Sanierungskonzept vom 30.11.2022.
	zustandsbericht: '/dokumente/2022.11.30_Zustandsbericht_mit_groben_Sanierungskonzept.pdf',
	// Rechnung 2023 der Gemeinde Wangen SZ.
	rechnung2023: '/dokumente/Rechnung_2023.pdf',
	// Zonenplan der Gemeinde Wangen SZ (Entwurf 2013).
	zonenplan: '/dokumente/wang_zp_entwurf_20131016.pdf',
	// Erster Flyer des Pro-Komitees (A5, verteilt ab 31. Oktober 2026).
	flyer1: '/dokumente/2026-10-26_Flyer_A5_oSZ.pdf',
	// Erster Flyer als Bilder (für Newsletter, WhatsApp, Social Media).
	flyer1Seite1: '/dokumente/2026-10-26_Flyer_A5_oSZ-1.png',
	flyer1Seite2: '/dokumente/2026-10-26_Flyer_A5_oSZ-2.png',
	flyer1Seite3: '/dokumente/2026-10-26_Flyer_A5_oSZ-3.png',
	flyer1Seite4: '/dokumente/2026-10-26_Flyer_A5_oSZ-4.png',
	// Zweiter Flyer des Pro-Komitees (A4, «Was kostet ein Nein?», verteilt ab 7. November 2026).
	flyer2: '/dokumente/2026-11-04_Flyer_A4_Pro-Schulraum.pdf',
	// Zweiter Flyer als Bilder (für Newsletter, WhatsApp, Social Media).
	flyer2Seite1: '/dokumente/2026-11-04_flyer_pro-schulraum-wangen-seite-1.png',
	flyer2Seite2: '/dokumente/2026-11-04_flyer_pro-schulraum-wangen-seite-2.png',
} as const;

// External tax calculator run by the Swiss federal tax administration.
export const ESTV_CALCULATOR_URL =
	'https://swisstaxcalculator.estv.admin.ch/#/calculator/income-wealth-tax';

// General contact address for the campaign – questions about the project,
// the website, or supporter entries.
export const CONTACT_EMAIL = 'info@pro-schulraum-wangen.ch';

// Flyer-Verteilung: pick-up by appointment with Raphael Seunig (Schürwiesstrasse 10, Wangen).
export const FLYER_PICKUP_EMAIL = 'raphael.seunig@saveurs-vivre.ch';
export const SUPPORT_FORM_URL =
	'https://docs.google.com/forms/d/e/1FAIpQLSfMK0bjt_cz2QVTm8ukIIVGsdsuvagwm4HNEEVDATdTyhnmpw/viewform?usp=publish-editor';

// WhatsApp channel with occasional news about the vote and the project.
export const WHATSAPP_CHANNEL_URL = 'https://whatsapp.com/channel/0029VbDMSNt29754hT9Aqr1V';

// Brevo-hosted newsletter signup form. Linked to directly (no iframe/embed)
// so no third-party script or font loads on our own pages.
export const NEWSLETTER_SIGNUP_URL =
	'https://a4890381.sibforms.com/serve/MUIFAGkXnww43V49eV9qHuqAidwSyWE5xQ4nHo4dgH_rzyU1TbhpPQn3P32uhaCPu15LQWv2a4AU0oibxCTJcz78NDyOgUcP4_mJmEtenOuIQxjwutm06OwLB9NJhmUw3Y0j1wk-cl8rQ73nkTz5wnW01XYAfjLgkv3rt5vfv_CQRezOzeGknm2ii9mQMq5kLcRfxneWE0SuDMlPFg==';

// Social links shown in the footer.
export const INSTAGRAM_URL = 'https://www.instagram.com/schulanlageambuechberg';
// Points to the Shorts tab, where all our videos are.
export const YOUTUBE_URL = 'https://www.youtube.com/@ProSchulraumWangen/shorts';

// People responsible for this website (shown in the privacy notice).
export const RESPONSIBLE_PEOPLE = [
	{
		name: 'Raphael Seunig',
		role: 'Präsident Die Mitte Wangen SZ',
		email: 'raphaelseunig@saveurs-vivre.ch',
	},
	{
		name: 'Julia Cotti',
		role: 'Kantonsrätin FDP',
		email: 'julia@cottis.ch',
	},
	{
		name: 'Jonas Küttel',
		role: 'Präsident STV Wangen SZ',
		email: 'jonas.kuettel@stv-wangensz.ch',
	},
	{
		name: 'Philipp Bruhin',
		role: 'Webmaster',
		email: 'info@philippbruhin.ch',
	},
] as const;

// Vote result shown at the top of the homepage. Hidden while both values are null.
// After the vote, enter the vote counts and redeploy (npm run deploy):
// yes/no outcome, percentage, badge and text are all derived from the numbers.
// turnoutPercent is optional (e.g. 35.7 for 35,70 %); it is only shown when set.
export const VOTE_RESULT: {
	yesVotes: number | null;
	noVotes: number | null;
	turnoutPercent: number | null;
} = {
	yesVotes: 999,
	noVotes: 1546,
	turnoutPercent: 68.48,
};

// Timeline below the vote result: what happens after the vote. Newest last.
// Only official steps and press articles – reader letters go to the
// letters collection instead. `href` is optional (e.g. a scanned article).
export const AFTER_VOTE_TIMELINE: {
	date: string;
	title: string;
	text: string;
	href?: string;
}[] = [
	{
		date: '2026-11-29',
		title: 'Urnenabstimmung',
		text: 'Die Stimmberechtigten lehnen die Schul- und Sportanlage «Am Buechberg» mit 60,75 % Nein-Stimmen ab.',
	},
	{
		date: '2026-11-30',
		title: 'March-Anzeiger: «Aus für das Schulhausprojekt»',
		text: 'Bericht zum Resultat mit ersten Reaktionen des Pro-Komitees und der SVP Wangen.',
		href: '/dokumente/2026-11-30_Marchanzeiger_Beitrag.png',
	},
	{
		date: '2026-12-03',
		title: 'March-Anzeiger: «Die Herausforderungen bleiben bestehen»',
		text: 'Gemeindepräsident Christian Holenstein: Der Bedarf an Schulraum bleibt. Gemeinderat und Schule prüfen kurz- und mittelfristige Massnahmen wie Provisorien, organisatorische Anpassungen oder Etappierungen.',
		href: '/dokumente/2026-12-03_Marchanzeiger_Gemeindepraesident.png',
	},
];

export const NAV_LINKS = [
	{ href: '/', label: 'Start' },
	{ href: '/medien/', label: 'Medien' },
	{ href: '/rueckblick/', label: 'Rückblick' },
	{ href: '/kontakt/', label: 'Kontakt' },
] as const;
