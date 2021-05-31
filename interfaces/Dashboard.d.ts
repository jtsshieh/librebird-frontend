export interface DiscordAccount {
	username: string;
	discriminator: string;
	id: string;
	email: string;
	avatarURL?: string;
}

export interface Self {
	id: string;
	createdAt: Date;
	locked: boolean;
	discordAccount: DiscordAccount;
}
