export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-display font-bold tracking-tight text-foreground sm:text-6xl">
              RaidGuild
              <span className="text-moloch-500"> Components Starter</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground font-body">
              We are slaying Moloch, one web3 build at a time. A comprehensive
              component library with RaidGuild&apos;s dark, mystical aesthetic.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
