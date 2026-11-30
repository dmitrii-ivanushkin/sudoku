CREATE TABLE `challenges` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`level` text DEFAULT 'Easy',
	`day` text
);
--> statement-breakpoint
CREATE TABLE `game_sessions` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`values_state` text,
	`drafts_state` text,
	`challenge_id` integer,
	`duration` integer DEFAULT 0 NOT NULL,
	`finished` integer,
	CONSTRAINT `fk_game_sessions_challenge_id_challenges_id_fk` FOREIGN KEY (`challenge_id`) REFERENCES `challenges`(`id`)
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`title` text DEFAULT 'Novice',
	`xp` integer DEFAULT 0 NOT NULL
);
