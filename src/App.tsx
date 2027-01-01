import { useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { ProjectFilesPage } from './components/ProjectFilesPage';
import { RegisterPage } from './components/RegisterPage';
import { ResultPage } from './components/ResultPage';
import type { PageRoute, RegistrationFormData, StudentRecord } from './types';

const VALID_ROUTES: PageRoute[] = ['/', '/register', '/result', '/about', '/files'];

function getInitialRoute(): PageRoute {
  const path = window.location.pathname as PageRoute;
  return VALID_ROUTES.includes(path) ? path : '/';
}

function formatTimestamp(date: Date): string {
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(getInitialRoute);
  const [students, setStudents] = useState<StudentRecord[]>([]);

  const latestStudent = students.length > 0 ? students[students.length - 1] : null;

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(getInitialRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (route: PageRoute) => {
    setCurrentRoute(route);
    if (window.location.pathname !== route) {
      window.history.pushState({}, '', route);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitValid = (cleaned: RegistrationFormData) => {
    const nextNumber = students.length + 1;
    const record: StudentRecord = {
      ...cleaned,
      registrationId: `SRS-${String(nextNumber).padStart(3, '0')}`,
      submittedAt: formatTimestamp(new Date()),
    };
    setStudents((prev) => [...prev, record]);
    navigate('/result');
  };

  return (
    <div className="flex min-h-screen flex-col bg-navy-950 text-[#eef2f8]">
      <Navbar currentRoute={currentRoute} onNavigate={navigate} />

      <main className="flex-1">
        {currentRoute === '/' && (
          <HomePage totalRegistered={students.length} onNavigate={navigate} />
        )}
        {currentRoute === '/register' && (
          <RegisterPage onSubmitValid={handleSubmitValid} onNavigate={navigate} />
        )}
        {currentRoute === '/result' && (
          <ResultPage
            latestStudent={latestStudent}
            allStudents={students}
            onNavigate={navigate}
          />
        )}
        {currentRoute === '/about' && <AboutPage onNavigate={navigate} />}
        {currentRoute === '/files' && <ProjectFilesPage />}
      </main>

      <footer className="border-t border-navy-800 py-5">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-3 px-5 text-xs text-[#98a9c5] sm:px-6">
          <p>Student Registration System · First-Year B.Tech CSE Mini Project</p>
          <p>Python, Flask, HTML5, CSS3 &amp; Jinja2</p>
        </div>
      </footer>
    </div>
  );
}
