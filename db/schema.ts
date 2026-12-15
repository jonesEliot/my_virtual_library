import { boolean, pgTable, text, uuid } from 'drizzle-orm/pg-core'

export const bookstable = pgTable('tasks', {
    id: uuid().defaultRandom().primaryKey(),
    title: text().notNull(),
    autor: text().notNull(),
})