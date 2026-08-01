CREATE TABLE `managed_products` (
	`slug` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`category` text NOT NULL,
	`detail` text NOT NULL,
	`description` text NOT NULL,
	`price` real NOT NULL,
	`sale_price` real,
	`stock` integer DEFAULT 0 NOT NULL,
	`sizes` text DEFAULT '[]' NOT NULL,
	`images` text DEFAULT '[]' NOT NULL,
	`visible` integer DEFAULT true NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
