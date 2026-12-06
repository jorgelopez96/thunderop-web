<script lang="ts">
	import { getI18n } from '#lib/i18n/context.svelte.js';
	import Icon from './Icon.svelte';
	import { ClientResponseError } from 'pocketbase';
	import { pedirDescarga } from '#lib/cuenta.svelte.js';
	const i18n = getI18n();
	const t = $derived(i18n.text);
	let dialog: HTMLDialogElement;
	let codigo = $state('');
	let error = $state('');
	let revisando = $state(false);
	// Windows (instalador), Android (APK) o Linux (AppImage o .deb): mismo código de invitación, otro archivo.
	let plataforma = $state<'windows' | 'android' | 'linux'>('windows');
	export function open(p: 'windows' | 'android' | 'linux' = 'windows') { plataforma = p; error = ''; dialog?.showModal(); }
	function close() { dialog?.close(); }
	// El código lo revisa el servidor de Thunderop; solo si es correcto devuelve el link del instalador.
	// Desde la 0.7.6 la beta pasó a estable: un solo botón (el servidor sigue aceptando `version: beta`).
	async function descargar(e: SubmitEvent) {
		e.preventDefault();
		const boton = (e.submitter as HTMLButtonElement | null)?.value;
		const version = plataforma === 'android' ? 'android' : plataforma === 'linux' ? (boton === 'linux-deb' ? 'linux-deb' : 'linux') : boton === 'beta' ? 'beta' : '';
		error = ''; revisando = true;
		try {
			window.location.href = await pedirDescarga(codigo, version);
			close();
		} catch (e) {
			const status = e instanceof ClientResponseError ? e.status : 0;
			error = status === 401 ? t.download.wrong : status === 429 ? t.download.tooMany : t.download.failed;
		}
		finally { revisando = false; }
	}
</script>

<dialog bind:this={dialog} class="download-dialog" aria-labelledby="download-title">
	<button type="button" class="dialog-close" aria-label={t.download.dismiss} onclick={close}><Icon name="close" /></button>
	<span class="dialog-hero-icon"><Icon name={plataforma === 'linux' ? 'monitor' : plataforma} size={35} /></span>
	<span class="eyebrow"><span class="status-dot"></span>{t.download.status}</span>
	<h2 id="download-title">{plataforma === 'android' ? t.download.androidTitle : plataforma === 'linux' ? t.download.linuxTitle : t.download.title}</h2>
	<p>{plataforma === 'android' ? t.download.androidBody : plataforma === 'linux' ? t.download.linuxBody : t.download.body}</p>
	<form class="download-code" onsubmit={descargar}>
		<label for="download-code">{t.download.code}</label>
		<input id="download-code" type="password" autocomplete="off" required maxlength="100" bind:value={codigo} aria-invalid={!!error} aria-describedby="download-error" />
		<p id="download-error" class="download-error" role="alert">{error}</p>
		{#if plataforma === 'linux'}
			<!-- El .deb primero: es el que sirve en Ubuntu y derivados, y el que baja con Enter. -->
			<button type="submit" value="linux-deb" class="button button-primary" disabled={revisando}>{revisando ? t.download.checking : t.download.linuxDeb}<Icon name="down" size={18} /></button>
			<button type="submit" value="linux" class="button button-secondary" disabled={revisando}>{t.download.linuxAppImage}<Icon name="down" size={18} /></button>
			<details class="guia-beta" open>
				<summary>{t.download.linuxDebTitle}</summary>
				<ol>
					<li>{t.download.linuxDeb1}</li>
					<li>{t.download.linuxDeb2}</li>
					<li>{t.download.linuxDeb3}<code>{t.download.linuxDebCmd}</code></li>
					<li>{t.download.linuxDeb4}</li>
				</ol>
			</details>
			<details class="guia-beta">
				<summary>{t.download.linuxAppTitle}</summary>
				<ol>
					<li>{t.download.linuxApp1}</li>
					<li>{t.download.linuxApp2}<code>{t.download.linuxAppCmd}</code></li>
					<li>{t.download.linuxApp3}<code>{t.download.linuxFuseCmd}</code>{t.download.linuxFuseNote}</li>
				</ol>
			</details>
			<p class="nota-linux">{t.download.linuxUpdates}</p>
		{:else}
			<button type="submit" value="estable" class="button button-primary" disabled={revisando}>{revisando ? t.download.checking : plataforma === 'android' ? t.download.androidStable : t.download.stable}<Icon name="down" size={18} /></button>
		{/if}
		{#if plataforma === 'linux'}{:else if plataforma === 'android'}
			<details class="guia-beta" open>
				<summary>{t.download.androidHelpTitle}</summary>
				<ol><li>{t.download.androidStep1}</li><li>{t.download.androidStep2}</li><li>{t.download.androidStep3}</li></ol>
			</details>
		{:else}
			<details class="guia-beta">
				<summary>{t.download.betaTitle}</summary>
				<p>{t.download.betaNote}</p>
				<ol><li>{t.download.betaStep1}</li><li>{t.download.betaStep2}</li></ol>
			</details>
		{/if}
	</form>
</dialog>

<style>
	.download-code { display: grid; gap: 8px; width: 100%; text-align: left; }
	.download-code label { font-size: 13px; font-weight: 650; color: #d9d2f2; }
	.download-code input { min-height: 48px; padding: 0 14px; border-radius: 10px; border: 1px solid #7a62c766; background: #0d0e22; color: #fff; font: inherit; font-size: 16px; }
	.download-code input:focus-visible { outline: 2px solid #8c43ff; outline-offset: 1px; }
	.download-error { min-height: 1.4em; margin: 0; color: #ff8fa3; font-size: 13px; }
	.download-error:empty { min-height: 0; }
	.guia-beta { margin-top: 4px; padding: 12px 14px; border: 1px solid #7a62c744; border-radius: 12px; background: #0d0e2299; font-size: 13px; color: #cfc6ea; }
	.guia-beta summary { cursor: pointer; font-weight: 650; color: #e6dcff; }
	.guia-beta p { margin: 10px 0 6px; }
	.guia-beta ol { margin: 0; padding-left: 18px; display: grid; gap: 6px; }
	.guia-beta[open] summary + ol { margin-top: 10px; }
	.guia-beta code { display: block; width: fit-content; max-width: 100%; margin: 6px 0; padding: 4px 8px; border-radius: 6px; background: #05061599; color: #e6dcff; font-size: 12px; overflow-wrap: anywhere; user-select: all; }
	.download-code .nota-linux { margin: 4px 0 0; font-size: 13px; line-height: 1.6; }
</style>
