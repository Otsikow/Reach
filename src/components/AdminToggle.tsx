import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Shield, User } from 'lucide-react';
import { toast } from 'sonner';

/**
 * Admin Toggle Component
 *
 * This component allows easy switching between admin and regular user modes.
 * It's useful for testing and demo purposes.
 *
 * In production, this should be removed and roles should be managed in the database.
 */
export function AdminToggle() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Check current admin status
    const adminStatus = localStorage.getItem('user_role') === 'admin';
    setIsAdmin(adminStatus);
  }, []);

  const toggleAdmin = () => {
    if (isAdmin) {
      // Remove admin role
      localStorage.removeItem('user_role');
      setIsAdmin(false);
      toast.success('Switched to regular user mode');
    } else {
      // Set admin role
      localStorage.setItem('user_role', 'admin');
      setIsAdmin(true);
      toast.success('Admin mode enabled! Refresh to see changes.');
    }

    // Reload the page to apply changes
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  return (
    <Card className="fixed bottom-4 right-4 p-4 bg-white/90 backdrop-blur-sm shadow-lg border-2 z-50">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium text-slate-600 mb-1">Demo Mode</p>
        <Button
          onClick={toggleAdmin}
          variant={isAdmin ? 'destructive' : 'default'}
          className="flex items-center gap-2"
        >
          {isAdmin ? (
            <>
              <User className="size-4" />
              Switch to User
            </>
          ) : (
            <>
              <Shield className="size-4" />
              Enable Admin
            </>
          )}
        </Button>
        <p className="text-xs text-slate-500 text-center">
          Current: {isAdmin ? 'Admin' : 'User'}
        </p>
      </div>
    </Card>
  );
}
