import "dotenv/config";

// DB_PROVIDER=prisma (SQL, par défaut) ou DB_PROVIDER=mongo (MongoDB)
export const useMongo = process.env.DB_PROVIDER === "mongo";
const folder = useMongo ? "./mongo" : ".";

const { TeacherRepository } = await import(`${folder}/TeacherRepository.js`);
const { SubjectRepository } = await import(`${folder}/SubjectRepository.js`);
const { MessageRepository } = await import(`${folder}/MessageRepository.js`);

export const teacherRepository = new TeacherRepository();
export const subjectRepository = new SubjectRepository();
export const messageRepository = new MessageRepository();
