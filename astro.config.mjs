// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightAutoSidebar from 'starlight-auto-sidebar';

// Calculamos la base igual que en tu configuración original para reutilizarla en los scripts
const basePath = process.env.BASE_PATH === '' ? '' : (process.env.BASE_PATH ?? '/wiki-odisea');

// https://astro.build
export default defineConfig({
	site: process.env.SITE_URL || 'https://github.io',
	base: basePath || '/',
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
			head: [
				{
					tag: 'script',
					attrs: {
						src: `${basePath}/scripts/image-links.js`,
						defer: true,
					},
				},
				{
					tag: 'script',
					attrs: {
						src: `${basePath}/scripts/sidebar-accordion.js`,
						defer: true,
					},
				},
			],
			sidebar: [
				{
					label: 'Campaña',
					collapsed: true,
					items: [{ autogenerate: { directory: 'campana', collapsed: true } }],
				},
				{
					label: 'Thylea',
					collapsed: true,
					items: [{ autogenerate: { directory: 'thylea', collapsed: true } }],
				},
				{
					label: 'Linajes',
					collapsed: true,
					items: [{ autogenerate: { directory: 'linajes', collapsed: true } }],
				},
				{
					label: 'Clases',
					collapsed: true,
					items: [{ autogenerate: { directory: 'clases', collapsed: true } }],
				},
				{
					label: 'Dotes, Estilos y Trasfondos',
					collapsed: true,
					items: [{ autogenerate: { directory: 'rasgos', collapsed: true } }],
				},
				{
					label: 'Sendas épicas',
					collapsed: true,
					items: [{ autogenerate: { directory: 'sendas-epicas', collapsed: true } }],
				},
				{
					label: 'Magia',
					collapsed: true,
					items: [{ autogenerate: { directory: 'magia', collapsed: true } }],
				},
				{
					label: 'Equipamiento',
					collapsed: true,
					items: [{ autogenerate: { directory: 'equipamiento', collapsed: true } }],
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
