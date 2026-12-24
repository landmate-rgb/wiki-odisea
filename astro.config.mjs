// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightAutoSidebar from 'starlight-auto-sidebar';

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
			plugins: [starlightAutoSidebar()],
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
					items: [{ autogenerate: { directory: 'campana' } }],
				},
				{
					label: 'Thylea',
					collapsed: true,
					items: [{ autogenerate: { directory: 'thylea' } }],
				},
				{
					label: 'Linajes',
					collapsed: true,
					items: [{ autogenerate: { directory: 'linajes' } }],
				},
				{
					label: 'Clases',
					collapsed: true,
					items: [{ autogenerate: { directory: 'clases', collapsed: true } }],
				},
				{
					label: 'Trasfondos',
					collapsed: true,
					items: [{ autogenerate: { directory: 'trasfondos' } }],
				},
				{
					label: 'Sendas épicas',
					collapsed: true,
					items: [{ autogenerate: { directory: 'sendas-epicas', collapsed: true } }],
				},
				{
					label: 'Dotes',
					collapsed: true,
					items: [{ autogenerate: { directory: 'rasgos' } }],
				},
				{
					label: 'Magia',
					collapsed: true,
					items: [{ autogenerate: { directory: 'magia' } }],
				},
				{
					label: 'Equipamiento',
					collapsed: true,
					items: [{ autogenerate: { directory: 'equipamiento' } }],
				},
				{
					label: 'Religión',
					collapsed: true,
					items: [{ autogenerate: { directory: 'religion', collapsed: true } }],
				},
			],
		}),
	],
});