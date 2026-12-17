CREATE SEQUENCE "article_id_seq";--> statement-breakpoint
ALTER TABLE "article" ALTER COLUMN "id" SET DEFAULT nextval('article_id_seq')--> statement-breakpoint
ALTER SEQUENCE "article_id_seq" OWNED BY "public"."article"."id";--> statement-breakpoint
ALTER TABLE "article" ALTER COLUMN "id" SET DATA TYPE int USING "id"::int;--> statement-breakpoint
ALTER TABLE "article" ALTER COLUMN "id" DROP DEFAULT;