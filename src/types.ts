// Code du fichier généré entièrement par Anthropic. (2026). Claude (version 3 décembre 2026) [Modèle massif de langage]. https://claude.ai/new
export interface EnvBot {
    DISCORD_PUBLIC_KEY: string,
    BLAGUE_API_TOKEN: string
}

export interface OptionCommande {
    name: string;
    type: number;
    value: string | number | boolean;
}

export interface InteractionCommandeSlash {
    type: number;
    data?: {
        name?: string;
        options?: OptionCommande[]; 
    };
}

export interface ReponseDiscord {
    type: number;
    data: {
        content: string;
    };
}

export interface CommandeBot {
    nom: string;
    executer: (
        interaction: InteractionCommandeSlash,
        env: EnvBot,
    ) => Promise<ReponseDiscord> | ReponseDiscord;
}