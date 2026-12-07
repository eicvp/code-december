import type { ChatsRepository } from "./chat.repository";
import { Hono } from "hono";

export class ChatsController {
    constructor(private readonly repository: ChatsRepository) {}

    public routes(): Hono {
        return new Hono();
    }
}