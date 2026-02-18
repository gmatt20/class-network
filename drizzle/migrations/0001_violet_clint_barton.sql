CREATE TABLE "sections" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"code" text NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"instructor" text,
	"ta" text,
	"active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "sections_code_unique" UNIQUE("code")
);
--> statement-breakpoint
DROP INDEX "idx_profiles_section_id";--> statement-breakpoint
DROP INDEX "idx_profiles_role_section";--> statement-breakpoint
ALTER TABLE "profiles" ADD COLUMN "section_code" text NOT NULL;--> statement-breakpoint
CREATE INDEX "idx_sections_code" ON "sections" USING btree ("code");--> statement-breakpoint
CREATE INDEX "idx_sections_active" ON "sections" USING btree ("active");--> statement-breakpoint
CREATE INDEX "idx_profiles_section_code" ON "profiles" USING btree ("section_code");--> statement-breakpoint
CREATE INDEX "idx_profiles_role_section" ON "profiles" USING btree ("role","section_code");--> statement-breakpoint
ALTER TABLE "profiles" DROP COLUMN "section_id";