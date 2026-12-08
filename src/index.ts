import { InteractionResponseType, InteractionType, verifyKey } from "discord-interactions";
import { getCommande } from "./commands/enregistrement";

// Code généré partiellement par Anthropic. (2026). Claude (version 3 décembre 2026) [Modèle massif de langage]. https://claude.ai/new
export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		if (request.method !== 'POST') {
			return new Response('Méthode non-autorisé', { status: 405 });
		}

		const signature = request.headers.get('x-signature-ed25519');
		const timestamp = request.headers.get('x-signature-timestamp');
		const body = await request.text();

		if (!signature || !timestamp || !env.DISCORD_PUBLIC_KEY) {
			return new Response('En-têtes ou clé manquants', { status: 401 });
		}

		const valide = await verifyKey(body, signature, timestamp, env.DISCORD_PUBLIC_KEY);
		if (!valide) {
			return new Response('Signature invalide', { status: 401 });
		}

		const interaction = JSON.parse(body);

		if (interaction.type === InteractionType.PING) {
			return Response.json({ type: InteractionResponseType.PONG });
		}

		if (interaction.type === InteractionType.APPLICATION_COMMAND) {
			const nomCommande = interaction.data.name;
			const commande = nomCommande ? getCommande(nomCommande) : undefined;

			if(!commande) {
				return Response.json({
					type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
					data: { content: 'Commande inconnue.'},
				});
			}

			try {
				const reponse = await commande.executer(interaction, env);
				return Response.json(reponse);
			} catch (e) {
				console.error(e);
				return Response.json({
					type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
					data: { content: 'Une erreur est survenue.'}
				})
			}
		}
		return new Response('Type d\'intéraction non supporté', { status: 400 })
	}
} satisfies ExportedHandler<Env>;
