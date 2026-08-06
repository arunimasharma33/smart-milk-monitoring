const DashboardHeader = ({ isSpoiled }: { isSpoiled: boolean | null }) => {
  return (
    <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 animate-fade-down">
      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-1">
          Milk Quality Monitoring
        </h1>
        <p className="text-muted-foreground text-lg">
          Real-time Spoiled Milk Prediction & Sensor Data
        </p>
      </div>
      <div className="flex items-center gap-2 glass-panel !p-3 !px-5 !rounded-full">
        <span
          className="w-2.5 h-2.5 rounded-full"
          style={{
            backgroundColor: isSpoiled === null ? 'hsl(var(--success))' : isSpoiled ? 'hsl(var(--destructive))' : 'hsl(var(--success))',
            boxShadow: isSpoiled === null
              ? '0 0 10px hsl(var(--success))'
              : isSpoiled
                ? '0 0 10px hsl(var(--destructive))'
                : '0 0 10px hsl(var(--success))',
            animation: 'pulseAnim 2s infinite',
          }}
        />
        <span className="text-sm font-medium text-foreground">Monitoring Active</span>
      </div>
    </header>
  );
};

export default DashboardHeader;
