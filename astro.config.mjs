// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: process.env.SITE_URL || 'https://landmate-rgb.github.io',
	base: process.env.BASE_PATH === '' ? '/' : (process.env.BASE_PATH ?? '/wiki-odisea'),
	trailingSlash: 'always',
	integrations: [
		starlight({
			title: 'Odisea de los Señores Dragones',
			description: 'Wiki de campaña, clases, linajes, religión y regiones de Thylea.',
			customCss: ['./src/styles/custom.css'],
			defaultLocale: 'root',
			locales: {
				root: {
					label: 'Español',
					lang: 'es',
				},
			},
			sidebar: [
				{
					label: 'Campaña',
					items: [{ autogenerate: { directory: 'Campaña' } }],
				},
				{
					label: 'Linajes',
					collapsed: true,
					items: [{ autogenerate: { directory: 'Linajes' } }],
				},
				{
					label: 'Clases',
					collapsed: true,
					items: [{ autogenerate: { directory: 'Clases', collapsed: true } }],
				},
				{
					label: 'Trasfondos',
					collapsed: true,
					items: [{ autogenerate: { directory: 'Trasfondos' } }],
				},
				{
					label: 'Sendas épicas',
					collapsed: true,
					items: [{ autogenerate: { directory: 'Sendas epicas', collapsed: true } }],
				},
				{
					label: 'Rasgos',
					collapsed: true,
					items: [{ autogenerate: { directory: 'Rasgos' } }],
				},
				{
					label: 'Magia',
					collapsed: true,
					items: [{ autogenerate: { directory: 'Magia' } }],
				},
				{
					label: 'Equipamiento',
					collapsed: true,
					items: [{ autogenerate: { directory: 'Equipamiento' } }],
				},
				{
					label: 'Regiones',
					collapsed: true,
					items: [{ autogenerate: { directory: 'Regiones' } }],
				},
				{
					label: 'Religión',
					collapsed: true,
					items: [{ autogenerate: { directory: 'Religion', collapsed: true } }],
				},
				{
					label: 'Sociedad',
					collapsed: true,
					items: [{ autogenerate: { directory: 'Sociedad', collapsed: true } }],
				},
			],
		}),
	],
});
