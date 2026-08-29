CREATE TABLE `coupons` (
  `code` text PRIMARY KEY NOT NULL,
  `label` text NOT NULL,
  `type` text DEFAULT 'percent' NOT NULL,
  `value` real NOT NULL,
  `minimum_order` real DEFAULT 0 NOT NULL,
  `usage_limit` integer,
  `usage_count` integer DEFAULT 0 NOT NULL,
  `active` integer DEFAULT true NOT NULL,
  `starts_at` text,
  `ends_at` text,
  `created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE TABLE `customers` (
  `email` text PRIMARY KEY NOT NULL,
  `name` text NOT NULL,
  `points` integer DEFAULT 0 NOT NULL,
  `banned` integer DEFAULT false NOT NULL,
  `created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
  `updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_coupons_active` ON `coupons` (`active`);
--> statement-breakpoint
CREATE INDEX `idx_customers_banned` ON `customers` (`banned`);
