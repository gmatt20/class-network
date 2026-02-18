CREATE TABLE "profiles" (
	"id" uuid PRIMARY KEY NOT NULL,
	"full_name" text NOT NULL,
	"linkedin_url" text NOT NULL,
	"interests" text[] DEFAULT '{}'::text[] NOT NULL,
	"section_id" text NOT NULL,
	"role" text DEFAULT 'student' NOT NULL,
	"avatar_url" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "idx_profiles_section_id" ON "profiles" USING btree ("section_id");--> statement-breakpoint
CREATE INDEX "idx_profiles_role" ON "profiles" USING btree ("role");--> statement-breakpoint
CREATE INDEX "idx_profiles_full_name" ON "profiles" USING btree ("full_name");--> statement-breakpoint
CREATE INDEX "idx_profiles_role_section" ON "profiles" USING btree ("role","section_id");--> statement-breakpoint
CREATE INDEX "idx_profiles_avatar_url" ON "profiles" USING btree ("avatar_url");