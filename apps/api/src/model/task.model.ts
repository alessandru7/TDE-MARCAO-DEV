import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client.js";

let prisma: PrismaClient;

const getPrisma = () => {
    if (!prisma) {
        const connectionString = `${process.env.DATABASE_URL}`;
        const adapter = new PrismaPg({ connectionString });
        prisma = new PrismaClient({ adapter });
    }
    return prisma;
};

export type Task = {
    title: string;
    description: string;
    completed: boolean;
}

export class TaskModel {
    async create(data: Task) {
        return await getPrisma().task.create({ data });
    }
    async findAll() {
        return await getPrisma().task.findMany();
    }
    async findById(id: string) {
        return await getPrisma().task.findUnique({ where: { id } });
    }
    async update(id: string, data: Task) {
        return await getPrisma().task.update({ where: { id }, data });
    }
    async delete(id: string) {
        return await getPrisma().task.delete({ where: { id } });
    }
}


