<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	// Génère les horaires entre 18h00 et 21h00 par pas de 20 minutes
	const horaires: string[] = [];
	for (let h = 18; h <= 20; h++) {
		for (let m of [0, 20, 40]) {
			const horaire = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
			horaires.push(horaire);
			if (h === 19 && m === 40) break; // stop à 21h00
		}
	}

	console.log(data.horairesIndisponibles);
</script>

<main class="flex h-dvh bg-stone-100">
	<form method="POST" class="m-auto flex flex-col gap-2 p-5">
		<h1 class="mb-8 text-3xl font-semibold">Crénaux Basse Cour Rencontre</h1>
		<label for="prenom">Prénom :</label>
		<input type="text" id="prenom" name="prenom" class="rounded border bg-white p-1" required />

		<label for="horaire">Choisissez un horaire :</label>
		<select id="horaire" name="horaire" class="rounded border bg-white p-1" required>
			{#each horaires as horaire}
				{#if data.horairesIndisponibles.includes(horaire)}
					<option value={horaire} disabled class="p-1">
						{horaire.replace(':', 'h')}
						{data.horairesIndisponibles.includes(horaire) ? '(indisponible)' : ''}
					</option>
				{/if}
				{#if !data.horairesIndisponibles.includes(horaire)}
					<option value={horaire} class="p-1">
						{horaire.replace(':', 'h')}
						{data.horairesIndisponibles.includes(horaire) ? '(indisponible)' : ''}
					</option>
				{/if}
			{/each}
		</select>

		<button type="submit" class="mt-12 rounded border bg-white p-2">Envoyer</button>
	</form>
</main>
