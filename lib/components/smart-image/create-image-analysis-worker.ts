export function createImageAnalysisWorker(): Worker {
	return new Worker(new URL('./image-analysis-worker.ts', import.meta.url), { type: 'module' });
}
