import { pgTable, text, serial, timestamp, uuid} from 'drizzle-orm/pg-core'

export const articlestable = pgTable('article', {
    id: uuid().defaultRandom().primaryKey(),
    title: text().notNull(),
    description: text().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
    price: serial('price')
    


})