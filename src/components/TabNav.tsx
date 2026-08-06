interface TabNavProps {
  tabs: { id: string; label: string }[];
  activeTab: string;
  onTabChange: (id: string) => void;
}

const TabNav = ({ tabs, activeTab, onTabChange }: TabNavProps) => {
  return (
    <nav className="flex gap-2 sm:gap-4 mb-8 glass-panel !p-2 !rounded-2xl">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex-1 px-4 py-3 rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 ${
            activeTab === tab.id
              ? 'text-primary-foreground shadow-lg'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted/30'
          }`}
          style={
            activeTab === tab.id
              ? { background: 'var(--gradient-primary)', boxShadow: 'var(--shadow-glow-blue)' }
              : {}
          }
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
};

export default TabNav;
