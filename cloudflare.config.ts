import { defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'scores-frc-sh',
		entrypoint: '@tanstack/react-start/server-entry',
		compatibilityDate: '2026-09-24',
		compatibilityFlags: ['nodejs_compat'],
		domains: ['scores.frc.sh'],
		workersDev: false,
		previewUrls: false,
	},
});
