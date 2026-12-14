import React from 'react';

const getTemplateStyles = (template) => {
  switch (template) {
    case 'modern':
      return {
        container: 'max-w-4xl mx-auto p-8 bg-white shadow-lg rounded-lg border border-gray-200',
        header: 'text-center mb-8 pb-6 border-b-2 border-blue-500',
        section: 'mb-8',
        sectionTitle: 'text-xl font-semibold mb-4 text-blue-600 border-b-2 border-blue-200 pb-2',
        card: 'mb-6 p-4 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow',
        tag: 'bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium'
      };
    case 'classic':
      return {
        container: 'max-w-4xl mx-auto p-8 bg-gray-50 shadow-lg rounded-lg border border-gray-300',
        header: 'text-center mb-8 pb-6 border-b-2 border-gray-400',
        section: 'mb-8',
        sectionTitle: 'text-xl font-semibold mb-4 text-gray-800 border-b border-gray-300 pb-2',
        card: 'mb-6 p-4 bg-white rounded border border-gray-300',
        tag: 'bg-gray-100 text-gray-800 px-3 py-1 rounded text-sm font-medium'
      };
    case 'creative':
      return {
        container: 'max-w-4xl mx-auto p-8 bg-blue-50 shadow-lg rounded-lg border border-blue-200',
        header: 'text-center mb-8 pb-6 border-b-2 border-blue-400',
        section: 'mb-8',
        sectionTitle: 'text-xl font-semibold mb-4 text-blue-700 border-b-2 border-blue-300 pb-2',
        card: 'mb-6 p-4 bg-white rounded-lg border border-blue-200 shadow-sm hover:shadow-md transition-shadow',
        tag: 'bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium border border-blue-200'
      };
    case 'minimal':
      return {
        container: 'max-w-4xl mx-auto p-8 bg-white shadow-sm rounded-lg',
        header: 'text-center mb-8 pb-6 border-b border-gray-200',
        section: 'mb-8',
        sectionTitle: 'text-xl font-semibold mb-4 text-gray-900 border-b border-gray-200 pb-2',
        card: 'mb-6 p-4 bg-white',
        tag: 'bg-gray-50 text-gray-700 px-3 py-1 rounded text-sm font-medium'
      };
    case 'professional':
      return {
        container: 'max-w-4xl mx-auto p-8 bg-white shadow-lg rounded-lg border border-gray-200',
        header: 'text-center mb-8 pb-6 border-b-2 border-gray-800',
        section: 'mb-8',
        sectionTitle: 'text-xl font-semibold mb-4 text-gray-900 border-b-2 border-gray-800 pb-2',
        card: 'mb-6 p-4 bg-white rounded-lg border border-gray-200',
        tag: 'bg-gray-800 text-white px-3 py-1 rounded text-sm font-medium'
      };
    case 'elegant':
      return {
        container: 'max-w-4xl mx-auto p-8 bg-white shadow-lg rounded-lg border border-gray-200',
        header: 'text-center mb-8 pb-6 border-b-2 border-purple-500',
        section: 'mb-8',
        sectionTitle: 'text-xl font-semibold mb-4 text-purple-600 border-b-2 border-purple-200 pb-2',
        card: 'mb-6 p-4 bg-white rounded-lg border border-purple-100 shadow-sm hover:shadow-md transition-shadow',
        tag: 'bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm font-medium border border-purple-200'
      };
    default:
      return getTemplateStyles('modern');
  }
};

const getTranslations = (language) => {
  const translations = {
    en: {
      professionalSummary: 'Professional Summary',
      workExperience: 'Work Experience',
      education: 'Education',
      certifications: 'Certifications',
      projects: 'Projects',
      skills: 'Skills',
      interests: 'Interests',
      // Content translations
      experienced: 'Experienced',
      softwareDeveloper: 'software developer',
      passion: 'with a passion for',
      creating: 'creating',
      efficient: 'efficient',
      scalable: 'scalable',
      solutions: 'solutions',
      skilled: 'Skilled in',
      fullStack: 'full-stack development',
      cloud: 'cloud technologies',
      led: 'Led',
      development: 'development of',
      cloudBased: 'cloud-based applications',
      using: 'using',
      implemented: 'Implemented',
      improved: 'improved',
      performance: 'application performance',
      by: 'by',
      developed: 'Developed',
      maintained: 'maintained',
      webApplications: 'web applications',
      modern: 'modern',
      javascript: 'JavaScript frameworks',
      collaborated: 'Collaborated with',
      crossFunctional: 'cross-functional teams',
      deliver: 'to deliver',
      highQuality: 'high-quality software',
      bachelor: 'Bachelor of Science in',
      computerScience: 'Computer Science',
      built: 'Built',
      ecommerce: 'e-commerce platform',
      with: 'with',
      payment: 'payment processing',
      inventory: 'inventory management'
    },
    es: {
      professionalSummary: 'Resumen Profesional',
      workExperience: 'Experiencia Laboral',
      education: 'Educación',
      certifications: 'Certificaciones',
      projects: 'Proyectos',
      skills: 'Habilidades',
      interests: 'Intereses',
      // Content translations
      experienced: 'Desarrollador de software',
      softwareDeveloper: 'experimentado',
      passion: 'con pasión por',
      creating: 'crear',
      efficient: 'eficientes',
      scalable: 'escalables',
      solutions: 'soluciones',
      skilled: 'Experto en',
      fullStack: 'desarrollo full-stack',
      cloud: 'tecnologías en la nube',
      led: 'Dirigí',
      development: 'el desarrollo de',
      cloudBased: 'aplicaciones en la nube',
      using: 'utilizando',
      implemented: 'Implementé',
      improved: 'mejoré',
      performance: 'el rendimiento de la aplicación',
      by: 'en un',
      developed: 'Desarrollé',
      maintained: 'mantuve',
      webApplications: 'aplicaciones web',
      modern: 'modernas',
      javascript: 'frameworks de JavaScript',
      collaborated: 'Colaboré con',
      crossFunctional: 'equipos multifuncionales',
      deliver: 'para entregar',
      highQuality: 'software de alta calidad',
      bachelor: 'Licenciatura en',
      computerScience: 'Ciencias de la Computación',
      built: 'Construí',
      ecommerce: 'plataforma de comercio electrónico',
      with: 'con',
      payment: 'procesamiento de pagos',
      inventory: 'gestión de inventario'
    },
    fr: {
      professionalSummary: 'Résumé Professionnel',
      workExperience: 'Expérience Professionnelle',
      education: 'Formation',
      certifications: 'Certifications',
      projects: 'Projets',
      skills: 'Compétences',
      interests: 'Centres d\'Intérêt',
      // Content translations
      experienced: 'Développeur de logiciels',
      softwareDeveloper: 'expérimenté',
      passion: 'avec une passion pour',
      creating: 'créer',
      efficient: 'efficaces',
      scalable: 'évolutives',
      solutions: 'solutions',
      skilled: 'Expert en',
      fullStack: 'développement full-stack',
      cloud: 'technologies cloud',
      led: 'Dirigé',
      development: 'le développement de',
      cloudBased: 'applications cloud',
      using: 'utilisant',
      implemented: 'Implémenté',
      improved: 'amélioré',
      performance: 'les performances de l\'application',
      by: 'de',
      developed: 'Développé',
      maintained: 'maintenu',
      webApplications: 'applications web',
      modern: 'modernes',
      javascript: 'frameworks JavaScript',
      collaborated: 'Collaboré avec',
      crossFunctional: 'équipes multifonctionnelles',
      deliver: 'pour livrer',
      highQuality: 'logiciels de haute qualité',
      bachelor: 'Licence en',
      computerScience: 'Informatique',
      built: 'Construit',
      ecommerce: 'plateforme e-commerce',
      with: 'avec',
      payment: 'traitement des paiements',
      inventory: 'gestion des stocks'
    },
    de: {
      professionalSummary: 'Beruflicher Werdegang',
      workExperience: 'Berufserfahrung',
      education: 'Ausbildung',
      certifications: 'Zertifizierungen',
      projects: 'Projekte',
      skills: 'Fähigkeiten',
      interests: 'Interessen',
      // Content translations
      experienced: 'Erfahrener',
      softwareDeveloper: 'Softwareentwickler',
      passion: 'mit Leidenschaft für',
      creating: 'Erstellung',
      efficient: 'effizienter',
      scalable: 'skalierbarer',
      solutions: 'Lösungen',
      skilled: 'Erfahren in',
      fullStack: 'Full-Stack-Entwicklung',
      cloud: 'Cloud-Technologien',
      led: 'Leitete',
      development: 'die Entwicklung von',
      cloudBased: 'Cloud-basierten Anwendungen',
      using: 'unter Verwendung von',
      implemented: 'Implementierte',
      improved: 'verbesserte',
      performance: 'Anwendungsleistung',
      by: 'um',
      developed: 'Entwickelte',
      maintained: 'wartete',
      webApplications: 'Webanwendungen',
      modern: 'moderne',
      javascript: 'JavaScript-Frameworks',
      collaborated: 'Zusammenarbeit mit',
      crossFunctional: 'funktionsübergreifenden Teams',
      deliver: 'zur Bereitstellung von',
      highQuality: 'hochwertiger Software',
      bachelor: 'Bachelor of Science in',
      computerScience: 'Informatik',
      built: 'Entwickelte',
      ecommerce: 'E-Commerce-Plattform',
      with: 'mit',
      payment: 'Zahlungsabwicklung',
      inventory: 'Bestandsverwaltung'
    },
    hi: {
      professionalSummary: 'पेशेवर सारांश',
      workExperience: 'कार्य अनुभव',
      education: 'शिक्षा',
      certifications: 'प्रमाणपत्र',
      projects: 'प्रोजेक्ट्स',
      skills: 'कौशल',
      interests: 'रुचियां',
      // Content translations
      experienced: 'अनुभवी',
      softwareDeveloper: 'सॉफ्टवेयर डेवलपर',
      passion: 'के साथ जुनून',
      creating: 'बनाने के लिए',
      efficient: 'कुशल',
      scalable: 'स्केलेबल',
      solutions: 'समाधान',
      skilled: 'कुशल',
      fullStack: 'फुल-स्टैक डेवलपमेंट',
      cloud: 'क्लाउड टेक्नोलॉजीज',
      led: 'ने नेतृत्व किया',
      development: 'का विकास',
      cloudBased: 'क्लाउड-आधारित एप्लिकेशन',
      using: 'का उपयोग करके',
      implemented: 'कार्यान्वित',
      improved: 'सुधार किया',
      performance: 'एप्लिकेशन प्रदर्शन',
      by: 'द्वारा',
      developed: 'विकसित',
      maintained: 'बनाए रखा',
      webApplications: 'वेब एप्लिकेशन',
      modern: 'आधुनिक',
      javascript: 'जावास्क्रिप्ट फ्रेमवर्क',
      collaborated: 'के साथ सहयोग',
      crossFunctional: 'क्रॉस-फंक्शनल टीमों',
      deliver: 'डिलीवर करने के लिए',
      highQuality: 'उच्च गुणवत्ता वाला सॉफ्टवेयर',
      bachelor: 'स्नातक',
      computerScience: 'कंप्यूटर विज्ञान में',
      built: 'बनाया',
      ecommerce: 'ई-कॉमर्स प्लेटफॉर्म',
      with: 'के साथ',
      payment: 'भुगतान प्रसंस्करण',
      inventory: 'इन्वेंटरी प्रबंधन'
    }
  };
  return translations[language] || translations.en;
};

const translateContent = (content, language) => {
  const t = getTranslations(language);
  // This is a simple example - in a real application, you would use a proper translation service
  return content.replace(/Experienced software developer/g, `${t.experienced} ${t.softwareDeveloper}`)
    .replace(/with a passion for/g, t.passion)
    .replace(/creating efficient and scalable solutions/g, `${t.creating} ${t.efficient} ${t.scalable} ${t.solutions}`)
    .replace(/Skilled in full-stack development and cloud technologies/g, `${t.skilled} ${t.fullStack} ${t.cloud}`)
    .replace(/Led development of cloud-based applications/g, `${t.led} ${t.development} ${t.cloudBased}`)
    .replace(/using React and Node.js/g, `${t.using} React y Node.js`)
    .replace(/Implemented CI\/CD pipelines/g, `${t.implemented} pipelines CI/CD`)
    .replace(/improved application performance by 40%/g, `${t.improved} ${t.performance} ${t.by} 40%`)
    .replace(/Developed and maintained web applications/g, `${t.developed} ${t.maintained} ${t.webApplications}`)
    .replace(/using modern JavaScript frameworks/g, `${t.using} ${t.modern} ${t.javascript}`)
    .replace(/Collaborated with cross-functional teams/g, `${t.collaborated} ${t.crossFunctional}`)
    .replace(/to deliver high-quality software/g, `${t.deliver} ${t.highQuality}`)
    .replace(/Bachelor of Science in Computer Science/g, `${t.bachelor} ${t.computerScience}`)
    .replace(/Built a full-stack e-commerce platform/g, `${t.built} ${t.ecommerce}`)
    .replace(/with React, Node.js, and MongoDB/g, `${t.with} React, Node.js y MongoDB`)
    .replace(/Implemented payment processing/g, `${t.implemented} ${t.payment}`)
    .replace(/inventory management/g, t.inventory);
};

const ResumePreview = ({ resumeData, template = 'modern', language = 'en' }) => {
  const styles = getTemplateStyles(template);
  const t = getTranslations(language);

  // Translate content
  const translatedData = {
    ...resumeData,
    summary: translateContent(resumeData.summary, language),
    workExperience: resumeData.workExperience.map(exp => ({
      ...exp,
      description: translateContent(exp.description, language)
    })),
    projects: resumeData.projects.map(project => ({
      ...project,
      description: translateContent(project.description, language)
    }))
  };

  return (
    <div className={styles.container}>
      {/* Header with Contact Info */}
      <header className={styles.header}>
        {translatedData.contactInfo.profileImage && (
          <div className="mb-4 flex justify-center">
            <img
              src={translatedData.contactInfo.profileImage}
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
            />
          </div>
        )}
        <h1 className="text-3xl font-bold mb-2 text-gray-800">{translatedData.contactInfo.name || 'Your Name'}</h1>
        <div className="text-gray-600 space-x-4">
          {translatedData.contactInfo.email && <span className="hover:text-blue-500 transition-colors">{translatedData.contactInfo.email}</span>}
          {translatedData.contactInfo.phone && <span>• {translatedData.contactInfo.phone}</span>}
          {translatedData.contactInfo.location && <span>• {translatedData.contactInfo.location}</span>}
          {translatedData.contactInfo.linkedin && (
            <span>• <a href={translatedData.contactInfo.linkedin} className="text-blue-600 hover:text-blue-800 transition-colors">LinkedIn</a></span>
          )}
        </div>
      </header>

      {/* Professional Summary */}
      {translatedData.summary && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t.professionalSummary}</h2>
          <p className="text-gray-700 leading-relaxed">{translatedData.summary}</p>
        </section>
      )}

      {/* Work Experience */}
      {translatedData.workExperience.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t.workExperience}</h2>
          {translatedData.workExperience.map((exp, index) => (
            <div key={index} className={styles.card}>
              <h3 className="font-semibold text-lg text-gray-800">{exp.title}</h3>
              <p className="text-blue-600 font-medium">{exp.company}</p>
              <p className="text-gray-700 mt-2 leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {translatedData.education.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t.education}</h2>
          {translatedData.education.map((edu, index) => (
            <div key={index} className={styles.card}>
              <h3 className="font-semibold text-lg text-gray-800">{edu.degree}</h3>
              <p className="text-blue-600 font-medium">{edu.institution}</p>
              <p className="text-gray-500 text-sm mt-1">
                {edu.startDate} - {edu.endDate}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Certifications */}
      {translatedData.certifications.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t.certifications}</h2>
          {translatedData.certifications.map((cert, index) => (
            <div key={index} className={styles.card}>
              <h3 className="font-semibold text-lg text-gray-800">{cert.name}</h3>
              <p className="text-blue-600 font-medium">{cert.organization}</p>
              <p className="text-gray-500 text-sm mt-1">{cert.date}</p>
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {translatedData.projects.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t.projects}</h2>
          {translatedData.projects.map((project, index) => (
            <div key={index} className={styles.card}>
              <h3 className="font-semibold text-lg text-gray-800">{project.name}</h3>
              <p className="text-gray-700 mt-2 leading-relaxed">{project.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {translatedData.skills.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t.skills}</h2>
          <div className="flex flex-wrap gap-2">
            {translatedData.skills.map((skill, index) => (
              <span key={index} className={styles.tag}>
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Interests */}
      {translatedData.interests.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t.interests}</h2>
          <div className="flex flex-wrap gap-2">
            {translatedData.interests.map((interest, index) => (
              <span key={index} className={styles.tag}>
                {interest}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ResumePreview; 