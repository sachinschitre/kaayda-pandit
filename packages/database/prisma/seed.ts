import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create legal categories
  const categories = await Promise.all([
    prisma.legalCategory.upsert({
      where: { slug: 'family-law' },
      update: {},
      create: {
        name: 'Family Law',
        nameHi: 'पारिवारिक कानून',
        description: 'Marriage, divorce, custody, adoption, and family-related legal matters',
        descriptionHi: 'विवाह, तलाक, अभिभावकत्व, गोद लेना और पारिवारिक कानूनी मामले',
        slug: 'family-law',
      },
    }),
    prisma.legalCategory.upsert({
      where: { slug: 'property-law' },
      update: {},
      create: {
        name: 'Property Law',
        nameHi: 'संपत्ति कानून',
        description: 'Real estate, land disputes, property rights, and property transactions',
        descriptionHi: 'अचल संपत्ति, भूमि विवाद, संपत्ति अधिकार और संपत्ति लेनदेन',
        slug: 'property-law',
      },
    }),
    prisma.legalCategory.upsert({
      where: { slug: 'criminal-law' },
      update: {},
      create: {
        name: 'Criminal Law',
        nameHi: 'आपराधिक कानून',
        description: 'Crimes, penalties, legal procedures, and criminal justice',
        descriptionHi: 'अपराध, दंड, कानूनी प्रक्रिया और आपराधिक न्याय',
        slug: 'criminal-law',
      },
    }),
    prisma.legalCategory.upsert({
      where: { slug: 'contract-law' },
      update: {},
      create: {
        name: 'Contract Law',
        nameHi: 'अनुबंध कानून',
        description: 'Agreements, contracts, business law, and commercial transactions',
        descriptionHi: 'समझौते, अनुबंध, व्यापार कानून और वाणिज्यिक लेनदेन',
        slug: 'contract-law',
      },
    }),
    prisma.legalCategory.upsert({
      where: { slug: 'labor-law' },
      update: {},
      create: {
        name: 'Labor Law',
        nameHi: 'श्रम कानून',
        description: 'Employment, workers rights, workplace issues, and labor relations',
        descriptionHi: 'रोजगार, कर्मचारी अधिकार, कार्यस्थल मुद्दे और श्रम संबंध',
        slug: 'labor-law',
      },
    }),
  ]);

  console.log(`✅ Created ${categories.length} legal categories`);

  // Create FAQ entries
  const faqs = await Promise.all([
    prisma.fAQ.upsert({
      where: { id: 'faq-1' },
      update: {},
      create: {
        id: 'faq-1',
        question: 'What is the process for filing a divorce?',
        questionHi: 'तलाक की अर्जी कैसे दायर करें?',
        answer: 'The divorce process involves filing a petition in the appropriate court, serving notice to the spouse, and attending court hearings. The process can take 6-18 months depending on the circumstances.',
        answerHi: 'तलाक की प्रक्रिया में उपयुक्त अदालत में अर्जी दायर करना, पति/पत्नी को नोटिस भेजना और अदालती सुनवाई में भाग लेना शामिल है। परिस्थितियों के आधार पर यह प्रक्रिया 6-18 महीने तक लग सकती है।',
        category: 'Family Law',
        order: 1,
      },
    }),
    prisma.fAQ.upsert({
      where: { id: 'faq-2' },
      update: {},
      create: {
        id: 'faq-2',
        question: 'How to register a property?',
        questionHi: 'संपत्ति का पंजीकरण कैसे करें?',
        answer: 'Property registration requires original documents, payment of stamp duty, and submission to the sub-registrar office. The process typically takes 7-15 days.',
        answerHi: 'संपत्ति पंजीकरण के लिए मूल दस्तावेज, स्टाम्प ड्यूटी का भुगतान और उप-रजिस्ट्रार कार्यालय में जमा करना आवश्यक है। यह प्रक्रिया आमतौर पर 7-15 दिन लगती है।',
        category: 'Property Law',
        order: 2,
      },
    }),
    prisma.fAQ.upsert({
      where: { id: 'faq-3' },
      update: {},
      create: {
        id: 'faq-3',
        question: 'What are the rights of employees?',
        questionHi: 'कर्मचारियों के अधिकार क्या हैं?',
        answer: 'Employees have rights to fair wages, safe working conditions, leave benefits, social security, and protection against discrimination and harassment.',
        answerHi: 'कर्मचारियों को उचित मजदूरी, सुरक्षित कार्य स्थिति, अवकाश लाभ, सामाजिक सुरक्षा और भेदभाव और उत्पीड़न से सुरक्षा का अधिकार है।',
        category: 'Labor Law',
        order: 3,
      },
    }),
  ]);

  console.log(`✅ Created ${faqs.length} FAQ entries`);

  // Create sample legal documents
  const documents = await Promise.all([
    prisma.legalDocument.upsert({
      where: { id: 'doc-1' },
      update: {},
      create: {
        id: 'doc-1',
        title: 'Marriage Registration Form',
        titleHi: 'विवाह पंजीकरण फॉर्म',
        content: 'This form is used for registering marriages under the Hindu Marriage Act, 1955.',
        contentHi: 'यह फॉर्म हिंदू विवाह अधिनियम, 1955 के तहत विवाह पंजीकरण के लिए उपयोग किया जाता है।',
        type: 'form',
        categoryId: categories[0].id,
      },
    }),
    prisma.legalDocument.upsert({
      where: { id: 'doc-2' },
      update: {},
      create: {
        id: 'doc-2',
        title: 'Property Sale Agreement Template',
        titleHi: 'संपत्ति बिक्री समझौता टेम्प्लेट',
        content: 'Standard template for property sale agreements including terms and conditions.',
        contentHi: 'शर्तों और नियमों सहित संपत्ति बिक्री समझौतों के लिए मानक टेम्प्लेट।',
        type: 'template',
        categoryId: categories[1].id,
      },
    }),
  ]);

  console.log(`✅ Created ${documents.length} legal documents`);

  // Create sample legal resources
  const resources = await Promise.all([
    prisma.legalResource.upsert({
      where: { id: 'resource-1' },
      update: {},
      create: {
        id: 'resource-1',
        title: 'Understanding Indian Family Law',
        titleHi: 'भारतीय पारिवारिक कानून को समझना',
        description: 'Comprehensive guide to family law in India covering marriage, divorce, and custody.',
        descriptionHi: 'भारत में पारिवारिक कानून की व्यापक गाइड जिसमें विवाह, तलाक और अभिभावकत्व शामिल है।',
        url: 'https://example.com/family-law-guide',
        type: 'article',
        category: 'Family Law',
      },
    }),
    prisma.legalResource.upsert({
      where: { id: 'resource-2' },
      update: {},
      create: {
        id: 'resource-2',
        title: 'Property Rights in India',
        titleHi: 'भारत में संपत्ति अधिकार',
        description: 'Detailed information about property rights and ownership laws in India.',
        descriptionHi: 'भारत में संपत्ति अधिकार और स्वामित्व कानूनों के बारे में विस्तृत जानकारी।',
        url: 'https://example.com/property-rights',
        type: 'video',
        category: 'Property Law',
      },
    }),
  ]);

  console.log(`✅ Created ${resources.length} legal resources`);

  console.log('🎉 Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
