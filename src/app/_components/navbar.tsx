"use client";
import { Button, buttonVariants } from "@/components/ui/button";
import React from "react";
import { Loader2, LogOutIcon, ShoppingBag, User2 } from "lucide-react";
import { useCartStore } from "@/stores/useCartStore";
import { AuthModals } from "./auth-modals";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { signOut, useSession } from "next-auth/react";

const Navbar = () => {
  const toggleCart = useCartStore((state) => state.toggleCart);
  const isCartOpen = useCartStore((state) => state.isOpen);

  const { data: session, status } = useSession();

  return (
    <>
      <div className="sticky top-0 left-0 h-20 bg-white dark:bg-black border-b-2 border-orange-400 flex items-center justify-between px-8">
        <div className="flex items-center">
          <h1 className="text-4xl font-bold  dark:text-gray-200 tracking-widest text-orange-400">
            BSISSA
          </h1>
        </div>
        <div className="flex items-center space-x-3">
          {status === "authenticated" && (
            <>
              <DropdownMenu>
                <DropdownMenuTrigger
                  className={buttonVariants({ variant: "secondary" })}
                >
                  <User2 className="size-5" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>
                    <div>
                      {session.user?.firstname + " " + session.user?.lastname ||
                        "Mon Compte"}{" "}
                    </div>
                    <div className="text-xs text-gray-600">
                      {session.user?.email || "Email non disponible"}
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuItem>Paramètres du compte</DropdownMenuItem>
                  <DropdownMenuItem>Historique des commandes</DropdownMenuItem>

                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="text-red-500"
                    onClick={() => signOut()}
                  >
                    <LogOutIcon className="text-red-500" /> Déconnexion
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          )}
          {status === "loading" && (
            <Loader2 className="animate-spin size-5 text-orange-400" />
          )}
          {status === "unauthenticated" && (
            <AuthModals
              registerTrigger={<Button>Créer un compte</Button>}
              signInTrigger={<Button variant="secondary">Se connecter</Button>}
            />
          )}
          <Button onClick={toggleCart}>
            <ShoppingBag className="size-5" />
          </Button>
        </div>
      </div>

      <Sheet open={isCartOpen} onOpenChange={toggleCart}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle className="text-orange-400 text-2xl">
              Mon Panier <div className="text-sm inline">(0 articles)</div>
            </SheetTitle>
            <SheetDescription>
              This action cannot be undone. This will permanently delete your
              account and remove your data from our servers.
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </>
  );
};

export default Navbar;
