const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function updateTask() {
    try {
        const result = await prisma.task.updateMany({
            where: {
                title: 'Cloud Deployment'
            },
            data: {
                title: 'นฤเดช คำมาวัน'
            }
        });
        console.log(`Updated ${result.count} task(s).`);
    } catch (error) {
        console.error('Error updating task:', error);
    } finally {
        await prisma.$disconnect();
    }
}

updateTask();
