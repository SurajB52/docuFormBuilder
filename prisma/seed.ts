import { PrismaClient, Prisma } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: { email: 'demo@example.com', name: 'Demo User' },
  });

  const doc = await prisma.document.upsert({
    where: { slug: 'welcome-doc' },
    update: {},
    create: {
      title: 'Welcome Doc',
      slug: 'welcome-doc',
      contentJson: {
        type: 'doc',
        content: [
          { type: 'paragraph', content: [{ type: 'text', text: 'Hello, enter your ' }] },
          { type: 'paragraph', content: [
            { type: 'text', text: 'Name: ' },
            { type: 'formField', attrs: { fieldId: 'name', label: 'Name', type: 'text', required: true } },
          ] },
        ],
      } as unknown as Prisma.InputJsonValue,
      authorId: user.id,
    },
  });

  await prisma.fieldDefinition.upsert({
    where: { docId_name: { docId: doc.id, name: 'name' } },
    update: {},
    create: {
      docId: doc.id,
      name: 'name',
      label: 'Full Name',
      type: 'text',
      config: { placeholder: 'John Doe', required: true },
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });


