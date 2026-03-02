import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { Menu, X, ChevronDown, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { ConnectWalletButton } from "./ConnectWallet";
import { useAuth } from "@/context/AuthProvider";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, signOut } = useAuth();
  
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleSignOut = async () => {
    await signOut();
    setIsOpen(false);
  };
  
  return (
    <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <div className="flex items-center">
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold text-primary">HoloceneRWA Platform</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-1">
          <NavigationMenu>
            <NavigationMenuList className="gap-2">
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent hover:bg-secondary text-foreground">
                  Explore
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    <ListItem href="/explore/film-ip" title="Film IP">
                      Invest in intellectual property rights for films and media
                    </ListItem>
                    <ListItem href="/explore/real-estate" title="Real Estate">
                      Fractional ownership in premium properties globally
                    </ListItem>
                    <ListItem href="/explore/art" title="Art">
                      Digital shares in valuable art collections and pieces
                    </ListItem>
                    <ListItem href="/explore/commodities" title="Commodities">
                      Tokenized exposure to precious metals and resources
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent hover:bg-secondary text-foreground">
                  Learn
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    <ListItem href="/learn" title="Educational Hub">
                      Core concepts about asset tokenization and digital investing
                    </ListItem>
                    <ListItem href="/tokenize/process" title="How It Works">
                      Learn about our tokenization process and standards
                    </ListItem>
                    <ListItem href="/tokenize/compliance" title="Compliance">
                      Understand our regulatory framework and requirements
                    </ListItem>
                    <ListItem href="/tokenize/benefits" title="Benefits">
                      Discover how tokenization unlocks value in your assets
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              
              {/* Only show Tokenize when logged in */}
              {user && (
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent hover:bg-secondary text-foreground">
                    Tokenize
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      <ListItem href="/tokenize/submit" title="Submit Asset">
                        Start the process to tokenize your valuable assets
                      </ListItem>
                      <ListItem href="/tokenize/erc20" title="ERC-20 Token Contract">
                        Tokenize fungible assets (ERC-20 standard)
                      </ListItem>
                      <ListItem href="/tokenize/fractional-nft" title="Fractional NFT Contract">
                        Own a share of a unique asset with NFTs
                      </ListItem>
                      <ListItem href="/tokenize/real-estate-contract" title="Real Estate Contract">
                        Specialized contracts for real property assets
                      </ListItem>
                      <ListItem href="/tokenize/defi-asset" title="DeFi/Structured Asset Contract">
                        Tokenize DeFi positions or complex assets
                      </ListItem>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              )}

              {/* Only show Marketplace when logged in */}
              {user && (
                <NavigationMenuItem>
                  <Link to="/marketplace" className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary hover:text-foreground focus:bg-secondary focus:text-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-secondary data-[state=open]:bg-secondary text-foreground">
                    Marketplace
                  </Link>
                </NavigationMenuItem>
              )}
              
              {/* Only show Business Model when logged in */}
              {user && (
                <NavigationMenuItem>
                  <Link to="/revenue" className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium transition-colors hover:bg-primary/90 text-primary-foreground focus:outline-none">
                    Business Model
                  </Link>
                </NavigationMenuItem>
              )}
              
              <NavigationMenuItem>
                <Link to="/wallet" className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary hover:text-foreground focus:bg-secondary focus:text-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-secondary data-[state=open]:bg-secondary text-foreground">
                  Wallet
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
        
        <div className="hidden md:flex items-center space-x-4">
          {user ? (
            <>
              {/* Only show Admin when logged in */}
              <Button asChild variant="ghost" size="sm">
                <Link to="/admin">Admin</Link>
              </Button>
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </>
          ) : (
            <Button asChild variant="outline" size="sm">
              <Link to="/auth">Sign In</Link>
            </Button>
          )}
          <ConnectWalletButton />
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button className="text-foreground p-2" onClick={toggleMenu} aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden absolute top-16 inset-x-0 bg-background border-b border-border shadow-lg z-50">
          <div className="flex flex-col px-4 py-4 space-y-2">
            <div className="py-2 border-b border-border">
              <MobileDropdown 
                title="Explore" 
                items={[
                  { label: "Film IP", href: "/explore/film-ip" },
                  { label: "Real Estate", href: "/explore/real-estate" },
                  { label: "Art", href: "/explore/art" },
                  { label: "Commodities", href: "/explore/commodities" }
                ]} 
                onItemClick={() => setIsOpen(false)}
              />
            </div>
            <div className="py-2 border-b border-border">
              <MobileDropdown 
                title="Learn" 
                items={[
                  { label: "Educational Hub", href: "/learn" },
                  { label: "How It Works", href: "/tokenize/process" },
                  { label: "Compliance", href: "/tokenize/compliance" },
                  { label: "Benefits", href: "/tokenize/benefits" }
                ]} 
                onItemClick={() => setIsOpen(false)}
              />
            </div>
            
            {/* Only show Tokenize when logged in */}
            {user && (
              <div className="py-2 border-b border-border">
                <MobileDropdown 
                  title="Tokenize" 
                  items={[
                    { label: "Submit Asset", href: "/tokenize/submit" },
                    { label: "ERC-20 Token Contract", href: "/tokenize/erc20" },
                    { label: "Fractional NFT Contract", href: "/tokenize/fractional-nft" },
                    { label: "Real Estate Contract", href: "/tokenize/real-estate-contract" },
                    { label: "DeFi/Structured Asset Contract", href: "/tokenize/defi-asset" }
                  ]} 
                  onItemClick={() => setIsOpen(false)}
                />
              </div>
            )}
            
            {/* Only show Marketplace when logged in */}
            {user && (
              <Link to="/marketplace" className="px-4 py-2 text-foreground hover:bg-secondary rounded-md w-full" onClick={toggleMenu}>
                Marketplace
              </Link>
            )}
            
            {/* Only show Business Model when logged in */}
            {user && (
              <Link to="/revenue" className="px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md w-full font-medium" onClick={toggleMenu}>
                Business Model
              </Link>
            )}
            
            <Link to="/wallet" className="px-4 py-2 text-foreground hover:bg-secondary rounded-md w-full" onClick={toggleMenu}>
              Wallet
            </Link>
            
            {user ? (
              <>
                <Link to="/admin" className="px-4 py-2 text-foreground hover:bg-secondary rounded-md w-full" onClick={toggleMenu}>
                  Admin
                </Link>
                <button 
                  onClick={handleSignOut}
                  className="px-4 py-2 text-foreground hover:bg-secondary rounded-md w-full text-left flex items-center"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </button>
              </>
            ) : (
              <Link to="/auth" className="px-4 py-2 text-foreground hover:bg-secondary rounded-md w-full" onClick={toggleMenu}>
                Sign In
              </Link>
            )}
            
            <div className="pt-4 flex flex-col space-y-3">
              <ConnectWalletButton />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

const ListItem = React.forwardRef<HTMLAnchorElement, {
  className?: string;
  title: string;
  children: React.ReactNode;
  href: string;
}>(({ className, title, children, href }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link 
          ref={ref as React.Ref<HTMLAnchorElement>}
          to={href} 
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-secondary hover:text-foreground focus:bg-secondary focus:text-foreground", 
            className
          )}
        >
          <div className="text-sm font-medium leading-none text-foreground">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

type MobileDropdownProps = {
  title: string;
  items: { label: string; href: string }[];
  onItemClick?: () => void;
};

const MobileDropdown = ({ title, items, onItemClick }: MobileDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div>
      <button 
        className="flex items-center justify-between w-full px-4 py-2 text-foreground hover:bg-secondary rounded-md" 
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{title}</span>
        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'transform rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="pl-4 py-2 space-y-1">
          {items.map(item => (
            <Link 
              key={item.href} 
              to={item.href} 
              className="block px-4 py-2 text-muted-foreground hover:bg-secondary hover:text-foreground rounded-md"
              onClick={onItemClick}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default NavBar;
