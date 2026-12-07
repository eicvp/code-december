import { ChatsController } from "./chat.conroller";
import { ChatsRepository } from "./chat.repository";
import { Database } from "bun:sqlite";

export class ChatsModule {
   private readonly repository: ChatsRepository;
   private readonly conroller: ChatsController;

   constructor(database: Database) {
        this.repository = new ChatsRepository(database);
        this.conroller = new ChatsController(this.repository);
   }
   
   public init() {
    this.repository.init();

    return this.conroller.routes();
   }
}