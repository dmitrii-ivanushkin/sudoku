ALTER TABLE `challenges` RENAME COLUMN `level` TO `difficulty`;--> statement-breakpoint
ALTER TABLE `game_sessions` RENAME COLUMN `values_state` TO `user_values`;--> statement-breakpoint
ALTER TABLE `game_sessions` RENAME COLUMN `drafts_state` TO `drafts`;--> statement-breakpoint
ALTER TABLE `challenges` ADD `clues` text;--> statement-breakpoint
ALTER TABLE `challenges` ADD `solution` text;