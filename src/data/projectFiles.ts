import appPy from '../../student_registration_system/app.py?raw';
import requirementsTxt from '../../student_registration_system/requirements.txt?raw';
import readmeMd from '../../student_registration_system/README.md?raw';
import indexHtml from '../../student_registration_system/templates/index.html?raw';
import registerHtml from '../../student_registration_system/templates/register.html?raw';
import resultHtml from '../../student_registration_system/templates/result.html?raw';
import aboutHtml from '../../student_registration_system/templates/about.html?raw';
import styleCss from '../../student_registration_system/static/style.css?raw';

export interface ProjectFile {
  path: string;
  filename: string;
  language: string;
  description: string;
  content: string;
}

export const PROJECT_FILES: ProjectFile[] = [
  {
    path: 'student_registration_system/app.py',
    filename: 'app.py',
    language: 'Python',
    description: 'Flask routes, server-side input validation, and in-memory student storage.',
    content: appPy,
  },
  {
    path: 'student_registration_system/requirements.txt',
    filename: 'requirements.txt',
    language: 'Text',
    description: 'Python dependency specification for installing Flask.',
    content: requirementsTxt,
  },
  {
    path: 'student_registration_system/README.md',
    filename: 'README.md',
    language: 'Markdown',
    description: 'Complete beginner setup guide, folder tree, and testing instructions.',
    content: readmeMd,
  },
  {
    path: 'student_registration_system/templates/index.html',
    filename: 'templates/index.html',
    language: 'HTML / Jinja2',
    description: 'Homepage template with introduction, navigation, checklist, and Register Now CTA.',
    content: indexHtml,
  },
  {
    path: 'student_registration_system/templates/register.html',
    filename: 'templates/register.html',
    language: 'HTML / Jinja2',
    description: 'Registration form template with all 7 fields and friendly validation feedback.',
    content: registerHtml,
  },
  {
    path: 'student_registration_system/templates/result.html',
    filename: 'templates/result.html',
    language: 'HTML / Jinja2',
    description: 'Confirmation page displaying validated student details or empty state.',
    content: resultHtml,
  },
  {
    path: 'student_registration_system/templates/about.html',
    filename: 'templates/about.html',
    language: 'HTML / Jinja2',
    description: 'About page explaining project purpose, stack, and Flask routes.',
    content: aboutHtml,
  },
  {
    path: 'student_registration_system/static/style.css',
    filename: 'static/style.css',
    language: 'CSS3',
    description: 'Responsive dark navy and blue stylesheet used across all Jinja2 templates.',
    content: styleCss,
  },
];
