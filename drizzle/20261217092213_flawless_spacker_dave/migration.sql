ALTER TABLE "article" ALTER COLUMN "id" DROP DEFAULT;--> statement-breakpoint
DROP SEQUENCE "article_id_seq";--> statement-breakpoint
ALTER TABLE "article" ALTER COLUMN "id" SET DATA TYPE uuid USING "id"::uuid;--> statement-breakpoint
ALTER TABLE "article" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();