import { boolean, pgTable, text, uuid } from 'drizzle-orm/pg-core'

export const bookstable = pgTable('books', {
    id: uuid().defaultRandom().primaryKey(),
    title: text().notNull(),
    autor: text().notNull(),
})