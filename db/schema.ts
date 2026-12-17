import { boolean, pgTable, text, uuid } from 'drizzle-orm/pg-core'

export const bookstable = pgTable('article', {
    id: uuid().defaultRandom().primaryKey(),
    title: text().notNull(),
    description: text().notNull(),
})