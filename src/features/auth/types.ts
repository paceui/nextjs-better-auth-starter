import { InferInsertModel } from "drizzle-orm";

import { users } from "./schema";

export type User = InferInsertModel<typeof users>;
