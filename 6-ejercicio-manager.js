// CREAR UNA ENTIDAD QUE PERMITA HACER LAS OPERACIONES DE CREAR
// Y LEER REGISTROS DE USUARIOS EN UN ARCHIVO JSON
import { existsSync, writeFileSync } from "fs";
import fs from "fs/promises";

class UserManager {
    constructor(path) {
        if (!existsSync(path)) {
            writeFileSync(path, JSON.stringify([]), "utf-8")
        } else {
            this.path = path;
        }
    }

    async getUsers() {
        return await fs.readFile(this.path, { encoding: "utf-8" })
    }

    async createUser(user) {
        const users = JSON.parse(await this.getUsers());
        users.push(user);
        return await fs.writeFile(this.path, JSON.stringify(users), { encoding: "utf-8" });
    }
}

// console.log(await new UserManager("users.json").getUsers());
console.log(await new UserManager("users.json").createUser({ nombre: "Lionel" }));
