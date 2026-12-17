import { boolean, pgTable, text, uuid, serial} from 'drizzle-orm/pg-core'

export const articlestable = pgTable('article', {
    id: serial("id").primaryKey(),
    title: text().notNull(),
    description: text().notNull(),


})