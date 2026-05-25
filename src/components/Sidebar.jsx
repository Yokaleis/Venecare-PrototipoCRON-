import { NavLink } from 'react-router-dom';
import {
  Users,
  Bell,
  Settings,
  FileBarChart2,
  ChevronRight,
  Activity,
} from 'lucide-react';

const navItems = [
  { to: '/pacientes', label: 'Pacientes', icon: Users },
  { to: '/alertas', label: 'Alertas', icon: Bell, badge: 7 },
  { to: '/configuracion', label: 'Configuración', icon: Settings, hasArrow: true },
  { to: '/reportes', label: 'Reportes', icon: FileBarChart2 },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-56 bg-dark-900 flex flex-col z-30 shadow-2xl">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-dark-600">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center shadow-lg shadow-brand-900/50">
            <Activity size={16} className="text-white" />
          </div>
          <div>
            <p className="font-display font-700 text-white text-sm leading-tight tracking-wide">
              Vencare CRM
            </p>
            <p className="text-xs text-slate-400 leading-tight mt-0.5">
              Pacientes crónicos
            </p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto scrollbar-thin">
        <ul className="space-y-0.5 px-2">
          {navItems.map(({ to, label, icon: Icon, badge, hasArrow }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `group flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-lg shadow-brand-900/40'
                      : 'text-slate-400 hover:text-white hover:bg-dark-600'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="flex items-center gap-3">
                      <Icon size={16} className={isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'} />
                      {label}
                    </span>
                    {badge && (
                      <span className={`text-xs font-bold rounded-full px-1.5 py-0.5 min-w-[20px] text-center ${
                        isActive ? 'bg-white/20 text-white' : 'bg-brand-600 text-white'
                      }`}>
                        {badge}
                      </span>
                    )}
                    {hasArrow && !badge && (
                      <ChevronRight size={14} className={isActive ? 'text-white/70' : 'text-slate-600 group-hover:text-slate-400'} />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer user */}
      <div className="px-4 py-4 border-t border-dark-600">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-bold">
            AD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-xs font-semibold truncate">Administrador</p>
            <p className="text-slate-500 text-xs truncate">admin@vencare.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
