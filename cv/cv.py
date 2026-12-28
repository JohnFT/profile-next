# Source of the two CV PDFs in public/profile/. Edit the text here, then:
#   python3 -I cv/cv.py /tmp/cv && node cv/print.mjs /tmp/cv public/profile
# Fonts: Carlito (SIL Open Font License), metric-compatible with Calibri.
import base64, html, sys, os

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1]
b64 = lambda p: base64.b64encode(open(os.path.join(HERE, p), 'rb').read()).decode()
e = html.escape

LINKEDIN = 'linkedin.com/in/john-alexander-fonseca'
SITE = 'johnft.github.io/profile-next/?utm_source=cv'
CONTACT = ['Bogotá D.C., Colombia', '3115193951', 'johnafonseca@gmail.com', LINKEDIN]

EN = dict(
    lang='en', title='Technical Leader | FullStack Engineer & Project Lead',
    h=dict(summary='Professional Summary', exp='Professional Experience', proj='Featured Projects', skills='Technical Skills',
           langs='Languages', edu='Education', certs='Certifications & Continuing Education', role='Role:'),
    summary="Technical Leader with 12+ years turning ideas into software and leading high-performing teams across front-end and full-stack environments. I lead teams of up to 15 people across multiple simultaneous initiatives, combining architectural vision with execution: I design high-performance solutions, automate deployments with the help of AI, and take every initiative from idea to production. I also bring Project Lead skills — managing scope, timelines, and priorities using agile development methodologies such as Scrum, Kanban, and Lean Software Development, supported by tools like Trello and Jira — and I mentor front-end teams, establishing myself as a technical reference wherever I work. I complement this with a product and UX mindset, and since 2025 I've integrated generative AI (Claude and Cursor) into my workflow to accelerate application development and automate processes.",
    jobs=[
        ('Technical Leader', 'Mercado Libre', 'January 2024 – Present · Bogotá, Colombia', [
            "Led initiatives with teams of up to 15 people across Mercado Libre's main applications, including Search, Home and the product page (VPP), with direct responsibility for technical and architecture decisions.",
            'Maintain, support and improve those applications in production, owning the technical backlog for Search.',
            "Design scalable, high-performance software architectures for web applications using React and Node.js, building on Nordic, the organization's internal framework.",
            'Have also acted as Project Lead, managing scope, timelines, and priorities using agile development methodologies such as Scrum, Kanban, and Lean Software Development, supported by tools like Trello and Jira.',
            "Mentor and train front-end teams, supporting other developers' technical growth and establishing myself as a go-to reference for the discipline.",
            "Automate internal development and deployment processes with the help of AI (Claude, Cursor, n8n, MCP), reducing the team's delivery times."]),
        ('Senior Software Engineer', 'Mercado Libre', 'October 2020 – December 2023 · Colombia', [
            'Designed and built scalable front-end solutions with React and Node.js within a high-demand technology ecosystem.',
            'Contributed to mobile applications and Java backend services, bringing a full-stack perspective to multi-platform projects.',
            'Acted as Project Lead for one year within this role; it was ultimately my technical skills that led to my promotion to Technical Leader in January 2024.']),
        ('Software Engineer (Front-End / DevOps)', 'Almundo', 'April 2019 – October 2020 · Bogotá, Colombia', [
            'Built mobile applications with React Native and web applications with Angular 8, applying Domain-Driven Design (DDD) principles.',
            'Designed and implemented continuous deployment (CI/CD) pipelines with GitLab and Docker containers.',
            'Combined development and DevOps to speed up software delivery without sacrificing quality.']),
        ('Senior Software Engineering Manager', 'DigitalWare', 'May 2017 – April 2019 · Bogotá, Colombia', [
            'Designed product and software architectures, directing technology innovation projects end to end.',
            'Led front-end teams as architect, setting technical and user-experience standards for five enterprise products.',
            'Built business process management (BPM) software with dynamic forms and live process tracking, working on parts of the C# backend.',
            'Led the migration of applications from Delphi to AngularJS, then to Angular 2, 4 and up to 7.',
            'Combined product vision, software architecture, and team leadership, recognized with the 2019 Innovation Award.']),
        ('Development Analyst / Database Manager', 'Simple SA', 'September 2015 – May 2017 · Bogotá, Colombia', [
            'Led development and database administration (MySQL, PostgreSQL, Oracle, SQLite, H2) and worked with Talend on ETL processes.',
            'Designed full-stack architectures with HTML5, PHP, JavaScript, jQuery, Ajax, Java EE, JavaFX, SOAP, and AngularJS.',
            'Led projects as software architect and Full Stack Developer, coordinating the team and requirements gathering.']),
        ('Front-End Engineer', 'Kidon SA', 'March 2015 – September 2015', [
            'Built client-side experiences with AngularJS, JavaScript, jQuery, Sass, CSS3, and HTML5.',
            'Applied UX best practices designed for a young audience.']),
        ('Junior Software Developer', 'Opentic SAS', 'July 2013 – July 2014', [
            'Built full-stack web solutions with HTML5, PHP, JavaScript, jQuery, Ajax, and Django (Python).',
            'Managed MySQL and PostgreSQL databases and took part in requirements gathering and analysis.']),
    ],
    projects=[
        ('Technical Backlog & Application Health (Search)', '2024 – 2026', None,
         'Defined the technical backlog for the application and the Search project across 2024, 2025, and 2026, leading performance and product-health improvements: optimized Web Vitals, reducing LCP and INP times on both mobile web and desktop web, and cut the non-blocking error rate (which caused small crashes) from over 15% to under 0.5%. Also led the reduction of technical debt by refactoring components, improving the developer experience, and focusing on better componentization of the application.',
         'Technical backlog definition and leadership of the initiative.'),
        ('Release Automation System', '2024 – Present', None,
         'Node.js API with microservices automating each stage of the release pipeline (version cut, testing, regression, and AI-supervised canary deployments), with Datadog and Grafana monitoring. Increased release cadence from 1 to 2-3 releases per week, cutting production errors and hotfixes by 50%.',
         'Architect and technical lead of the system.'),
        ('Agentic Chat and Search Webview', '2024 – Present', None,
         'Designed the architecture of the agentic chat that connects users with an AI model for personalized product recommendations, and led the development of a search webview embedded in the native app, with search history and an AI-powered recommendation carousel.',
         'Architecture design and technical leadership of the development.'),
        ('Visual E2E Regression', '2024 – Present', None,
         'Automated E2E regression framework with visual comparison, integrated into the CI/CD pipeline, moving from a 100% manual process to 10% automated. Cut regression time from a full day to about an hour, allowing the entire cycle — regression and deployment — to close within a single day.',
         'Initiator and owner of the initiative.'),
        ('Ophelia Suite', '2017 – 2019', None,
         'Designed the front-end architecture (C#, Angular 2/4/7) of five enterprise products at DigitalWare: Ophelia Portal (BPM and dynamic forms), Ophelia News (corporate newspaper), GoodDay (CRM and enterprise social network), Ophelia Forum, and Ophelia Chat (real-time messaging with MongoDB). The suite was recognized with the 2019 Innovation Award.',
         'Full Stack Developer, Front-End Architect, Project Lead (on GoodDay, also project management and lead developer).'),
        ('Reporting Portal / +Simple', '2016', 'infosimple.co/gestionsimple',
         'Architected and evolved a social-security transactional portal (AngularJS / Java), adding report generation, payroll payment, bank dispersal files, and a dynamic template manager.',
         'Project lead, Full Stack Developer (AngularJS, Java), Software Architect.'),
    ],
    skills=[
        ('Languages & Backend', 'Java 8, Node.js, Python, TypeScript, C#, PHP · Spring 5, Express, Nest.js, Next.js'),
        ('Frontend', 'React, Angular, AngularJS, Vue.js, NativeScript'),
        ('Databases', 'Relational and non-relational database management'),
        ('Mobile', 'React Native, Android, Ionic'),
        ('DevOps & Automation', 'Git, Docker, CI/CD (GitLab, Jenkins, GitHub Actions), continuous deployment, n8n, MCP (Model Context Protocol)'),
        ('AI & Productivity', 'Claude and Cursor for app development, automation, and AI-driven monitoring/deployments — since 2025'),
        ('Leadership', 'Technical & project leadership of teams up to 15, mentoring, agile methodologies (Scrum, Kanban, LSD), Trello/Jira'),
    ],
    langs=[('Spanish', 'Native'), ('English', 'B2 (Upper Intermediate)')],
    edu=('Systems Engineering (10th semester)', 'INCCA University of Colombia', '2013 – In progress'),
    certs=[
        '<b>Ongoing training in generative AI with Claude</b> (Anthropic) and <b>Cursor</b> — since 2025.',
        'Platzi (2016–2018) – Backend &amp; Frontend Professional, Java, Git, Responsive Design, Android, Angular, React with Redux, Google Fullstack Developer, Databases (MySQL, PostgreSQL), Agile Methodologies &amp; Scrum, Design Patterns, PWA with Angular, CSS Grid Layout, basic Vue.js.',
        'Udemy (2018–2019) – Angular 7 with Redux, Adobe InDesign, Adobe Illustrator, Digital Design Master with Photoshop, UX: Web Design &amp; User Experience Master, The Complete Guide to Becoming a Software Architect.',
        'UX Biss – UX and Product Design Course (2018).'],
)

ES = dict(
    lang='es', title='Technical Leader | FullStack Engineer & Project Lead',
    h=dict(summary='Perfil profesional', exp='Experiencia profesional', proj='Proyectos destacados', skills='Aptitudes técnicas',
           langs='Idiomas', edu='Educación', certs='Certificaciones y formación complementaria', role='Rol:'),
    summary='Technical Leader con más de 12 años transformando ideas en software y liderando equipos de alto rendimiento en entornos front-end y full stack. Dirijo equipos de hasta 15 personas en múltiples iniciativas simultáneas, combinando visión de arquitectura con ejecución: diseño soluciones de alto rendimiento, automatizo despliegues apoyándome en IA y llevo cada iniciativa de la idea a producción. También tengo habilidades de Project Lead —gestionando alcance, cronogramas y prioridades con metodologías de desarrollo ágil como Scrum, Kanban y Lean Software Development, apoyándome en herramientas como Trello y Jira— y actúo como mentor de equipos front-end, consolidándome como referente técnico dondequiera que trabajo. Complemento esto con visión de producto y UX, y desde 2025 integro IA generativa (Claude y Cursor) en mi flujo de trabajo para acelerar el desarrollo de aplicaciones y automatizar procesos.',
    jobs=[
        ('Technical Leader', 'Mercado Libre', 'Enero 2024 – Presente · Bogotá, Colombia', [
            'Lideré iniciativas con equipos de hasta 15 personas en las principales aplicaciones de Mercado Libre, como Search, Home y la página de producto (VPP), con responsabilidad directa sobre las decisiones técnicas y de arquitectura.',
            'Mantengo, doy soporte y mejoro esas aplicaciones en producción, a cargo del backlog técnico de Search.',
            'Diseño arquitecturas de software escalables y de alto rendimiento para aplicaciones web con React y Node.js, desarrollando sobre Nordic, el framework interno de la organización.',
            'También he actuado como Project Lead, gestionando alcance, cronogramas y prioridades con metodologías de desarrollo ágil como Scrum, Kanban y Lean Software Development, apoyándome en herramientas como Trello y Jira.',
            'Mentorizo y formo a los equipos front-end, acompañando el crecimiento técnico de otros desarrolladores y consolidándome como referente de la disciplina.',
            'Automatizo procesos internos de desarrollo y despliegue apoyándome en IA (Claude, Cursor, n8n, MCP), reduciendo los tiempos de entrega del equipo.']),
        ('Senior Software Engineer', 'Mercado Libre', 'Octubre 2020 – Diciembre 2023 · Colombia', [
            'Diseñé y desarrollé soluciones front-end escalables con React y Node.js dentro de un ecosistema tecnológico de alta exigencia.',
            'Contribuí a aplicaciones móviles y de backend en Java, aportando una visión full stack a proyectos multiplataforma.',
            'Actué como Project Lead durante un año dentro de este rol; fueron mis habilidades técnicas las que finalmente me llevaron a asumir el rol de Technical Leader en enero de 2024.']),
        ('Software Engineer (Front-End / DevOps)', 'Almundo', 'Abril 2019 – Octubre 2020 · Bogotá, Colombia', [
            'Desarrollé aplicaciones móviles con React Native y web con Angular 8, aplicando principios de Domain-Driven Design (DDD).',
            'Diseñé e implementé pipelines de despliegue continuo (CI/CD) con GitLab y contenedores Docker.',
            'Combiné desarrollo y DevOps para acelerar la entrega de software sin sacrificar calidad.']),
        ('Senior Software Engineering Manager', 'DigitalWare', 'Mayo 2017 – Abril 2019 · Bogotá, Colombia', [
            'Diseñé producto y arquitecturas de software, dirigiendo proyectos de innovación tecnológica de principio a fin.',
            'Lideré equipos de front-end como arquitecto, estableciendo estándares técnicos y de experiencia de usuario para cinco productos empresariales.',
            'Desarrollé software de gestión de procesos de negocio (BPM) con formularios dinámicos y seguimiento de procesos en vivo, y trabajé en partes del backend en C#.',
            'Lideré la migración de aplicaciones de Delphi a AngularJS, y luego a Angular 2, 4 y hasta 7.',
            'Combiné visión de producto, arquitectura de software y liderazgo de equipo, reconocido con el Premio de Innovación 2019.']),
        ('Analista de Desarrollo / Database Manager', 'Simple SA', 'Septiembre 2015 – Mayo 2017 · Bogotá, Colombia', [
            'Lideré el desarrollo y la administración de bases de datos: MySQL, PostgreSQL, Oracle, SQLite y H2.',
            'Diseñé arquitecturas full stack con HTML5, PHP, JavaScript, jQuery, Ajax, Java EE, JavaFX, SOAP y AngularJS.',
            'Lideré proyectos como arquitecto de software y Full Stack Developer, coordinando al equipo y el levantamiento de requerimientos.']),
        ('Ingeniero Front-End', 'Kidon SA', 'Marzo 2015 – Septiembre 2015', [
            'Desarrollé experiencias de cliente con AngularJS, JavaScript, jQuery, Sass, CSS3 y HTML5.',
            'Apliqué buenas prácticas de UX diseñadas para una audiencia infantil.']),
        ('Desarrollador de Software Junior', 'Opentic SAS', 'Julio 2013 – Julio 2014', [
            'Desarrollé soluciones web full stack con HTML5, PHP, JavaScript, jQuery, Ajax y Django (Python).',
            'Gestioné bases de datos MySQL y PostgreSQL, y participé en el levantamiento y análisis de requerimientos.']),
    ],
    projects=[
        ('Backlog Técnico y Salud de la Aplicación (Search)', '2024 – 2026', None,
         'Definí el backlog técnico de la aplicación y del proyecto Search durante 2024, 2025 y 2026, liderando mejoras de rendimiento y salud del producto: optimicé los Web Vitals reduciendo los tiempos de LCP e INP tanto en web mobile como en web desktop, y reduje la tasa de errores no bloqueantes (que generaban pequeños crasheos) de más de 15% a menos de 0.5%. Lideré además la reducción de deuda técnica refactorizando componentes, mejorando la experiencia de desarrollo y enfocándome en una mejor componentización de la aplicación.',
         'Definición de backlog técnico y liderazgo de la iniciativa.'),
        ('Sistema de Automatización de Releases', '2024 – Presente', None,
         'API en Node.js con microservicios que automatiza cada etapa del pipeline de releases (corte de versión, pruebas, regresión y despliegues canary supervisados por IA), con monitoreo en Datadog y Grafana. Incrementó la cadencia de 1 a 2-3 releases semanales, reduciendo en 50% los errores y hotfixes en producción.',
         'Arquitecto y líder técnico del sistema.'),
        ('Chat Agéntico y Webview de Búsqueda', '2024 – Presente', None,
         'Diseñé la arquitectura del chat agéntico que conecta a los usuarios con un modelo de IA para recomendaciones de producto personalizadas, y lideré el desarrollo de un webview de búsqueda embebido en la app nativa, con historial de búsquedas y un carrusel de recomendaciones impulsado por IA.',
         'Diseño de arquitectura y liderazgo técnico del desarrollo.'),
        ('Regresión Visual E2E', '2024 – Presente', None,
         'Framework de regresión automática E2E con comparación visual, integrado al pipeline de CI/CD, migrando de un proceso 100% manual a un 10% automatizado. Redujo el tiempo de regresión de un día completo a una hora, permitiendo cerrar todo el ciclo —regresión y despliegue— en un mismo día.',
         'Impulsor y responsable de la iniciativa.'),
        ('Ophelia Suite', '2017 – 2019', None,
         'Diseñé la arquitectura front-end (C#, Angular 2/4/7) de cinco productos empresariales de DigitalWare: Ophelia Portal (BPM y formularios dinámicos), Ophelia News (periódico corporativo), GoodDay (CRM y red social empresarial), Ophelia Forum y Ophelia Chat (mensajería en tiempo real con MongoDB). La suite fue reconocida con el Premio de Innovación 2019.',
         'Full Stack Developer, Arquitecto Front-End, Líder de proyecto (en GoodDay, además gestión de proyecto y desarrollador líder).'),
        ('Portal Reportes / +Simple', '2016', 'infosimple.co/gestionsimple',
         'Arquitecturé y evolucioné un portal transaccional de seguridad social (AngularJS / Java), incorporando generación de reportes, pago de planillas, archivos de dispersión bancaria y un gestor de plantillas dinámicas.',
         'Líder de proyecto, Full Stack Developer (AngularJS, Java), Arquitecto de software.'),
    ],
    skills=[
        ('Lenguajes y backend', 'Java 8, Node.js, Python, TypeScript, C#, PHP · Spring 5, Express, Nest.js, Next.js'),
        ('Frontend', 'React, Angular, AngularJS, Vue.js, NativeScript'),
        ('Bases de datos', 'Manejo de bases de datos relacionales y no relacionales'),
        ('Móvil', 'React Native, Android, Ionic'),
        ('DevOps y automatización', 'Git, Docker, CI/CD (GitLab, Jenkins, GitHub Actions), despliegue continuo, n8n, MCP (Model Context Protocol)'),
        ('IA y productividad', 'Claude (Anthropic) y Cursor para desarrollo de aplicaciones, automatización de procesos y agentes de IA aplicados a monitoreo y despliegues — en uso continuo desde 2025'),
        ('Liderazgo', 'Liderazgo técnico y de proyectos (Project Lead) de equipos de hasta 15 personas, mentoría y formación de equipos front-end, metodologías de desarrollo ágil (Scrum, Kanban, Lean Software Development) con herramientas como Trello y Jira'),
    ],
    langs=[('Español', 'Nativo'), ('Inglés', 'B2 (Intermedio alto)')],
    edu=('Ingeniería de Sistemas (10° semestre)', 'Universidad INCCA de Colombia', '2013 – En curso'),
    certs=[
        '<b>Formación continua en IA generativa con Claude</b> (Anthropic) y <b>Cursor</b> — desde 2025.',
        'Platzi (2016–2018) – Backend y Frontend Profesional, Java, Git, Android, Angular, React con Redux, Google Fullstack Developer, Bases de Datos, Metodologías Ágiles y Scrum, Patrones de Diseño, PWA, Vue.js básico.',
        'Udemy (2018–2019) – Angular 7 con Redux, Adobe InDesign/Illustrator, Diseño Digital con Photoshop, Máster en UX/Diseño Web, Arquitectura de Software. UX Biss – Curso de UX y Diseño de Producto (2018).'],
)

CSS = """
@font-face{font-family:Carlito;src:url(data:font/woff2;base64,%(reg)s)}
@font-face{font-family:Carlito;font-weight:bold;src:url(data:font/woff2;base64,%(bold)s)}
@font-face{font-family:Carlito;font-style:italic;src:url(data:font/woff2;base64,%(ita)s)}
@page{size:612pt 792pt;margin:20pt 26pt 16pt 26pt}
*{box-sizing:border-box}
body{margin:0;font:9.8pt/1.17 Carlito,Calibri,sans-serif;color:#1a1a1a}
a{color:inherit;text-decoration:none}
header{display:flex;justify-content:space-between;align-items:flex-start;gap:20pt;padding-bottom:16pt;border-bottom:1.5pt solid #2b5d8c;margin-bottom:4pt}
h1{font:bold 17.5pt Arial,sans-serif;color:#1f4e79;margin:2pt 0 6pt;letter-spacing:.1pt}
.title{font-style:italic;font-size:12pt;margin-bottom:5pt}
.contact{color:#555;font-size:9pt}.contact span+span:before{content:"·";margin:0 7pt}
.site{display:block;color:#1f4e79;text-decoration:underline;font-size:9pt}
header img{width:76pt;height:76pt;object-fit:cover}
h2{font:bold 11.5pt Arial,sans-serif;color:#1f4e79;text-transform:uppercase;margin:8pt 0 4pt;padding-bottom:2pt;border-bottom:1.2pt solid #2b5d8c;break-after:avoid}
p{margin:0 0 3pt}
.job{break-inside:avoid;margin-bottom:2pt}
.row{display:flex;justify-content:space-between;align-items:baseline;gap:10pt;margin-top:4pt}
.row b{font-size:10.5pt}.row b em{font-style:normal;color:#1f4e79}.row b i{font-style:normal;color:#1f4e79;margin:0 5pt}
.row small{font-style:italic;color:#555;font-size:8.8pt;white-space:nowrap}
ul{margin:1pt 0 0;padding-left:24pt}li{margin:0 0 1.2pt}
.proj{break-inside:avoid;margin-bottom:4.5pt}.proj .link{font-style:italic;color:#1f4e79;font-size:9pt}
.proj .role b,.skills b{color:#1f4e79}
.skills p{margin:0 0 1.5pt}
"""


def page(c, fonts):
    h = c['h']
    parts = [f'<!doctype html><html lang="{c["lang"]}"><meta charset="utf-8"><title>CV John Fonseca Tumay</title><style>{CSS % fonts}</style><body>',
             '<header><div>', '<h1>JOHN ALEXANDER FONSECA TUMAY</h1>', f'<div class="title">{e(c["title"])}</div>',
             '<div class="contact">' + ''.join(f'<span>{e(x)}</span>' for x in CONTACT[:3]) +
             f'<span><a href="https://www.{LINKEDIN}/">{LINKEDIN}</a></span></div>',
             f'<a class="site" href="https://{SITE}">{SITE}</a>', '</div>',
             f'<img src="data:image/jpeg;base64,{b64("photo.jpg")}" alt=""></header>',
             f'<h2>{e(h["summary"])}</h2><p>{e(c["summary"])}</p>', f'<h2>{e(h["exp"])}</h2>']
    for title, co, when, bullets in c['jobs']:
        parts.append(f'<div class="job"><div class="row"><b>{e(title)}<i>|</i><em>{e(co)}</em></b><small>{e(when)}</small></div><ul>' +
                     ''.join(f'<li>{e(b)}</li>' for b in bullets) + '</ul></div>')
    parts.append(f'<h2 style="break-before:page;margin-top:0">{e(h["proj"])}</h2>')
    for title, when, link, text, role in c['projects']:
        parts.append(f'<div class="proj"><div class="row" style="margin-top:0"><b>{e(title)}</b><small>{e(when)}</small></div>' +
                     (f'<div class="link">{e(link)}</div>' if link else '') +
                     f'<p>{e(text)}</p><div class="role"><b>{e(h["role"])}</b> {e(role)}</div></div>')
    parts.append(f'<h2>{e(h["skills"])}</h2><div class="skills">' + ''.join(f'<p><b>{e(k)}:</b> {e(v)}</p>' for k, v in c['skills']) + '</div>')
    parts.append(f'<h2>{e(h["langs"])}</h2><div class="skills">' + ''.join(f'<p><b>{e(k)}:</b> {e(v)}</p>' for k, v in c['langs']) + '</div>')
    d, school, when = c['edu']
    parts.append(f'<h2>{e(h["edu"])}</h2><div class="row" style="margin-top:2pt"><b>{e(d)}<i>|</i><em>{e(school)}</em></b><small>{e(when)}</small></div>')
    parts.append(f'<h2>{e(h["certs"])}</h2><ul>' + ''.join(f'<li>{x}</li>' for x in c['certs']) + '</ul></body></html>')
    return ''.join(parts)


for c in (EN, ES):
    d = c['lang']
    fonts = dict(reg=b64('fonts/carlito-normal-400-latin.woff2'), bold=b64('fonts/carlito-normal-700-latin.woff2'), ita=b64('fonts/carlito-italic-400-latin.woff2'))
    open(os.path.join(OUT, f'cv_{d}.html'), 'w').write(page(c, fonts))
print('ok')
